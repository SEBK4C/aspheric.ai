/**
 * Aspheric AI — Light Surface Pre-Baked Optical Wavefield Compiler
 *
 * Compiles 3 concrete signed 8x8 neural network layers into continuous
 * thin-film lithium niobate (LiNbO3) refractive-index patterns Δn(x,z)
 * and solves the paraxial Helmholtz / Beam Propagation equation via
 * Strang-split Split-Step Fourier BPM (SS-BPM) with exact Adjoint
 * Inverse-Design optimization on a padded radix-2 grid (NFFT = 256,
 * central waveguide region NX = 192, NZ = 128).
 *
 * PDE:
 *   ∂z E(x,z) = (i / 2k) ∂x² E(x,z) + i k0 Δn(x,z) E(x,z)
 *
 * Usage:
 *   npm run bake
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type {
  BakedWavefieldManifest,
  PhysicsSpec,
  ScanZTelemetry,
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
const SLAB_WIDTH_MM = 1.6;
const SLAB_THICKNESS_NM = 600;
const SPEED_OF_LIGHT_MM_PER_PS = 0.299792458;

// Normalized coordinates: x in [-1, 1] across NX = 192; z in [0, 1] across NZ = 128
const DX = 2.0 / NX; // 0.01041667
const DZ_SLICE = 1.0 / (NZ - 1);
const DZ_SUB = DZ_SLICE / SUBSTEPS;

// Effective normalized optical phase wavenumber k0 * L (rad) for physical Δn
const K0_EFF = ((2 * Math.PI) / (WAVELENGTH_NM * 1e-6)) * SLAB_LENGTH_MM; // ~17025.405 rad
// Normalized paraxial diffraction coefficient ensuring full-slab cross-coupling with zero Nyquist aliasing
const K_DIFF = 0.0054;

// 8 transverse input/output waveguide centers in x in [-0.77, +0.77]
const NUM_CHANNELS = 8;
const CHANNEL_X: readonly number[] = Array.from(
  { length: NUM_CHANNELS },
  (_, i) => -0.77 + (1.54 * i) / (NUM_CHANNELS - 1),
);
const MODE_SIGMA = 0.045;
const DETECTOR_SIGMA = 0.058;

// Maximum physical refractive-index contrast Δn in TFLN (etched rib + Pockels electro-optic tuning)
const MAX_ABS_DELTA_N = 0.0036;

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
};

// ---------------------------------------------------------------------------
// 2. Radix-2 Cooley-Tukey FFT (NFFT = 256, zero dependencies)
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

const TWIDDLE_COS_FWD = new Float64Array(NFFT);
const TWIDDLE_SIN_FWD = new Float64Array(NFFT);
for (let k = 0; k < NFFT; k++) {
  const angle = (-2 * Math.PI * k) / NFFT;
  TWIDDLE_COS_FWD[k] = Math.cos(angle);
  TWIDDLE_SIN_FWD[k] = Math.sin(angle);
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
        const wr = TWIDDLE_COS_FWD[twIdx];
        const wi = sign * TWIDDLE_SIN_FWD[twIdx];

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
// 3. Precomputed SS-BPM Propagator & Absorbing Boundary Layer
// ---------------------------------------------------------------------------

const X_PAD = new Float64Array(NFFT);
for (let i = 0; i < NFFT; i++) {
  X_PAD[i] = -1.0 + (i - PAD + 0.5) * DX;
}

const L_PAD = NFFT * DX;
const HALF_DIFF_COS = new Float64Array(NFFT);
const HALF_DIFF_SIN = new Float64Array(NFFT);
for (let m = 0; m < NFFT; m++) {
  const freqIdx = m <= NFFT / 2 ? m : m - NFFT;
  const kx = (2 * Math.PI * freqIdx) / L_PAD;
  const phase = -K_DIFF * kx * kx * (DZ_SUB * 0.5);
  HALF_DIFF_COS[m] = Math.cos(phase);
  HALF_DIFF_SIN[m] = Math.sin(phase);
}

// Smooth absorbing boundary layer strictly outside the central waveguide region (|x| > 1.02)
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

// Precomputed detector aperture weights w_k(ix) on the central NX grid
const DETECTOR_WEIGHTS: Float64Array[] = CHANNEL_X.map((cx) => {
  const w = new Float64Array(NX);
  for (let ix = 0; ix < NX; ix++) {
    const x = X_PAD[PAD + ix];
    const d = (x - cx) / DETECTOR_SIGMA;
    w[ix] = Math.exp(-0.5 * d * d);
  }
  return w;
});

function applyHalfDiffraction(re: Float64Array, im: Float64Array, adjoint: boolean): void {
  fftInPlace(re, im, false);
  const sign = adjoint ? -1 : 1;
  for (let m = 0; m < NFFT; m++) {
    const c = HALF_DIFF_COS[m];
    const s = sign * HALF_DIFF_SIN[m];
    const r = re[m];
    const ii = im[m];
    re[m] = r * c - ii * s;
    im[m] = r * s + ii * c;
  }
  fftInPlace(re, im, true);
}

// ---------------------------------------------------------------------------
// 4. Scenario Definitions (3 Distinct Concrete Neural Network Layers)
// ---------------------------------------------------------------------------

interface ScenarioBlueprint {
  readonly id: string;
  readonly index: number;
  readonly name: string;
  readonly shortName: string;
  readonly modelTag: string;
  readonly layerTag: string;
  readonly description: string;
  readonly inputVector: readonly number[];
  readonly inputLabels: readonly string[];
  readonly outputLabels: readonly string[];
  /** Signed 8x8 weight matrix W[outIdx][inIdx] in [-1, +1] */
  readonly weightMatrix: readonly (readonly number[])[];
  /** Base waveguide contrast multiplier */
  readonly archStrength: number;
  /** Seed for deterministic subtle braid stagger */
  readonly seed: number;
}

