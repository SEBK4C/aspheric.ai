/**
 * Aspheric AI — Light Surface v2 Exact CPU Wavefield Composer & Poynting Metrology
 *
 * Performs exact, zero-faking linear superposition of the 8 pre-baked complex Green's
 * functions G_m(x, z) (or the exact closed-form blank-slab basis G_m^0 when γ < 0.5):
 *
 *   E(x, z)     = Σ_m (α_m · x̂_m) · G_m(x, z)
 *   I_inc(x, z) = Σ_m |α_m · x̂_m · G_m(x, z)|²
 *   S(x, z)     = Σ_m |α_m · x̂_m · G_m(x, z)|
 *
 * Derives exact optical observables directly from the composed complex field:
 *   - Transverse Poynting flux J_x = 2 kDiff Im(E* ∂_x E)
 *   - Conserved Poynting stream function ψ(x, z) satisfying ∂_x ψ = I, ∂_z ψ = -J_x
 *   - Ray slope v = J_x / (I + 1e-3 · I_ref) and convergence κ = -∂_x v
 *   - Exact mode-projected detector coherent/incoherent powers, phasor walk,
 *     relocated-light fraction M(L), cosine similarity vs digital W, and
 *     winning detector Poynting catchment interval [ψ_lo, ψ_hi].
 *
 * Runs in < 0.5 ms per frame with reusable scratch buffers (zero GC churn).
 */

import type {
  ComposedWavefield,
  LoadedScenarioBasis,
  PhysicsSpec,
  ScenarioMetadata,
} from './types';
import type { BlankSlabBasis } from './loader';

/** Reusable pre-allocated buffers for zero-GC 60 fps composition */
export interface ComposeScratch {
  readonly nx: number;
  readonly nz: number;
  readonly t0Rgba: Float32Array;
  readonly t1Rgba: Float32Array;
  readonly coherentPowers: Float64Array;
  readonly incoherentPowers: Float64Array;
  readonly digitalRefPowers: Float64Array;
  readonly softmaxProbs: Float64Array;
  readonly phasorsRe: Float64Array[];
  readonly phasorsIm: Float64Array[];
  readonly iRow: Float64Array;
  readonly jxRow: Float64Array;
  readonly vRow: Float64Array;
}

/** A single iso-ψ Poynting energy flux tube extracted across z in [0, 1] */
export interface PoyntingPolyline {
  /** Constant normalized stream function ψ / Δψ along this tube */
  readonly psiNorm: number;
  /** True when this flux tube terminates inside the winning detector catchment */
  readonly inWinnerCatchment: boolean;
  /** Normalized transverse coordinates u in [0, 1] for each z row (length nz) */
  readonly u: Float32Array;
  /** Normalized propagation coordinates v in [0, 1] for each z row (length nz) */
  readonly v: Float32Array;
  /** Physical local optical intensity I = |E|² along the tube (length nz) */
  readonly intensity: Float32Array;
  /** Local optical ray convergence κ = -∂_x v along the tube (length nz) */
  readonly kappa: Float32Array;
}

const NUM_CHANNELS = 8;

export function createComposeScratch(nx: number, nz: number): ComposeScratch {
  const planeLen = nx * nz;
  const phasorsRe: Float64Array[] = new Array(NUM_CHANNELS);
  const phasorsIm: Float64Array[] = new Array(NUM_CHANNELS);
  for (let j = 0; j < NUM_CHANNELS; j++) {
    phasorsRe[j] = new Float64Array(NUM_CHANNELS);
    phasorsIm[j] = new Float64Array(NUM_CHANNELS);
  }
  return {
    nx,
    nz,
    t0Rgba: new Float32Array(planeLen * 4),
    t1Rgba: new Float32Array(planeLen * 4),
    coherentPowers: new Float64Array(NUM_CHANNELS),
    incoherentPowers: new Float64Array(NUM_CHANNELS),
    digitalRefPowers: new Float64Array(NUM_CHANNELS),
    softmaxProbs: new Float64Array(NUM_CHANNELS),
    phasorsRe,
    phasorsIm,
    iRow: new Float64Array(nx),
    jxRow: new Float64Array(nx),
    vRow: new Float64Array(nx),
  };
}

