import type { RampOrder, StageIndex } from './types';

export interface CameraKeyframe {
  readonly eye: readonly [number, number, number];
  readonly target: readonly [number, number, number];
  readonly fov: number;
}

export interface ChapterDefinition {
  readonly index: StageIndex;
  readonly code: string;
  readonly tag: string;
  readonly shortLabel: string;
  readonly topologyCode: 'V06' | 'V03' | 'V07' | 'V10' | 'V04';
  readonly topologyBadge: string;
  readonly title: string;
  readonly lead: string;
  readonly body: string;
  readonly formulaLabel: string;
  readonly formulaValue: string;
  readonly accentColor: string;
  readonly camera: CameraKeyframe;
}

export type SlitAlphaTuple = [
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
];

export interface StageChoreography {
  readonly slitAlpha: SlitAlphaTuple;
  readonly weightGamma: number;
}

export const RAMP_ORDER_LR: readonly number[] = [0, 1, 2, 3, 4, 5, 6, 7];
export const RAMP_ORDER_CENTER: readonly number[] = [3, 4, 2, 5, 1, 6, 0, 7];

export const CHAPTERS: readonly ChapterDefinition[] = [
  {
    index: 0,
    code: '01',
    tag: '[01 / SINGLE-SLIT FAN]',
    shortLabel: 'Single Slit',
    topologyCode: 'V06',
    topologyBadge: 'V06 · BLANK LiNbO₃ CRYSTAL · SINGLE-SLIT FAN',
    title: 'Phase-Encoded Inputs & Single-Slit Diffraction',
    lead: 'Optical phase (0 rad = +1, π rad = −1) compresses 64 image pixels into 8 signed laser slits — starting with Slit 4 alone on blank LiNbO₃ (γ = 0).',
    body:
      'Rather than needing one physical waveguide per pixel, a passive binary phase plate K ∈ {−1, +1}⁸ˣ⁸ flips the optical phase of selected pixels by π before summing each row into slits S1–S8 (S_{r+1} = Σ_c px_{r,c}·K_{r,c}). Encoding sign in phase lets each slit carry a signed value. With only Slit 4 active and zero programmed weights, 1550 nm light fans out broadly across the eight sensors.',
    formulaLabel: 'PHASE ENCODING & SINGLE-SLIT FAN',
    formulaValue: 'S_{r+1} = Σ_c px_{r,c}·K_{r,c} (0 / π),   E = x̂₄·G₄⁰(x,z),   γ = 0',
    accentColor: '#38bdf8',
    camera: {
      eye: [-7.2, 5.3, 8.15],
      target: [0.0, 0.14, -0.35],
      fov: 38,
    },
  },
  {
    index: 1,
    code: '02',
    tag: '[02 / MULTI-SLIT INTERFERENCE]',
    shortLabel: 'Young Fringes',
    topologyCode: 'V06',
    topologyBadge: 'V06 · BLANK LiNbO₃ CRYSTAL · YOUNG FRINGES',
    title: 'Multi-Slit Interference Fringes',
    lead: 'Slits S5, S3, and S6 ignite sequentially — carving unmistakable Young interference fringes and dark nodal valleys.',
    body:
      'Even on blank LiNbO₃ (γ = 0), overlapping coherent beams interfere inside the crystal, forming constructive ridges and near-zero nodal valleys — the raw wave-optics substrate of linear superposition. For a regular row of beams at this 33 µm pitch, the pattern would self-image after the Talbot length z_T = 2n_eff·p²/λ ≈ 2.7 mm (0.30 L).',
    formulaLabel: 'MULTI-SLIT SUPERPOSITION',
    formulaValue: 'E(x, z) = Σₘ αₘ x̂ₘ Gₘ⁰(x, z),   z_T = 2n_eff·p²/λ ≈ 0.30 L',
    accentColor: '#60a5fa',
    camera: {
      eye: [-6.45, 5.6, 7.8],
      target: [0.0, 0.18, 0.12],
      fov: 37,
    },
  },
  {
    index: 2,
    code: '03',
    tag: '[03 / WEIGHT COMPILATION]',
    shortLabel: 'Pockels Cutaway',
    topologyCode: 'V03',
    topologyBadge: 'V03 · EXPLODED POCKELS CUTAWAY',
    title: '8×8 Weights Compiled as Δn(x, z) Mask',
    lead: 'All eight phase-encoded slits engage as a precomputed 8×8 weight pattern is projected onto the crystal (γ: 0 → 1), bending flat light into a sharp prediction.',
    body:
      'A projected pattern of 9 µm light pixels drives the electro-optic Pockels effect (r₃₃ ≈ 31 pm/V), raising (+Δn, emerald) or lowering (−Δn, coral) the refractive index relative to the mean bias, by at most 1.7×10⁻³ from brightest to darkest pixel, the largest swing published chips have shown. The three demo matrices are synthetic test operators, not trained models: a digit-glyph template bank, the 8-point DCT-II and a Hadamard toy token readout. Each compiles into its own optical mask that steers coherent light onto the brightest output sensor. Published chips rewrite a pattern in about a second; milliseconds is a projection.',
    formulaLabel: 'POCKELS WEIGHT MASK',
    formulaValue: 'Δn_eff(x, z) ∝ −½ n_e³ r₃₃ E_ctrl(x, z) ⇐ W,   Δn_pp ≤ 1.7×10⁻³',
    accentColor: '#34d399',
    camera: {
      eye: [-8.75, 4.95, 6.25],
      target: [0.0, 0.62, 0.0],
      fov: 39,
    },
  },
  {
    index: 3,
    code: '04',
    tag: '[04 / SIGNED ADDITION & SUBTRACTION]',
    shortLabel: 'Phase + Veil',
    topologyCode: 'V07',
    topologyBadge: 'V07 · COMPLEX PHASE + GHOST VEIL',
    title: 'Phase Arithmetic: Addition (+) & Subtraction (−)',
    lead: 'Phase-shifted waves relocate light ΔI = I_coh − I_inc against the ghost incoherent veil — concentrating brightness on the prediction and darkening wrong sensors.',
    body:
      'Because light is a complex wave, optical phase carries sign: in-phase crests add constructively (+), while π-shifted waves cancel destructively (−) so little light hits wrong output sensors. Inspect the live phasor walk in the console: at the brightest sensor (the prediction), the eight slit arrows line up tip-to-tail into a long vector; at the darkest sensors, opposing arrows curl back near zero, performing signed subtraction in flight.',
    formulaLabel: 'INTERFERENCE EXCESS',
    formulaValue: 'ΔI = I_coh − I_inc = |Σₘ Eₘ|² − Σₘ |Eₘ|²',
    accentColor: '#a78bfa',
    camera: {
      eye: [-6.65, 4.25, 7.75],
      target: [0.0, 0.28, 0.15],
      fov: 38,
    },
  },
  {
    index: 4,
    code: '05',
    tag: '[05 / CONVERGENCE METROLOGY]',
    shortLabel: 'Poynting Flow',
    topologyCode: 'V10',
    topologyBadge: 'V10 · ISO-CONTOURS + POYNTING FLOW',
    title: 'Iso-Contours & Poynting Flux Convergence',
    lead: 'Precision 3D elevation contours and Poynting streamlines track divergence (κ < 0) into detector convergence (κ > 0).',
    body:
      'Sub-pixel topographic contours map constant-intensity wavefronts across the 9 mm slab while computed Poynting flux streamlines follow energy transport ψ(x, z). Light diverges outward from all eight input slits (κ < 0) before the compiled refractive-index landscape funnels power into a convergence basin (κ > 0) onto the winning photodiode.',
    formulaLabel: 'POYNTING CONVERGENCE',
    formulaValue: 'v = Jₓ / I,   κ = −∂ₓv   (κ < 0 fan → κ > 0 focus)',
    accentColor: '#bae6fd',
    camera: {
      eye: [-4.25, 8.35, 7.6],
      target: [0.0, 0.15, 0.0],
      fov: 37,
    },
  },
  {
    index: 5,
    code: '06',
    tag: '[06 / SUPERPOSITION & PREDICTION]',
    shortLabel: 'Logit Pillars',
    topologyCode: 'V04',
    topologyBadge: 'V04 · RIDGELINES + 3D LOGIT PILLARS',
    title: '1 → 8 Superlinear Buildup & 3D Logit Readout',
    lead: 'Step slits 1 through 8 left-to-right and watch the winning 3D crystal pillar climb superlinearly over ghost wire pillars.',
    body:
      'Because coherent amplitudes sum before squaring, activating slits sequentially boosts the winning detector roughly quadratically (~3% → 12% → 28% → 50% → 100% in the digit demo) — reaching up to ~8× coherent gain over the ghost incoherent wire pillars (the ceiling for eight inputs) while wrong classes remain dark. Scrub 1 → 8, solo individual slits, or hold "No Interference" to inspect the optical multiply live.',
    formulaLabel: 'COHERENT SUPERLINEAR GAIN',
    formulaValue: 'P_coh(k) = |Σₘ₌₁ᵏ Aₘ|² ∝ k²   (≤ 8× vs P_inc at k = 8)',
    accentColor: '#38bdf8',
    camera: {
      eye: [-6.75, 5.15, 9.6],
      target: [0.05, 0.34, 0.45],
      fov: 39,
    },
  },
];

