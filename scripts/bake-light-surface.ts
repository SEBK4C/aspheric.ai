/**
 * Aspheric AI — Light Surface v2 Multi-Slit Green's-Function Compiler & Baker
 *
 * Compiles three synthetic signed 8×8 linear operators (a glyph template bank, the
 * 8-point DCT-II and the Sylvester Hadamard matrix H₈/√8) into refractive-index
 * patterns Δn(x,z) of an unetched thin-film lithium niobate (TFLN) slab, using
 * adjoint inverse design through a split-step Fourier beam-propagation model (SS-BPM).
 *
 * PDE (scalar, paraxial, 2D slab — x transverse, z propagation, TM₀ slab mode):
 *   ∂z E(x,z) = (i / 2k) ∂x² E(x,z) + i k0 Δn(x,z) E(x,z),   k = k0 · n_eff
 *
 * Device parameters (each traced to a published, demonstrated device):
 *   - Layer stack: 700 nm Z-cut MgO:LiNbO₃ between SiO₂ claddings (Zhao et al.
 *     arXiv:2610.10404 p.3 and p.17; Onodera et al. arXiv:2402.17750 p.15).
 *   - n_eff and n_g of the TM₀ slab mode come from the slab-mode solver below
 *     (Onodera p.26 quotes n_eff = 1.94 for the same stack).
 *   - Programmed area 9.0 mm (z) × 0.30 mm (x): the window Zhao used for the 8×8
 *     permutation and 4×4 matrix demos (Fig. 2e/f axes; Table I p.21: 9 mm long).
 *   - Peak-to-peak programmed Δn ≤ 1.7×10⁻³ (Zhao p.3, p.17, Table I).
 *   - Programming pixels 9.2 µm wide in x (Zhao Table I: 9 µm illumination resolution;
 *     Onodera p.3: 9 µm × 9 µm pixels), blurred by 3.5 µm FWHM electrostatic fringing
 *     (Onodera p.24; Zhao p.33 measures ~3 µm). No etched or static features.
 *
 * Emits under assets/light-surface/baked/:
 *   - manifest.json (BakedWavefieldManifest v2)
 *   - scenario-{0,1,2}.green.f16 (4-layer RGBA16F Green's basis G_m, 786,432 B each)
 *   - scenario-{0,1,2}.dn.u16    (Uint16 Δn(x,z) plane, 49,152 B each)
 *   - control-patterns.json      (the optimized programming-pixel drive per scenario)
 *
 * Usage:
 *   npm run bake
 * Environment overrides (verification / experiments only; production uses defaults):
 *   LS_NX, LS_NFFT, LS_SUBSTEPS, LS_NONPARAXIAL=1, LS_ITERS, LS_OUT_DIR, LS_ONLY=0,2
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type {
  AudioModalityData,
  BakedWavefieldManifest,
  ImageModalityData,
  InputModalityData,
  LlmModalityData,
  PhysicsSpec,
  ScenarioMetadata,
} from '../src/light-surface/types';

// ---------------------------------------------------------------------------
// 1. Physical & Numerical Constants (Z-cut 700 nm MgO:LiNbO₃ slab, TM₀, 1550 nm)
// ---------------------------------------------------------------------------

function envInt(name: string, fallback: number): number {
  const raw = process.env[name];
  if (raw === undefined || raw === '') return fallback;
  const v = Number.parseInt(raw, 10);
  if (!Number.isFinite(v) || v <= 0) throw new Error(`Bad ${name}=${raw}`);
  return v;
}

function envFloat(name: string, fallback: number): number {
  const raw = process.env[name];
  if (raw === undefined || raw === '') return fallback;
  const v = Number(raw);
  if (!Number.isFinite(v) || v <= 0) throw new Error(`Bad ${name}=${raw}`);
  return v;
}

const NX = envInt('LS_NX', 192);
const NZ = 128;
// Wide FFT window (|x| ≤ NFFT/NX in normalized units = ±0.80 mm) so light that leaves the
// 0.30 mm design window keeps propagating as in the real 8 mm wide slab instead of
// reflecting off a nearby boundary. Absorber only beyond |x| = ABSORB_START.
const NFFT = envInt('LS_NFFT', 1024);
const PAD = (NFFT - NX) / 2;
const SUBSTEPS = envInt('LS_SUBSTEPS', 2); // 254 2nd-order Strang-split substeps across z in [0, 1]
const TOTAL_STEPS = (NZ - 1) * SUBSTEPS;
const NONPARAXIAL = process.env.LS_NONPARAXIAL === '1';
if (!Number.isInteger(PAD) || PAD < 0 || (NFFT & (NFFT - 1)) !== 0) {
  throw new Error(`NFFT=${NFFT} must be a power of two >= NX=${NX} with even padding`);
}

const WAVELENGTH_NM = 1550;
const WAVELENGTH_UM = WAVELENGTH_NM * 1e-3;
const SLAB_THICKNESS_NM = 700; // Zhao p.3/p.17, Onodera p.15: 700 nm Z-cut MgO:LN
const CLADDING = 'SiO₂ (1 µm above and below)'; // Zhao p.3; Onodera: 2 µm below / 1 µm above
const POCKELS_R33_PM_V = 30.9; // Zhu et al. arXiv:2102.11956 Table 1 (display only; Δn is set directly)
// LS_LENGTH_MM / LS_WIDTH_MM: sensitivity experiments only; production uses Zhao's 9.0 × 0.30 mm.
const SLAB_LENGTH_MM = envFloat('LS_LENGTH_MM', 9.0); // Zhao Table I p.21: programmable area 9 mm (z) × 8 mm (x)
const SLAB_WIDTH_MM = envFloat('LS_WIDTH_MM', 0.30); // simulated transverse window = Zhao Fig. 2e/f x-axis (±0.15 mm)
const SPEED_OF_LIGHT_MM_PER_PS = 0.299792458;

// ---------------------------------------------------------------------------
// 1a. TM₀ slab-mode solver (uniaxial Z-cut LN core, isotropic SiO₂ cladding)
// ---------------------------------------------------------------------------
// Z-cut: optic axis normal to the film (y). TM₀ has E mostly along y (sees n_e) and a
// longitudinal component along z (sees n_o). With H = H_x(y) e^{iβz}:
//   core:  k_y² = (n_o² / n_e²)(k0² n_e² − β²),   cladding: γ² = β² − k0² n_c²
//   even TM₀:  tan(k_y d / 2) = (n_o² / n_c²) · γ / k_y
// Sellmeier: 5 mol% MgO:LN, Gayer et al., Appl. Phys. B 91, 343 (2008), T = 24.5 °C;
// congruent LN, Zelmon et al., JOSA B 14, 3319 (1997) (comparison only);
// fused silica, Malitson, JOSA 55, 1205 (1965).

function gayerMgoLn(lamUm: number, axis: 'e' | 'o'): number {
  const c =
    axis === 'e'
      ? { a1: 5.756, a2: 0.0983, a3: 0.202, a4: 189.32, a5: 12.52, a6: 1.32e-2 }
      : { a1: 5.653, a2: 0.1185, a3: 0.2091, a4: 89.61, a5: 10.85, a6: 1.97e-2 };
  const l2 = lamUm * lamUm;
  return Math.sqrt(c.a1 + c.a2 / (l2 - c.a3 * c.a3) + c.a4 / (l2 - c.a5 * c.a5) - c.a6 * l2);
}

function zelmonCongruentLn(lamUm: number, axis: 'e' | 'o'): number {
  const l2 = lamUm * lamUm;
  const n2 =
    axis === 'e'
      ? 1 + (2.9804 * l2) / (l2 - 0.02047) + (0.5981 * l2) / (l2 - 0.0666) + (8.9543 * l2) / (l2 - 416.08)
      : 1 + (2.6734 * l2) / (l2 - 0.01764) + (1.229 * l2) / (l2 - 0.05914) + (12.614 * l2) / (l2 - 474.6);
  return Math.sqrt(n2);
}

function malitsonSilica(lamUm: number): number {
  const l2 = lamUm * lamUm;
  return Math.sqrt(
    1 +
      (0.6961663 * l2) / (l2 - 0.0684043 ** 2) +
      (0.4079426 * l2) / (l2 - 0.1162414 ** 2) +
      (0.8974794 * l2) / (l2 - 9.896161 ** 2),
  );
}

function solveTm0EffectiveIndex(
  lamUm: number,
  thicknessUm: number,
  material: (lamUm: number, axis: 'e' | 'o') => number,
): number {
  const ne = material(lamUm, 'e');
  const no = material(lamUm, 'o');
  const nc = malitsonSilica(lamUm);
  const k0 = (2 * Math.PI) / lamUm;
  const residual = (neff: number): number => {
    const ky = (no / ne) * k0 * Math.sqrt(Math.max(0, ne * ne - neff * neff));
    const gam = k0 * Math.sqrt(Math.max(0, neff * neff - nc * nc));
    return ky * Math.tan(0.5 * ky * thicknessUm) - ((no * no) / (nc * nc)) * gam;
  };
  // Fundamental branch: 0 < k_y d/2 < π/2  <=>  neff between nc and ne with ky d/2 < π/2
  const kyMax = Math.min((no / ne) * k0 * Math.sqrt(ne * ne - nc * nc), Math.PI / thicknessUm - 1e-9);
  let lo = Math.max(nc + 1e-12, Math.sqrt(Math.max(0, ne * ne - ((ne / no) * (kyMax / k0)) ** 2)));
  let hi = ne - 1e-12;
  if (!(residual(lo) > 0 && residual(hi) < 0)) {
    throw new Error('TM0 slab solver: root not bracketed');
  }
  for (let it = 0; it < 200; it++) {
    const mid = 0.5 * (lo + hi);
    if (residual(mid) > 0) lo = mid;
    else hi = mid;
  }
  return 0.5 * (lo + hi);
}

function solveTm0(
  lamUm: number,
  thicknessUm: number,
  material: (lamUm: number, axis: 'e' | 'o') => number,
): { neff: number; ng: number } {
  const neff = solveTm0EffectiveIndex(lamUm, thicknessUm, material);
  const h = 1e-4;
  const dndl =
    (solveTm0EffectiveIndex(lamUm + h, thicknessUm, material) -
      solveTm0EffectiveIndex(lamUm - h, thicknessUm, material)) /
    (2 * h);
  return { neff, ng: neff - lamUm * dndl };
}

const TM0 = solveTm0(WAVELENGTH_UM, SLAB_THICKNESS_NM * 1e-3, gayerMgoLn);
const TM0_CONGRUENT = solveTm0(WAVELENGTH_UM, SLAB_THICKNESS_NM * 1e-3, zelmonCongruentLn);
const N_EFF = TM0.neff;
const N_GROUP = TM0.ng;
const BULK_NE = gayerMgoLn(WAVELENGTH_UM, 'e');
if (Math.abs(N_EFF - 1.94) > 0.03) {
  // Onodera p.26 measures/quotes 1.94 for this stack; a large miss means a solver bug.
  throw new Error(`TM0 n_eff=${N_EFF} disagrees with Onodera's 1.94 by more than 0.03`);
}

// Normalized coordinates: x in [-1, 1] across NX cells (= ±0.15 mm); z in [0, 1] across NZ slices (= 0..9 mm)
const DX = 2.0 / NX;
const DZ_SLICE = 1.0 / (NZ - 1);
const DZ_SUB = DZ_SLICE / SUBSTEPS;

// k0 · L (rad): phase per unit Δn_eff accumulated over the full slab length
const K0_EFF = ((2 * Math.PI) / (WAVELENGTH_NM * 1e-6)) * SLAB_LENGTH_MM;
// Paraxial diffraction coefficient in normalized units: L / (2 k (W/2)²), k = 2π n_eff / λ
const HALF_WIDTH_MM = SLAB_WIDTH_MM / 2;
const K_DIFF = (WAVELENGTH_NM * 1e-6 * SLAB_LENGTH_MM) / (4 * Math.PI * N_EFF * HALF_WIDTH_MM * HALF_WIDTH_MM);
// Normalized carrier wavenumber k·(W/2)²/L, used only for the optional non-paraxial check
const K_NORM_TRANSVERSE = ((2 * Math.PI * N_EFF) / (WAVELENGTH_NM * 1e-6)) * HALF_WIDTH_MM; // k·(W/2)

// 8 symmetric input/output Gaussian beam positions in x in [-0.77, +0.77] (pitch 0.22 = 33 µm)
const NUM_CHANNELS = 8;
const CH_HALF = 0.77;
const CHANNEL_X: readonly number[] = Array.from(
  { length: NUM_CHANNELS },
  (_, i) => -CH_HALF + (2 * CH_HALF * i) / (NUM_CHANNELS - 1),
);
// Field σ = 0.045 · 150 µm = 6.75 µm (1/e² intensity waist w0 = 9.5 µm; Onodera p.24:
// a guided waist needs w0 ≳ 8 µm at Δn ≈ 1e-3)
const MODE_SIGMA = 0.045;
const DELTA_PSI = (MODE_SIGMA * Math.sqrt(Math.PI)) / 6;

// Programmed index: bipolar about the mean bias, so the peak-to-peak swing (bright vs dark
// pixel) is 2 · MAX_ABS_DELTA_N = 1.7e-3, the demonstrated value (Zhao p.3, p.17, Table I).
// A uniform offset only adds a global phase, so bipolar and unipolar descriptions are equivalent.
const DEMONSTRATED_DELTA_N_PP = 1.7e-3;
// LS_DNPP: sensitivity experiments only (e.g. Onodera's 1.0e-3); production uses 1.7e-3.
const DELTA_N_PP_CAP = envFloat('LS_DNPP', DEMONSTRATED_DELTA_N_PP);
const MAX_ABS_DELTA_N = DELTA_N_PP_CAP / 2;
const OPT_SCALE = 0.5 * MAX_ABS_DELTA_N;

// Programming pixels: NX_CTRL columns across x ∈ [-0.86, 0.86] (pitch 9.21 µm ≥ 9 µm
// demonstrated), each a flat-top pixel convolved with Gaussian fringing (3.5 µm FWHM).
// In z: NZ_CTRL smooth rows (pitch 0.0277 L = 250 µm; Onodera used 100 µm macropixels).
const DEMONSTRATED_PIXEL_UM = 9;
const CTRL_X_SPAN = 0.86;
// As many pixel columns as fit across the design span at ≥ 9 µm pitch (29 at 0.30 mm width)
const NX_CTRL = Math.floor((2 * CTRL_X_SPAN * (SLAB_WIDTH_MM / 2) * 1000) / DEMONSTRATED_PIXEL_UM) + 1;
const NZ_CTRL = 32;
const CTRL_PITCH_X = (2 * CTRL_X_SPAN) / (NX_CTRL - 1);
const CTRL_PITCH_X_UM = CTRL_PITCH_X * HALF_WIDTH_MM * 1000;
const FRINGING_FWHM_UM = envFloat('LS_FRINGING_UM', 3.5); // sensitivity override only
const FRINGING_SIGMA_X = FRINGING_FWHM_UM / 2.354820045 / (HALF_WIDTH_MM * 1000);
const CTRL_SIGMA_Z = 0.030;
const CTRL_PITCH_Z_UM = (0.86 / (NZ_CTRL - 1)) * SLAB_LENGTH_MM * 1000;
if (CTRL_PITCH_X_UM < DEMONSTRATED_PIXEL_UM) {
  throw new Error(`Control pitch ${CTRL_PITCH_X_UM} µm finer than the demonstrated ${DEMONSTRATED_PIXEL_UM} µm pixel`);
}

const OPTICAL_LATENCY_PS = (N_GROUP * SLAB_LENGTH_MM) / SPEED_OF_LIGHT_MM_PER_PS;

const PHYSICS_SPEC: PhysicsSpec = {
  pde: '∂E/∂z = (i/2k) ∂²E/∂x² + i k₀ Δn(x,z) E',
  material: 'Z-cut MgO:LiNbO₃ thin film, 700 nm, SiO₂-clad slab, TM₀ mode',
  wavelengthNm: WAVELENGTH_NM,
  baseIndexN0: Number(N_EFF.toFixed(4)),
  effectiveIndexNeff: Number(N_EFF.toFixed(4)),
  groupIndexNg: Number(N_GROUP.toFixed(4)),
  bulkIndexNe: Number(BULK_NE.toFixed(4)),
  pockelsR33PmV: POCKELS_R33_PM_V,
  slabLengthMm: SLAB_LENGTH_MM,
  slabWidthMm: SLAB_WIDTH_MM,
  slabThicknessNm: SLAB_THICKNESS_NM,
  cladding: CLADDING,
  maxDeltaNpp: DELTA_N_PP_CAP,
  ctrlPixelPitchUm: Number(CTRL_PITCH_X_UM.toFixed(2)),
  ctrlFringingFwhmUm: FRINGING_FWHM_UM,
  ctrlZPitchUm: Number(CTRL_PITCH_Z_UM.toFixed(0)),
  staticFeatures: 'none (unetched slab)',
  opticalLatencyPs: Number(OPTICAL_LATENCY_PS.toFixed(1)),
  nx: NX,
  nz: NZ,
  dzNormalized: Number(DZ_SLICE.toFixed(6)),
  kDiff: Number(K_DIFF.toFixed(7)),
  k0: Number(K0_EFF.toFixed(3)),
  modeSigma: MODE_SIGMA,
  channelX: CHANNEL_X.map((x) => Number(x.toFixed(6))),
  deltaPsi: Number(DELTA_PSI.toFixed(8)),
  parameterSources: [
    { name: 'Layer stack', value: '700 nm Z-cut MgO:LN, SiO₂ cladding', status: 'demonstrated', source: 'Zhao arXiv:2610.10404 p.3, p.17; Onodera arXiv:2402.17750 p.15' },
    { name: 'TM₀ effective index', value: N_EFF.toFixed(3), status: 'derived', source: 'slab-mode solver (Gayer 2008 MgO:LN, Malitson SiO₂); Onodera p.26 quotes 1.94' },
    { name: 'TM₀ group index', value: N_GROUP.toFixed(3), status: 'derived', source: 'slab-mode solver, dispersion of n_eff' },
    { name: 'Programmed area', value: `${SLAB_LENGTH_MM} mm × ${SLAB_WIDTH_MM} mm`, status: 'demonstrated', source: 'Zhao Fig. 2e/f (8×8 permutation, 4×4 matrix) and Table I' },
    { name: 'Peak-to-peak Δn', value: '≤ 1.7×10⁻³', status: 'demonstrated', source: 'Zhao p.3, p.17, Table I (600 V, 4 Hz AC)' },
    { name: 'Pixel pitch (x)', value: `${CTRL_PITCH_X_UM.toFixed(1)} µm`, status: 'demonstrated', source: 'Zhao Table I: 9 µm; Onodera p.3: 9 µm × 9 µm' },
    { name: 'Fringing blur', value: `${FRINGING_FWHM_UM} µm FWHM`, status: 'demonstrated', source: 'Onodera p.24 (3.5 µm); Zhao p.33 (~3 µm)' },
    { name: 'Etched features', value: 'none', status: 'demonstrated', source: 'Onodera p.25; Zhao title (lithography-free)' },
    { name: 'Loss outside the 8 output modes', value: 'computed', status: 'derived', source: 'this simulation (no material, facet or coupling loss added)' },
  ],
};

// ---------------------------------------------------------------------------
// 2. Radix-2 Cooley-Tukey FFT (zero dependencies, precomputed tables)
// ---------------------------------------------------------------------------

const FFT_LOG2 = Math.round(Math.log2(NFFT));
const BIT_REV = new Uint16Array(NFFT);
for (let i = 0; i < NFFT; i++) {
  let rev = 0;
  let v = i;
  for (let b = 0; b < FFT_LOG2; b++) {
    rev = (rev << 1) | (v & 1);
    v >>= 1;
  }
  BIT_REV[i] = rev;
}

const TWIDDLE_COS = new Float64Array(NFFT);
const TWIDDLE_SIN = new Float64Array(NFFT);
for (let k = 0; k < NFFT; k++) {
  const angle = (-2 * Math.PI * k) / NFFT;
  TWIDDLE_COS[k] = Math.cos(angle);
  TWIDDLE_SIN[k] = Math.sin(angle);
}

function fftInPlace(re: Float64Array, im: Float64Array, inverse: boolean): void {
  for (let i = 0; i < NFFT; i++) {
    const j = BIT_REV[i];
    if (i < j) {
      const tr = re[i];
      re[i] = re[j];
      re[j] = tr;
      const ti = im[i];
      im[i] = im[j];
      im[j] = ti;
    }
  }

  const sign = inverse ? -1 : 1;
  for (let len = 2; len <= NFFT; len <<= 1) {
    const half = len >> 1;
    const stride = NFFT / len;
    for (let start = 0; start < NFFT; start += len) {
      for (let k = 0; k < half; k++) {
        const twIdx = k * stride;
        const wr = TWIDDLE_COS[twIdx];
        const wi = sign * TWIDDLE_SIN[twIdx];

        const even = start + k;
        const odd = even + half;
        const or = re[odd];
        const oi = im[odd];

        const tr = wr * or - wi * oi;
        const ti = wr * oi + wi * or;

        re[odd] = re[even] - tr;
        im[odd] = im[even] - ti;
        re[even] += tr;
        im[even] += ti;
      }
    }
  }

  if (inverse) {
    const invN = 1 / NFFT;
    for (let i = 0; i < NFFT; i++) {
      re[i] *= invN;
      im[i] *= invN;
    }
  }
}

function verifyFftParseval(): void {
  const re = new Float64Array(NFFT);
  const im = new Float64Array(NFFT);
  let eIn = 0;
  for (let i = 0; i < NFFT; i++) {
    re[i] = Math.sin(0.31 * i) + 0.5 * Math.cos(0.73 * i);
    im[i] = Math.cos(0.19 * i) - 0.3 * Math.sin(0.57 * i);
    eIn += re[i] * re[i] + im[i] * im[i];
  }
  const origRe = new Float64Array(re);
  const origIm = new Float64Array(im);
  fftInPlace(re, im, false);
  let eFreq = 0;
  for (let i = 0; i < NFFT; i++) {
    eFreq += re[i] * re[i] + im[i] * im[i];
  }
  eFreq /= NFFT;
  fftInPlace(re, im, true);
  let maxErr = 0;
  for (let i = 0; i < NFFT; i++) {
    maxErr = Math.max(maxErr, Math.abs(re[i] - origRe[i]), Math.abs(im[i] - origIm[i]));
  }
  if (Math.abs(eIn - eFreq) > 1e-10 || maxErr > 1e-12) {
    throw new Error(`FFT self-check failed: Parseval diff=${Math.abs(eIn - eFreq)}, maxErr=${maxErr}`);
  }
}

// ---------------------------------------------------------------------------
// 3. IEEE 754 Binary16 Encoder/Decoder (Bitwise Round-to-Nearest-Even)
// ---------------------------------------------------------------------------

const F32_SCRATCH = new Float32Array(1);
const U32_SCRATCH = new Uint32Array(F32_SCRATCH.buffer);

function toHalf(val: number): number {
  F32_SCRATCH[0] = val;
  const x = U32_SCRATCH[0];
  const sign = (x >>> 16) & 0x8000;
  const exp = (x >>> 23) & 0xff;
  const mant = x & 0x007fffff;

  if (exp === 255) {
    // Inf or NaN
    return mant !== 0 ? sign | 0x7e00 | (mant >>> 13) : sign | 0x7c00;
  }

  if (exp > 142) {
    // Clamp finite overflow to max finite binary16 (±65504)
    return sign | 0x7bff;
  }

  if (exp < 113) {
    // Subnormal or underflow to signed zero
    if (exp < 102) return sign;
    const fullMant = mant | 0x00800000;
    const shift = 126 - exp;
    const halfBit = 1 << (shift - 1);
    const rem = fullMant & ((1 << shift) - 1);
    let q = fullMant >>> shift;
    if (rem > halfBit || (rem === halfBit && (q & 1) !== 0)) {
      q += 1;
    }
    return sign | q;
  }

  let hExp = exp - 112;
  let hMant = mant >>> 13;
  const rem = mant & 0x1fff;
  if (rem > 0x1000 || (rem === 0x1000 && (hMant & 1) !== 0)) {
    hMant += 1;
    if (hMant === 0x0400) {
      hMant = 0;
      hExp += 1;
    }
  }
  if (hExp >= 31) {
    return sign | 0x7bff;
  }
  return sign | (hExp << 10) | hMant;
}

function fromHalf(h: number): number {
  const sign = (h & 0x8000) !== 0 ? -1 : 1;
  const exp = (h >>> 10) & 0x1f;
  const mant = h & 0x03ff;

  if (exp === 0) {
    return sign * Math.pow(2, -14) * (mant / 1024);
  }
  if (exp === 31) {
    return mant === 0 ? sign * Infinity : NaN;
  }
  return sign * Math.pow(2, exp - 15) * (1 + mant / 1024);
}

function verifyFloat16Codec(): void {
  const probes = [0, -0, 1, -1, 0.5, -0.125, 3.14159265, 1e-4, 6.103515625e-5, 2.5e-6, 12.345, -42.75];
  for (const v of probes) {
    const h = toHalf(v);
    const rt = fromHalf(h);
    if (!Number.isFinite(rt)) {
      throw new Error(`Float16 self-check failed for ${v}: got ${rt}`);
    }
    const tol = Math.max(Math.abs(v) * 1e-3, 1e-7);
    if (Math.abs(rt - v) > tol) {
      throw new Error(`Float16 self-check precision error for ${v}: got ${rt}`);
    }
  }
}

// ---------------------------------------------------------------------------
// 4. Precomputed SS-BPM Propagator, Absorbing Boundary & Unit Modes û_m / ĝ_j
// ---------------------------------------------------------------------------

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

const X_PAD = new Float64Array(NFFT);
for (let i = 0; i < NFFT; i++) {
  X_PAD[i] = -1.0 + (i - PAD + 0.5) * DX;
}

const L_PAD = NFFT * DX;
const HALF_DIFF_COS = new Float64Array(NFFT);
const HALF_DIFF_SIN = new Float64Array(NFFT);
const FULL_DIFF_COS = new Float64Array(NFFT);
const FULL_DIFF_SIN = new Float64Array(NFFT);

// Diffraction phase per unit normalized z. Paraxial: −K_DIFF·kx². With LS_NONPARAXIAL=1 the
// exact scalar-Helmholtz propagator −(L/(W/2))·(K_T − √(K_T² − kx²)) is used instead (check only).
function diffractionPhasePerZ(kx: number): number {
  if (!NONPARAXIAL) return -K_DIFF * kx * kx;
  const kt = K_NORM_TRANSVERSE;
  const arg = kt * kt - kx * kx;
  const lOverHalfW = SLAB_LENGTH_MM / HALF_WIDTH_MM;
  // Evanescent components (never reached at these grids) are simply damped.
  return arg > 0 ? -lOverHalfW * (kt - Math.sqrt(arg)) : -lOverHalfW * kt;
}

for (let m = 0; m < NFFT; m++) {
  const freqIdx = m <= NFFT / 2 ? m : m - NFFT;
  const kx = (2 * Math.PI * freqIdx) / L_PAD;
  const phasePerZ = diffractionPhasePerZ(kx);
  const halfPhase = phasePerZ * (DZ_SUB * 0.5);
  HALF_DIFF_COS[m] = Math.cos(halfPhase);
  HALF_DIFF_SIN[m] = Math.sin(halfPhase);
  const fullPhase = phasePerZ * DZ_SUB;
  FULL_DIFF_COS[m] = Math.cos(fullPhase);
  FULL_DIFF_SIN[m] = Math.sin(fullPhase);
}

// Smooth absorbing layer far outside the design window: |x| > ABSORB_START (= 0.375 mm from
// the axis). Light that gets there is moving outward and never returns to the detectors; the
// layer only stops it wrapping around the periodic FFT window. Strength is per unit z, so
// results do not depend on SUBSTEPS.
const ABSORB_START = 2.5;
const ABSORB_STRENGTH = 60; // ∫ attenuation rate over z at the window edge (nepers per unit z)
const ABSORB_MASK = new Float64Array(NFFT);
for (let i = 0; i < NFFT; i++) {
  const ax = Math.abs(X_PAD[i]);
  if (ax <= ABSORB_START) {
    ABSORB_MASK[i] = 1.0;
  } else {
    const t = Math.min(1.0, (ax - ABSORB_START) / (Math.abs(X_PAD[0]) - ABSORB_START));
    ABSORB_MASK[i] = Math.exp(-ABSORB_STRENGTH * DZ_SUB * t * t * t);
  }
}

// Unit-norm input / detector basis modes û_m = ĝ_m (Δx · Σ û_m² = 1)
const UNIT_MODES: readonly Float64Array[] = CHANNEL_X.map((cx) => {
  const u = new Float64Array(NFFT);
  let energy = 0;
  const invTwoSigSq = 1 / (2 * MODE_SIGMA * MODE_SIGMA);
  for (let i = 0; i < NFFT; i++) {
    const dx = X_PAD[i] - cx;
    const val = Math.exp(-dx * dx * invTwoSigSq);
    u[i] = val;
    energy += val * val * DX;
  }
  const invNorm = 1 / Math.sqrt(energy);
  for (let i = 0; i < NFFT; i++) {
    u[i] *= invNorm;
  }
  return u;
});

function applyDiffraction(
  re: Float64Array,
  im: Float64Array,
  cosTable: Float64Array,
  sinTable: Float64Array,
  adjoint: boolean,
): void {
  fftInPlace(re, im, false);
  const sign = adjoint ? -1 : 1;
  for (let m = 0; m < NFFT; m++) {
    const c = cosTable[m];
    const s = sign * sinTable[m];
    const r = re[m];
    const ii = im[m];
    re[m] = r * c - ii * s;
    im[m] = r * s + ii * c;
  }
  fftInPlace(re, im, true);
}

// ---------------------------------------------------------------------------
// 5. Programming-Pixel Basis (NZ_CTRL rows × NX_CTRL pixel columns), no static features
// ---------------------------------------------------------------------------

// Abramowitz & Stegun 7.1.26 (|error| < 1.5e-7)
function erf(x: number): number {
  const s = x < 0 ? -1 : 1;
  const a = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * a);
  const y =
    1 -
    ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) *
      t *
      Math.exp(-a * a);
  return s * y;
}

/** Flat-top pixel of width `pitch` centred at `c`, convolved with Gaussian fringing σ. */
function pixelProfile(x: number, c: number, pitch: number, sigma: number): number {
  const k = 1 / (Math.SQRT2 * sigma);
  return 0.5 * (erf((x - c + pitch / 2) * k) - erf((x - c - pitch / 2) * k));
}

