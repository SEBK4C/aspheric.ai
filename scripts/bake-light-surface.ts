/**
 * Aspheric AI — Light Surface v2 Multi-Slit Green's-Function Compiler & Baker
 *
 * Compiles 3 concrete signed 8×8 optical neural operators (Image Digit, Audio DCT-II,
 * LLM Hadamard) into continuous thin-film lithium niobate (LiNbO3) refractive-index
 * distributions Δn(x,z) via exact multi-slit Adjoint Inverse-Design SS-BPM.
 *
 * PDE (paraxial Helmholtz / Beam Propagation Equation):
 *   ∂z E(x,z) = (i / 2k) ∂x² E(x,z) + i k0 Δn(x,z) E(x,z)
 *
 * Physical Multi-Slit Regime (verified exact):
 *   K_DIFF = 0.030, SLAB_WIDTH_MM = 0.18, SLAB_LENGTH_MM = 4.2, λ = 1550 nm,
 *   n0 = 2.138, r33 = 30.8 pm/V, k0_eff = 17025.405, NX = 192, NZ = 128,
 *   NFFT = 256, SUBSTEPS = 2 (254 Strang steps), MODE_SIGMA = 0.045,
 *   8 symmetric channels (pitch 0.22), control basis NZ_CTRL=32 × NX_CTRL=48.
 *
 * Emits under assets/light-surface/baked/:
 *   - manifest.json (BakedWavefieldManifest v2)
 *   - scenario-{0,1,2}.green.f16 (4-layer RGBA16F Green's basis G_m, 786,432 B each)
 *   - scenario-{0,1,2}.dn.u16    (Uint16 Δn(x,z) plane, 49,152 B each)
 *
 * Usage:
 *   npm run bake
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
// 1. Physical & Numerical Constants (X-cut Thin-Film LiNbO3 @ 1550 nm)
// ---------------------------------------------------------------------------

const NX = 192;
const NZ = 128;
const NFFT = 256;
const PAD = (NFFT - NX) / 2; // 32 cells absorbing margin on each side
const SUBSTEPS = 2; // 254 2nd-order Strang-split propagation substeps across z in [0, 1]
const TOTAL_STEPS = (NZ - 1) * SUBSTEPS;

const WAVELENGTH_NM = 1550;
const BASE_INDEX_N0 = 2.138;
const GROUP_INDEX_NG = 2.212;
const POCKELS_R33_PM_V = 30.8;
const SLAB_LENGTH_MM = 4.2;
const SLAB_WIDTH_MM = 0.18;
const SLAB_THICKNESS_NM = 600;
const SPEED_OF_LIGHT_MM_PER_PS = 0.299792458;

// Normalized coordinates: x in [-1, 1] across NX = 192; z in [0, 1] across NZ = 128
const DX = 2.0 / NX; // 0.01041667
const DZ_SLICE = 1.0 / (NZ - 1);
const DZ_SUB = DZ_SLICE / SUBSTEPS;

// Effective normalized optical phase wavenumber k0 * L (rad) for physical Δn
const K0_EFF = ((2 * Math.PI) / (WAVELENGTH_NM * 1e-6)) * SLAB_LENGTH_MM; // 17025.405 rad
// Paraxial diffraction coefficient in the multi-slit far-field mixing regime
const K_DIFF = 0.030;

// 8 symmetric transverse input/output waveguide centers in x in [-0.77, +0.77] (pitch 0.22)
const NUM_CHANNELS = 8;
const CH_HALF = 0.77;
const CHANNEL_X: readonly number[] = Array.from(
  { length: NUM_CHANNELS },
  (_, i) => -CH_HALF + (2 * CH_HALF * i) / (NUM_CHANNELS - 1),
);
const MODE_SIGMA = 0.045;
const DELTA_PSI = (MODE_SIGMA * Math.sqrt(Math.PI)) / 6;

// Maximum physical refractive-index contrast Δn in TFLN (etched rib + Pockels tuning)
const MAX_ABS_DELTA_N = 0.0036;
const OPT_SCALE = 0.0009;
const STUB_ARCH_AMP = 0.00145;

// Smooth 2D programmable electrode grid (NZ_CTRL × NX_CTRL)
const NX_CTRL = 48;
const NZ_CTRL = 32;
const CTRL_SIGMA_X = 0.030;
const CTRL_SIGMA_Z = 0.030;

const PHYSICS_SPEC: PhysicsSpec = {
  pde: '∂E/∂z = (i/2k) ∂²E/∂x² + i k₀ Δn(x,z) E',
  material: 'X-cut Thin-Film Lithium Niobate (LiNbO₃)',
  wavelengthNm: WAVELENGTH_NM,
  baseIndexN0: BASE_INDEX_N0,
  pockelsR33PmV: POCKELS_R33_PM_V,
  slabLengthMm: SLAB_LENGTH_MM,
  slabWidthMm: SLAB_WIDTH_MM,
  slabThicknessNm: SLAB_THICKNESS_NM,
  nx: NX,
  nz: NZ,
  dzNormalized: Number(DZ_SLICE.toFixed(6)),
  kDiff: K_DIFF,
  k0: Number(K0_EFF.toFixed(3)),
  modeSigma: MODE_SIGMA,
  channelX: CHANNEL_X.map((x) => Number(x.toFixed(6))),
  deltaPsi: Number(DELTA_PSI.toFixed(8)),
};

// ---------------------------------------------------------------------------
// 2. Radix-2 Cooley-Tukey FFT (NFFT = 256, zero dependencies, precomputed tables)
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

for (let m = 0; m < NFFT; m++) {
  const freqIdx = m <= NFFT / 2 ? m : m - NFFT;
  const kx = (2 * Math.PI * freqIdx) / L_PAD;
  const halfPhase = -K_DIFF * kx * kx * (DZ_SUB * 0.5);
  HALF_DIFF_COS[m] = Math.cos(halfPhase);
  HALF_DIFF_SIN[m] = Math.sin(halfPhase);
  const fullPhase = -K_DIFF * kx * kx * DZ_SUB;
  FULL_DIFF_COS[m] = Math.cos(fullPhase);
  FULL_DIFF_SIN[m] = Math.sin(fullPhase);
}

// Smooth absorbing boundary layer strictly outside |x| > 1.02 (exact match to bpm.py)
const ABSORB_MASK = new Float64Array(NFFT);
for (let i = 0; i < NFFT; i++) {
  const ax = Math.abs(X_PAD[i]);
  if (ax <= 1.02) {
    ABSORB_MASK[i] = 1.0;
  } else {
    const t = Math.min(1.0, (ax - 1.02) / (X_PAD[NFFT - 1] - 1.02));
    ABSORB_MASK[i] = Math.exp((-0.55 / SUBSTEPS) * t * t * t * t);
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
// 5. Stub-Only Δn_arch(x,z) & Smooth Electrode Basis (NZ_CTRL=32 × NX_CTRL=48)
// ---------------------------------------------------------------------------

/**
 * Input/output waveguide stubs ONLY (no 64 GRIN pass-through tracks!).
 * Matches stub_arch() in /home/k4c/Projects/ls-math-proto/bpm.py 1:1.
 */