export const STAGES = CHAPTERS;
export const MAX_STAGE_PROGRESS = 5;

export function clamp(value: number, min: number, max: number): number {
  return value < min ? min : value > max ? max : value;
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  if (edge1 === edge0) return x < edge0 ? 0 : 1;
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Computes 5 normalized visual topology blend weights [wV06, wV03, wV07, wV10, wV04]
 * summing to 1.0 for any continuous stageProgress in [0, 5]:
 *   Stage 0 (Single-Slit Fan)       -> V06 Dielectric Glass
 *   Stage 1 (Multi-Slit Fringes)    -> V06 Dielectric Glass
 *   Stage 2 (Weight Compilation)    -> V03 Exploded Pockels Cutaway
 *   Stage 3 (Signed Add / Sub)      -> V07 Complex Phase + Ghost Veil
 *   Stage 4 (Convergence Metrology) -> V10 Iso-Contours + Poynting Flow
 *   Stage 5 (Superposition Pillars) -> V04 Ridgelines + 3D Logit Pillars
 */
export function computeTopologyWeights(
  stageProgress: number,
): [number, number, number, number, number] {
  const p = clamp(stageProgress, 0, MAX_STAGE_PROGRESS);
  const w: [number, number, number, number, number] = [0, 0, 0, 0, 0];
  if (p <= 1) {
    w[0] = 1;
    return w;
  }
  const u = clamp(p - 1, 0, 4);
  const idx = Math.min(3, Math.floor(u));
  const frac = smoothstep(0, 1, u - idx);
  w[idx] = 1 - frac;
  w[idx + 1] = frac;
  return w;
}

/**
 * Computes 6 normalized per-stage blend weights [s0, s1, s2, s3, s4, s5]
 * summing to 1.0 for any continuous stageProgress in [0, 5].
 */
export function computeStageWeights(
  stageProgress: number,
): [number, number, number, number, number, number] {
  const p = clamp(stageProgress, 0, MAX_STAGE_PROGRESS);
  const w: [number, number, number, number, number, number] = [0, 0, 0, 0, 0, 0];
  const idx = Math.min(4, Math.floor(p));
  const frac = smoothstep(0, 1, p - idx);
  w[idx] = 1 - frac;
  w[idx + 1] = frac;
  return w;
}

/**
 * Converts a continuous active-slit count in [0, 8] and activation order
 * into per-slit α_m values in [0, 1].
 */
export function slitAlphaFromRamp(rampCount: number, order: RampOrder = 'lr'): SlitAlphaTuple {
  const count = clamp(rampCount, 0, 8);
  const seq = order === 'center' ? RAMP_ORDER_CENTER : RAMP_ORDER_LR;
  const alpha: SlitAlphaTuple = [0, 0, 0, 0, 0, 0, 0, 0];
  for (let rank = 0; rank < 8; rank++) {
    const slitIdx = seq[rank];
    alpha[slitIdx] = smoothstep(rank, rank + 1, count);
  }
  return alpha;
}

/**
 * Computes the scripted physical slit activations α_0..7 and weight compilation drive γ
 * for any continuous stageProgress in [0, 5]:
 *   - Stage 0 (0.0):       Slit 4 (idx 3) alone on blank slab (γ = 0)
 *   - Stage 0 -> 1 (0..1): Slits S5 (idx 4), S3 (idx 2), S6 (idx 5) ignite sequentially (γ = 0)
 *   - Stage 1 -> 2 (1..2): Remaining slits S2, S7, S1, S8 engage as γ ramps 0 -> 1
 *   - Stages 2..5 (2..5):  All 8 slits engaged, γ = 1 (Stage 5 live 1->8 staircase handled in main.ts)
 */
export function computeStageChoreography(stageProgress: number): StageChoreography {
  const p = clamp(stageProgress, 0, MAX_STAGE_PROGRESS);
  const alpha: SlitAlphaTuple = [0, 0, 0, 1, 0, 0, 0, 0];
  let gamma = 0;

  if (p <= 1) {
    // Stage 0 -> 1: S4 always on; S5 (idx 4), S3 (idx 2), S6 (idx 5) ignite sequentially
    alpha[3] = 1;
    alpha[4] = smoothstep(0.14, 0.40, p);
    alpha[2] = smoothstep(0.40, 0.66, p);
    alpha[5] = smoothstep(0.66, 0.94, p);
    gamma = 0;
  } else if (p <= 2) {
    // Stage 1 -> 2: outer slits engage first, then compiled weights γ ramp 0 -> 1
    const t = p - 1;
    alpha[3] = 1;
    alpha[4] = 1;
    alpha[2] = 1;
    alpha[5] = 1;
    const midOuter = smoothstep(0.04, 0.34, t);
    const farOuter = smoothstep(0.20, 0.50, t);
    alpha[1] = midOuter;
    alpha[6] = midOuter;
    alpha[0] = farOuter;
    alpha[7] = farOuter;
    gamma = smoothstep(0.32, 0.96, t);
  } else {
    alpha[0] = 1;
    alpha[1] = 1;
    alpha[2] = 1;
    alpha[3] = 1;
    alpha[4] = 1;
    alpha[5] = 1;
    alpha[6] = 1;
    alpha[7] = 1;
    gamma = 1;
  }

  return { slitAlpha: alpha, weightGamma: gamma };
}

export interface SampledCameraPose {
  readonly eye: [number, number, number];
  readonly target: [number, number, number];
  readonly fov: number;
}

/**
 * Smoothly interpolates camera keyframes across stageProgress in [0, 5]
 * and applies subtle damped user drag orbit offsets around the target.
 */
export function sampleCameraPose(
  stageProgress: number,
  orbitYawOffset = 0,
  orbitPitchOffset = 0,
): SampledCameraPose {
  const p = clamp(stageProgress, 0, MAX_STAGE_PROGRESS);
  const i0 = Math.min(4, Math.floor(p));
  const i1 = Math.min(5, i0 + 1);
  const t = smoothstep(0, 1, p - i0);

  const c0 = CHAPTERS[i0].camera;
  const c1 = CHAPTERS[i1].camera;

  const target: [number, number, number] = [
    c0.target[0] + (c1.target[0] - c0.target[0]) * t,
    c0.target[1] + (c1.target[1] - c0.target[1]) * t,
    c0.target[2] + (c1.target[2] - c0.target[2]) * t,
  ];

  let ex = c0.eye[0] + (c1.eye[0] - c0.eye[0]) * t;
  let ey = c0.eye[1] + (c1.eye[1] - c0.eye[1]) * t;
  let ez = c0.eye[2] + (c1.eye[2] - c0.eye[2]) * t;

  if (Math.abs(orbitYawOffset) > 1e-5 || Math.abs(orbitPitchOffset) > 1e-5) {
    const dx = ex - target[0];
    const dy = ey - target[1];
    const dz = ez - target[2];
    const r = Math.hypot(dx, dy, dz);
    const yaw = Math.atan2(dx, dz) + orbitYawOffset;
    const basePitch = Math.asin(clamp(dy / Math.max(r, 1e-5), -0.95, 0.95));
    const pitch = clamp(basePitch + orbitPitchOffset, 0.16, 1.32);
    const cosP = Math.cos(pitch);
    ex = target[0] + r * cosP * Math.sin(yaw);
    ey = target[1] + r * Math.sin(pitch);
    ez = target[2] + r * cosP * Math.cos(yaw);
  }

  return {
    eye: [ex, ey, ez],
    target,
    fov: c0.fov + (c1.fov - c0.fov) * t,
  };
}

export function activeStageFromProgress(stageProgress: number): StageIndex {
  return clamp(Math.round(stageProgress), 0, MAX_STAGE_PROGRESS) as StageIndex;
}

export const activeChapterFromProgress = activeStageFromProgress;