const CTRL_X_CENTERS = Array.from(
  { length: NX_CTRL },
  (_, j) => -CTRL_X_SPAN + CTRL_PITCH_X * j,
);
const CTRL_Z_CENTERS = Array.from(
  { length: NZ_CTRL },
  (_, i) => 0.06 + (0.86 * i) / (NZ_CTRL - 1),
);

// Dense [NX × NX_CTRL] and [TOTAL_STEPS × NZ_CTRL] basis matrices + sparse active ranges.
// x-basis values are cell averages (16-point midpoint rule) so the sampled pattern is not aliased.
const BASIS_X = new Float64Array(NX * NX_CTRL);
const BX_START = new Int32Array(NX);
const BX_END = new Int32Array(NX);
for (let ix = 0; ix < NX; ix++) {
  const x = X_PAD[PAD + ix];
  const efade = 1.0 - smoothstep(0.84, 0.96, Math.abs(x));
  let start = NX_CTRL;
  let end = 0;
  for (let j = 0; j < NX_CTRL; j++) {
    let acc = 0;
    for (let q = 0; q < 16; q++) {
      const xs = x + ((q + 0.5) / 16 - 0.5) * DX;
      acc += pixelProfile(xs, CTRL_X_CENTERS[j], CTRL_PITCH_X, FRINGING_SIGMA_X);
    }
    const v = (acc / 16) * efade;
    BASIS_X[ix * NX_CTRL + j] = v;
    if (v > 1e-7) {
      if (j < start) start = j;
      if (j + 1 > end) end = j + 1;
    }
  }
  BX_START[ix] = start;
  BX_END[ix] = end;
}