const SCENARIO_BLUEPRINTS: readonly ScenarioBlueprint[] = [
  {
    id: 'transformer-mlp',
    index: 0,
    name: 'Transformer MLP · Layer 18',
    shortName: 'MLP Layer 18',
    modelTag: 'Llama-Class 7B · FFN Down-Proj',
    layerTag: 'Layer 18 · 8×8 FFN Sub-Block',
    description:
      'Coherent 8-mode residual token embedding routed through graded-index LiNbO₃ Pockels waveguides implementing a signed FFN down-projection; constructive channels synthesize peak logit "matrix" while π-shifted channels cancel "crystal" and "silicon".',
    inputVector: [0.88, 0.42, 0.94, 0.65, 0.36, 0.82, 0.54, 0.71],
    inputLabels: ['tok₀', 'tok₁', 'tok₂', 'tok₃', 'tok₄', 'tok₅', 'tok₆', 'tok₇'],
    outputLabels: ['light', 'wave', 'matrix', 'phase', 'crystal', 'laser', 'index', 'silicon'],
    // Target peak: idx 2 ("matrix"), runners-up: idx 5 ("laser") & idx 0 ("light"),
    // destructive cancellations: idx 4 ("crystal") & idx 7 ("silicon")
    weightMatrix: [
      [0.78, 0.32, 0.46, -0.25, -0.34, 0.44, 0.22, -0.18], // light
      [0.14, 0.64, -0.28, 0.52, -0.41, -0.22, 0.48, 0.19], // wave
      [0.62, 0.38, 0.92, 0.54, -0.16, 0.74, 0.36, 0.42], // matrix (PEAK)
      [-0.22, 0.45, 0.34, 0.76, 0.28, -0.31, 0.52, -0.15], // phase
      [-0.58, -0.36, -0.44, 0.18, 0.22, -0.62, -0.28, -0.49], // crystal (cancelled -> 0)
      [0.35, -0.24, 0.58, 0.26, -0.32, 0.86, 0.44, 0.56], // laser
      [-0.31, 0.28, -0.18, 0.42, 0.51, -0.26, 0.68, 0.24], // index
      [-0.46, -0.52, -0.64, -0.29, 0.34, -0.38, -0.44, -0.35], // silicon (cancelled -> 0)
    ],
    archStrength: 0.00145,
    seed: 101,
  },
  {
    id: 'attention-head',
    index: 1,
    name: 'Attention Head Q·Kᵀ · Head 04',
    shortName: 'Attn Head 04',
    modelTag: 'Multi-Head Self-Attention · Optical Routing',
    layerTag: 'Head 04 · Cross-Slab Query-Key Routing',
    description:
      'Long-range optical query-key routing matrix braiding beams across the slab width; off-diagonal constructive couplings converge onto "merge" and "focus" while lateral inhibition suppresses "couple" and "norm".',
    inputVector: [0.92, 0.76, 0.34, 0.58, 0.46, 0.84, 0.90, 0.52],
    inputLabels: ['q₀', 'q₁', 'q₂', 'q₃', 'q₄', 'q₅', 'q₆', 'q₇'],
    outputLabels: ['route', 'focus', 'couple', 'shift', 'merge', 'gate', 'decay', 'norm'],
    // Target peak: idx 4 ("merge"), runners-up: idx 1 ("focus") & idx 6 ("decay"),
    // destructive cancellations: idx 2 ("couple") & idx 7 ("norm")
    weightMatrix: [
      [0.42, -0.35, 0.56, -0.28, 0.22, -0.18, 0.36, 0.44], // route
      [0.68, 0.74, -0.24, 0.48, -0.19, 0.52, 0.46, -0.22], // focus
      [-0.54, -0.42, 0.16, -0.46, -0.38, -0.51, -0.62, -0.28], // couple (cancelled -> 0)
      [-0.26, 0.32, 0.64, 0.58, 0.44, -0.34, 0.22, 0.38], // shift
      [0.76, 0.54, 0.28, 0.62, 0.68, 0.82, 0.78, 0.48], // merge (PEAK)
      [-0.38, 0.26, -0.44, 0.52, 0.66, 0.48, -0.24, 0.32], // gate
      [0.24, -0.18, -0.32, 0.34, 0.56, 0.74, 0.86, 0.64], // decay
      [-0.48, -0.56, -0.22, -0.38, -0.52, -0.44, -0.58, -0.36], // norm (cancelled -> 0)
    ],
    archStrength: 0.00148,
    seed: 202,
  },
  {
    id: 'vision-kernel',
    index: 2,
    name: 'Vision Edge-Kernel · Conv 06',
    shortName: 'Conv Kernel 06',
    modelTag: 'Spatial Feature Extractor · Signed ± Filter',
    layerTag: 'Conv 06 · Center-Surround & Sobel Operator',
    description:
      'Banded signed spatial convolution kernel implementing center-surround excitation and Sobel gradient extraction; sharp luminance transitions ignite "edge+" and "peak" while uniform regions destructively cancel "flat" and "null".',
    inputVector: [0.28, 0.94, 0.86, 0.38, 0.44, 0.96, 0.78, 0.32],
    inputLabels: ['p₀', 'p₁', 'p₂', 'p₃', 'p₄', 'p₅', 'p₆', 'p₇'],
    outputLabels: ['ridge', 'edge+', 'contour', 'corner', 'grad', 'peak', 'flat', 'null'],
    // Target peak: idx 1 ("edge+"), runners-up: idx 5 ("peak") & idx 3 ("corner"),
    // destructive cancellations: idx 6 ("flat") & idx 7 ("null")
    weightMatrix: [
      [0.72, 0.64, -0.46, -0.28, 0.14, 0.22, -0.34, -0.18], // ridge
      [-0.32, 0.94, 0.88, -0.36, 0.26, 0.68, 0.42, -0.24], // edge+ (PEAK)
      [-0.44, 0.48, 0.78, 0.56, -0.42, -0.24, 0.36, -0.16], // contour
      [0.24, 0.52, -0.26, 0.84, 0.62, 0.46, -0.38, 0.18], // corner
      [-0.18, -0.42, 0.34, 0.46, 0.76, 0.58, -0.48, -0.22], // grad
      [0.16, 0.44, 0.32, -0.28, 0.48, 0.96, 0.74, -0.32], // peak
      [-0.36, -0.58, -0.48, -0.22, -0.34, -0.62, 0.28, 0.18], // flat (cancelled -> 0)
      [-0.28, -0.64, -0.52, -0.36, -0.44, -0.58, -0.46, 0.22], // null (cancelled -> 0)
    ],
    archStrength: 0.00142,
    seed: 303,
  },
];

// ---------------------------------------------------------------------------
// 5. Architectural Weight-Compiled Δn_arch(x,z) + Smooth Electrode Basis
// ---------------------------------------------------------------------------

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Compiles an explicit signed 8x8 weight matrix W[out][in] into a physical,
 * sculpted LiNbO3 refractive-index waveguide architecture Δn_arch(x,z).
 */