function buildStubArchDeltaN(amp = STUB_ARCH_AMP): Float64Array {
  const arch = new Float64Array(TOTAL_STEPS * NX);
  const stubSigma = 0.8 * MODE_SIGMA; // 0.036
  const invTwoSigSq = 1 / (2 * stubSigma * stubSigma);

  const gSum = new Float64Array(NX);
  const edgeFade = new Float64Array(NX);
  for (let ix = 0; ix < NX; ix++) {
    const x = X_PAD[PAD + ix];
    let g = 0;
    for (let c = 0; c < NUM_CHANNELS; c++) {
      const dx = x - CHANNEL_X[c];
      g += Math.exp(-dx * dx * invTwoSigSq);
    }
    gSum[ix] = g;
    edgeFade[ix] = 1.0 - smoothstep(0.86, 0.97, Math.abs(x));
  }

  const sat = amp * 1.15;
  for (let s = 0; s < TOTAL_STEPS; s++) {
    const z = (s + 0.5) / TOTAL_STEPS;
    const inEnv = 1.0 - smoothstep(0.05, 0.17, z);
    const outEnv = smoothstep(0.83, 0.95, z);
    const env = amp * (0.62 * inEnv + 0.68 * outEnv);
    const rowOff = s * NX;
    for (let ix = 0; ix < NX; ix++) {
      const val = env * gSum[ix];
      arch[rowOff + ix] = sat * Math.tanh(val / sat) * edgeFade[ix];
    }
  }
  return arch;
}