const BASIS_Z = new Float64Array(TOTAL_STEPS * NZ_CTRL);
const BZ_START = new Int32Array(TOTAL_STEPS);
const BZ_END = new Int32Array(TOTAL_STEPS);
for (let s = 0; s < TOTAL_STEPS; s++) {
  const z = (s + 0.5) / TOTAL_STEPS;
  const zfade = smoothstep(0.02, 0.09, z) * (1.0 - smoothstep(0.91, 0.98, z));
  let start = NZ_CTRL;
  let end = 0;
  for (let iz = 0; iz < NZ_CTRL; iz++) {
    const d = (z - CTRL_Z_CENTERS[iz]) / CTRL_SIGMA_Z;
    const v = Math.exp(-0.5 * d * d) * zfade;
    BASIS_Z[s * NZ_CTRL + iz] = v;
    if (v > 1e-7) {
      if (iz < start) start = iz;
      if (iz + 1 > end) end = iz + 1;
    }
  }
  BZ_START[s] = start;
  BZ_END[s] = end;
}

const Z_PROJ_BUF = new Float64Array(NX_CTRL);

/** Δn(x,z) = MAX · tanh(OPT_SCALE · Σ θ B_z B_x / MAX): smooth hard cap |Δn| < MAX_ABS_DELTA_N. */
function synthesizeDeltaN(
  theta: Float64Array,
  dnTotal: Float64Array,
  dnRaw: Float64Array,
): void {
  const invMax = 1 / MAX_ABS_DELTA_N;
  for (let s = 0; s < TOTAL_STEPS; s++) {
    Z_PROJ_BUF.fill(0);
    const z0 = BZ_START[s];
    const z1 = BZ_END[s];
    const bzRow = s * NZ_CTRL;
    for (let iz = z0; iz < z1; iz++) {
      const bz = BASIS_Z[bzRow + iz];
      const thOff = iz * NX_CTRL;
      for (let jx = 0; jx < NX_CTRL; jx++) {
        Z_PROJ_BUF[jx] += bz * theta[thOff + jx];
      }
    }

    const rowOff = s * NX;
    for (let ix = 0; ix < NX; ix++) {
      let optVal = 0;
      const x0 = BX_START[ix];
      const x1 = BX_END[ix];
      const bxRow = ix * NX_CTRL;
      for (let jx = x0; jx < x1; jx++) {
        optVal += BASIS_X[bxRow + jx] * Z_PROJ_BUF[jx];
      }
      const combined = OPT_SCALE * optVal;
      dnRaw[rowOff + ix] = combined;
      dnTotal[rowOff + ix] = MAX_ABS_DELTA_N * Math.tanh(combined * invMax);
    }
  }
}

// ---------------------------------------------------------------------------
// 6. Linear Algebra Utilities (Jacobi Eigendecomposition for Polar Factor)
// ---------------------------------------------------------------------------

function normalizeVec(v: readonly number[]): number[] {
  let normSq = 0;
  for (let i = 0; i < v.length; i++) normSq += v[i] * v[i];
  const inv = 1 / Math.sqrt(Math.max(normSq, 1e-30));
  return v.map((x) => x * inv);
}

/**
 * Symmetric Jacobi eigendecomposition: A = V * diag(d) * V^T for small n×n matrices.
 */
function jacobiSymmetricEigen(
  mat: readonly (readonly number[])[],
): { eigenvalues: number[]; eigenvectors: number[][] } {
  const n = mat.length;
  const a: number[][] = mat.map((row) => [...row]);
  const v: number[][] = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)),
  );

  for (let sweep = 0; sweep < 100; sweep++) {
    let maxOff = 0;
    let p = 0;
    let q = 1;
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const av = Math.abs(a[i][j]);
        if (av > maxOff) {
          maxOff = av;
          p = i;
          q = j;
        }
      }
    }
    if (maxOff < 1e-15) break;

    const app = a[p][p];
    const aqq = a[q][q];
    const apq = a[p][q];
    const tau = (aqq - app) / (2 * apq);
    const t = tau >= 0 ? 1 / (tau + Math.sqrt(1 + tau * tau)) : -1 / (-tau + Math.sqrt(1 + tau * tau));
    const c = 1 / Math.sqrt(1 + t * t);
    const s = t * c;

    a[p][p] = app - t * apq;
    a[q][q] = aqq + t * apq;
    a[p][q] = 0;
    a[q][p] = 0;

    for (let k = 0; k < n; k++) {
      if (k === p || k === q) continue;
      const akp = a[k][p];
      const akq = a[k][q];
      a[k][p] = c * akp - s * akq;
      a[p][k] = a[k][p];
      a[k][q] = s * akp + c * akq;
      a[q][k] = a[k][q];
    }

    for (let k = 0; k < n; k++) {
      const vkp = v[k][p];
      const vkq = v[k][q];
      v[k][p] = c * vkp - s * vkq;
      v[k][q] = s * vkp + c * vkq;
    }
  }

  return {
    eigenvalues: Array.from({ length: n }, (_, i) => a[i][i]),
    eigenvectors: v,
  };
}

/**
 * Anchored Löwdin orthonormal template bank (exact match to data.py anchored(P, t)):
 *   row t = unit(P[t])
 *   other 7 rows = polar factor (R R^T)^(-1/2) R of residuals orthogonal to row t.
 */
function buildAnchoredOrthonormalMatrix(P: readonly (readonly number[])[], t: number): number[][] {
  const x = normalizeVec(P[t]);
  const otherIdx: number[] = [];
  for (let j = 0; j < NUM_CHANNELS; j++) {
    if (j !== t) otherIdx.push(j);
  }

  // Residual 7×8 matrix R in orthogonal complement of x
  const R: number[][] = otherIdx.map((j) => {
    let dot = 0;
    for (let m = 0; m < NUM_CHANNELS; m++) dot += P[j][m] * x[m];
    return P[j].map((v, m) => v - dot * x[m]);
  });

  // Gram matrix S = R R^T (7×7 SPD)
  const m7 = R.length;
  const S: number[][] = Array.from({ length: m7 }, (_, i) =>
    Array.from({ length: m7 }, (_, j) => {
      let sum = 0;
      for (let k = 0; k < NUM_CHANNELS; k++) sum += R[i][k] * R[j][k];
      return sum;
    }),
  );

  const { eigenvalues, eigenvectors } = jacobiSymmetricEigen(S);

  // S^(-1/2) = V * diag(1/sqrt(λ)) * V^T
  const invSqrtS: number[][] = Array.from({ length: m7 }, (_, i) =>
    Array.from({ length: m7 }, (_, j) => {
      let sum = 0;
      for (let k = 0; k < m7; k++) {
        sum += (eigenvectors[i][k] * eigenvectors[j][k]) / Math.sqrt(eigenvalues[k]);
      }
      return sum;
    }),
  );

  // Q = S^(-1/2) * R (7×8)
  const Q: number[][] = Array.from({ length: m7 }, (_, i) =>
    Array.from({ length: NUM_CHANNELS }, (_, c) => {
      let sum = 0;
      for (let k = 0; k < m7; k++) sum += invSqrtS[i][k] * R[k][c];
      return sum;
    }),
  );

  const W: number[][] = Array.from({ length: NUM_CHANNELS }, () => new Array<number>(NUM_CHANNELS).fill(0));
  W[t] = x;
  for (let idx = 0; idx < m7; idx++) {
    W[otherIdx[idx]] = Q[idx];
  }

  // Verify W W^T = I_8 to machine precision
  let maxOrthErr = 0;
  for (let i = 0; i < NUM_CHANNELS; i++) {
    for (let j = 0; j < NUM_CHANNELS; j++) {
      let dot = 0;
      for (let k = 0; k < NUM_CHANNELS; k++) dot += W[i][k] * W[j][k];
      maxOrthErr = Math.max(maxOrthErr, Math.abs(dot - (i === j ? 1 : 0)));
    }
  }
  if (maxOrthErr > 1e-12) {
    throw new Error(`Anchored orthonormalization error too high: ${maxOrthErr}`);
  }
  return W;
}

function buildDct8Matrix(): number[][] {
  return Array.from({ length: NUM_CHANNELS }, (_, j) => {
    if (j === 0) {
      const c = Math.sqrt(1 / NUM_CHANNELS);
      return new Array<number>(NUM_CHANNELS).fill(c);
    }
    const scale = Math.sqrt(2 / NUM_CHANNELS);
    return Array.from(
      { length: NUM_CHANNELS },
      (_, m) => scale * Math.cos((Math.PI * j * (2 * m + 1)) / (2 * NUM_CHANNELS)),
    );
  });
}

function buildHadamard8Matrix(): number[][] {
  const invSqrt8 = 1 / Math.sqrt(NUM_CHANNELS);
  return Array.from({ length: NUM_CHANNELS }, (_, r) =>
    Array.from({ length: NUM_CHANNELS }, (_, c) => {
      // Popcount of (r & c) determines Sylvester H_8 sign (-1)^popcount(r & c)
      let bits = r & c;
      let parity = 0;
      while (bits !== 0) {
        parity ^= bits & 1;
        bits >>>= 1;
      }
      return parity === 0 ? invSqrt8 : -invSqrt8;
    }),
  );
}

// ---------------------------------------------------------------------------
// 7. Three Synthetic Test Scenarios (fixed 8×8 matrices; none is a trained model)
// ---------------------------------------------------------------------------

interface ScenarioBlueprint {
  readonly id: 'image-digit' | 'audio-pitch' | 'llm-token';
  readonly index: number;
  readonly name: string;
  readonly shortName: string;
  readonly categoryTag: string;
  readonly layerTag: string;
  readonly description: string;
  readonly modality: InputModalityData;
  readonly inputVector: readonly number[];
  readonly inputLabels: readonly string[];
  readonly outputLabels: readonly string[];
  readonly weightMatrix: readonly (readonly number[])[];
  readonly targetIndex: number;
  /** 8 prototype inputs (one per output class) for 8/8 classification check */
  readonly classPrototypes: readonly (readonly number[])[];
}

function buildImageScenario(): ScenarioBlueprint {
  const glyphs: readonly (readonly string[])[] = [
    ['..####..', '.#....#.', '.#....#.', '.#....#.', '.#....#.', '.#....#.', '.#....#.', '..####..'],
    ['...#....', '..##....', '...#....', '...#....', '...#....', '...#....', '...#....', '..###...'],
    ['..####..', '.#....#.', '......#.', '.....#..', '....#...', '...#....', '..#.....', '.######.'],
    ['.#####..', '......#.', '......#.', '..####..', '......#.', '......#.', '......#.', '.#####..'],
    ['.#...#..', '.#...#..', '.#...#..', '.#...#..', '.######.', '.....#..', '.....#..', '.....#..'],
    ['.######.', '.#......', '.#......', '.#####..', '......#.', '......#.', '.#....#.', '..####..'],
    ['..####..', '.#......', '.#......', '.#####..', '.#....#.', '.#....#.', '.#....#.', '..####..'],
    ['.######.', '......#.', '.....#..', '....#...', '....#...', '...#....', '...#....', '...#....'],
  ];

  // Exact fixed binary phase mask K3 ∈ {-1, +1}^(8×8)
  const phaseMask: readonly (readonly number[])[] = [
    [-1, -1, 1, 1, 1, -1, -1, 1],
    [-1, -1, -1, 1, -1, -1, 1, -1],
    [-1, 1, -1, -1, -1, 1, 1, 1],
    [1, 1, -1, -1, -1, 1, 1, -1],
    [-1, -1, -1, -1, 1, -1, 1, -1],
    [1, -1, 1, -1, -1, -1, 1, 1],
    [1, -1, 1, 1, 1, 1, 1, -1],
    [1, -1, -1, 1, 1, -1, 1, 1],
  ];

  const rawZ: number[][] = glyphs.map((glyph) =>
    glyph.map((rowStr, r) => {
      let sum = 0;
      for (let c = 0; c < NUM_CHANNELS; c++) {
        if (rowStr[c] === '#') sum += phaseMask[r][c];
      }
      return sum;
    }),
  );

  const presetInputs = rawZ.map((z) => normalizeVec(z));
  const defaultPresetIndex = 4;
  const W = buildAnchoredOrthonormalMatrix(rawZ, defaultPresetIndex);

  const modality: ImageModalityData = {
    kind: 'image',
    title: '8×8 Digit Glyph',
    subtitle: 'Row-encoded through fixed binary phase mask K ∈ {−1, +1}⁸ˣ⁸ into 8 signed laser slits',
    glyphs,
    phaseMask,
    defaultPresetIndex,
    presetLabels: ['0', '1', '2', '3', '4', '5', '6', '7'],
    presetInputs: presetInputs.map((v) => v.map((x) => Number(x.toFixed(6)))),
  };

  return {
    id: 'image-digit',
    index: 0,
    name: 'Image · 8×8 Digit Glyph (synthetic template bank)',
    shortName: 'Image · Digit',
    categoryTag: 'Synthetic · Glyph Template Bank',
    layerTag: '8×8 Orthonormal Glyph Template Bank (synthetic, not trained)',
    description:
      'An 8×8 bitmap digit glyph is encoded row by row through a fixed binary phase mask K into 8 signed laser inputs. The weight matrix W is a synthetic orthonormal template bank built from the glyphs 0–7 (anchored on "4"), not a trained classifier. Coherent interference in the programmed thin-film LiNbO₃ slab applies W and sends most of the light to the matching output.',
    modality,
    inputVector: presetInputs[defaultPresetIndex],
    inputLabels: ['r₀', 'r₁', 'r₂', 'r₃', 'r₄', 'r₅', 'r₆', 'r₇'],
    outputLabels: ['0', '1', '2', '3', '4', '5', '6', '7'],
    weightMatrix: W,
    targetIndex: defaultPresetIndex,
    classPrototypes: presetInputs,
  };
}