function buildArchitecturalDeltaN(blueprint: ScenarioBlueprint): Float64Array[] {
  const dnSteps: Float64Array[] = Array.from({ length: TOTAL_STEPS }, () => new Float64Array(NFFT));
  const W = blueprint.weightMatrix;
  const amp = blueprint.archStrength;

  const hash01 = (a: number, b: number): number => {
    const s = Math.sin(a * 12.9898 + b * 78.233 + blueprint.seed * 3.17) * 43758.5453;
    return s - Math.floor(s);
  };

  for (let s = 0; s < TOTAL_STEPS; s++) {
    const z = (s + 0.5) / TOTAL_STEPS;
    const row = dnSteps[s];

    const inEnv = 1.0 - smoothstep(0.05, 0.17, z);
    const outEnv = smoothstep(0.83, 0.95, z);
    const coreEnv = smoothstep(0.04, 0.15, z) * (1.0 - smoothstep(0.86, 0.97, z));

    for (let ix = 0; ix < NX; ix++) {
      const iPad = PAD + ix;
      const x = X_PAD[iPad];
      const edgeFade = 1.0 - smoothstep(0.86, 0.97, Math.abs(x));
      if (edgeFade <= 0) continue;

      let val = 0.0;

      // 1) Input & output waveguide stubs
      if (inEnv > 0 || outEnv > 0) {
        for (let c = 0; c < NUM_CHANNELS; c++) {
          const dx = x - CHANNEL_X[c];
          const g = Math.exp(-(dx * dx) / (2 * 0.036 * 0.036));
          val += amp * 0.62 * inEnv * g;
          val += amp * 0.68 * outEnv * g;
        }
      }

      // 2) Signed curved GRIN routing tracks from W[out][in]
      if (coreEnv > 0) {
        for (let outIdx = 0; outIdx < NUM_CHANNELS; outIdx++) {
          const xOut = CHANNEL_X[outIdx];
          for (let inIdx = 0; inIdx < NUM_CHANNELS; inIdx++) {
            const w = W[outIdx][inIdx];
            const absW = Math.abs(w);
            if (absW < 0.24) continue;

            const xIn = CHANNEL_X[inIdx];
            const zCenter = 0.44 + 0.12 * (hash01(outIdx, inIdx) - 0.5);
            const zSpan = 0.72;
            const u = Math.max(0, Math.min(1, (z - (zCenter - zSpan * 0.5)) / zSpan));
            const sCurve = u * u * (3 - 2 * u);
            const bow = 0.036 * Math.sin(Math.PI * u) * (outIdx >= inIdx ? 1 : -1);
            const xPath = xIn + (xOut - xIn) * sCurve + bow;

            const dx = x - xPath;
            const trackSigma = w > 0 ? 0.036 : 0.044;
            const profile = Math.exp(-(dx * dx) / (2 * trackSigma * trackSigma));

            const trackWeight = w > 0 ? w * 0.36 : w * 0.48;
            val += amp * coreEnv * trackWeight * profile;
          }
        }
      }

      const satLimit = amp * 1.15;
      row[iPad] = satLimit * Math.tanh(val / satLimit) * edgeFade;
    }
  }

  return dnSteps;
}

// ---------------------------------------------------------------------------
// 6. Smooth 2D Pockels Electrode Basis for Adjoint Inverse Design
// ---------------------------------------------------------------------------

// Smooth 2D programmable electrode grid (NZ_CTRL x NX_CTRL) mapped to (TOTAL_STEPS x NX)
const NX_CTRL = 32;
const NZ_CTRL = 20;

const CTRL_X_CENTERS = Array.from(
  { length: NX_CTRL },
  (_, j) => -0.86 + (1.72 * j) / (NX_CTRL - 1),
);
const CTRL_Z_CENTERS = Array.from(
  { length: NZ_CTRL },
  (_, i) => 0.06 + (0.86 * i) / (NZ_CTRL - 1),
);
const CTRL_SIGMA_X = 0.044;
const CTRL_SIGMA_Z = 0.044;

const BASIS_X: Float64Array[] = Array.from({ length: NX }, (_, ix) => {
  const x = X_PAD[PAD + ix];
  const edgeFade = 1.0 - smoothstep(0.84, 0.96, Math.abs(x));
  const row = new Float64Array(NX_CTRL);
  for (let j = 0; j < NX_CTRL; j++) {
    const d = (x - CTRL_X_CENTERS[j]) / CTRL_SIGMA_X;
    row[j] = Math.exp(-0.5 * d * d) * edgeFade;
  }
  return row;
});

const BASIS_Z: Float64Array[] = Array.from({ length: TOTAL_STEPS }, (_, s) => {
  const z = (s + 0.5) / TOTAL_STEPS;
  const zFade = smoothstep(0.02, 0.09, z) * (1.0 - smoothstep(0.91, 0.98, z));
  const row = new Float64Array(NZ_CTRL);
  for (let i = 0; i < NZ_CTRL; i++) {
    const d = (z - CTRL_Z_CENTERS[i]) / CTRL_SIGMA_Z;
    row[i] = Math.exp(-0.5 * d * d) * zFade;
  }
  return row;
});

function synthesizeDeltaN(
  dnArch: readonly Float64Array[],
  ctrlParams: Float64Array,
  dnTotal: Float64Array[],
  dnRawCombined: Float64Array[] | null,
  optScale: number,
): void {
  const zProj = new Float64Array(NX_CTRL);
  for (let s = 0; s < TOTAL_STEPS; s++) {
    const bz = BASIS_Z[s];
    zProj.fill(0);
    for (let iz = 0; iz < NZ_CTRL; iz++) {
      const bzVal = bz[iz];
      if (bzVal < 1e-6) continue;
      const offset = iz * NX_CTRL;
      for (let jx = 0; jx < NX_CTRL; jx++) {
        zProj[jx] += bzVal * ctrlParams[offset + jx];
      }
    }

    const archRow = dnArch[s];
    const outRow = dnTotal[s];
    const rawRow = dnRawCombined ? dnRawCombined[s] : null;
    outRow.fill(0);
    for (let ix = 0; ix < NX; ix++) {
      const bx = BASIS_X[ix];
      let optVal = 0;
      for (let jx = 0; jx < NX_CTRL; jx++) {
        optVal += bx[jx] * zProj[jx];
      }
      const combined = archRow[PAD + ix] + optScale * optVal;
      if (rawRow !== null) rawRow[ix] = combined;
      outRow[PAD + ix] = MAX_ABS_DELTA_N * Math.tanh(combined / MAX_ABS_DELTA_N);
    }
  }
}

// ---------------------------------------------------------------------------
// 7. Forward & Exact Adjoint Split-Step Fourier BPM Solver
// ---------------------------------------------------------------------------

function createInputField(
  inputVector: readonly number[],
  singleChannelIdx = -1,
): { re: Float64Array; im: Float64Array } {
  const re = new Float64Array(NFFT);
  const im = new Float64Array(NFFT);
  for (let c = 0; c < NUM_CHANNELS; c++) {
    if (singleChannelIdx >= 0 && c !== singleChannelIdx) continue;
    // Power-proportional input encoding: |E(x_c, 0)|² = x_c
    const amp = Math.sqrt(Math.max(0, inputVector[c]));
    const cx = CHANNEL_X[c];
    for (let i = 0; i < NFFT; i++) {
      const dx = X_PAD[i] - cx;
      re[i] += amp * Math.exp(-(dx * dx) / (2 * MODE_SIGMA * MODE_SIGMA));
    }
  }
  return { re, im };
}

function measureDetectorPowers(re: Float64Array, im: Float64Array): Float64Array {
  const powers = new Float64Array(NUM_CHANNELS);
  for (let k = 0; k < NUM_CHANNELS; k++) {
    const w = DETECTOR_WEIGHTS[k];
    let sum = 0;
    for (let ix = 0; ix < NX; ix++) {
      const r = re[PAD + ix];
      const ii = im[PAD + ix];
      sum += w[ix] * (r * r + ii * ii);
    }
    powers[k] = sum * DX;
  }
  return powers;
}

