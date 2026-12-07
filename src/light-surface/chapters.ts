import type { TopologyMode } from './types';

export interface CameraKeyframe {
  readonly eye: readonly [number, number, number];
  readonly target: readonly [number, number, number];
  readonly fov: number;
}

export interface ChapterDefinition {
  readonly index: TopologyMode;
  readonly code: string;
  readonly tag: string;
  readonly shortLabel: string;
  readonly topologyCode: string;
  readonly topologyBadge: string;
  readonly title: string;
  readonly lead: string;
  readonly body: string;
  readonly formulaLabel: string;
  readonly formulaValue: string;
  readonly accentColor: string;
  readonly camera: CameraKeyframe;
}

export const CHAPTERS: readonly ChapterDefinition[] = [
  {
    index: 0,
    code: '01',
    tag: '[01 / INPUT ENCODING]',
    shortLabel: 'Glass Slab',
    topologyCode: 'V06',
    topologyBadge: 'V06 · DIELECTRIC GLASS + CAUSTICS',
    title: 'Dielectric Slab & Laser Injection',
    lead: 'Eight coherent 1550 nm input beams enter an unetched thin-film lithium niobate crystal.',
    body:
      'An 8-channel input embedding vector modulates the amplitude of fiber-coupled lasers at z = 0. Inside the LiNbO₃ slab, light immediately fans into volumetric multi-mode optical caustics — no etched waveguides, no discrete splitters, and zero fixed electrical wiring.',
    formulaLabel: 'INPUT COUPLING',
    formulaValue: 'E(x, 0) = Σᵢ xᵢ · exp(−(x − xᵢ)² / 2σ²)',
    accentColor: '#38bdf8',
    camera: {
      eye: [6.8, 4.95, 7.6],
      target: [0.0, 0.12, 0.05],
      fov: 38,
    },
  },
  {
    index: 1,
    code: '02',
    tag: '[02 / WEIGHT COMPILATION]',
    shortLabel: 'Pockels Cutaway',
    topologyCode: 'V03',
    topologyBadge: 'V03 · EXPLODED POCKELS CUTAWAY',
    title: 'Compiled Neural Weights → Δn(x, z)',
    lead: 'Existing neural network weights compile directly into a 3D refractive-index pattern.',
    body:
      'A projected control field drives the electro-optic Pockels effect (r₃₃ = 30.8 pm/V) across the slab, writing positive (+Δn, emerald) and negative (−Δn, coral) index shifts that physically perform the additions and subtractions of neural weights. We can already take existing model weights and compile them directly into this Light Surface optical multiply — and reprogram it milliseconds later.',
    formulaLabel: 'POCKELS COUPLING',
    formulaValue: 'Δn(x, z) = −½ n₀³ r₃₃ E_ctrl(x, z) ⇐ W',
    accentColor: '#34d399',
    camera: {
      eye: [8.2, 4.35, 5.5],
      target: [0.0, 0.62, 0.0],
      fov: 39,
    },
  },
  {
    index: 2,
    code: '03',
    tag: '[03 / COHERENT COMPUTATION]',
    shortLabel: 'Complex Phase',
    topologyCode: 'V07',
    topologyBadge: 'V07 · COMPLEX PHASE WAVEFIELD',
    title: 'Constructive & Destructive Interference',
    lead: 'Height encodes optical intensity |E|² while color tracks coherent phase arg(E).',
    body:
      'As photons propagate through Δn(x, z), phase shifts accumulate continuously under the paraxial Helmholtz wave equation. In-phase wavefronts reinforce constructively (+) into luminous electric-cyan crests while π-shifted paths cancel destructively (−) into dark rose-violet valleys, executing the entire signed matrix-vector multiply in flight.',
    formulaLabel: 'WAVE EVOLUTION',
    formulaValue: '∂_z E = (i / 2k) ∂_x² E + i k₀ Δn(x, z) E',
    accentColor: '#4a93d4',
    camera: {
      eye: [5.85, 3.65, 6.65],
      target: [0.0, 0.28, 0.15],
      fov: 38,
    },
  },
  {
    index: 3,
    code: '04',
    tag: '[04 / OPTICAL METROLOGY]',
    shortLabel: 'Iso-Contours',
    topologyCode: 'V10',
    topologyBadge: 'V10 · ASML / ZEISS ISO-CONTOURS',
    title: 'Precision Wavefield Iso-Contours',
    lead: 'Sub-pixel topographic contours verify energy conservation and optical fidelity.',
    body:
      'Precision elevation iso-contours trace constant-intensity wavefronts across the 4 mm slab while three live metrology planes inspect the field at z = 0 (input), z = L/2 (mid-slab interference), and z = L (output). Total optical power stays conserved across the sweep as the compiled wavefield locks onto the digital matrix reference.',
    formulaLabel: 'METROLOGY SLICES',
    formulaValue: 'z = 0 (Input) · z = L/2 (Mix) · z = L (Out)',
    accentColor: '#bae6fd',
    camera: {
      eye: [3.65, 7.65, 6.75],
      target: [0.0, 0.15, 0.0],
      fov: 37,
    },
  },
  {
    index: 4,
    code: '05',
    tag: '[05 / PHOTONIC READOUT]',
    shortLabel: 'Logit Readout',
    topologyCode: 'V04',
    topologyBadge: 'V04 · RIDGELINE + LOGIT READOUT',
    title: 'Optical Ridgelines & Logit Readout',
    lead: 'Sixty-four continuous wavefront slices converge directly onto 8 output photodiodes.',
    body:
      'At the far edge z = L, an integrated 8-channel silicon photodiode array measures spatial optical intensity |E(x_k, L)|² directly as neural network logits. The entire matrix-vector multiply completes in ~18 picoseconds of light transit — at femtojoules per MAC, ready for the next compiled layer.',
    formulaLabel: 'DETECTOR READOUT',
    formulaValue: 'y_k = ∫_{bin k} |E(x, L)|² dx → softmax(y)',
    accentColor: '#38bdf8',
    camera: {
      eye: [5.95, 4.45, 8.2],
      target: [0.05, 0.34, 0.42],
      fov: 39,
    },
  },
];

export function clamp(value: number, min: number, max: number): number {
  return value < min ? min : value > max ? max : value;
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Computes 5 normalized topology blend weights [w0, w1, w2, w3, w4] summing to 1.0
 * for any continuous chapterProgress in [0, 4].
 */
export function computeTopologyWeights(
  chapterProgress: number,
): [number, number, number, number, number] {
  const p = clamp(chapterProgress, 0, 4);
  const w: [number, number, number, number, number] = [0, 0, 0, 0, 0];
  const idx = Math.min(3, Math.floor(p));
  const frac = smoothstep(0, 1, p - idx);
  w[idx] = 1 - frac;
  w[idx + 1] = frac;
  return w;
}

export interface SampledCameraPose {
  readonly eye: [number, number, number];
  readonly target: [number, number, number];
  readonly fov: number;
}

/**
 * Smoothly interpolates camera keyframes across chapterProgress in [0, 4]
 * and applies subtle damped user drag orbit offsets around the target.
 */
export function sampleCameraPose(
  chapterProgress: number,
  orbitYawOffset = 0,
  orbitPitchOffset = 0,
): SampledCameraPose {
  const p = clamp(chapterProgress, 0, 4);
  const i0 = Math.min(3, Math.floor(p));
  const i1 = Math.min(4, i0 + 1);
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

export function activeChapterFromProgress(chapterProgress: number): TopologyMode {
  return clamp(Math.round(chapterProgress), 0, 4) as TopologyMode;
}