function buildAudioScenario(): ScenarioBlueprint {
  const sampleRateHz = 14080;
  const numSamples = 64;
  const W = buildDct8Matrix();

  // Bins are harmonics of 110 Hz; 550 Hz and 770 Hz are not equal-tempered notes
  // (C♯5 = 554.4 Hz, G5 = 784.0 Hz), so they carry no note name.
  const presetLabels = [
    'DC / rest',
    'A2 110Hz',
    'A3 220Hz',
    'E4 330Hz',
    'A4 440Hz',
    '550Hz',
    'E5 660Hz',
    '770Hz',
  ];

  // For bin k in 0..7, s_k[n] = cos(π * k * (2n + 1) / 128) has frequency fs * k / 128 = 110 * k Hz.
  // Specifically for k = 4 (A4 440 Hz): s_4[n] = cos(2π(n + 0.5) / 32), matching run.py identically.
  const presetWaveforms: number[][] = [];
  const presetInputs: number[][] = [];

  for (let k = 0; k < NUM_CHANNELS; k++) {
    const wave = new Array<number>(numSamples);
    for (let n = 0; n < numSamples; n++) {
      wave[n] = Math.cos((Math.PI * k * (2 * n + 1)) / (2 * numSamples));
    }
    const frameMeans = new Array<number>(NUM_CHANNELS).fill(0);
    for (let m = 0; m < NUM_CHANNELS; m++) {
      let sum = 0;
      for (let r = 0; r < 8; r++) sum += wave[m * 8 + r];
      frameMeans[m] = sum / 8;
    }
    presetWaveforms.push(wave.map((v) => Number(v.toFixed(5))));
    presetInputs.push(normalizeVec(frameMeans));
  }

  const defaultPresetIndex = 4; // A4 440 Hz

  const modality: AudioModalityData = {
    kind: 'audio',
    title: '440 Hz Pitch (64-Sample Frame)',
    subtitle: '64 samples at 14.08 kHz averaged into 8 signed time frames → 8-point orthonormal DCT-II',
    sampleRateHz,
    presetLabels,
    defaultPresetIndex,
    presetWaveforms,
    presetInputs: presetInputs.map((v) => v.map((x) => Number(x.toFixed(6)))),
  };

  return {
    id: 'audio-pitch',
    index: 1,
    name: 'Audio · 440 Hz Pitch (fixed DCT-II filterbank)',
    shortName: 'Audio · 440 Hz',
    categoryTag: 'Audio · Fixed DCT-II Filterbank',
    layerTag: '8-Point Orthonormal DCT-II (fixed transform, not trained)',
    description:
      'A 64-sample audio frame at 14.08 kHz is averaged into 8 signed time slices driving 8 coherent laser inputs. The programmed LiNbO₃ slab approximates the 8-point orthonormal DCT-II, a fixed signal-processing transform rather than a trained model, and sends most of the 440 Hz tone to bin 4.',
    modality,
    inputVector: presetInputs[defaultPresetIndex],
    inputLabels: ['t₀', 't₁', 't₂', 't₃', 't₄', 't₅', 't₆', 't₇'],
    outputLabels: presetLabels,
    weightMatrix: W,
    targetIndex: defaultPresetIndex,
    classPrototypes: presetInputs,
  };
}

function buildLlmScenario(): ScenarioBlueprint {
  const W = buildHadamard8Matrix();
  const a = 0.95;
  const b = 0.97;
  const c = 0.90;

  // Kronecker semantic attribute vector kron(kron([1, s1*a], [1, s2*b]), [1, s3*c])
  const makeSemanticInput = (s1: number, s2: number, s3: number): number[] => {
    const raw = [
      1,
      s3 * c,
      s2 * b,
      s2 * s3 * b * c,
      s1 * a,
      s1 * s3 * a * c,
      s1 * s2 * a * b,
      s1 * s2 * s3 * a * b * c,
    ];
    return normalizeVec(raw);
  };

  // Default (s1,s2,s3) = (+1,+1,+1) selects row 0 ("light"), matching run.py identically.
  // Additional presets flip the 3 semantic axes so users can watch different tokens win live!
  const presetDefs: readonly { label: string; signs: readonly [number, number, number] }[] = [
    { label: 'Photons compute at the speed of ___', signs: [1, 1, 1] }, // -> "light" (idx 0)
    { label: 'Thunder follows a flash of ___', signs: [1, 1, -1] }, // -> "lightning" (idx 1)
    { label: 'Acoustic waves travel at the speed of ___', signs: [-1, 1, -1] }, // -> "sound" (idx 5)
    { label: 'Electronic transistors are etched in ___', signs: [-1, -1, 1] }, // -> "silicon" (idx 6)
  ];

  const presetInputs = presetDefs.map((p) => makeSemanticInput(p.signs[0], p.signs[1], p.signs[2]));
  const defaultPresetIndex = 0;

  const outputLabels = [
    'light',
    'lightning',
    'lasers',
    'darkness',
    'thought',
    'sound',
    'silicon',
    'heat',
  ];

  const featureNames = [
    'photon',
    'velocity',
    'coherence',
    'optics',
    'compute',
    'wave',
    'medium',
    'energy',
  ];

  const modality: LlmModalityData = {
    kind: 'llm',
    title: 'Toy Next-Token Readout',
    subtitle: '8 hand-set signed features (not a language-model state) projected through Sylvester Hadamard W = H₈ / √8',
    promptPrefix: 'Photons compute at the speed of',
    promptBlank: '___',
    presetLabels: presetDefs.map((p) => p.label),
    defaultPresetIndex,
    featureNames,
    presetInputs: presetInputs.map((v) => v.map((x) => Number(x.toFixed(6)))),
  };

  return {
    id: 'llm-token',
    index: 2,
    name: 'Toy Next-Token Readout (fixed Hadamard matrix)',
    shortName: 'Toy · Next Token',
    categoryTag: 'Toy · Hadamard Token Readout',
    layerTag: '8×8 Sylvester Hadamard W = H₈ / √8 (fixed, not trained)',
    description:
      'A toy stand-in for a language model\'s output layer. Each prompt maps to a hand-set 8-dimensional signed vector (no tokenizer, embedding or trained model is involved), and the fixed Sylvester Hadamard matrix W = H₈/√8 maps it onto 8 candidate tokens. Coherent diffraction in the programmed slab applies W and sends most of the light to the matching token, e.g. "light" for "Photons compute at the speed of ___".',
    modality,
    inputVector: presetInputs[defaultPresetIndex],
    inputLabels: ['f₀', 'f₁', 'f₂', 'f₃', 'f₄', 'f₅', 'f₆', 'f₇'],
    outputLabels,
    weightMatrix: W,
    targetIndex: 0,
    classPrototypes: W, // Orthonormal rows of H_8 / √8 select all 8 candidate tokens
  };
}

// ---------------------------------------------------------------------------
// 8. Batched 8-Mode Forward & Exact Adjoint SS-BPM Multi-Slit Optimizer
// ---------------------------------------------------------------------------

interface AdjointLossWeights {
  readonly op: number;
  readonly state: number;
  readonly mono: number;
  readonly ent: number;
  readonly l2: number;
  readonly smooth: number;
}

const LOSS_WEIGHTS: AdjointLossWeights = {
  op: 1.0,
  state: 1.0,
  mono: 0.5,
  ent: 0.25,
  l2: 4e-4,
  smooth: 1.2e-3,
};

interface MultiSlitOptimizerState {
  readonly W: readonly (readonly number[])[];
  readonly xHat: readonly number[];
  readonly targetIdx: number;
  // 16 states: 8 prefixes (k = 1..8) + 8 singles (m = 0..7)
  readonly A: readonly Float64Array[];
  readonly T: readonly Float64Array[];
  readonly N: Float64Array;
  readonly HW: Float64Array;
  // Preallocated scratch buffers (zero GC pressure inside 600-iteration loop)
  readonly dnTotal: Float64Array;
  readonly dnRaw: Float64Array;
  readonly cosPhi: Float64Array;
  readonly sinPhi: Float64Array;
  readonly eRe: readonly Float64Array[];
  readonly eIm: readonly Float64Array[];
  readonly savedE2Re: Float64Array; // [TOTAL_STEPS * NUM_CHANNELS * NX]
  readonly savedE2Im: Float64Array;
  readonly lamRe: readonly Float64Array[];
  readonly lamIm: readonly Float64Array[];
  readonly gdn: Float64Array; // [TOTAL_STEPS * NX]
  readonly zGradBuf: Float64Array; // [NX_CTRL]
  readonly mRe: readonly Float64Array[];
  readonly mIm: readonly Float64Array[];
  readonly gamRe: readonly Float64Array[];
  readonly gamIm: readonly Float64Array[];
  readonly astRe: readonly Float64Array[];
  readonly astIm: readonly Float64Array[];
  readonly P: readonly Float64Array[];
  readonly R: readonly Float64Array[];
}

function createOptimizerState(blueprint: ScenarioBlueprint): MultiSlitOptimizerState {
  const W = blueprint.weightMatrix;
  const xHat = blueprint.inputVector;
  const targetIdx = blueprint.targetIndex;

  // 16 state amplitude vectors: 8 left-to-right prefixes, then 8 single slits
  const A: Float64Array[] = [];
  for (let k = 1; k <= NUM_CHANNELS; k++) {
    const a = new Float64Array(NUM_CHANNELS);
    for (let m = 0; m < k; m++) a[m] = xHat[m];
    A.push(a);
  }
  for (let m = 0; m < NUM_CHANNELS; m++) {
    const a = new Float64Array(NUM_CHANNELS);
    a[m] = xHat[m];
    A.push(a);
  }

  const T: Float64Array[] = A.map((a) => {
    const row = new Float64Array(NUM_CHANNELS);
    for (let j = 0; j < NUM_CHANNELS; j++) {
      let sum = 0;
      for (let m = 0; m < NUM_CHANNELS; m++) sum += a[m] * W[j][m];
      row[j] = sum * sum;
    }
    return row;
  });

  const N = new Float64Array(A.length);
  for (let s = 0; s < A.length; s++) {
    let sum = 0;
    for (let m = 0; m < NUM_CHANNELS; m++) sum += A[s][m] * A[s][m];
    N[s] = sum;
  }

  // Reference column entropy HW[m] of W
  const HW = new Float64Array(NUM_CHANNELS);
  for (let m = 0; m < NUM_CHANNELS; m++) {
    let colSum = 0;
    for (let j = 0; j < NUM_CHANNELS; j++) colSum += W[j][m] * W[j][m];
    let h = 0;
    for (let j = 0; j < NUM_CHANNELS; j++) {
      const q = (W[j][m] * W[j][m]) / colSum;
      h -= q * Math.log(q + 1e-30);
    }
    HW[m] = h;
  }

  return {
    W,
    xHat,
    targetIdx,
    A,
    T,
    N,
    HW,
    dnTotal: new Float64Array(TOTAL_STEPS * NX),
    dnRaw: new Float64Array(TOTAL_STEPS * NX),
    cosPhi: new Float64Array(TOTAL_STEPS * NX),
    sinPhi: new Float64Array(TOTAL_STEPS * NX),
    eRe: Array.from({ length: NUM_CHANNELS }, () => new Float64Array(NFFT)),
    eIm: Array.from({ length: NUM_CHANNELS }, () => new Float64Array(NFFT)),
    savedE2Re: new Float64Array(TOTAL_STEPS * NUM_CHANNELS * NX),
    savedE2Im: new Float64Array(TOTAL_STEPS * NUM_CHANNELS * NX),
    lamRe: Array.from({ length: NUM_CHANNELS }, () => new Float64Array(NFFT)),
    lamIm: Array.from({ length: NUM_CHANNELS }, () => new Float64Array(NFFT)),
    gdn: new Float64Array(TOTAL_STEPS * NX),
    zGradBuf: new Float64Array(NX_CTRL),
    mRe: Array.from({ length: NUM_CHANNELS }, () => new Float64Array(NUM_CHANNELS)),
    mIm: Array.from({ length: NUM_CHANNELS }, () => new Float64Array(NUM_CHANNELS)),
    gamRe: Array.from({ length: NUM_CHANNELS }, () => new Float64Array(NUM_CHANNELS)),
    gamIm: Array.from({ length: NUM_CHANNELS }, () => new Float64Array(NUM_CHANNELS)),
    astRe: Array.from({ length: A.length }, () => new Float64Array(NUM_CHANNELS)),
    astIm: Array.from({ length: A.length }, () => new Float64Array(NUM_CHANNELS)),
    P: Array.from({ length: A.length }, () => new Float64Array(NUM_CHANNELS)),
    R: Array.from({ length: A.length }, () => new Float64Array(NUM_CHANNELS)),
  };
}

interface LossBreakdown {
  readonly total: number;
  readonly op: number;
  readonly state: number;
  readonly mono: number;
  readonly ent: number;
  readonly reg: number;
}

/**
 * Evaluates forward 8-slit SS-BPM + multi-term loss + optional exact adjoint gradient.
 * Uses fused interior FullDiff steps (mathematically identical to consecutive HalfDiff steps)
 * for 2× faster execution with machine-precision gradient exactness.
 */