function clampVal(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

/**
 * Composes the exact physical complex wavefield and all derived optical observables.
 *
 * Zero-faking guarantee on `weightGamma`:
 *  - `weightGamma < 0.5`: exact blank-slab PDE basis G_m^0 & blankMatrixRe/Im
 *  - `weightGamma >= 0.5`: exact compiled-Δn PDE basis G_m & opticalMatrixRe/Im
 *  - `t1Rgba.a` carries `weightGamma * deltaNNorm` for smooth Pockels cutaway modulation
 *  - Never blends two different PDE solutions or two different scenarios.
 */
export function composeWavefield(
  compiledBasis: LoadedScenarioBasis,
  blankBasis: BlankSlabBasis,
  physics: PhysicsSpec,
  meta: ScenarioMetadata,
  inputVector: readonly number[],
  slitAlpha: readonly number[],
  weightGamma: number,
  scratch?: ComposeScratch,
): ComposedWavefield {
  const nx = compiledBasis.nx;
  const nz = compiledBasis.nz;
  const planeLen = nx * nz;

  const buf =
    scratch && scratch.nx === nx && scratch.nz === nz
      ? scratch
      : createComposeScratch(nx, nz);

  const gamma = clampVal(weightGamma, 0, 1);
  const useCompiled = gamma >= 0.5;
  const basisRe = useCompiled ? compiledBasis.greenRe : blankBasis.greenRe;
  const basisIm = useCompiled ? compiledBasis.greenIm : blankBasis.greenIm;
  const deltaNNorm = compiledBasis.deltaNNorm;

  const {
    t0Rgba,
    t1Rgba,
    coherentPowers,
    incoherentPowers,
    digitalRefPowers,
    softmaxProbs,
    phasorsRe,
    phasorsIm,
    iRow,
    jxRow,
    vRow,
  } = buf;

  // Gather active slits to skip zero-amplitude slits in the inner pixel loop
  const weights = new Float64Array(NUM_CHANNELS);
  const activeW: number[] = [];
  const activeRe: Float32Array[] = [];
  const activeIm: Float32Array[] = [];
  let activeSlitCount = 0;

  for (let m = 0; m < NUM_CHANNELS; m++) {
    const alpha = clampVal(slitAlpha[m] ?? 0, 0, 1);
    const xVal = inputVector[m] ?? 0;
    const w = alpha * xVal;
    weights[m] = w;
    if (alpha > 0.05) {
      activeSlitCount++;
    }
    if (Math.abs(w) > 1e-8 && m < basisRe.length && m < basisIm.length) {
      activeW.push(w);
      activeRe.push(basisRe[m]);
      activeIm.push(basisIm[m]);
    }
  }

  const nActive = activeW.length;

  // -------------------------------------------------------------------------
  // Pass 1: Exact Complex Linear Superposition -> t0Rgba = (Re E, Im E, I_inc, S)
  // -------------------------------------------------------------------------
  if (nActive === 0) {
    t0Rgba.fill(0);
  } else if (nActive === 1) {
    // Fast path for single-slit stage (Stage 0)
    const w0 = activeW[0];
    const gRe0 = activeRe[0];
    const gIm0 = activeIm[0];
    for (let idx = 0; idx < planeLen; idx++) {
      const tr = w0 * gRe0[idx];
      const ti = w0 * gIm0[idx];
      const sq = tr * tr + ti * ti;
      const o = idx << 2;
      t0Rgba[o] = tr;
      t0Rgba[o + 1] = ti;
      t0Rgba[o + 2] = sq;
      t0Rgba[o + 3] = Math.sqrt(sq);
    }
  } else if (nActive === 8) {
    // Unrolled register-friendly fast path for full 8-slit superposition (Stages 2-5)
    const w0 = activeW[0], r0 = activeRe[0], i0 = activeIm[0];
    const w1 = activeW[1], r1 = activeRe[1], i1 = activeIm[1];
    const w2 = activeW[2], r2 = activeRe[2], i2 = activeIm[2];
    const w3 = activeW[3], r3 = activeRe[3], i3 = activeIm[3];
    const w4 = activeW[4], r4 = activeRe[4], i4 = activeIm[4];
    const w5 = activeW[5], r5 = activeRe[5], i5 = activeIm[5];
    const w6 = activeW[6], r6 = activeRe[6], i6 = activeIm[6];
    const w7 = activeW[7], r7 = activeRe[7], i7 = activeIm[7];

    for (let idx = 0; idx < planeLen; idx++) {
      const tr0 = w0 * r0[idx], ti0 = w0 * i0[idx], sq0 = tr0 * tr0 + ti0 * ti0;
      const tr1 = w1 * r1[idx], ti1 = w1 * i1[idx], sq1 = tr1 * tr1 + ti1 * ti1;
      const tr2 = w2 * r2[idx], ti2 = w2 * i2[idx], sq2 = tr2 * tr2 + ti2 * ti2;
      const tr3 = w3 * r3[idx], ti3 = w3 * i3[idx], sq3 = tr3 * tr3 + ti3 * ti3;
      const tr4 = w4 * r4[idx], ti4 = w4 * i4[idx], sq4 = tr4 * tr4 + ti4 * ti4;
      const tr5 = w5 * r5[idx], ti5 = w5 * i5[idx], sq5 = tr5 * tr5 + ti5 * ti5;
      const tr6 = w6 * r6[idx], ti6 = w6 * i6[idx], sq6 = tr6 * tr6 + ti6 * ti6;
      const tr7 = w7 * r7[idx], ti7 = w7 * i7[idx], sq7 = tr7 * tr7 + ti7 * ti7;

      const o = idx << 2;
      t0Rgba[o] = tr0 + tr1 + tr2 + tr3 + tr4 + tr5 + tr6 + tr7;
      t0Rgba[o + 1] = ti0 + ti1 + ti2 + ti3 + ti4 + ti5 + ti6 + ti7;
      t0Rgba[o + 2] = sq0 + sq1 + sq2 + sq3 + sq4 + sq5 + sq6 + sq7;
      t0Rgba[o + 3] =
        Math.sqrt(sq0) +
        Math.sqrt(sq1) +
        Math.sqrt(sq2) +
        Math.sqrt(sq3) +
        Math.sqrt(sq4) +
        Math.sqrt(sq5) +
        Math.sqrt(sq6) +
        Math.sqrt(sq7);
    }
  } else {
    // Slit-outer accumulation for partial subsets (2..7 slits): sequential cache access
    const w0 = activeW[0];
    const gRe0 = activeRe[0];
    const gIm0 = activeIm[0];
    for (let idx = 0; idx < planeLen; idx++) {
      const tr = w0 * gRe0[idx];
      const ti = w0 * gIm0[idx];
      const sq = tr * tr + ti * ti;
      const o = idx << 2;
      t0Rgba[o] = tr;
      t0Rgba[o + 1] = ti;
      t0Rgba[o + 2] = sq;
      t0Rgba[o + 3] = Math.sqrt(sq);
    }
    for (let a = 1; a < nActive; a++) {
      const w = activeW[a];
      const gRe = activeRe[a];
      const gIm = activeIm[a];
      for (let idx = 0; idx < planeLen; idx++) {
        const tr = w * gRe[idx];
        const ti = w * gIm[idx];
        const sq = tr * tr + ti * ti;
        const o = idx << 2;
        t0Rgba[o] += tr;
        t0Rgba[o + 1] += ti;
        t0Rgba[o + 2] += sq;
        t0Rgba[o + 3] += Math.sqrt(sq);
      }
    }
  }

  // -------------------------------------------------------------------------
  // Pass 2: Exact Poynting Flux Jx, Stream Function ψ, Ray Slope v, Convergence κ
  //         -> t1Rgba = (ψ / Δψ, v, κ, γ · Δn_norm)
  // -------------------------------------------------------------------------
  const dx = 2.0 / nx;
  const dz = 1.0 / Math.max(1, nz - 1);
  const kDiff = physics.kDiff;
  const kDiffOverDx = kDiff / dx; // = 2*kDiff / (2*dx)
  const twoKDiffOverDx = 2.0 * kDiffOverDx;
  const halfDx = 0.5 * dx;
  const invTwoDx = 0.5 / dx;
  const invDx = 1.0 / dx;
  const deltaPsi =
    physics.deltaPsi > 1e-12
      ? physics.deltaPsi
      : (physics.modeSigma * Math.sqrt(Math.PI)) / 6.0;
  const invDeltaPsi = 1.0 / deltaPsi;
  const iRef = Math.max(meta.refs.iRef, 1e-9);
  const epsI = 1e-3 * iRef;

  let lambdaLeft = 0;
  let prevJx1 = 0;

  for (let iz = 0; iz < nz; iz++) {
    const rowPix = iz * nx;
    const rowOff = rowPix << 2;

    // 2a. Local intensity I(x, z_iz)
    for (let ix = 0; ix < nx; ix++) {
      const o = rowOff + (ix << 2);
      const er = t0Rgba[o];
      const ei = t0Rgba[o + 1];
      iRow[ix] = er * er + ei * ei;
    }

    // 2b. Transverse Poynting flux Jx = 2*kDiff * (Er*∂x Ei - Ei*∂x Er)
    // Left boundary (forward diff)
    {
      const er0 = t0Rgba[rowOff];
      const ei0 = t0Rgba[rowOff + 1];
      const er1 = t0Rgba[rowOff + 4];
      const ei1 = t0Rgba[rowOff + 5];
      jxRow[0] = twoKDiffOverDx * (er0 * (ei1 - ei0) - ei0 * (er1 - er0));
    }
    // Interior (2nd-order centered diff)
    for (let ix = 1; ix < nx - 1; ix++) {
      const o = rowOff + (ix << 2);
      const er = t0Rgba[o];
      const ei = t0Rgba[o + 1];
      const dEr = t0Rgba[o + 4] - t0Rgba[o - 4];
      const dEi = t0Rgba[o + 5] - t0Rgba[o - 3];
      jxRow[ix] = kDiffOverDx * (er * dEi - ei * dEr);
    }
    // Right boundary (backward diff)
    {
      const oLast = rowOff + ((nx - 1) << 2);
      const erN = t0Rgba[oLast];
      const eiN = t0Rgba[oLast + 1];
      const erPrev = t0Rgba[oLast - 4];
      const eiPrev = t0Rgba[oLast - 3];
      jxRow[nx - 1] = twoKDiffOverDx * (erN * (eiN - eiPrev) - eiN * (erN - erPrev));
    }

    // 2c. Left-edge leak integral Λ[iz] anchored at ix = 1 (centered-diff cell)
    const jx1 = nx > 1 ? jxRow[1] : jxRow[0];
    if (iz === 0) {
      lambdaLeft = 0;
    } else {
      lambdaLeft -= 0.5 * dz * (jx1 + prevJx1);
    }
    prevJx1 = jx1;

    // 2d. Ray slope v = Jx / (I + 1e-3 * iRef)
    for (let ix = 0; ix < nx; ix++) {
      vRow[ix] = jxRow[ix] / (iRow[ix] + epsI);
    }

    // 2e. Trapezoid prefix sum for ψ anchored so ψ(x_1, z) = Λ[iz], and convergence κ = -∂x v
    const trap01 = nx > 1 ? halfDx * (iRow[0] + iRow[1]) : 0;
    let psiAcc = lambdaLeft - trap01;

    for (let ix = 0; ix < nx; ix++) {
      if (ix > 0) {
        psiAcc += halfDx * (iRow[ix - 1] + iRow[ix]);
      }

      let kappa: number;
      if (ix === 0) {
        kappa = -(vRow[1] - vRow[0]) * invDx;
      } else if (ix === nx - 1) {
        kappa = -(vRow[nx - 1] - vRow[nx - 2]) * invDx;
      } else {
        kappa = -(vRow[ix + 1] - vRow[ix - 1]) * invTwoDx;
      }

      const o = rowOff + (ix << 2);
      t1Rgba[o] = psiAcc * invDeltaPsi;
      t1Rgba[o + 1] = vRow[ix];
      t1Rgba[o + 2] = kappa;
      t1Rgba[o + 3] = gamma * deltaNNorm[rowPix + ix];
    }
  }

  // -------------------------------------------------------------------------
  // Pass 3: Exact Relocated-Light Interference Metric at Exit Plane z = L
  //         M(L) = ∫ |I(x, L) - I_inc(x, L)| dx / ∫ I_inc(x, L) dx
  // -------------------------------------------------------------------------
  const lastRowOff = (nz - 1) * nx * 4;
  let sumAbsDeltaI = 0;
  let sumIincExit = 0;
  for (let ix = 0; ix < nx; ix++) {
    const o = lastRowOff + (ix << 2);
    const er = t0Rgba[o];
    const ei = t0Rgba[o + 1];
    const iVal = er * er + ei * ei;
    const iIncVal = t0Rgba[o + 2];
    sumAbsDeltaI += Math.abs(iVal - iIncVal);
    sumIincExit += iIncVal;
  }
  const relocatedFractionM = sumIincExit > 1e-12 ? sumAbsDeltaI / sumIincExit : 0;

  // -------------------------------------------------------------------------
  // Pass 4: Exact Detector Mode Readouts & Tip-to-Tail Phasor Walk
  // -------------------------------------------------------------------------
  const matRe = useCompiled ? meta.opticalMatrixRe : meta.blankMatrixRe;
  const matIm = useCompiled ? meta.opticalMatrixIm : meta.blankMatrixIm;
  const weightMatrix = meta.weightMatrix;

  for (let j = 0; j < NUM_CHANNELS; j++) {
    const rowRe = matRe[j];
    const rowIm = matIm[j];
    const wRow = weightMatrix[j];
    const pRe = phasorsRe[j];
    const pIm = phasorsIm[j];

    let sumRe = 0;
    let sumIm = 0;
    let pInc = 0;
    let digAmp = 0;

    for (let m = 0; m < NUM_CHANNELS; m++) {
      const w = weights[m];
      const pr = w * (rowRe[m] ?? 0);
      const pi = w * (rowIm[m] ?? 0);
      pRe[m] = pr;
      pIm[m] = pi;
      sumRe += pr;
      sumIm += pi;
      pInc += pr * pr + pi * pi;
      digAmp += w * (wRow[m] ?? 0);
    }

    coherentPowers[j] = sumRe * sumRe + sumIm * sumIm;
    incoherentPowers[j] = pInc;
    digitalRefPowers[j] = digAmp * digAmp;
  }

  // Winner bin: argmax coherentPowers
  let winnerIndex = 0;
  for (let j = 1; j < NUM_CHANNELS; j++) {
    if (coherentPowers[j] > coherentPowers[winnerIndex]) {
      winnerIndex = j;
    }
  }

  // Cancelled bin: highest incoherentPower among suppressed bins with lowest P_coh / P_inc ratio
  let cancelledIndex = winnerIndex === 0 ? 1 : 0;
  let bestCancelScore = -Infinity;
  let hasSuppressed = false;

  for (let j = 0; j < NUM_CHANNELS; j++) {
    if (j === winnerIndex) continue;
    const pInc = incoherentPowers[j];
    const pCoh = coherentPowers[j];
    if (pInc <= 1e-12) continue;
    const ratio = pCoh / pInc;
    if (ratio < 0.85) {
      hasSuppressed = true;
      // Rewards BOTH strong destructive suppression (low ratio) AND substantial cancelled power (high P_inc)
      const destroyedPower = Math.max(0, pInc - pCoh);
      const score = destroyedPower / (ratio + 0.08);
      if (score > bestCancelScore) {
        bestCancelScore = score;
        cancelledIndex = j;
      }
    }
  }

  if (!hasSuppressed) {
    // Fallback when no bin is destructively suppressed (e.g. single slit where P_coh == P_inc)
    let lowestP = Infinity;
    for (let j = 0; j < NUM_CHANNELS; j++) {
      if (j === winnerIndex) continue;
      if (coherentPowers[j] < lowestP) {
        lowestP = coherentPowers[j];
        cancelledIndex = j;
      }
    }
  }

  // Winner coherent gain: Γ_win = P_coh[win] / max(P_inc[win], 1e-9)
  const winnerCoherentGain =
    coherentPowers[winnerIndex] / Math.max(incoherentPowers[winnerIndex], 1e-9);

  // Softmax probabilities scaled by fixed scenario reference pRef
  const pRef = Math.max(meta.refs.pRef, 1e-9);
  const softmaxTemp = 4.0;
  let maxLogit = -Infinity;
  for (let j = 0; j < NUM_CHANNELS; j++) {
    const logit = (coherentPowers[j] / pRef) * softmaxTemp;
    if (logit > maxLogit) maxLogit = logit;
  }
  let expSum = 0;
  for (let j = 0; j < NUM_CHANNELS; j++) {
    const e = Math.exp((coherentPowers[j] / pRef) * softmaxTemp - maxLogit);
    softmaxProbs[j] = e;
    expSum += e;
  }
  const invExpSum = expSum > 1e-18 ? 1.0 / expSum : 1.0 / NUM_CHANNELS;
  for (let j = 0; j < NUM_CHANNELS; j++) {
    softmaxProbs[j] *= invExpSum;
  }

  // Cosine similarity between coherentPowers and digitalRefPowers
  let dotCD = 0;
  let normC = 0;
  let normD = 0;
  for (let j = 0; j < NUM_CHANNELS; j++) {
    const c = coherentPowers[j];
    const d = digitalRefPowers[j];
    dotCD += c * d;
    normC += c * c;
    normD += d * d;
  }
  const denomCD = Math.sqrt(normC * normD);
  const cosineVsDigital = denomCD > 1e-18 ? clampVal(dotCD / denomCD, 0, 1) : 0;

  // -------------------------------------------------------------------------
  // Pass 5: Winning Detector Stream-Function Catchment [ψ(x_win - 1.5σ, L), ψ(x_win + 1.5σ, L)]
  //         Stored in the same normalized ψ / Δψ units as t1Rgba.r
  // -------------------------------------------------------------------------
  const xWin = physics.channelX[winnerIndex] ?? 0;
  const halfAperture = 1.5 * physics.modeSigma;
  const xLo = clampVal(xWin - halfAperture, -1, 1);
  const xHi = clampVal(xWin + halfAperture, -1, 1);

  const sampleExitPsiNorm = (xPos: number): number => {
    const fx = clampVal((xPos + 1.0) / dx - 0.5, 0, nx - 1);
    const i0 = Math.floor(fx);
    const i1 = Math.min(nx - 1, i0 + 1);
    const frac = fx - i0;
    const p0 = t1Rgba[lastRowOff + (i0 << 2)];
    const p1 = t1Rgba[lastRowOff + (i1 << 2)];
    return p0 + (p1 - p0) * frac;
  };

  const psiLo = sampleExitPsiNorm(xLo);
  const psiHi = sampleExitPsiNorm(xHi);
  const winnerCatchmentPsi: readonly [number, number] =
    psiLo <= psiHi ? [psiLo, psiHi] : [psiHi, psiLo];

  return {
    nx,
    nz,
    t0Rgba,
    t1Rgba,
    coherentPowers,
    incoherentPowers,
    digitalRefPowers,
    softmaxProbs,
    phasorsRe,
    phasorsIm,
    activeSlitCount,
    winnerIndex,
    cancelledIndex,
    winnerCoherentGain,
    relocatedFractionM,
    cosineVsDigital,
    winnerCatchmentPsi,
  };
}

/**
 * Extracts `numLines` exact iso-ψ Poynting flux polylines by monotonically inverting
 * the stream function ψ(x, z) along every z-row in O(nz · (nx + numLines)) time.
 *
 * Each polyline carries an equal quantum of optical power and flags whether it lands
 * inside `composed.winnerCatchmentPsi` so the 3D WebGL & Canvas2D engines can render
 * crisp Poynting flux tubes directly on the optical surface.
 */
export function extractPoyntingPolylines(
  composed: ComposedWavefield,
  numLines = 24,
): PoyntingPolyline[] {
  const { nx, nz, t0Rgba, t1Rgba, winnerCatchmentPsi } = composed;
  const count = Math.max(1, Math.round(numLines));

  // Determine total stream-function span at z = 0 (input launch power)
  const psiMin0 = t1Rgba[0];
  const psiMax0 = t1Rgba[(nx - 1) << 2];
  const span0 = psiMax0 - psiMin0;
  if (span0 <= 1e-6 || nx < 2 || nz < 2) {
    return [];
  }

  const invNx = 1.0 / nx;
  const invNzMinus1 = 1.0 / (nz - 1);
  const catchLo = winnerCatchmentPsi[0];
  const catchHi = winnerCatchmentPsi[1];

  // Evenly spaced iso-ψ levels (each tube encloses equal optical power ΔP = P_tot / count)
  const targets = new Float64Array(count);
  const lines: PoyntingPolyline[] = new Array(count);

  for (let k = 0; k < count; k++) {
    const psiTarget = psiMin0 + ((k + 0.5) / count) * span0;
    targets[k] = psiTarget;
    lines[k] = {
      psiNorm: psiTarget,
      inWinnerCatchment: psiTarget >= catchLo && psiTarget <= catchHi,
      u: new Float32Array(nz),
      v: new Float32Array(nz),
      intensity: new Float32Array(nz),
      kappa: new Float32Array(nz),
    };
  }

  // Monotonic two-pointer inversion per z-row (ψ is non-decreasing in x since I >= 0)
  for (let iz = 0; iz < nz; iz++) {
    const vNorm = iz * invNzMinus1;
    const rowOff = iz * nx * 4;
    let ix = 0;

    for (let k = 0; k < count; k++) {
      const target = targets[k];
      const line = lines[k];
      line.v[iz] = vNorm;

      const psiFirst = t1Rgba[rowOff];
      const psiLast = t1Rgba[rowOff + ((nx - 1) << 2)];

      if (target <= psiFirst) {
        line.u[iz] = 0.5 * invNx;
        line.intensity[iz] = 0;
        line.kappa[iz] = t1Rgba[rowOff + 2];
        continue;
      }
      if (target >= psiLast) {
        line.u[iz] = (nx - 0.5) * invNx;
        line.intensity[iz] = 0;
        line.kappa[iz] = t1Rgba[rowOff + ((nx - 1) << 2) + 2];
        continue;
      }

      while (ix < nx - 2 && t1Rgba[rowOff + ((ix + 1) << 2)] < target) {
        ix++;
      }

      const o0 = rowOff + (ix << 2);
      const o1 = o0 + 4;
      const p0 = t1Rgba[o0];
      const p1 = t1Rgba[o1];
      const denom = p1 - p0;
      const frac = denom > 1e-12 ? clampVal((target - p0) / denom, 0, 1) : 0;

      // Exact cell-centered normalized coordinate u in [0, 1]
      line.u[iz] = (ix + frac + 0.5) * invNx;

      // Interpolate local intensity I and convergence κ
      const i0 = t0Rgba[o0] * t0Rgba[o0] + t0Rgba[o0 + 1] * t0Rgba[o0 + 1];
      const i1 = t0Rgba[o1] * t0Rgba[o1] + t0Rgba[o1 + 1] * t0Rgba[o1 + 1];
      line.intensity[iz] = i0 + (i1 - i0) * frac;

      const k0 = t1Rgba[o0 + 2];
      const k1 = t1Rgba[o1 + 2];
      line.kappa[iz] = k0 + (k1 - k0) * frac;
    }
  }

  return lines;
}