const STUB_ARCH = buildStubArchDeltaN();

const CTRL_X_CENTERS = Array.from(
  { length: NX_CTRL },
  (_, j) => -0.86 + (1.72 * j) / (NX_CTRL - 1),
);
const CTRL_Z_CENTERS = Array.from(
  { length: NZ_CTRL },
  (_, i) => 0.06 + (0.86 * i) / (NZ_CTRL - 1),
);

// Dense [NX × NX_CTRL] and [TOTAL_STEPS × NZ_CTRL] basis matrices + sparse active ranges
const BASIS_X = new Float64Array(NX * NX_CTRL);
const BX_START = new Int32Array(NX);
const BX_END = new Int32Array(NX);
for (let ix = 0; ix < NX; ix++) {
  const x = X_PAD[PAD + ix];
  const efade = 1.0 - smoothstep(0.84, 0.96, Math.abs(x));
  let start = NX_CTRL;
  let end = 0;
  for (let j = 0; j < NX_CTRL; j++) {
    const d = (x - CTRL_X_CENTERS[j]) / CTRL_SIGMA_X;
    const v = Math.exp(-0.5 * d * d) * efade;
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
      const combined = STUB_ARCH[rowOff + ix] + OPT_SCALE * optVal;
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
// 7. Three Concrete Ground-Truth Scenarios (Exact Matrices & Datasets)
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

  // Exact binary phase mask K3 from /home/k4c/Projects/ls-math-proto/K3.npy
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
    title: '8×8 Handwritten Digit',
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
    name: 'Image · 8×8 Handwritten Digit',
    shortName: 'Image · Digit',
    categoryTag: 'Vision · Optical Template Bank',
    layerTag: '8×8 Orthonormal Digit Classifier',
    description:
      'An 8×8 handwritten digit is encoded row-by-row through a fixed binary phase mask K into 8 signed laser slits. Coherent interference across thin-film LiNbO₃ executes an orthonormal 8-class template bank W, focusing constructive power onto the matching digit photodiode.',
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

  const presetLabels = [
    'DC / rest',
    'A2 110Hz',
    'A3 220Hz',
    'E4 330Hz',
    'A4 440Hz',
    'C#5 550Hz',
    'E5 660Hz',
    'G5 770Hz',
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
    name: 'Audio · 440 Hz Pitch (DCT-II)',
    shortName: 'Audio · 440 Hz',
    categoryTag: 'Audio · Optical Filterbank',
    layerTag: '8-Point Orthonormal DCT-II',
    description:
      'A 64-sample audio frame at 14.08 kHz is averaged into 8 signed time slices driving 8 coherent laser slits. Optical diffraction in LiNbO₃ implements the exact 8-point orthonormal DCT-II, routing the 440 Hz A4 tone directly to bin 4 while cancelling all other harmonics.',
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
    title: 'Next-Token Logit Readout',
    subtitle: '8 signed semantic features projected through Sylvester Hadamard W = H₈ / √8',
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
    name: 'LLM · Next-Token Logit Readout',
    shortName: 'LLM · Next Token',
    categoryTag: 'Language · Hadamard Unembedding',
    layerTag: '8×8 Sylvester Hadamard W = H₈ / √8',
    description:
      'An 8-dimensional semantic hidden state from "Photons compute at the speed of ___" drives 8 signed laser slits. Coherent diffraction executes the Sylvester Hadamard unembedding W = H₈/√8, focusing constructive energy onto "light" while cancelling all 7 competing candidate tokens.',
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
): { dnTotal: Float64Array; bestLoss: number } {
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
  return { dnTotal, bestLoss };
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
  const { dnTotal } = runAdamOptimization(
    blueprint,
    1000,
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

  const opticalLatencyPs = Number(
    ((GROUP_INDEX_NG * SLAB_LENGTH_MM) / SPEED_OF_LIGHT_MM_PER_PS).toFixed(2),
  );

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
    },
  };

  return {
    meta,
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
    if (m.operatorFidelity < 0.985) {
      throw new Error(`${tag} F_op=${m.operatorFidelity} < 0.985`);
    }
    if (m.targetPowerShare < 0.99) {
      throw new Error(`${tag} targetPowerShare=${m.targetPowerShare} < 0.99`);
    }
    for (let k = 1; k < NUM_CHANNELS; k++) {
      if (!(meta.opticalLadder[k] > meta.opticalLadder[k - 1])) {
        throw new Error(
          `${tag} opticalLadder not strictly increasing at k=${k}: ${meta.opticalLadder.join(', ')}`,
        );
      }
    }
    if (ladderMaxDiff > 0.04) {
      throw new Error(`${tag} ladder max diff=${ladderMaxDiff.toFixed(4)} > 0.04`);
    }
    if (m.classAccuracy8of8 < 1.0) {
      throw new Error(`${tag} classAccuracy8of8=${m.classAccuracy8of8} < 1.0 (expected 8/8)`);
    }
    if (m.randomCosineMin < 0.97) {
      throw new Error(`${tag} randomCosineMin=${m.randomCosineMin} < 0.97`);
    }
    if (m.energyConservation < 0.90) {
      throw new Error(`${tag} energyConservation=${m.energyConservation} < 0.90`);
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

function main(): void {
  const tStart = performance.now();
  verifyFftParseval();
  verifyFloat16Codec();

  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const repoRoot = path.resolve(__dirname, '..');
  const outDir = path.join(repoRoot, 'assets', 'light-surface', 'baked');
  fs.mkdirSync(outDir, { recursive: true });

  console.log('Aspheric AI — Light Surface v2 Multi-Slit Green\'s-Function Baker');
  console.log(
    `Grid: NX=${NX}, NZ=${NZ} (NFFT=${NFFT}, ${TOTAL_STEPS} Strang steps) | K_DIFF=${K_DIFF} | Ctrl=${NZ_CTRL}×${NX_CTRL}`,
  );

  // Compute blank-slab (γ = 0, Δn ≡ 0) transfer matrix once (identical across all scenarios)
  const zerosPad = new Float64Array(NFFT);
  const blankBasisFields: RecordedField[] = [];
  for (let m = 0; m < NUM_CHANNELS; m++) {
    blankBasisFields.push(propagateAndRecordExact(UNIT_MODES[m], zerosPad, null));
  }
  const blankMatrix = projectTransferMatrix(blankBasisFields);

  const blueprints: readonly ScenarioBlueprint[] = [
    buildImageScenario(),
    buildAudioScenario(),
    buildLlmScenario(),
  ];

  const results: CompiledScenarioOutput[] = [];
  for (const bp of blueprints) {
    const t0 = performance.now();
    console.log(`\nCompiling scenario [${bp.index}] ${bp.id} (target=#${bp.targetIndex} "${bp.outputLabels[bp.targetIndex]}")...`);
    const res = compileAndVerifyScenario(bp, blankMatrix);
    const dt = ((performance.now() - t0) / 1000).toFixed(1);
    results.push(res);

    const m = res.meta.metrics;
    console.log(
      `  DONE [${bp.index}] ${bp.id} in ${dt}s | F_op=${m.operatorFidelity.toFixed(5)} | share=${m.targetPowerShare.toFixed(5)} | E=${m.energyConservation.toFixed(4)} | cosMin=${m.randomCosineMin.toFixed(4)} | 8/8=${m.classAccuracy8of8} | peakΔn=${m.peakDeltaN.toFixed(5)} | supErr=${res.superpositionMaxErr.toExponential(1)} | f16Err=${res.f16MaxRowRelErr.toExponential(2)} | ladDiff=${res.ladderMaxDiff.toFixed(4)}`,
    );
  }

  assertAllAcceptanceCriteria(results);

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

  // Remove obsolete v1 baked artifacts if present
  const obsoleteFiles = ['scenario-0.bin', 'scenario-1.bin', 'scenario-2.bin', 'baked-inline.js'];
  for (const file of obsoleteFiles) {
    const p = path.join(outDir, file);
    if (fs.existsSync(p)) {
      fs.unlinkSync(p);
    }
  }

  const elapsed = ((performance.now() - tStart) / 1000).toFixed(2);
  console.log(`\nALL 9 STRICT ACCEPTANCE ASSERTIONS PASSED in ${elapsed}s.`);
  console.log(`Wrote manifest.json + 3×(.green.f16, .dn.u16) -> ${outDir}`);
}

main();