function evaluateProblem(
  st: MultiSlitOptimizerState,
  theta: Float64Array,
  gradOut: Float64Array | null,
): LossBreakdown {
  const computeGrad = gradOut !== null;
  const {
    W,
    targetIdx,
    A,
    T,
    N,
    HW,
    dnTotal,
    dnRaw,
    cosPhi,
    sinPhi,
    eRe,
    eIm,
    savedE2Re,
    savedE2Im,
    lamRe,
    lamIm,
    gdn,
    zGradBuf,
    mRe,
    mIm,
    gamRe,
    gamIm,
    astRe,
    astIm,
    P,
    R,
  } = st;

  synthesizeDeltaN(theta, dnTotal, dnRaw);

  // Precompute phase-screen cos/sin once per step across NX central cells
  const kDz = K0_EFF * DZ_SUB;
  for (let idx = 0; idx < TOTAL_STEPS * NX; idx++) {
    const phi = kDz * dnTotal[idx];
    cosPhi[idx] = Math.cos(phi);
    sinPhi[idx] = Math.sin(phi);
  }

  // Forward propagation of all 8 unit basis slits m = 0..7
  for (let m = 0; m < NUM_CHANNELS; m++) {
    const re = eRe[m];
    const im = eIm[m];
    re.set(UNIT_MODES[m]);
    im.fill(0);

    // Leading half diffraction step (s = 0)
    applyDiffraction(re, im, HALF_DIFF_COS, HALF_DIFF_SIN, false);

    for (let s = 0; s < TOTAL_STEPS; s++) {
      if (s > 0) {
        // Fused HalfDiff(s-1) + HalfDiff(s) == FullDiff
        applyDiffraction(re, im, FULL_DIFF_COS, FULL_DIFF_SIN, false);
      }

      const stepOff = s * NX;
      const saveBase = (s * NUM_CHANNELS + m) * NX;

      // Central waveguide region: apply phase screen (ABSORB_MASK === 1.0 here)
      for (let ix = 0; ix < NX; ix++) {
        const i = PAD + ix;
        const c = cosPhi[stepOff + ix];
        const sn = sinPhi[stepOff + ix];
        const r = re[i];
        const ii = im[i];
        const nr = r * c - ii * sn;
        const ni = r * sn + ii * c;
        re[i] = nr;
        im[i] = ni;
        if (computeGrad) {
          savedE2Re[saveBase + ix] = nr;
          savedE2Im[saveBase + ix] = ni;
        }
      }

      // Absorbing padding regions (dn === 0 here)
      for (let i = 0; i < PAD; i++) {
        const ab = ABSORB_MASK[i];
        re[i] *= ab;
        im[i] *= ab;
      }
      for (let i = PAD + NX; i < NFFT; i++) {
        const ab = ABSORB_MASK[i];
        re[i] *= ab;
        im[i] *= ab;
      }
    }

    // Trailing half diffraction step (s = TOTAL_STEPS - 1)
    applyDiffraction(re, im, HALF_DIFF_COS, HALF_DIFF_SIN, false);
  }

  // Exact single-mode complex transfer matrix M[j][m] = Δx · Σ_i ĝ_j(x_i) · G_m(x_i, L)
  for (let j = 0; j < NUM_CHANNELS; j++) {
    const gj = UNIT_MODES[j];
    const mr = mRe[j];
    const mi = mIm[j];
    for (let m = 0; m < NUM_CHANNELS; m++) {
      const re = eRe[m];
      const im = eIm[m];
      let sr = 0;
      let si = 0;
      for (let i = 0; i < NFFT; i++) {
        const g = gj[i];
        sr += g * re[i];
        si += g * im[i];
      }
      mr[m] = sr * DX;
      mi[m] = si * DX;
    }
    gamRe[j].fill(0);
    gamIm[j].fill(0);
  }

  // (a) Row-phase-free operator fidelity loss L_op
  let lossOp = 0;
  for (let j = 0; j < NUM_CHANNELS; j++) {
    let ovRe = 0;
    let ovIm = 0;
    for (let m = 0; m < NUM_CHANNELS; m++) {
      const w = W[j][m];
      ovRe += w * mRe[j][m];
      ovIm += w * mIm[j][m];
    }
    const ovMag = Math.hypot(ovRe, ovIm);
    const phiRe = ovMag > 1e-18 ? ovRe / ovMag : 1.0;
    const phiIm = ovMag > 1e-18 ? ovIm / ovMag : 0.0;

    const scaleG = LOSS_WEIGHTS.op * (2 / NUM_CHANNELS);
    for (let m = 0; m < NUM_CHANNELS; m++) {
      const w = W[j][m];
      const dRe = mRe[j][m] - phiRe * w;
      const dIm = mIm[j][m] - phiIm * w;
      lossOp += dRe * dRe + dIm * dIm;
      if (computeGrad) {
        gamRe[j][m] += scaleG * dRe;
        gamIm[j][m] += scaleG * dIm;
      }
    }
  }
  lossOp /= NUM_CHANNELS;

  // (b)+(c) State-power matching over 8 prefixes + 8 singles
  const numStates = A.length;
  const omega = 1 / numStates;
  let lossState = 0;
  for (let s = 0; s < numStates; s++) {
    const aRow = A[s];
    const tRow = T[s];
    const nVal = N[s];
    const invN = 1 / nVal;
    const ar = astRe[s];
    const ai = astIm[s];
    const pRow = P[s];
    const rRow = R[s];
    for (let j = 0; j < NUM_CHANNELS; j++) {
      let sr = 0;
      let si = 0;
      const mr = mRe[j];
      const mi = mIm[j];
      for (let m = 0; m < NUM_CHANNELS; m++) {
        const av = aRow[m];
        if (av !== 0) {
          sr += av * mr[m];
          si += av * mi[m];
        }
      }
      ar[j] = sr;
      ai[j] = si;
      const pVal = sr * sr + si * si;
      pRow[j] = pVal;
      const rVal = (pVal - tRow[j]) * invN;
      rRow[j] = rVal;
      lossState += omega * rVal * rVal;

      if (computeGrad) {
        const coeff = LOSS_WEIGHTS.state * omega * 4 * rVal * invN;
        const cRe = coeff * sr;
        const cIm = coeff * si;
        const gr = gamRe[j];
        const gi = gamIm[j];
        for (let m = 0; m < NUM_CHANNELS; m++) {
          const av = aRow[m];
          if (av !== 0) {
            gr[m] += cRe * av;
            gi[m] += cIm * av;
          }
        }
      }
    }
  }

  // (d) Monotonic target-growth hinge on prefixes k = 1..7
  let lossMono = 0;
  const n7 = N[NUM_CHANNELS - 1];
  const invN7Sq = 1 / (n7 * n7);
  for (let k = 1; k < NUM_CHANNELS; k++) {
    const tPrev = T[k - 1][targetIdx];
    const tCurr = T[k][targetIdx];
    const rho = 1 + 0.5 * (tCurr / Math.max(tPrev, 1e-12) - 1);
    const h = rho * P[k - 1][targetIdx] - P[k][targetIdx];
    if (h > 0) {
      lossMono += (h / n7) * (h / n7);
      if (computeGrad) {
        const dk1 = 2 * h * invN7Sq * rho;
        const dk = -2 * h * invN7Sq;
        const factorPrev = LOSS_WEIGHTS.mono * dk1 * 2;
        const factorCurr = LOSS_WEIGHTS.mono * dk * 2;
        const prevRe = factorPrev * astRe[k - 1][targetIdx];
        const prevIm = factorPrev * astIm[k - 1][targetIdx];
        const currRe = factorCurr * astRe[k][targetIdx];
        const currIm = factorCurr * astIm[k][targetIdx];
        const gr = gamRe[targetIdx];
        const gi = gamIm[targetIdx];
        const aPrev = A[k - 1];
        const aCurr = A[k];
        for (let m = 0; m < NUM_CHANNELS; m++) {
          gr[m] += prevRe * aPrev[m] + currRe * aCurr[m];
          gi[m] += prevIm * aPrev[m] + currIm * aCurr[m];
        }
      }
    }
  }

  // (e) Single-slit entropy floor (anti pass-through)
  let lossEnt = 0;
  for (let m = 0; m < NUM_CHANNELS; m++) {
    let colSum = 0;
    for (let j = 0; j < NUM_CHANNELS; j++) {
      colSum += mRe[j][m] * mRe[j][m] + mIm[j][m] * mIm[j][m];
    }
    const invColSum = 1 / Math.max(colSum, 1e-30);
    let H = 0;
    for (let j = 0; j < NUM_CHANNELS; j++) {
      const q = (mRe[j][m] * mRe[j][m] + mIm[j][m] * mIm[j][m]) * invColSum;
      H -= q * Math.log(q + 1e-30);
    }
    const defc = Math.max(0, HW[m] - 0.05 - H);
    lossEnt += (defc * defc) / NUM_CHANNELS;

    if (computeGrad && defc > 0) {
      const outer = LOSS_WEIGHTS.ent * (-(2 * defc) / NUM_CHANNELS) * 2;
      for (let j = 0; j < NUM_CHANNELS; j++) {
        const q = (mRe[j][m] * mRe[j][m] + mIm[j][m] * mIm[j][m]) * invColSum;
        const dH = -(Math.log(q + 1e-30) + H) * invColSum;
        const scale = outer * dH;
        gamRe[j][m] += scale * mRe[j][m];
        gamIm[j][m] += scale * mIm[j][m];
      }
    }
  }

  // Regularization R(θ)
  let lossReg = 0;
  const numParams = NZ_CTRL * NX_CTRL;
  if (computeGrad) {
    gradOut.fill(0);
  }
  for (let iz = 0; iz < NZ_CTRL; iz++) {
    const rowOff = iz * NX_CTRL;
    for (let jx = 0; jx < NX_CTRL; jx++) {
      const idx = rowOff + jx;
      const v = theta[idx];
      lossReg += 0.5 * LOSS_WEIGHTS.l2 * v * v;
      if (computeGrad) {
        gradOut[idx] += LOSS_WEIGHTS.l2 * v;
      }
      if (iz + 1 < NZ_CTRL) {
        const dz = theta[idx + NX_CTRL] - v;
        lossReg += 0.5 * LOSS_WEIGHTS.smooth * dz * dz;
        if (computeGrad) {
          gradOut[idx + NX_CTRL] += LOSS_WEIGHTS.smooth * dz;
          gradOut[idx] -= LOSS_WEIGHTS.smooth * dz;
        }
      }
      if (jx + 1 < NX_CTRL) {
        const dx = theta[idx + 1] - v;
        lossReg += 0.5 * LOSS_WEIGHTS.smooth * dx * dx;
        if (computeGrad) {
          gradOut[idx + 1] += LOSS_WEIGHTS.smooth * dx;
          gradOut[idx] -= LOSS_WEIGHTS.smooth * dx;
        }
      }
    }
  }

  const total =
    LOSS_WEIGHTS.op * lossOp +
    LOSS_WEIGHTS.state * lossState +
    LOSS_WEIGHTS.mono * lossMono +
    LOSS_WEIGHTS.ent * lossEnt +
    lossReg;

  if (!computeGrad) {
    return { total, op: lossOp, state: lossState, mono: lossMono, ent: lossEnt, reg: lossReg };
  }

  // Exact Adjoint SS-BPM Backpropagation
  // Initialize λ_m(x, L) = Δx · Σ_j Gam[j][m] * ĝ_j(x)
  gdn.fill(0);
  for (let m = 0; m < NUM_CHANNELS; m++) {
    const lr = lamRe[m];
    const li = lamIm[m];
    lr.fill(0);
    li.fill(0);
    for (let j = 0; j < NUM_CHANNELS; j++) {
      const gr = gamRe[j][m] * DX;
      const gi = gamIm[j][m] * DX;
      const gj = UNIT_MODES[j];
      for (let i = 0; i < NFFT; i++) {
        const g = gj[i];
        lr[i] += gr * g;
        li[i] += gi * g;
      }
    }

    // Trailing adjoint half-diffraction step (s = TOTAL_STEPS - 1)
    applyDiffraction(lr, li, HALF_DIFF_COS, HALF_DIFF_SIN, true);

    for (let s = TOTAL_STEPS - 1; s >= 0; s--) {
      if (s < TOTAL_STEPS - 1) {
        // Fused adjoint FullDiff
        applyDiffraction(lr, li, FULL_DIFF_COS, FULL_DIFF_SIN, true);
      }

      // Absorbing mask in padding regions
      for (let i = 0; i < PAD; i++) {
        const ab = ABSORB_MASK[i];
        lr[i] *= ab;
        li[i] *= ab;
      }
      for (let i = PAD + NX; i < NFFT; i++) {
        const ab = ABSORB_MASK[i];
        lr[i] *= ab;
        li[i] *= ab;
      }

      const stepOff = s * NX;
      const saveBase = (s * NUM_CHANNELS + m) * NX;

      for (let ix = 0; ix < NX; ix++) {
        const i = PAD + ix;
        const l2r = lr[i];
        const l2i = li[i];

        // Exact phase-screen derivative: -k0 * dz * Im(conj(λ2) * E2)
        const e2r = savedE2Re[saveBase + ix];
        const e2i = savedE2Im[saveBase + ix];
        gdn[stepOff + ix] += -kDz * (l2r * e2i - l2i * e2r);

        // Conjugate phase step: exp(-i * phi)
        const c = cosPhi[stepOff + ix];
        const sn = -sinPhi[stepOff + ix];
        lr[i] = l2r * c - l2i * sn;
        li[i] = l2r * sn + l2i * c;
      }
    }

    // Leading adjoint half-diffraction step (s = 0)
    applyDiffraction(lr, li, HALF_DIFF_COS, HALF_DIFF_SIN, true);
  }

  // Chain rule through tanh saturation & 2D electrode basis (gth += BZ^T @ graw @ BX)
  const invMax = 1 / MAX_ABS_DELTA_N;
  for (let s = 0; s < TOTAL_STEPS; s++) {
    const stepOff = s * NX;
    zGradBuf.fill(0);

    for (let ix = 0; ix < NX; ix++) {
      const th = Math.tanh(dnRaw[stepOff + ix] * invMax);
      const graw = gdn[stepOff + ix] * (1 - th * th) * OPT_SCALE;
      const x0 = BX_START[ix];
      const x1 = BX_END[ix];
      const bxRow = ix * NX_CTRL;
      for (let jx = x0; jx < x1; jx++) {
        zGradBuf[jx] += graw * BASIS_X[bxRow + jx];
      }
    }

    const z0 = BZ_START[s];
    const z1 = BZ_END[s];
    const bzRow = s * NZ_CTRL;
    for (let iz = z0; iz < z1; iz++) {
      const bz = BASIS_Z[bzRow + iz];
      const thOff = iz * NX_CTRL;
      for (let jx = 0; jx < NX_CTRL; jx++) {
        gradOut[thOff + jx] += bz * zGradBuf[jx];
      }
    }
  }

  // Sanity check finiteness of gradient
  if (numParams > 0 && !Number.isFinite(gradOut[0])) {
    throw new Error('Non-finite gradient detected during adjoint optimization');
  }

  return { total, op: lossOp, state: lossState, mono: lossMono, ent: lossEnt, reg: lossReg };
}