function cosineSimilarity(a: ArrayLike<number>, b: ArrayLike<number>): number {
  let dot = 0;
  let na = 0;
  let nb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];
  }
  if (na <= 1e-18 || nb <= 1e-18) return 0;
  return dot / (Math.sqrt(na) * Math.sqrt(nb));
}

function computeTargetLogits(
  weightMatrix: readonly (readonly number[])[],
  inputVector: readonly number[],
): number[] {
  const raw = new Array<number>(NUM_CHANNELS).fill(0);
  let maxVal = 0;
  for (let j = 0; j < NUM_CHANNELS; j++) {
    let sum = 0;
    for (let i = 0; i < NUM_CHANNELS; i++) {
      sum += weightMatrix[j][i] * inputVector[i];
    }
    const relu = Math.max(0, sum);
    raw[j] = relu;
    if (relu > maxVal) maxVal = relu;
  }
  return raw.map((v) => (maxVal > 1e-12 ? v / maxVal : 0));
}

function runAdjointOptimization(
  blueprint: ScenarioBlueprint,
  targetLogits: readonly number[],
  dnArch: readonly Float64Array[],
  verifyGradient: boolean,
): { dnTotal: Float64Array[]; finalCosine: number; iterationsUsed: number } {
  const numParams = NZ_CTRL * NX_CTRL;
  const ctrlParams = new Float64Array(numParams);
  const adamM = new Float64Array(numParams);
  const adamV = new Float64Array(numParams);
  const paramGrad = new Float64Array(numParams);

  const dnTotal: Float64Array[] = Array.from({ length: TOTAL_STEPS }, () => new Float64Array(NFFT));
  const dnRawCombined: Float64Array[] = Array.from(
    { length: TOTAL_STEPS },
    () => new Float64Array(NX),
  );
  const savedE2Re: Float64Array[] = Array.from(
    { length: TOTAL_STEPS },
    () => new Float64Array(NFFT),
  );
  const savedE2Im: Float64Array[] = Array.from(
    { length: TOTAL_STEPS },
    () => new Float64Array(NFFT),
  );
  const savedCosPhi: Float64Array[] = Array.from(
    { length: TOTAL_STEPS },
    () => new Float64Array(NFFT),
  );
  const savedSinPhi: Float64Array[] = Array.from(
    { length: TOTAL_STEPS },
    () => new Float64Array(NFFT),
  );

  const initField = createInputField(blueprint.inputVector);
  let inputPower = 0;
  for (let ix = 0; ix < NX; ix++) {
    const r = initField.re[PAD + ix];
    const ii = initField.im[PAD + ix];
    inputPower += (r * r + ii * ii) * DX;
  }

  let targetNorm = 0;
  for (let k = 0; k < NUM_CHANNELS; k++) targetNorm += targetLogits[k] * targetLogits[k];
  targetNorm = Math.sqrt(targetNorm);
  const yHat = targetLogits.map((v) => v / targetNorm);

  const targetDetectorSum = inputPower * 0.68;
  const optScale = 0.0009;
  const maxIterations = 90;
  const lr = 0.008;
  const beta1 = 0.9;
  const beta2 = 0.999;
  const eps = 1e-8;
  const l2Reg = 0.0004;
  const smoothReg = 0.0012;

  const re = new Float64Array(NFFT);
  const im = new Float64Array(NFFT);
  const adjRe = new Float64Array(NFFT);
  const adjIm = new Float64Array(NFFT);
  const dLddnSlice = new Float64Array(NX);
  const zGradBuf = new Float64Array(NX_CTRL);

  const evaluateForwardAndAdjoint = (
    params: Float64Array,
    computeGrad: boolean,
  ): { loss: number; cosSim: number } => {
    synthesizeDeltaN(dnArch, params, dnTotal, dnRawCombined, optScale);

    re.set(initField.re);
    im.set(initField.im);

    for (let s = 0; s < TOTAL_STEPS; s++) {
      applyHalfDiffraction(re, im, false);
      const dnRow = dnTotal[s];
      const e2r = savedE2Re[s];
      const e2i = savedE2Im[s];
      const cPhi = savedCosPhi[s];
      const sPhi = savedSinPhi[s];
      for (let i = 0; i < NFFT; i++) {
        const phi = K0_EFF * dnRow[i] * DZ_SUB;
        const c = Math.cos(phi);
        const sn = Math.sin(phi);
        cPhi[i] = c;
        sPhi[i] = sn;
        const r = re[i];
        const ii = im[i];
        const nr = r * c - ii * sn;
        const ni = r * sn + ii * c;
        e2r[i] = nr;
        e2i[i] = ni;
        const ab = ABSORB_MASK[i];
        re[i] = nr * ab;
        im[i] = ni * ab;
      }
      applyHalfDiffraction(re, im, false);
    }

    const powers = measureDetectorPowers(re, im);
    let dot = 0;
    let pNormSq = 0;
    let pSum = 0;
    for (let k = 0; k < NUM_CHANNELS; k++) {
      dot += powers[k] * yHat[k];
      pNormSq += powers[k] * powers[k];
      pSum += powers[k];
    }
    const pNorm = Math.sqrt(pNormSq + 1e-18);
    const cosSim = dot / pNorm;

    const effDiff = (pSum - targetDetectorSum) / inputPower;
    let nullLoss = 0;
    for (let k = 0; k < NUM_CHANNELS; k++) {
      if (targetLogits[k] <= 1e-4) {
        const pk = powers[k] / inputPower;
        nullLoss += 0.35 * pk * pk;
      }
    }
    // Gentle soft-ceiling on narrow needle hotspots so output beams form broad, luminous 3D lobes
    const intensityCap = 1.55;
    const capWeight = 0.06;
    let capLoss = 0;
    for (let ix = 0; ix < NX; ix++) {
      const r = re[PAD + ix];
      const ii = im[PAD + ix];
      const excess = r * r + ii * ii - intensityCap;
      if (excess > 0) {
        capLoss += capWeight * excess * excess * DX;
      }
    }
    const dataLoss = 1.0 - cosSim + 0.14 * effDiff * effDiff + nullLoss + capLoss;

    if (!computeGrad) {
      return { loss: dataLoss, cosSim };
    }

    const dLdI = new Float64Array(NUM_CHANNELS);
    const effCoeff = (0.28 * effDiff) / inputPower;
    for (let k = 0; k < NUM_CHANNELS; k++) {
      const dCosdIk = yHat[k] / pNorm - (dot * powers[k]) / (pNorm * pNorm * pNorm);
      const nullGrad =
        targetLogits[k] <= 1e-4 ? (0.7 * powers[k]) / (inputPower * inputPower) : 0;
      dLdI[k] = -dCosdIk + effCoeff + nullGrad;
    }

    adjRe.fill(0);
    adjIm.fill(0);
    for (let ix = 0; ix < NX; ix++) {
      let weightSum = 0;
      for (let k = 0; k < NUM_CHANNELS; k++) {
        weightSum += dLdI[k] * DETECTOR_WEIGHTS[k][ix];
      }
      const r = re[PAD + ix];
      const ii = im[PAD + ix];
      const excess = r * r + ii * ii - intensityCap;
      const capGrad = excess > 0 ? 4.0 * capWeight * excess * DX : 0;
      const scale = 2.0 * DX * weightSum + capGrad;
      adjRe[PAD + ix] = scale * r;
      adjIm[PAD + ix] = scale * ii;
    }

    paramGrad.fill(0);
    for (let s = TOTAL_STEPS - 1; s >= 0; s--) {
      applyHalfDiffraction(adjRe, adjIm, true);

      const rawRow = dnRawCombined[s];
      const e2r = savedE2Re[s];
      const e2i = savedE2Im[s];
      const cPhi = savedCosPhi[s];
      const sPhi = savedSinPhi[s];

      for (let i = 0; i < NFFT; i++) {
        const ab = ABSORB_MASK[i];
        const l2r = adjRe[i] * ab;
        const l2i = adjIm[i] * ab;

        if (i >= PAD && i < PAD + NX) {
          const ix = i - PAD;
          // Exact adjoint phase-screen derivative:
          // dL/d(Δn) = -k0 * dz * Im(conj(λ2) * E2) = -k0 * dz * (λ2r * E2i - λ2i * E2r)
          const imProd = l2r * e2i[i] - l2i * e2r[i];
          const dLdDnTotal = -K0_EFF * DZ_SUB * imProd;
          const th = Math.tanh(rawRow[ix] / MAX_ABS_DELTA_N);
          const sech2 = 1.0 - th * th;
          dLddnSlice[ix] = dLdDnTotal * sech2 * optScale;
        }

        // Conjugate phase step: exp(-i * phi) = cos(phi) - i * sin(phi)
        const c = cPhi[i];
        const sn = -sPhi[i];
        adjRe[i] = l2r * c - l2i * sn;
        adjIm[i] = l2r * sn + l2i * c;
      }

      zGradBuf.fill(0);
      for (let ix = 0; ix < NX; ix++) {
        const g = dLddnSlice[ix];
        const bx = BASIS_X[ix];
        for (let jx = 0; jx < NX_CTRL; jx++) {
          zGradBuf[jx] += g * bx[jx];
        }
      }
      const bz = BASIS_Z[s];
      for (let iz = 0; iz < NZ_CTRL; iz++) {
        const bzVal = bz[iz];
        if (bzVal < 1e-6) continue;
        const off = iz * NX_CTRL;
        for (let jx = 0; jx < NX_CTRL; jx++) {
          paramGrad[off + jx] += bzVal * zGradBuf[jx];
        }
      }

      applyHalfDiffraction(adjRe, adjIm, true);
    }

    return { loss: dataLoss, cosSim };
  };

  // Optional one-time finite-difference verification of exact adjoint gradient
  if (verifyGradient) {
    evaluateForwardAndAdjoint(ctrlParams, true);
    const probeIndices = [
      Math.floor(NZ_CTRL * 0.3) * NX_CTRL + Math.floor(NX_CTRL * 0.35),
      Math.floor(NZ_CTRL * 0.55) * NX_CTRL + Math.floor(NX_CTRL * 0.6),
    ];
    const h = 1e-5;
    for (const pIdx of probeIndices) {
      const analytic = paramGrad[pIdx];
      const probe = new Float64Array(ctrlParams);
      probe[pIdx] = ctrlParams[pIdx] + h;
      const lp = evaluateForwardAndAdjoint(probe, false).loss;
      probe[pIdx] = ctrlParams[pIdx] - h;
      const lm = evaluateForwardAndAdjoint(probe, false).loss;
      const numeric = (lp - lm) / (2 * h);
      const relErr = Math.abs(analytic - numeric) / (Math.abs(numeric) + 1e-8);
      if (!Number.isFinite(analytic) || !Number.isFinite(relErr) || relErr > 1e-3) {
        throw new Error(
          `Adjoint gradient mismatch at param ${pIdx}: analytic=${analytic}, numeric=${numeric}, relErr=${relErr}`,
        );
      }
    }
  }

  let bestCos = -1;
  let bestParams = new Float64Array(ctrlParams);
  let iterationsUsed = 0;

  for (let iter = 1; iter <= maxIterations; iter++) {
    iterationsUsed = iter;
    const { cosSim } = evaluateForwardAndAdjoint(ctrlParams, true);

    if (cosSim > bestCos) {
      bestCos = cosSim;
      bestParams = new Float64Array(ctrlParams);
    }

    if (cosSim >= 0.998 && iter >= 30) {
      break;
    }

    // Add gentle smoothness + L2 regularization on Pockels control electrodes
    for (let iz = 0; iz < NZ_CTRL; iz++) {
      for (let jx = 0; jx < NX_CTRL; jx++) {
        const idx = iz * NX_CTRL + jx;
        const v = ctrlParams[idx];
        let reg = l2Reg * v;
        if (jx > 0) reg += smoothReg * (v - ctrlParams[idx - 1]);
        if (jx < NX_CTRL - 1) reg += smoothReg * (v - ctrlParams[idx + 1]);
        if (iz > 0) reg += smoothReg * (v - ctrlParams[idx - NX_CTRL]);
        if (iz < NZ_CTRL - 1) reg += smoothReg * (v - ctrlParams[idx + NX_CTRL]);
        paramGrad[idx] += reg;
      }
    }

    const stepLr = lr * (0.2 + 0.8 * 0.5 * (1 + Math.cos((Math.PI * iter) / maxIterations)));
    const b1Corr = 1 - Math.pow(beta1, iter);
    const b2Corr = 1 - Math.pow(beta2, iter);

    for (let p = 0; p < numParams; p++) {
      const g = paramGrad[p];
      adamM[p] = beta1 * adamM[p] + (1 - beta1) * g;
      adamV[p] = beta2 * adamV[p] + (1 - beta2) * g * g;
      const mHat = adamM[p] / b1Corr;
      const vHat = adamV[p] / b2Corr;
      ctrlParams[p] -= (stepLr * mHat) / (Math.sqrt(vHat) + eps);
      ctrlParams[p] = Math.max(-2.2, Math.min(2.2, ctrlParams[p]));
    }
  }

  synthesizeDeltaN(dnArch, bestParams, dnTotal, null, optScale);
  return { dnTotal, finalCosine: bestCos, iterationsUsed };
}