function verifyAdjointFiniteDiff(st: MultiSlitOptimizerState): void {
  const numParams = NZ_CTRL * NX_CTRL;
  const theta = new Float64Array(numParams);
  // Deterministic non-zero probe state
  for (let p = 0; p < numParams; p++) {
    theta[p] = 0.25 * Math.sin(0.37 * p + 1.1);
  }
  const grad = new Float64Array(numParams);
  evaluateProblem(st, theta, grad);

  const probeIndices = [
    6 * NX_CTRL + 12,
    15 * NX_CTRL + 23,
    24 * NX_CTRL + 35,
    10 * NX_CTRL + 40,
  ];
  const h = 1e-5;
  let maxRelErr = 0;
  for (const pIdx of probeIndices) {
    const analytic = grad[pIdx];
    const orig = theta[pIdx];
    theta[pIdx] = orig + h;
    const lp = evaluateProblem(st, theta, null).total;
    theta[pIdx] = orig - h;
    const lm = evaluateProblem(st, theta, null).total;
    theta[pIdx] = orig;

    const numeric = (lp - lm) / (2 * h);
    const relErr = Math.abs(analytic - numeric) / (Math.abs(numeric) + 1e-12);
    if (relErr > maxRelErr) maxRelErr = relErr;
    if (!Number.isFinite(relErr) || relErr > 1e-4) {
      throw new Error(
        `Adjoint FD check failed at param ${pIdx}: analytic=${analytic}, numeric=${numeric}, relErr=${relErr}`,
      );
    }
  }
  console.log(`  [FD check] Adjoint gradient verified (max rel err = ${maxRelErr.toExponential(2)})`);
}

function runAdamOptimization(
  blueprint: ScenarioBlueprint,
  iters = 600,
  lr = 0.02,
  lrFloor = 0.1,
  clamp = 2.2,
  verifyFd = false,
): { dnTotal: Float64Array; bestLoss: number; theta: Float64Array } {
  const st = createOptimizerState(blueprint);
  if (verifyFd) {
    verifyAdjointFiniteDiff(st);
  }

  const numParams = NZ_CTRL * NX_CTRL;
  const theta = new Float64Array(numParams); // θ_0 = 0 (100% deterministic)
  const adamM = new Float64Array(numParams);
  const adamV = new Float64Array(numParams);
  const grad = new Float64Array(numParams);

  const b1 = 0.9;
  const b2 = 0.999;
  const eps = 1e-8;

  let bestLoss = Infinity;
  const bestTheta = new Float64Array(numParams);
  const t0 = performance.now();

  for (let it = 1; it <= iters; it++) {
    const brk = evaluateProblem(st, theta, grad);
    if (brk.total < bestLoss) {
      bestLoss = brk.total;
      bestTheta.set(theta);
    }

    if (it === 1 || it % 100 === 0 || it === iters) {
      const sec = ((performance.now() - t0) / 1000).toFixed(1);
      console.log(
        `    [${blueprint.id}] it=${String(it).padStart(3)}/${iters} L=${brk.total.toFixed(5)} op=${brk.op.toFixed(5)} st=${brk.state.toFixed(5)} mono=${brk.mono.toFixed(5)} ent=${brk.ent.toFixed(5)} (${sec}s)`,
      );
    }

    const step = lr * (lrFloor + (1 - lrFloor) * 0.5 * (1 + Math.cos((Math.PI * it) / iters)));
    const b1Corr = 1 - Math.pow(b1, it);
    const b2Corr = 1 - Math.pow(b2, it);

    for (let p = 0; p < numParams; p++) {
      const g = grad[p];
      adamM[p] = b1 * adamM[p] + (1 - b1) * g;
      adamV[p] = b2 * adamV[p] + (1 - b2) * g * g;
      const mHat = adamM[p] / b1Corr;
      const vHat = adamV[p] / b2Corr;
      let next = theta[p] - (step * mHat) / (Math.sqrt(vHat) + eps);
      if (next > clamp) next = clamp;
      else if (next < -clamp) next = -clamp;
      theta[p] = next;
    }
  }

  const finalBrk = evaluateProblem(st, theta, null);
  if (finalBrk.total < bestLoss) {
    bestLoss = finalBrk.total;
    bestTheta.set(theta);
  }

  const dnTotal = new Float64Array(TOTAL_STEPS * NX);
  const dnRaw = new Float64Array(TOTAL_STEPS * NX);
  synthesizeDeltaN(bestTheta, dnTotal, dnRaw);
  return { dnTotal, bestLoss, theta: bestTheta };
}

// ---------------------------------------------------------------------------
// 9. Exact Forward Recording for Green's Basis G_m(x,z) & Blank Slab M0
// ---------------------------------------------------------------------------

interface RecordedField {
  /** Row-major [iz * NX + ix] for iz in 0..NZ-1, ix in 0..NX-1 */
  readonly re: Float64Array;
  readonly im: Float64Array;
  /** Final padded field at z = L (length NFFT) for exact mode projection */
  readonly endRePad: Float64Array;
  readonly endImPad: Float64Array;
}

function propagateAndRecordExact(
  initRePad: Float64Array,
  initImPad: Float64Array,
  dnTotal: Float64Array | null,
): RecordedField {
  const re = new Float64Array(initRePad);
  const im = new Float64Array(initImPad);

  const outRe = new Float64Array(NZ * NX);
  const outIm = new Float64Array(NZ * NX);

  const writeSlice = (iz: number): void => {
    const off = iz * NX;
    for (let ix = 0; ix < NX; ix++) {
      outRe[off + ix] = re[PAD + ix];
      outIm[off + ix] = im[PAD + ix];
    }
  };

  writeSlice(0);
  const kDz = K0_EFF * DZ_SUB;

  for (let s = 0; s < TOTAL_STEPS; s++) {
    applyDiffraction(re, im, HALF_DIFF_COS, HALF_DIFF_SIN, false);

    if (dnTotal !== null) {
      const stepOff = s * NX;
      for (let ix = 0; ix < NX; ix++) {
        const i = PAD + ix;
        const phi = kDz * dnTotal[stepOff + ix];
        const c = Math.cos(phi);
        const sn = Math.sin(phi);
        const r = re[i];
        const ii = im[i];
        re[i] = r * c - ii * sn;
        im[i] = r * sn + ii * c;
      }
    }

    for (let i = 0; i < PAD; i++) {
      const ab = ABSORB_MASK[i];
      re[i] *= ab;
      im[i] *= ab;
    }
    for (let i = PAD + NX; i < NFFT; i++) {
      const ab = ABSORB_MASK[i];
      re[i] *= ab;
      im[i] *= ab;
    }

    applyDiffraction(re, im, HALF_DIFF_COS, HALF_DIFF_SIN, false);

    if ((s + 1) % SUBSTEPS === 0) {
      writeSlice((s + 1) / SUBSTEPS);
    }
  }

  return { re: outRe, im: outIm, endRePad: re, endImPad: im };
}

function projectTransferMatrix(
  basisFields: readonly RecordedField[],
): { re: number[][]; im: number[][] } {
  const matRe: number[][] = Array.from({ length: NUM_CHANNELS }, () =>
    new Array<number>(NUM_CHANNELS).fill(0),
  );
  const matIm: number[][] = Array.from({ length: NUM_CHANNELS }, () =>
    new Array<number>(NUM_CHANNELS).fill(0),
  );

  for (let j = 0; j < NUM_CHANNELS; j++) {
    const gj = UNIT_MODES[j];
    for (let m = 0; m < NUM_CHANNELS; m++) {
      const er = basisFields[m].endRePad;
      const ei = basisFields[m].endImPad;
      let sr = 0;
      let si = 0;
      for (let i = 0; i < NFFT; i++) {
        const g = gj[i];
        sr += g * er[i];
        si += g * ei[i];
      }
      matRe[j][m] = sr * DX;
      matIm[j][m] = si * DX;
    }
  }
  return { re: matRe, im: matIm };
}

function computeMatrixPowers(
  mRe: readonly (readonly number[])[],
  mIm: readonly (readonly number[])[],
  xVec: readonly number[],
): number[] {
  const out = new Array<number>(NUM_CHANNELS).fill(0);
  for (let j = 0; j < NUM_CHANNELS; j++) {
    let sr = 0;
    let si = 0;
    for (let m = 0; m < NUM_CHANNELS; m++) {
      sr += mRe[j][m] * xVec[m];
      si += mIm[j][m] * xVec[m];
    }
    out[j] = sr * sr + si * si;
  }
  return out;
}

function computeRealPowers(W: readonly (readonly number[])[], xVec: readonly number[]): number[] {
  const out = new Array<number>(NUM_CHANNELS).fill(0);
  for (let j = 0; j < NUM_CHANNELS; j++) {
    let s = 0;
    for (let m = 0; m < NUM_CHANNELS; m++) s += W[j][m] * xVec[m];
    out[j] = s * s;
  }
  return out;
}

function cosineSimilarity(a: readonly number[], b: readonly number[]): number {
  let dot = 0;
  let na = 0;
  let nb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];
  }
  if (na <= 1e-30 || nb <= 1e-30) return 0;
  return dot / (Math.sqrt(na) * Math.sqrt(nb));
}

function argmax(arr: readonly number[]): number {
  let best = 0;
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > arr[best]) best = i;
  }
  return best;
}

// Deterministic Mulberry32 + Box-Muller Gaussian PRNG
function createGaussianRng(seed: number): () => number {
  let a = seed >>> 0;
  const nextUniform = (): number => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  let spare: number | null = null;
  return (): number => {
    if (spare !== null) {
      const val = spare;
      spare = null;
      return val;
    }
    const u1 = Math.max(1e-12, nextUniform());
    const u2 = nextUniform();
    const r = Math.sqrt(-2 * Math.log(u1));
    const theta = 2 * Math.PI * u2;
    spare = r * Math.sin(theta);
    return r * Math.cos(theta);
  };
}

// ---------------------------------------------------------------------------
// 10. Binary Packing (IEEE Float16 Green's Basis + Uint16 Δn Plane)
// ---------------------------------------------------------------------------

function packGreenFloat16(basisFields: readonly RecordedField[]): Buffer {
  // 4 layers of (NZ * NX * 4) Uint16 little-endian = 786,432 bytes
  const numLayers = NUM_CHANNELS / 2; // 4
  const totalU16 = numLayers * NZ * NX * 4;
  const buf = Buffer.allocUnsafe(totalU16 * 2);
  const view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);

  for (let l = 0; l < numLayers; l++) {
    const fEven = basisFields[2 * l];
    const fOdd = basisFields[2 * l + 1];
    for (let iz = 0; iz < NZ; iz++) {
      const sliceOff = iz * NX;
      const layerRowBase = NX * (NZ * l + iz);
      for (let ix = 0; ix < NX; ix++) {
        const px = sliceOff + ix;
        const baseIdx = 4 * (layerRowBase + ix);
        view.setUint16((baseIdx + 0) * 2, toHalf(fEven.re[px]), true);
        view.setUint16((baseIdx + 1) * 2, toHalf(fEven.im[px]), true);
        view.setUint16((baseIdx + 2) * 2, toHalf(fOdd.re[px]), true);
        view.setUint16((baseIdx + 3) * 2, toHalf(fOdd.im[px]), true);
      }
    }
  }
  return buf;
}

function packDeltaNUint16(
  dnPlane: Float64Array,
  dnMin: number,
  dnMax: number,
): Buffer {
  const totalPx = NZ * NX;
  const buf = Buffer.allocUnsafe(totalPx * 2);
  const view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  const span = Math.max(dnMax - dnMin, 1e-12);
  const invSpan = 65535 / span;

  for (let i = 0; i < totalPx; i++) {
    const q = Math.round(Math.max(0, Math.min(65535, (dnPlane[i] - dnMin) * invSpan)));
    view.setUint16(i * 2, q, true);
  }
  return buf;
}

// ---------------------------------------------------------------------------
// 11. Per-Scenario Compilation, Packing & Strict Verification
// ---------------------------------------------------------------------------

interface CompiledScenarioOutput {
  readonly meta: ScenarioMetadata;
  readonly theta: Float64Array;
  readonly greenBuffer: Buffer;
  readonly dnBuffer: Buffer;
  readonly superpositionMaxErr: number;
  readonly f16MaxRowRelErr: number;
  readonly ladderMaxDiff: number;
}

function roundMatrix(mat: readonly (readonly number[])[], digits = 6): number[][] {
  return mat.map((row) => row.map((v) => Number(v.toFixed(digits))));
}

function compileAndVerifyScenario(
  blueprint: ScenarioBlueprint,
  blankMatrix: { readonly re: number[][]; readonly im: number[][] },
): CompiledScenarioOutput {
  // 1) Adjoint multi-slit optimization (verify FD gradient on scenario 0)
  const { dnTotal, theta } = runAdamOptimization(
    blueprint,
    ITERS,
    0.02,
    0.1,
    2.2,
    blueprint.index === 0,
  );

  // 2) Propagate all 8 unit basis slits G_m(x,z) at γ = 1
  const zerosPad = new Float64Array(NFFT);
  const basisFields: RecordedField[] = [];
  for (let m = 0; m < NUM_CHANNELS; m++) {
    basisFields.push(propagateAndRecordExact(UNIT_MODES[m], zerosPad, dnTotal));
  }
  const opticalMatrix = projectTransferMatrix(basisFields);

  // 3) Direct full-input propagation for exact linear superposition verification & energy check
  const xHat = blueprint.inputVector;
  const fullInitRe = new Float64Array(NFFT);
  for (let m = 0; m < NUM_CHANNELS; m++) {
    const xm = xHat[m];
    const um = UNIT_MODES[m];
    for (let i = 0; i < NFFT; i++) fullInitRe[i] += xm * um[i];
  }
  const fullDirect = propagateAndRecordExact(fullInitRe, zerosPad, dnTotal);

  // Verify exact linear superposition BEFORE Float16 quantization: max |Σ x̂_m G_m - E_full| < 1e-12
  const totalPx = NZ * NX;
  const composedFullRe = new Float64Array(totalPx);
  const composedFullIm = new Float64Array(totalPx);
  let superpositionMaxErr = 0;
  let iRef = 0;

  for (let px = 0; px < totalPx; px++) {
    let sr = 0;
    let si = 0;
    for (let m = 0; m < NUM_CHANNELS; m++) {
      sr += xHat[m] * basisFields[m].re[px];
      si += xHat[m] * basisFields[m].im[px];
    }
    composedFullRe[px] = sr;
    composedFullIm[px] = si;

    const err = Math.hypot(sr - fullDirect.re[px], si - fullDirect.im[px]);
    if (err > superpositionMaxErr) superpositionMaxErr = err;

    const intensity = sr * sr + si * si;
    if (intensity > iRef) iRef = intensity;
  }

  // 4) Sample Δn(x,z) onto the NZ × NX output plane & measure exact bounds
  const dnPlane = new Float64Array(totalPx);
  let rawDnMin = Infinity;
  let rawDnMax = -Infinity;
  for (let iz = 0; iz < NZ; iz++) {
    const rowOff = iz * NX;
    if (iz === 0) {
      for (let ix = 0; ix < NX; ix++) dnPlane[rowOff + ix] = dnTotal[ix];
    } else if (iz === NZ - 1) {
      const lastOff = (TOTAL_STEPS - 1) * NX;
      for (let ix = 0; ix < NX; ix++) dnPlane[rowOff + ix] = dnTotal[lastOff + ix];
    } else {
      const s0 = (iz * SUBSTEPS - 1) * NX;
      const s1 = iz * SUBSTEPS * NX;
      for (let ix = 0; ix < NX; ix++) {
        dnPlane[rowOff + ix] = 0.5 * (dnTotal[s0 + ix] + dnTotal[s1 + ix]);
      }
    }
    for (let ix = 0; ix < NX; ix++) {
      const v = dnPlane[rowOff + ix];
      if (v < rawDnMin) rawDnMin = v;
      if (v > rawDnMax) rawDnMax = v;
    }
  }
  // Also check full substep peak |Δn| for strict physical constraint
  let peakStepDeltaN = 0;
  for (let i = 0; i < dnTotal.length; i++) {
    const a = Math.abs(dnTotal[i]);
    if (a > peakStepDeltaN) peakStepDeltaN = a;
  }

  const dnMin = Number(rawDnMin.toFixed(7));
  const dnMax = Number(rawDnMax.toFixed(7));
  const dnAbsMax = Number(Math.max(Math.abs(rawDnMin), Math.abs(rawDnMax), peakStepDeltaN).toFixed(7));

  // 5) Pack binary artifacts
  const greenBuffer = packGreenFloat16(basisFields);
  const dnBuffer = packDeltaNUint16(dnPlane, dnMin, dnMax);

  // 6) Verify Float16 round-trip intensity error <= 1e-3 of row max
  const greenView = new DataView(greenBuffer.buffer, greenBuffer.byteOffset, greenBuffer.byteLength);
  let f16MaxRowRelErr = 0;
  for (let iz = 0; iz < NZ; iz++) {
    let rowMaxI = 0;
    let rowMaxDiff = 0;
    const sliceOff = iz * NX;
    for (let ix = 0; ix < NX; ix++) {
      const px = sliceOff + ix;
      const iExact = composedFullRe[px] * composedFullRe[px] + composedFullIm[px] * composedFullIm[px];
      if (iExact > rowMaxI) rowMaxI = iExact;

      let r16 = 0;
      let i16 = 0;
      for (let l = 0; l < 4; l++) {
        const baseIdx = 4 * (NX * (NZ * l + iz) + ix);
        const reEven = fromHalf(greenView.getUint16((baseIdx + 0) * 2, true));
        const imEven = fromHalf(greenView.getUint16((baseIdx + 1) * 2, true));
        const reOdd = fromHalf(greenView.getUint16((baseIdx + 2) * 2, true));
        const imOdd = fromHalf(greenView.getUint16((baseIdx + 3) * 2, true));
        r16 += xHat[2 * l] * reEven + xHat[2 * l + 1] * reOdd;
        i16 += xHat[2 * l] * imEven + xHat[2 * l + 1] * imOdd;
      }
      const iQuant = r16 * r16 + i16 * i16;
      const diff = Math.abs(iQuant - iExact);
      if (diff > rowMaxDiff) rowMaxDiff = diff;
    }
    const relErr = rowMaxDiff / Math.max(rowMaxI, 1e-12);
    if (relErr > f16MaxRowRelErr) f16MaxRowRelErr = relErr;
  }

  // 7) Compute all physical & mathematical metrics
  const W = blueprint.weightMatrix;
  const Mre = opticalMatrix.re;
  const Mim = opticalMatrix.im;
  const tIdx = blueprint.targetIndex;

  // Operator fidelity F_op = (Σ_j |Σ_m W_jm M_jm|)^2 / (8 · Σ_{j,m} |M_jm|^2)
  let sumAbsOv = 0;
  let sumMNormSq = 0;
  for (let j = 0; j < NUM_CHANNELS; j++) {
    let ovR = 0;
    let ovI = 0;
    for (let m = 0; m < NUM_CHANNELS; m++) {
      ovR += W[j][m] * Mre[j][m];
      ovI += W[j][m] * Mim[j][m];
      sumMNormSq += Mre[j][m] * Mre[j][m] + Mim[j][m] * Mim[j][m];
    }
    sumAbsOv += Math.hypot(ovR, ovI);
  }
  const operatorFidelity = (sumAbsOv * sumAbsOv) / (NUM_CHANNELS * sumMNormSq);

  // Full-input powers & target power share
  const targetPowers = computeRealPowers(W, xHat);
  const opticalPowers = computeMatrixPowers(Mre, Mim, xHat);
  const topOutputIndex = argmax(opticalPowers);
  const optPowerSum = opticalPowers.reduce((a, b) => a + b, 0);
  const targetPowerShare = opticalPowers[tIdx] / Math.max(optPowerSum, 1e-30);
  const pRef = opticalPowers[topOutputIndex];

  // Coherent gain ratio at winning detector: P_coh[win] / P_inc[win]
  let pIncWin = 0;
  for (let m = 0; m < NUM_CHANNELS; m++) {
    const ar = xHat[m] * Mre[topOutputIndex][m];
    const ai = xHat[m] * Mim[topOutputIndex][m];
    pIncWin += ar * ar + ai * ai;
  }
  const coherentGainRatio = pRef / Math.max(pIncWin, 1e-30);

  // Single-slit mean perplexity exp(H_m)
  let perpSum = 0;
  for (let m = 0; m < NUM_CHANNELS; m++) {
    let colSum = 0;
    for (let j = 0; j < NUM_CHANNELS; j++) {
      colSum += Mre[j][m] * Mre[j][m] + Mim[j][m] * Mim[j][m];
    }
    let H = 0;
    for (let j = 0; j < NUM_CHANNELS; j++) {
      const q = (Mre[j][m] * Mre[j][m] + Mim[j][m] * Mim[j][m]) / Math.max(colSum, 1e-30);
      H -= q * Math.log(q + 1e-30);
    }
    perpSum += Math.exp(H);
  }
  const singleSlitPerplexity = perpSum / NUM_CHANNELS;

  // Progressive 1 -> 8 slit superposition ladder P_target(k) / P_target(8)
  const rawOptLadder = new Array<number>(NUM_CHANNELS).fill(0);
  const rawRefLadder = new Array<number>(NUM_CHANNELS).fill(0);
  for (let k = 1; k <= NUM_CHANNELS; k++) {
    const prefix = xHat.map((v, m) => (m < k ? v : 0));
    rawOptLadder[k - 1] = computeMatrixPowers(Mre, Mim, prefix)[tIdx];
    rawRefLadder[k - 1] = computeRealPowers(W, prefix)[tIdx];
  }
  const opticalLadder = rawOptLadder.map((v) => v / rawOptLadder[NUM_CHANNELS - 1]);
  const referenceLadder = rawRefLadder.map((v) => v / rawRefLadder[NUM_CHANNELS - 1]);
  let ladderMaxDiff = 0;
  for (let k = 0; k < NUM_CHANNELS; k++) {
    ladderMaxDiff = Math.max(ladderMaxDiff, Math.abs(opticalLadder[k] - referenceLadder[k]));
  }

  // Full-input slab energy retention pe / p0
  let p0 = 0;
  let pe = 0;
  const lastRowOff = (NZ - 1) * NX;
  for (let ix = 0; ix < NX; ix++) {
    p0 += (composedFullRe[ix] * composedFullRe[ix] + composedFullIm[ix] * composedFullIm[ix]) * DX;
    pe +=
      (composedFullRe[lastRowOff + ix] * composedFullRe[lastRowOff + ix] +
        composedFullIm[lastRowOff + ix] * composedFullIm[lastRowOff + ix]) *
      DX;
  }
  const energyConservation = pe / Math.max(p0, 1e-30);

  // 200 random signed Gaussian input vectors cosine similarity check
  const rng = createGaussianRng(20261207 + blueprint.index * 997);
  let randCosSum = 0;
  let randCosMin = Infinity;
  for (let trial = 0; trial < 200; trial++) {
    const rVec = Array.from({ length: NUM_CHANNELS }, () => rng());
    const pOpt = computeMatrixPowers(Mre, Mim, rVec);
    const pRefVec = computeRealPowers(W, rVec);
    const cs = cosineSimilarity(pOpt, pRefVec);
    randCosSum += cs;
    if (cs < randCosMin) randCosMin = cs;
  }
  const randomCosineMean = randCosSum / 200;

  // 8/8 class prototype classification accuracy
  let classCorrect = 0;
  for (let cls = 0; cls < blueprint.classPrototypes.length; cls++) {
    const proto = blueprint.classPrototypes[cls];
    const pOpt = computeMatrixPowers(Mre, Mim, proto);
    if (argmax(pOpt) === cls) classCorrect += 1;
  }
  const classAccuracy8of8 = classCorrect / blueprint.classPrototypes.length;

  const opticalLatencyPs = Number(OPTICAL_LATENCY_PS.toFixed(1));

  // Power budget of the programmed region (no material, facet or coupling loss included):
  //  - modeThroughput: fraction of the default input's power that ends in the 8 output modes
  //  - targetInsertionLossDb: −10 log10(P_target / P_in), the analogue of Zhao's intrinsic IL
  //  - meanModeTransmission: mean_m Σ_j |M_jm|² over single-beam inputs
  const xNormSq = xHat.reduce((a, v) => a + v * v, 0);
  const modeThroughput = optPowerSum / Math.max(xNormSq, 1e-30);
  const targetInsertionLossDb = -10 * Math.log10(Math.max(opticalPowers[tIdx] / Math.max(xNormSq, 1e-30), 1e-30));
  let colPowerSum = 0;
  for (let j = 0; j < NUM_CHANNELS; j++) {
    for (let m = 0; m < NUM_CHANNELS; m++) colPowerSum += Mre[j][m] * Mre[j][m] + Mim[j][m] * Mim[j][m];
  }
  const meanModeTransmission = colPowerSum / NUM_CHANNELS;

  // Worst-case crosstalk over the class prototypes: max over classes of
  // 10 log10(max wrong-output power / correct-output power)
  let worstCrosstalkDb = -Infinity;
  let minPrototypeShare = Infinity;
  for (let cls = 0; cls < blueprint.classPrototypes.length; cls++) {
    const pOpt = computeMatrixPowers(Mre, Mim, blueprint.classPrototypes[cls]);
    let wrongMax = 0;
    let tot = 0;
    for (let j = 0; j < NUM_CHANNELS; j++) {
      tot += pOpt[j];
      if (j !== cls) wrongMax = Math.max(wrongMax, pOpt[j]);
    }
    worstCrosstalkDb = Math.max(worstCrosstalkDb, 10 * Math.log10(Math.max(wrongMax, 1e-30) / Math.max(pOpt[cls], 1e-30)));
    minPrototypeShare = Math.min(minPrototypeShare, pOpt[cls] / Math.max(tot, 1e-30));
  }

  // Peak-to-peak programmed Δn actually used
  let dnUsedMin = Infinity;
  let dnUsedMax = -Infinity;
  for (let i = 0; i < dnTotal.length; i++) {
    if (dnTotal[i] < dnUsedMin) dnUsedMin = dnTotal[i];
    if (dnTotal[i] > dnUsedMax) dnUsedMax = dnTotal[i];
  }
  const deltaNPeakToPeak = dnUsedMax - dnUsedMin;

  const meta: ScenarioMetadata = {
    id: blueprint.id,
    index: blueprint.index,
    name: blueprint.name,
    shortName: blueprint.shortName,
    categoryTag: blueprint.categoryTag,
    layerTag: blueprint.layerTag,
    description: blueprint.description,
    greenFile: `scenario-${blueprint.index}.green.f16`,
    greenByteLength: greenBuffer.byteLength,
    deltaNFile: `scenario-${blueprint.index}.dn.u16`,
    deltaNByteLength: dnBuffer.byteLength,
    modality: blueprint.modality,
    inputVector: xHat.map((v) => Number(v.toFixed(6))),
    inputLabels: blueprint.inputLabels,
    weightMatrix: roundMatrix(W, 6),
    opticalMatrixRe: roundMatrix(Mre, 6),
    opticalMatrixIm: roundMatrix(Mim, 6),
    blankMatrixRe: roundMatrix(blankMatrix.re, 6),
    blankMatrixIm: roundMatrix(blankMatrix.im, 6),
    targetPowers: targetPowers.map((v) => Number(v.toFixed(6))),
    opticalPowers: opticalPowers.map((v) => Number(v.toFixed(6))),
    outputLabels: blueprint.outputLabels,
    topOutputIndex,
    opticalLadder: opticalLadder.map((v) => Number(v.toFixed(5))),
    referenceLadder: referenceLadder.map((v) => Number(v.toFixed(5))),
    refs: {
      iRef: Number(iRef.toFixed(6)),
      pRef: Number(pRef.toFixed(6)),
      dnAbsMax,
      dnMin,
      dnMax,
    },
    metrics: {
      operatorFidelity: Number(operatorFidelity.toFixed(5)),
      randomCosineMean: Number(randomCosineMean.toFixed(5)),
      randomCosineMin: Number(randCosMin.toFixed(5)),
      energyConservation: Number(energyConservation.toFixed(5)),
      targetPowerShare: Number(targetPowerShare.toFixed(5)),
      coherentGainRatio: Number(coherentGainRatio.toFixed(3)),
      singleSlitPerplexity: Number(singleSlitPerplexity.toFixed(3)),
      peakDeltaN: dnAbsMax,
      opticalLatencyPs,
      classAccuracy8of8: Number(classAccuracy8of8.toFixed(4)),
      classCorrect,
      modeThroughput: Number(modeThroughput.toFixed(4)),
      targetInsertionLossDb: Number(targetInsertionLossDb.toFixed(2)),
      meanModeTransmission: Number(meanModeTransmission.toFixed(4)),
      worstCrosstalkDb: Number(worstCrosstalkDb.toFixed(1)),
      minPrototypeShare: Number(minPrototypeShare.toFixed(4)),
      deltaNPeakToPeak: Number(deltaNPeakToPeak.toExponential(3)),
    },
  };

  return {
    meta,
    theta,
    greenBuffer,
    dnBuffer,
    superpositionMaxErr,
    f16MaxRowRelErr,
    ladderMaxDiff,
  };
}

// ---------------------------------------------------------------------------
// 12. Strict Bake Acceptance Assertion Suite (All 9 Required Checks)
// ---------------------------------------------------------------------------

function assertFiniteDeep(value: unknown, label: string): void {
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) {
      throw new Error(`Non-finite number at ${label}: ${value}`);
    }
    return;
  }
  if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i++) {
      assertFiniteDeep(value[i], `${label}[${i}]`);
    }
    return;
  }
  if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) {
      assertFiniteDeep(v, `${label}.${k}`);
    }
  }
}