// ---------------------------------------------------------------------------
// 8. Full Wavefield Recording, Coherent vs. Incoherent Interference & Packing
// ---------------------------------------------------------------------------

interface PropagatedField {
  readonly reSlices: Float64Array[];
  readonly imSlices: Float64Array[];
  readonly intensitySlices: Float64Array[];
}

function propagateAndRecord(
  initField: { re: Float64Array; im: Float64Array },
  dnSteps: readonly Float64Array[] | null,
): PropagatedField {
  const re = new Float64Array(initField.re);
  const im = new Float64Array(initField.im);

  const reSlices: Float64Array[] = [];
  const imSlices: Float64Array[] = [];
  const intensitySlices: Float64Array[] = [];

  const recordSlice = (): void => {
    const rOut = new Float64Array(NX);
    const iOut = new Float64Array(NX);
    const intOut = new Float64Array(NX);
    for (let ix = 0; ix < NX; ix++) {
      const rv = re[PAD + ix];
      const iv = im[PAD + ix];
      rOut[ix] = rv;
      iOut[ix] = iv;
      intOut[ix] = rv * rv + iv * iv;
    }
    reSlices.push(rOut);
    imSlices.push(iOut);
    intensitySlices.push(intOut);
  };

  recordSlice(); // iz = 0

  for (let s = 0; s < TOTAL_STEPS; s++) {
    applyHalfDiffraction(re, im, false);
    const dnRow = dnSteps ? dnSteps[s] : null;
    for (let i = 0; i < NFFT; i++) {
      let r = re[i];
      let ii = im[i];
      if (dnRow !== null) {
        const phi = K0_EFF * dnRow[i] * DZ_SUB;
        const c = Math.cos(phi);
        const sn = Math.sin(phi);
        const nr = r * c - ii * sn;
        const ni = r * sn + ii * c;
        r = nr;
        ii = ni;
      }
      const ab = ABSORB_MASK[i];
      re[i] = r * ab;
      im[i] = ii * ab;
    }
    applyHalfDiffraction(re, im, false);

    if ((s + 1) % SUBSTEPS === 0) {
      recordSlice();
    }
  }

  return { reSlices, imSlices, intensitySlices };
}