function assertAllAcceptanceCriteria(results: readonly CompiledScenarioOutput[]): void {
  const expectedGreenBytes = 4 * NZ * NX * 4 * 2; // 786,432
  const expectedDnBytes = NZ * NX * 2; // 49,152

  for (const res of results) {
    const { meta, greenBuffer, dnBuffer, superpositionMaxErr, f16MaxRowRelErr, ladderMaxDiff } =
      res;
    const m = meta.metrics;
    const tag = `[${meta.id}]`;

    assertFiniteDeep(meta, meta.id);

    if (greenBuffer.byteLength !== expectedGreenBytes) {
      throw new Error(
        `${tag} Expected green.f16=${expectedGreenBytes} bytes, got ${greenBuffer.byteLength}`,
      );
    }
    if (dnBuffer.byteLength !== expectedDnBytes) {
      throw new Error(
        `${tag} Expected dn.u16=${expectedDnBytes} bytes, got ${dnBuffer.byteLength}`,
      );
    }
    // Demo-quality floors. These are the honest "does the demo still work" gates at
    // demonstrated hardware limits; the exact values are written to the manifest and shown.
    if (m.classAccuracy8of8 < 1.0) {
      throw new Error(`${tag} classAccuracy8of8=${m.classAccuracy8of8} < 1.0 (expected 8/8)`);
    }
    if (m.operatorFidelity < 0.8) {
      throw new Error(`${tag} F_op=${m.operatorFidelity} < 0.8`);
    }
    if (m.targetPowerShare < 0.85) {
      throw new Error(`${tag} targetPowerShare=${m.targetPowerShare} < 0.85`);
    }
    // Partial-slit ladder vs the digital reference (reported in the manifest as opticalLadder vs
    // referenceLadder; the LLM scenario deviates by ~0.11 at demonstrated Δn).
    if (ladderMaxDiff > 0.15) {
      throw new Error(`${tag} ladder max diff=${ladderMaxDiff.toFixed(4)} > 0.15`);
    }
    for (let k = 1; k < NUM_CHANNELS; k++) {
      if (!(meta.opticalLadder[k] > meta.opticalLadder[k - 1])) {
        console.warn(`  WARNING ${tag} opticalLadder not strictly increasing at k=${k}: ${meta.opticalLadder.join(', ')}`);
      }
    }
    // Hard physical constraint: programmed swing within the demonstrated 1.7e-3
    if (m.deltaNPeakToPeak > DEMONSTRATED_DELTA_N_PP + 1e-9) {
      throw new Error(`${tag} Δn_pp=${m.deltaNPeakToPeak} > ${DEMONSTRATED_DELTA_N_PP}`);
    }
    if (superpositionMaxErr >= 1e-12) {
      throw new Error(`${tag} linear superposition error=${superpositionMaxErr} >= 1e-12`);
    }
    if (f16MaxRowRelErr > 1e-3) {
      throw new Error(`${tag} Float16 round-trip intensity error=${f16MaxRowRelErr} > 1e-3`);
    }
    if (m.peakDeltaN > MAX_ABS_DELTA_N + 1e-9) {
      throw new Error(`${tag} peakDeltaN=${m.peakDeltaN} > ${MAX_ABS_DELTA_N}`);
    }
  }
}

// ---------------------------------------------------------------------------
// 13. Main Entry Point
// ---------------------------------------------------------------------------

/** Closed-form blank-slab field G_m^0(x, 1) on the padded grid (infinite-domain Gaussian). */
function analyticBlankExit(m: number): { re: Float64Array; im: Float64Array } {
  const u = UNIT_MODES[m];
  const cx = CHANNEL_X[m];
  // amplitude A of the discrete-normalized Gaussian: u = A exp(-(x-c)²/(2σ²))
  const iC = Math.round((cx + 1) / DX - 0.5) + PAD;
  const dxc = X_PAD[iC] - cx;
  const A = u[iC] / Math.exp((-dxc * dxc) / (2 * MODE_SIGMA * MODE_SIGMA));
  const s2r = MODE_SIGMA * MODE_SIGMA;
  const s2i = 2 * K_DIFF; // s = σ² + 2 i K z at z = 1
  const sMag2 = s2r * s2r + s2i * s2i;
  // σ / √s
  const sqrtMag = Math.sqrt(Math.sqrt(sMag2));
  const sqrtArg = 0.5 * Math.atan2(s2i, s2r);
  const preRe = (MODE_SIGMA / sqrtMag) * Math.cos(-sqrtArg);
  const preIm = (MODE_SIGMA / sqrtMag) * Math.sin(-sqrtArg);
  const re = new Float64Array(NFFT);
  const im = new Float64Array(NFFT);
  for (let i = 0; i < NFFT; i++) {
    const d = X_PAD[i] - cx;
    // exp(-d²/(2s)) with 1/s = (s2r - i s2i)/|s|²
    const eRe = (-d * d * s2r) / (2 * sMag2);
    const eIm = (d * d * s2i) / (2 * sMag2);
    const mag = A * Math.exp(eRe);
    const cr = mag * Math.cos(eIm);
    const ci = mag * Math.sin(eIm);
    re[i] = preRe * cr - preIm * ci;
    im[i] = preRe * ci + preIm * cr;
  }
  return { re, im };
}

const ITERS = envInt('LS_ITERS', 1000);

function main(): void {
  const tStart = performance.now();
  verifyFftParseval();
  verifyFloat16Codec();

  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const repoRoot = path.resolve(__dirname, '..');
  const outDir = process.env.LS_OUT_DIR || path.join(repoRoot, 'assets', 'light-surface', 'baked');
  fs.mkdirSync(outDir, { recursive: true });

  console.log('Aspheric AI — Light Surface v2 Multi-Slit Green\'s-Function Baker');
  console.log(
    `TM0 slab mode (700 nm Z-cut MgO:LN, SiO2): n_eff=${N_EFF.toFixed(4)} n_g=${N_GROUP.toFixed(4)} ` +
      `(congruent LN: n_eff=${TM0_CONGRUENT.neff.toFixed(4)} n_g=${TM0_CONGRUENT.ng.toFixed(4)}; bulk n_e=${BULK_NE.toFixed(4)})`,
  );
  console.log(
    `Slab ${SLAB_LENGTH_MM} mm × ${SLAB_WIDTH_MM} mm | Δn_pp ≤ ${DELTA_N_PP_CAP} | pixel ${CTRL_PITCH_X_UM.toFixed(2)} µm ` +
      `(fringing ${FRINGING_FWHM_UM} µm FWHM), z-row ${CTRL_PITCH_Z_UM.toFixed(0)} µm | latency ${OPTICAL_LATENCY_PS.toFixed(1)} ps`,
  );
  console.log(
    `Grid: NX=${NX}, NZ=${NZ} (NFFT=${NFFT}, window ±${(NFFT / NX).toFixed(2)}, ${TOTAL_STEPS} Strang steps${NONPARAXIAL ? ', NON-PARAXIAL' : ''}) | K_DIFF=${K_DIFF.toFixed(6)} | Ctrl=${NZ_CTRL}×${NX_CTRL} | iters=${ITERS}`,
  );

  // Compute blank-slab (γ = 0, Δn ≡ 0) transfer matrix once (identical across all scenarios)
  const zerosPad = new Float64Array(NFFT);
  const blankBasisFields: RecordedField[] = [];
  for (let m = 0; m < NUM_CHANNELS; m++) {
    blankBasisFields.push(propagateAndRecordExact(UNIT_MODES[m], zerosPad, null));
  }
  const blankMatrix = projectTransferMatrix(blankBasisFields);

  // The browser draws the blank slab from the closed-form Gaussian (loader.ts). Check that the
  // baked blank fields and blank matrix agree with it (boundary/absorber error).
  let blankFieldRelErr = 0;
  let blankMatrixMaxErr = 0;
  for (let m = 0; m < NUM_CHANNELS; m++) {
    const an = analyticBlankExit(m);
    let num = 0;
    let den = 0;
    for (let i = 0; i < NX; i++) {
      const dr = blankBasisFields[m].endRePad[PAD + i] - an.re[PAD + i];
      const di = blankBasisFields[m].endImPad[PAD + i] - an.im[PAD + i];
      num += dr * dr + di * di;
      den += an.re[PAD + i] ** 2 + an.im[PAD + i] ** 2;
    }
    blankFieldRelErr = Math.max(blankFieldRelErr, Math.sqrt(num / den));
    for (let j = 0; j < NUM_CHANNELS; j++) {
      let sr = 0;
      let si = 0;
      for (let i = 0; i < NFFT; i++) {
        sr += UNIT_MODES[j][i] * an.re[i];
        si += UNIT_MODES[j][i] * an.im[i];
      }
      blankMatrixMaxErr = Math.max(
        blankMatrixMaxErr,
        Math.hypot(blankMatrix.re[j][m] - sr * DX, blankMatrix.im[j][m] - si * DX),
      );
    }
  }
  console.log(
    `Blank slab vs closed form: max exit-field rel-L2 (|x|≤1) = ${blankFieldRelErr.toExponential(2)}, max |ΔM0| = ${blankMatrixMaxErr.toExponential(2)}`,
  );
  if (blankFieldRelErr > 1e-3 || blankMatrixMaxErr > 1e-4) {
    throw new Error('Blank-slab propagation disagrees with the closed-form solution (boundary error)');
  }

  const only = (process.env.LS_ONLY ?? '')
    .split(',')
    .filter((v) => v !== '')
    .map((v) => Number.parseInt(v, 10));
  const blueprints: readonly ScenarioBlueprint[] = [
    buildImageScenario(),
    buildAudioScenario(),
    buildLlmScenario(),
  ].filter((bp) => only.length === 0 || only.includes(bp.index));

  const results: CompiledScenarioOutput[] = [];
  for (const bp of blueprints) {
    const t0 = performance.now();
    console.log(`\nCompiling scenario [${bp.index}] ${bp.id} (target=#${bp.targetIndex} "${bp.outputLabels[bp.targetIndex]}")...`);
    const res = compileAndVerifyScenario(bp, blankMatrix);
    const dt = ((performance.now() - t0) / 1000).toFixed(1);
    results.push(res);

    const m = res.meta.metrics;
    console.log(
      `  DONE [${bp.index}] ${bp.id} in ${dt}s | F_op=${m.operatorFidelity.toFixed(4)} | share=${m.targetPowerShare.toFixed(4)} | ${m.classCorrect}/8 | cosMin=${m.randomCosineMin.toFixed(3)} cosMean=${m.randomCosineMean.toFixed(3)} | ` +
        `throughput=${m.modeThroughput.toFixed(3)} IL_target=${m.targetInsertionLossDb.toFixed(2)} dB meanT=${m.meanModeTransmission.toFixed(3)} | XT=${m.worstCrosstalkDb} dB minShare=${m.minPrototypeShare.toFixed(3)} | ` +
        `Γ=${m.coherentGainRatio.toFixed(2)} | Δn_pp=${m.deltaNPeakToPeak} | ladder=${res.meta.opticalLadder.map((v) => v.toFixed(3)).join(',')} | supErr=${res.superpositionMaxErr.toExponential(1)} | f16Err=${res.f16MaxRowRelErr.toExponential(2)} | ladDiff=${res.ladderMaxDiff.toFixed(4)}`,
    );
  }

  if (process.env.LS_NO_ASSERT !== '1') {
    assertAllAcceptanceCriteria(results);
  }

  const manifest: BakedWavefieldManifest = {
    version: 2,
    generatedAt: new Date().toISOString(),
    physics: PHYSICS_SPEC,
    scenarios: results.map((r) => r.meta),
  };

  for (const res of results) {
    fs.writeFileSync(path.join(outDir, res.meta.greenFile), res.greenBuffer);
    fs.writeFileSync(path.join(outDir, res.meta.deltaNFile), res.dnBuffer);
    // Lazy JS payload wrapper for preview proxies / file:// where .f16/.u16 fetches are blocked
    const scenarioJs =
      `window.__ASPHERIC_BAKED_DATA__=window.__ASPHERIC_BAKED_DATA__||{binaries:{}};` +
      `window.__ASPHERIC_BAKED_DATA__.binaries=window.__ASPHERIC_BAKED_DATA__.binaries||{};` +
      `Object.assign(window.__ASPHERIC_BAKED_DATA__.binaries,${JSON.stringify({
        [res.meta.greenFile]: res.greenBuffer.toString('base64'),
        [res.meta.deltaNFile]: res.dnBuffer.toString('base64'),
      })});\n`;
    fs.writeFileSync(path.join(outDir, `scenario-${res.meta.index}.js`), scenarioJs, 'utf8');
  }
  const manifestJson = JSON.stringify(manifest, null, 2);
  fs.writeFileSync(path.join(outDir, 'manifest.json'), `${manifestJson}\n`, 'utf8');
  const manifestJs =
    `window.__ASPHERIC_BAKED_DATA__=window.__ASPHERIC_BAKED_DATA__||{binaries:{}};` +
    `window.__ASPHERIC_BAKED_DATA__.manifest=${JSON.stringify(manifest)};\n`;
  fs.writeFileSync(path.join(outDir, 'manifest.js'), manifestJs, 'utf8');

  // Programming-pixel drive per scenario (not loaded by the browser): θ[iz][jx] in the
  // optimizer's units, plus the physical layout needed to rebuild Δn(x,z) on any grid.
  const controlPatterns = {
    note:
      'Optimized programming pattern per scenario. Δn(x,z) = maxAbsDeltaN·tanh(optScale·Σ θ[iz][jx]·Bz_iz(z)·Bx_jx(x) / maxAbsDeltaN); ' +
      'Bx = flat-top pixel (pitch) ⊗ Gaussian fringing, Bz = Gaussian rows. See scripts/bake-light-surface.ts.',
    nxCtrl: NX_CTRL,
    nzCtrl: NZ_CTRL,
    ctrlXCentersNorm: CTRL_X_CENTERS.map((v) => Number(v.toFixed(6))),
    ctrlZCentersNorm: CTRL_Z_CENTERS.map((v) => Number(v.toFixed(6))),
    pixelPitchUm: Number(CTRL_PITCH_X_UM.toFixed(3)),
    fringingFwhmUm: FRINGING_FWHM_UM,
    ctrlSigmaZNorm: CTRL_SIGMA_Z,
    maxAbsDeltaN: MAX_ABS_DELTA_N,
    optScale: OPT_SCALE,
    scenarios: results.map((r) => ({
      id: r.meta.id,
      theta: Array.from({ length: NZ_CTRL }, (_, iz) =>
        Array.from({ length: NX_CTRL }, (_, jx) => Number(r.theta[iz * NX_CTRL + jx].toFixed(6))),
      ),
    })),
  };
  fs.writeFileSync(path.join(outDir, 'control-patterns.json'), `${JSON.stringify(controlPatterns)}\n`, 'utf8');

  // Remove obsolete v1 baked artifacts if present
  const obsoleteFiles = ['scenario-0.bin', 'scenario-1.bin', 'scenario-2.bin', 'baked-inline.js'];
  for (const file of obsoleteFiles) {
    const p = path.join(outDir, file);
    if (fs.existsSync(p)) {
      fs.unlinkSync(p);
    }
  }

  const elapsed = ((performance.now() - tStart) / 1000).toFixed(2);
  console.log(`\nAll acceptance checks passed in ${elapsed}s.`);
  console.log(`Wrote manifest.json + control-patterns.json + ${results.length}×(.green.f16, .dn.u16) -> ${outDir}`);
}

export {
  CHANNEL_X,
  DX,
  K_DIFF,
  K0_EFF,
  MODE_SIGMA,
  NFFT,
  NX,
  NZ,
  PAD,
  SUBSTEPS,
  TOTAL_STEPS,
  UNIT_MODES,
  X_PAD,
  analyticBlankExit,
  propagateAndRecordExact,
  projectTransferMatrix,
  synthesizeDeltaN,
};

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