function smoothField2D(src: Float64Array, nx: number, nz: number, passes: number): Float64Array {
  const cur = new Float64Array(src);
  const tmp = new Float64Array(src.length);

  for (let p = 0; p < passes; p++) {
    for (let iz = 0; iz < nz; iz++) {
      const row = iz * nx;
      for (let ix = 0; ix < nx; ix++) {
        const l = cur[row + Math.max(0, ix - 1)];
        const c = cur[row + ix];
        const r = cur[row + Math.min(nx - 1, ix + 1)];
        tmp[row + ix] = 0.25 * l + 0.5 * c + 0.25 * r;
      }
    }
    for (let iz = 0; iz < nz; iz++) {
      const rUp = Math.max(0, iz - 1) * nx;
      const rMid = iz * nx;
      const rDn = Math.min(nz - 1, iz + 1) * nx;
      for (let ix = 0; ix < nx; ix++) {
        cur[rMid + ix] = 0.25 * tmp[rUp + ix] + 0.5 * tmp[rMid + ix] + 0.25 * tmp[rDn + ix];
      }
    }
  }
  return cur;
}

interface CompiledScenarioResult {
  readonly meta: ScenarioMetadata;
  readonly binaryBuffer: Buffer;
  readonly meanConstructive: number;
  readonly meanDestructive: number;
  readonly iterationsUsed: number;
}

function compileScenario(blueprint: ScenarioBlueprint): CompiledScenarioResult {
  const targetLogits = computeTargetLogits(blueprint.weightMatrix, blueprint.inputVector);
  const dnArch = buildArchitecturalDeltaN(blueprint);

  // 1) Adjoint SS-BPM inverse-design optimization (verify exact adjoint gradient on scenario 0)
  const { dnTotal, iterationsUsed } = runAdjointOptimization(
    blueprint,
    targetLogits,
    dnArch,
    blueprint.index === 0,
  );

  // 2) Full coherent forward propagation through optimized Δn(x,z)
  const initFull = createInputField(blueprint.inputVector);
  const fullField = propagateAndRecord(initFull, dnTotal);

  // 3) Free-space unmodulated diffraction reference (Δn = 0)
  const freeField = propagateAndRecord(initFull, null);

  // 4) Exact multi-beam incoherent intensity sum: I_incoh(x,z) = Σ_i |E_i(x,z)|²
  const incoherentSum: Float64Array[] = Array.from({ length: NZ }, () => new Float64Array(NX));
  for (let c = 0; c < NUM_CHANNELS; c++) {
    const initSingle = createInputField(blueprint.inputVector, c);
    const singleField = propagateAndRecord(initSingle, dnTotal);
    for (let iz = 0; iz < NZ; iz++) {
      const dst = incoherentSum[iz];
      const src = singleField.intensitySlices[iz];
      for (let ix = 0; ix < NX; ix++) {
        dst[ix] += src[ix];
      }
    }
  }

  // 5) Sample Δn(x,z) at the NZ saved slices and compute bounds + interferenceSign
  const totalPixels = NX * NZ;
  const intensityPlane = new Float64Array(totalPixels);
  const phasePlane = new Float64Array(totalPixels);
  const deltaNPlane = new Float64Array(totalPixels);
  const rawInterfPlane = new Float64Array(totalPixels);

  let intensityMax = 0;
  let peakDeltaN = 0;

  for (let iz = 0; iz < NZ; iz++) {
    const stepIdx = iz === 0 ? 0 : Math.min(TOTAL_STEPS - 1, iz * SUBSTEPS - 1);
    const dnStepRow = dnTotal[stepIdx];
    const reSlice = fullField.reSlices[iz];
    const imSlice = fullField.imSlices[iz];
    const intSlice = fullField.intensitySlices[iz];
    const freeSlice = freeField.intensitySlices[iz];
    const incohSlice = incoherentSum[iz];

    let sliceMeanInt = 0;
    for (let ix = 0; ix < NX; ix++) sliceMeanInt += intSlice[ix];
    sliceMeanInt = Math.max(1e-6, sliceMeanInt / NX);

    const rowOff = iz * NX;
    for (let ix = 0; ix < NX; ix++) {
      const intVal = intSlice[ix];
      const dnVal = dnStepRow[PAD + ix];
      intensityPlane[rowOff + ix] = intVal;
      phasePlane[rowOff + ix] = Math.atan2(imSlice[ix], reSlice[ix]);
      deltaNPlane[rowOff + ix] = dnVal;

      if (intVal > intensityMax) intensityMax = intVal;
      const absDn = Math.abs(dnVal);
      if (absDn > peakDeltaN) peakDeltaN = absDn;

      // Exact physics interference contrast:
      //  - Coherent multi-beam interference: (I_coh - I_incoh) / (I_coh + I_incoh + eps)
      //  - Modulated focusing gain vs. free diffraction: (I_coh - I_free) / (I_coh + I_free + eps)
      const epsI = 0.03 * sliceMeanInt;
      const multiBeamInterf = (intVal - incohSlice[ix]) / (intVal + incohSlice[ix] + epsI);
      const diffractionGain = (intVal - freeSlice[ix]) / (intVal + freeSlice[ix] + epsI);
      const localPresence = Math.min(
        1.0,
        (intVal + incohSlice[ix] + 0.5 * freeSlice[ix]) / (0.28 * sliceMeanInt),
      );

      const combined = (0.62 * multiBeamInterf + 0.38 * diffractionGain) * localPresence;
      rawInterfPlane[rowOff + ix] = Math.tanh(3.1 * combined);
    }
  }

  // Light 1-pass smoothing preserves sharp interference fringes while removing sub-pixel jitter
  const interfPlane = smoothField2D(rawInterfPlane, NX, NZ, 1);
  for (let i = 0; i < totalPixels; i++) {
    interfPlane[i] = Math.max(-1, Math.min(1, interfPlane[i]));
  }

  // 6) Optical detector readout at z = L (iz = NZ - 1) & metrics
  const outRePad = new Float64Array(NFFT);
  const outImPad = new Float64Array(NFFT);
  for (let ix = 0; ix < NX; ix++) {
    outRePad[PAD + ix] = fullField.reSlices[NZ - 1][ix];
    outImPad[PAD + ix] = fullField.imSlices[NZ - 1][ix];
  }
  const rawOpticalPowers = measureDetectorPowers(outRePad, outImPad);
  let maxOptPower = 0;
  for (let k = 0; k < NUM_CHANNELS; k++) {
    if (rawOpticalPowers[k] > maxOptPower) maxOptPower = rawOpticalPowers[k];
  }
  const opticalLogits = Array.from(rawOpticalPowers, (p) =>
    maxOptPower > 1e-12 ? Number((p / maxOptPower).toFixed(4)) : 0,
  );
  const roundedTargetLogits = targetLogits.map((v) => Number(v.toFixed(4)));

  const temp = 0.25;
  const maxLogit = Math.max(...opticalLogits);
  const expVals = opticalLogits.map((v) => Math.exp((v - maxLogit) / temp));
  const expSum = expVals.reduce((a, b) => a + b, 0);
  const softmaxProbs = expVals.map((e) => Number((e / expSum).toFixed(4)));

  let topOutputIndex = 0;
  for (let k = 1; k < NUM_CHANNELS; k++) {
    if (opticalLogits[k] > opticalLogits[topOutputIndex]) topOutputIndex = k;
  }

  const slicePower = (iz: number): number => {
    const s = fullField.intensitySlices[iz];
    let sum = 0;
    for (let ix = 0; ix < NX; ix++) sum += s[ix];
    return sum * DX;
  };
  const p0 = slicePower(0);
  const pEnd = slicePower(NZ - 1);
  const energyConservation = pEnd / p0;

  const cosSim = cosineSimilarity(targetLogits, rawOpticalPowers);

  let positiveWeightCount = 0;
  let negativeWeightCount = 0;
  for (const row of blueprint.weightMatrix) {
    for (const w of row) {
      if (w > 0) positiveWeightCount++;
      else if (w < 0) negativeWeightCount++;
    }
  }

  const opticalLatencyPs = Number(
    ((GROUP_INDEX_NG * SLAB_LENGTH_MM) / SPEED_OF_LIGHT_MM_PER_PS).toFixed(2),
  );
  let meanAbsDnAll = 0;
  for (let i = 0; i < totalPixels; i++) meanAbsDnAll += Math.abs(deltaNPlane[i]);
  meanAbsDnAll /= totalPixels;
  const estimatedEnergyFjPerMac = Number((3.8 + (meanAbsDnAll / MAX_ABS_DELTA_N) * 4.5).toFixed(2));

  // 7) Pre-computed zTelemetry (32 evenly spaced slices along z in [0, 1])
  const TELEMETRY_SAMPLES = 32;
  const zTelemetry: ScanZTelemetry[] = [];
  let sumConstructive = 0;
  let sumDestructive = 0;

  for (let t = 0; t < TELEMETRY_SAMPLES; t++) {
    const z = t / (TELEMETRY_SAMPLES - 1);
    const iz = Math.round(z * (NZ - 1));
    const intSlice = fullField.intensitySlices[iz];
    const incohSlice = incoherentSum[iz];
    const freeSlice = freeField.intensitySlices[iz];
    const rowOff = iz * NX;

    let posWeight = 0;
    let negWeight = 0;
    let weightDenom = 0;
    let slicePeak = 0;
    let sliceDnSum = 0;

    for (let ix = 0; ix < NX; ix++) {
      const intVal = intSlice[ix];
      // Weight by combined coherent + incoherent + free optical presence so dark cancelled zones are counted accurately
      const wEnergy = 0.4 * intVal + 0.4 * incohSlice[ix] + 0.2 * freeSlice[ix];
      const sig = interfPlane[rowOff + ix];
      if (sig > 0) posWeight += wEnergy * sig;
      else negWeight += wEnergy * -sig;
      weightDenom += wEnergy;

      if (intVal > slicePeak) slicePeak = intVal;
      sliceDnSum += Math.abs(deltaNPlane[rowOff + ix]);
    }

    const constructiveFraction = weightDenom > 1e-12 ? posWeight / weightDenom : 0;
    const destructiveFraction = weightDenom > 1e-12 ? negWeight / weightDenom : 0;
    sumConstructive += constructiveFraction;
    sumDestructive += destructiveFraction;

    const bins = new Array<number>(NUM_CHANNELS).fill(0);
    let maxBin = 0;
    for (let k = 0; k < NUM_CHANNELS; k++) {
      const w = DETECTOR_WEIGHTS[k];
      let b = 0;
      for (let ix = 0; ix < NX; ix++) b += w[ix] * intSlice[ix];
      bins[k] = b;
      if (b > maxBin) maxBin = b;
    }
    const channelProfile = bins.map((b) => (maxBin > 1e-12 ? Number((b / maxBin).toFixed(4)) : 0));

    zTelemetry.push({
      z: Number(z.toFixed(4)),
      constructiveFraction: Number(constructiveFraction.toFixed(4)),
      destructiveFraction: Number(destructiveFraction.toFixed(4)),
      totalPower: Number((slicePower(iz) / p0).toFixed(4)),
      peakIntensity: Number((slicePeak / intensityMax).toFixed(4)),
      meanAbsDeltaN: Number((sliceDnSum / NX).toFixed(6)),
      activeWeightStage: Math.min(7, Math.floor(z * 8)),
      channelProfile,
    });
  }

  // 8) Encode exact 4-plane Uint16 little-endian binary payload
  const dnMin = -peakDeltaN;
  const dnMax = peakDeltaN;
  const dnSpan = dnMax - dnMin;

  const byteLength = 4 * totalPixels * 2;
  const buffer = Buffer.allocUnsafe(byteLength);
  const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);

  const encodeU16 = (norm01: number): number => {
    const clamped = Math.max(0, Math.min(1, norm01));
    return Math.round(clamped * 65535);
  };

  for (let i = 0; i < totalPixels; i++) {
    view.setUint16(i * 2, encodeU16(intensityPlane[i] / intensityMax), true);
    view.setUint16((totalPixels + i) * 2, encodeU16((phasePlane[i] + Math.PI) / (2 * Math.PI)), true);
    view.setUint16((2 * totalPixels + i) * 2, encodeU16((deltaNPlane[i] - dnMin) / dnSpan), true);
    view.setUint16((3 * totalPixels + i) * 2, encodeU16((interfPlane[i] + 1) * 0.5), true);
  }

  const binaryFile = `scenario-${blueprint.index}.bin`;

  const meta: ScenarioMetadata = {
    id: blueprint.id,
    index: blueprint.index,
    name: blueprint.name,
    shortName: blueprint.shortName,
    modelTag: blueprint.modelTag,
    layerTag: blueprint.layerTag,
    description: blueprint.description,
    binaryFile,
    byteLength,
    inputVector: blueprint.inputVector,
    inputLabels: blueprint.inputLabels,
    weightMatrix: blueprint.weightMatrix,
    targetLogits: roundedTargetLogits,
    opticalLogits,
    softmaxProbs,
    outputLabels: blueprint.outputLabels,
    topOutputIndex,
    metrics: {
      energyConservation: Number(energyConservation.toFixed(4)),
      cosineSimilarity: Number(cosSim.toFixed(4)),
      peakDeltaN: Number(peakDeltaN.toFixed(6)),
      positiveWeightCount,
      negativeWeightCount,
      opticalLatencyPs,
      estimatedEnergyFjPerMac,
    },
    bounds: {
      intensityMax: Number(intensityMax.toFixed(6)),
      dnMin: Number(dnMin.toFixed(6)),
      dnMax: Number(dnMax.toFixed(6)),
    },
    zTelemetry,
  };

  return {
    meta,
    binaryBuffer: buffer,
    meanConstructive: sumConstructive / TELEMETRY_SAMPLES,
    meanDestructive: sumDestructive / TELEMETRY_SAMPLES,
    iterationsUsed,
  };
}

// ---------------------------------------------------------------------------
// 9. Strict Physics Verification Suite
// ---------------------------------------------------------------------------

function assertFiniteDeep(value: unknown, label: string): void {
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) {
      throw new Error(`Physics verification failed: non-finite number at ${label}: ${value}`);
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

function verifyCompiledScenarios(results: readonly CompiledScenarioResult[]): void {
  const expectedBytes = 4 * NX * NZ * 2;
  const topOutputs = new Set<number>();

  for (const res of results) {
    const { meta, binaryBuffer, meanConstructive, meanDestructive } = res;
    assertFiniteDeep(meta, meta.id);

    if (binaryBuffer.byteLength !== expectedBytes) {
      throw new Error(
        `[${meta.id}] Expected ${expectedBytes} bytes, got ${binaryBuffer.byteLength}`,
      );
    }
    if (meta.zTelemetry.length !== 32) {
      throw new Error(`[${meta.id}] Expected 32 zTelemetry slices, got ${meta.zTelemetry.length}`);
    }
    if (meta.metrics.energyConservation < 0.88 || meta.metrics.energyConservation > 1.005) {
      throw new Error(
        `[${meta.id}] Energy conservation out of bounds: ${meta.metrics.energyConservation}`,
      );
    }
    if (meta.metrics.cosineSimilarity < 0.94) {
      throw new Error(
        `[${meta.id}] Cosine similarity below threshold 0.94: ${meta.metrics.cosineSimilarity}`,
      );
    }
    if (meanConstructive < 0.12 || meanDestructive < 0.12) {
      throw new Error(
        `[${meta.id}] Insufficient interference contrast: constructive=${meanConstructive.toFixed(3)}, destructive=${meanDestructive.toFixed(3)}`,
      );
    }

    let targetTop = 0;
    for (let k = 1; k < NUM_CHANNELS; k++) {
      if (meta.targetLogits[k] > meta.targetLogits[targetTop]) targetTop = k;
    }
    if (meta.topOutputIndex !== targetTop) {
      throw new Error(
        `[${meta.id}] Optical argmax (${meta.topOutputIndex}) != digital argmax (${targetTop})`,
      );
    }
    topOutputs.add(meta.topOutputIndex);
  }

  if (topOutputs.size !== results.length) {
    throw new Error(
      `Expected distinct top output tokens across all ${results.length} scenarios, got ${topOutputs.size}`,
    );
  }
}

// ---------------------------------------------------------------------------
// 10. Main Entry Point
// ---------------------------------------------------------------------------

function main(): void {
  const tStart = performance.now();
  verifyFftParseval();

  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const repoRoot = path.resolve(__dirname, '..');
  const outDir = path.join(repoRoot, 'assets', 'light-surface', 'baked');
  fs.mkdirSync(outDir, { recursive: true });

  console.log('Aspheric AI — Light Surface SS-BPM Adjoint Wavefield Compiler');
  console.log(
    `Grid: NX=${NX}, NZ=${NZ} (padded NFFT=${NFFT}, ${TOTAL_STEPS} Strang steps) | Material: LiNbO3 @ ${WAVELENGTH_NM} nm`,
  );

  const results: CompiledScenarioResult[] = [];
  for (const blueprint of SCENARIO_BLUEPRINTS) {
    const t0 = performance.now();
    const res = compileScenario(blueprint);
    const dt = (performance.now() - t0).toFixed(0);
    results.push(res);

    const m = res.meta.metrics;
    const topLbl = res.meta.outputLabels[res.meta.topOutputIndex];
    console.log(
      `  [${res.meta.index}] ${res.meta.id.padEnd(16)} | iters=${String(res.iterationsUsed).padStart(3)} | cos=${m.cosineSimilarity.toFixed(4)} | E_cons=${m.energyConservation.toFixed(4)} | peakΔn=${m.peakDeltaN.toFixed(5)} | +/${res.meanConstructive.toFixed(2)} -/${res.meanDestructive.toFixed(2)} | top=#${res.meta.topOutputIndex}("${topLbl}") | ${dt} ms`,
    );
  }

  verifyCompiledScenarios(results);

  const manifest: BakedWavefieldManifest = {
    version: 1,
    generatedAt: new Date().toISOString(),
    physics: PHYSICS_SPEC,
    scenarios: results.map((r) => r.meta),
  };

  const binariesBase64: Record<string, string> = {};
  for (const res of results) {
    const binPath = path.join(outDir, res.meta.binaryFile);
    fs.writeFileSync(binPath, res.binaryBuffer);
    binariesBase64[res.meta.binaryFile] = res.binaryBuffer.toString('base64');
  }

  const manifestPath = path.join(outDir, 'manifest.json');
  fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');

  const inlinePath = path.join(outDir, 'baked-inline.js');
  const inlineJs = [
    '// Auto-generated by scripts/bake-light-surface.ts — do not edit manually.',
    '(function (globalScope) {',
    `  var manifest = ${JSON.stringify(manifest)};`,
    `  var binaries = ${JSON.stringify(binariesBase64)};`,
    '  globalScope.__ASPHERIC_BAKED_DATA__ = {',
    '    manifest: manifest,',
    '    binaries: binaries,',
    '    binariesBase64: binaries',
    '  };',
    '})(typeof window !== "undefined" ? window : globalThis);',
    '',
  ].join('\n');
  fs.writeFileSync(inlinePath, inlineJs, 'utf8');

  const elapsed = ((performance.now() - tStart) / 1000).toFixed(2);
  console.log(`All physics assertions PASSED in ${elapsed}s.`);
  console.log(`Wrote ${results.length} binaries + manifest.json + baked-inline.js -> ${outDir}`);
}

main();
