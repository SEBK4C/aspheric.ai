/**
 * Aspheric AI — Light Surface v2 Zero-Faking 6-Stage 3D WebGL Superposition Engine
 *
 * Renders exact CPU-composed complex wavefields (t0Rgba: Re E, Im E, I_inc, S;
 * t1Rgba: ψ/Δψ, v, κ, γ·Δn_norm) via Float32 / HalfFloat GPU textures (never 8-bit!).
 *
 * Zero visual faking:
 *   - No decorative sin(uv.y) ripples, no heuristic interferenceSign, no scenario crossfades.
 *   - Fixed scenario normalization (uH = 1.18, fixed meta.refs.iRef & pRef) so single-slit
 *     fans genuinely appear low-level and 1 -> 8 coherent superposition visibly towers upward.
 *   - Exact 6-stage hardware visualization across stageProgress in [0, 5]:
 *       Stage 0 (V06): Single-Slit Fan + dielectric caustics + faint diverging Poynting lines
 *       Stage 1 (V06): Multi-Slit Self-Interference + signed interference + Young scan curtain
 *       Stage 2 (V03): Weight Compilation Cutaway + γ·Δn Pockels plane + ∂x Δn force arrows
 *       Stage 3 (V07): Signed Addition & Subtraction + Ghost Incoherent Veil + carrier phase fronts
 *       Stage 4 (V10): Convergence Metrology + iso-contours + κ-tinted 3D Poynting flux tubes
 *       Stage 5 (V04): Superposition & Logit Readout + 64 occluded ridgelines + coherent vs ghost pillars
 */

import * as THREE from 'three';
import type {
  ComposedWavefield,
  PhysicsSpec,
  RenderControlState,
  ScenarioMetadata,
} from './types';
import { encodeHalf } from './loader';
import { extractPoyntingPolylines } from './compose';

export interface CameraPose {
  readonly eye: readonly [number, number, number];
  readonly target: readonly [number, number, number];
  readonly fov: number;
}

export interface LightSurfaceHoverInfo {
  readonly kind: 'output' | 'input';
  readonly index: number;
  readonly title: string;
  readonly badge: string;
  readonly metric: string;
  readonly description: string;
  readonly tone: 'brightest' | 'darkest' | 'normal' | 'pos' | 'neg' | 'off';
}

export interface LightSurfaceRenderer {
  readonly kind: 'webgl' | 'canvas2d';
  updateComposed(
    composed: ComposedWavefield,
    meta: ScenarioMetadata,
    inputVector?: readonly number[],
    physics?: PhysicsSpec,
  ): void;
  resize(width?: number, height?: number, dpr?: number): void;
  render(state: RenderControlState, cameraOverride?: CameraPose): void;
  pickHoverTarget?(clientX: number, clientY: number): LightSurfaceHoverInfo | null;
  setHoveredTarget?(kind: 'output' | 'input' | null, index: number): void;
  setAmbientCleanMode?(enabled: boolean): void;
  destroy(): void;
  dispose(): void;
}

const SLAB_W = 6.4;
const SLAB_L = 7.2;
const SLAB_H = 0.34;
const FIELD_W = SLAB_W * 0.97;
const FIELD_L = SLAB_L * 0.97;
const WAVE_H = 1.18;
const POCKELS_MAX_Y = 1.54;
const NUM_CHANNELS = 8;
const DEFAULT_CHANNEL_X: readonly number[] = [
  -0.77, -0.55, -0.33, -0.11, 0.11, 0.33, 0.55, 0.77,
];
const MAX_POYNTING_LINES = 28;
const MAX_POYNTING_SEGMENTS_PER_LINE = 127;

export function clamp(value: number, min: number, max: number): number {
  return value < min ? min : value > max ? max : value;
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Computes 6 normalized stage blend weights [w0..w5] summing to 1.0
 * for any continuous stageProgress in [0, 5].
 */
export function computeStageWeights(
  stageProgress: number,
): [number, number, number, number, number, number] {
  const p = clamp(stageProgress, 0, 5);
  const w: [number, number, number, number, number, number] = [0, 0, 0, 0, 0, 0];
  const idx = Math.min(4, Math.floor(p));
  const frac = smoothstep(0, 1, p - idx);
  w[idx] = 1 - frac;
  w[idx + 1] = frac;
  return w;
}

const STAGE_CAMERAS: readonly CameraPose[] = [
  // Stage 0 (V06): Single-Slit Fan (Inputs LEFT -> Outputs RIGHT)
  { eye: [-7.55, 5.45, 8.65], target: [0.18, 0.14, 0.14], fov: 41 },
  // Stage 1 (V06): Multi-Slit Self-Interference
  { eye: [-6.85, 5.75, 8.3], target: [0.18, 0.22, 0.18], fov: 41 },
  // Stage 2 (V03): Weight Compilation Cutaway
  { eye: [-9.15, 5.1, 6.75], target: [0.22, 0.54, 0.2], fov: 41 },
  // Stage 3 (V07): Signed Addition & Subtraction
  { eye: [-6.95, 4.4, 8.15], target: [0.18, 0.3, 0.22], fov: 41 },
  // Stage 4 (V10): Convergence Metrology
  { eye: [-4.45, 8.65, 8.0], target: [0.14, 0.16, 0.22], fov: 40 },
  // Stage 5 (V04): Superposition & Logit Readout (frames all 8 labeled pillars + prediction callout)
  { eye: [-6.85, 5.2, 9.75], target: [0.2, 0.48, 0.5], fov: 41 },
];

/**
 * Smoothly interpolates camera keyframes across stageProgress in [0, 5]
 * and applies damped user drag orbit offsets around the target.
 */
export function sampleStageCameraPose(
  stageProgress: number,
  orbitYawOffset = 0,
  orbitPitchOffset = 0,
): CameraPose {
  const p = clamp(stageProgress, 0, 5);
  const i0 = Math.min(4, Math.floor(p));
  const i1 = Math.min(5, i0 + 1);
  const t = smoothstep(0, 1, p - i0);

  const c0 = STAGE_CAMERAS[i0];
  const c1 = STAGE_CAMERAS[i1];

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

// ---------------------------------------------------------------------------
// Crisp 3D Canvas Plaque & Label Helpers (Back-Wall Mounted, Never Blocking Chip)
// ---------------------------------------------------------------------------

interface LabelSpriteHandle {
  readonly sprite: THREE.Sprite;
  readonly canvas: HTMLCanvasElement;
  readonly ctx: CanvasRenderingContext2D;
  readonly texture: THREE.CanvasTexture;
  lastKey: string;
}

interface LabelPlaneHandle {
  readonly mesh: THREE.Mesh;
  readonly canvas: HTMLCanvasElement;
  readonly ctx: CanvasRenderingContext2D;
  readonly texture: THREE.CanvasTexture;
  lastKey: string;
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function createLabelSprite(
  canvasW: number,
  canvasH: number,
  worldW: number,
  worldH: number,
  renderOrder: number,
  depthTest = true,
): LabelSpriteHandle {
  const canvas = document.createElement('canvas');
  canvas.width = canvasW;
  canvas.height = canvasH;
  const ctx = canvas.getContext('2d')!;
  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  texture.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthTest,
    depthWrite: false,
  });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(worldW, worldH, 1);
  sprite.renderOrder = renderOrder;
  return { sprite, canvas, ctx, texture, lastKey: '' };
}

function createLabelPlane(
  canvasW: number,
  canvasH: number,
  worldW: number,
  worldH: number,
  renderOrder: number,
  side: THREE.Side = THREE.FrontSide,
): LabelPlaneHandle {
  const canvas = document.createElement('canvas');
  canvas.width = canvasW;
  canvas.height = canvasH;
  const ctx = canvas.getContext('2d')!;
  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  texture.colorSpace = THREE.SRGBColorSpace;
  const geom = new THREE.PlaneGeometry(worldW, worldH);
  const mat = new THREE.MeshBasicMaterial({
    map: texture,
    transparent: true,
    depthTest: true,
    depthWrite: false,
    side,
  });
  const mesh = new THREE.Mesh(geom, mat);
  mesh.renderOrder = renderOrder;
  return { mesh, canvas, ctx, texture, lastKey: '' };
}

function formatShortOutputLabel(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.toUpperCase().startsWith('DC')) return 'DC';
  // Audio labels like "A4 440Hz" -> crisp note token "A4"
  if (trimmed.includes(' ') && trimmed.endsWith('Hz')) {
    return trimmed.split(' ')[0];
  }
  return trimmed;
}

/**
 * Luminance-based output sensor tile (bright cyan-white = most light -> dim dark slate = least light).
 * Avoids jarring red on output sensors so brightness maps intuitively to light hitting each sensor.
 */
function paintOutputChannelLabel(
  handle: {
    canvas: HTMLCanvasElement;
    ctx: CanvasRenderingContext2D;
    texture: THREE.CanvasTexture;
    lastKey: string;
  },
  shortLabel: string,
  mode: 'brightest' | 'darkest' | 'normal',
  hovered = false,
): void {
  const key = `${shortLabel}|${mode}|${hovered ? 1 : 0}`;
  if (handle.lastKey === key) return;
  handle.lastKey = key;

  const { ctx, canvas } = handle;
  const W = canvas.width;
  const H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  const pad = 6;
  drawRoundedRectPath(ctx, pad, pad, W - pad * 2, H - pad * 2, 18);
  if (mode === 'brightest') {
    ctx.fillStyle = 'rgba(7, 40, 68, 0.96)';
    ctx.fill();
    ctx.lineWidth = hovered ? 6 : 4.5;
    ctx.strokeStyle = hovered ? '#f0f9ff' : '#38bdf8';
    ctx.stroke();
  } else if (mode === 'darkest') {
    ctx.fillStyle = 'rgba(7, 11, 20, 0.82)';
    ctx.fill();
    ctx.lineWidth = hovered ? 4.5 : 2;
    ctx.strokeStyle = hovered ? '#94a3b8' : 'rgba(71, 85, 105, 0.36)';
    ctx.stroke();
  } else {
    ctx.fillStyle = 'rgba(10, 18, 34, 0.88)';
    ctx.fill();
    ctx.lineWidth = hovered ? 4.5 : 2.5;
    ctx.strokeStyle = hovered ? '#7dd3fc' : 'rgba(148, 184, 224, 0.34)';
    ctx.stroke();
  }

  const fontSize = shortLabel.length <= 2 ? 48 : shortLabel.length <= 4 ? 40 : 31;
  ctx.font = `700 ${fontSize}px "JetBrains Mono", ui-monospace, monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle =
    mode === 'brightest' ? '#f8fafc' : mode === 'darkest' ? '#64748b' : '#cbd5e1';
  ctx.fillText(shortLabel, W * 0.5, H * 0.52);

  handle.texture.needsUpdate = true;
}

function paintSlitTag(
  handle: LabelSpriteHandle,
  index: number,
  state: 'off' | 'pos' | 'neg',
): void {
  const key = `${index}|${state}`;
  if (handle.lastKey === key) return;
  handle.lastKey = key;

  const { ctx, canvas } = handle;
  const W = canvas.width;
  const H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  drawRoundedRectPath(ctx, 5, 5, W - 10, H - 10, 14);
  if (state === 'pos') {
    ctx.fillStyle = 'rgba(8, 30, 52, 0.90)';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.80)';
    ctx.stroke();
    ctx.fillStyle = '#bae6fd';
  } else if (state === 'neg') {
    ctx.fillStyle = 'rgba(44, 18, 22, 0.90)';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(251, 146, 60, 0.80)';
    ctx.stroke();
    ctx.fillStyle = '#fed7aa';
  } else {
    ctx.fillStyle = 'rgba(10, 17, 30, 0.72)';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(100, 116, 139, 0.34)';
    ctx.stroke();
    ctx.fillStyle = '#64748b';
  }

  ctx.font = '700 34px "JetBrains Mono", ui-monospace, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`S${index + 1}`, W * 0.5, H * 0.53);
  handle.texture.needsUpdate = true;
}

function paintWinnerCallout(
  handle: {
    canvas: HTMLCanvasElement;
    ctx: CanvasRenderingContext2D;
    texture: THREE.CanvasTexture;
    lastKey: string;
  },
  label: string,
  sharePct: number,
  mode: 'locked' | 'blank' | 'flat',
): void {
  const pctStr = sharePct >= 99.95 ? '99.9%' : `${sharePct.toFixed(1)}%`;
  const key = `${label}|${pctStr}|${mode}`;
  if (handle.lastKey === key) return;
  handle.lastKey = key;

  const { ctx, canvas } = handle;
  const W = canvas.width;
  const H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  const isLocked = mode === 'locked';
  const pad = 8;
  drawRoundedRectPath(ctx, pad, pad, W - pad * 2, H - pad * 2, 22);
  ctx.fillStyle = isLocked ? 'rgba(6, 26, 48, 0.94)' : 'rgba(10, 16, 30, 0.88)';
  ctx.fill();
  ctx.lineWidth = isLocked ? 4.5 : 3;
  ctx.strokeStyle = isLocked ? '#38bdf8' : 'rgba(148, 184, 224, 0.42)';
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Top micro-kicker
  ctx.font = '700 22px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = isLocked ? '#38bdf8' : '#94a3b8';
  ctx.fillText(
    isLocked
      ? 'MOST LIGHT · PREDICTION'
      : mode === 'blank'
        ? 'BLANK SLAB (γ=0) · NO WEIGHTS'
        : 'PEAK LIGHT · FLAT',
    W * 0.5,
    H * 0.28,
  );

  // Main value line
  const valueText =
    mode === 'blank' ? `raw peak ${label} · ${pctStr}` : `${label}  ·  ${pctStr}`;
  const mainSize = valueText.length <= 12 ? 44 : valueText.length <= 17 ? 36 : 30;
  ctx.font = `700 ${mainSize}px "JetBrains Mono", ui-monospace, monospace`;
  ctx.fillStyle = isLocked ? '#f8fafc' : '#cbd5e1';
  ctx.fillText(valueText, W * 0.5, H * 0.69);

  handle.texture.needsUpdate = true;
}

function paintWeightMaskCallout(
  handle: {
    canvas: HTMLCanvasElement;
    ctx: CanvasRenderingContext2D;
    texture: THREE.CanvasTexture;
    lastKey: string;
  },
  scenarioKind: 'image' | 'audio' | 'llm',
  isCompiled: boolean,
): void {
  const key = `${scenarioKind}|${isCompiled ? 1 : 0}`;
  if (handle.lastKey === key) return;
  handle.lastKey = key;

  const { ctx, canvas } = handle;
  const W = canvas.width;
  const H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  const pad = 8;
  drawRoundedRectPath(ctx, pad, pad, W - pad * 2, H - pad * 2, 24);
  ctx.fillStyle = isCompiled ? 'rgba(6, 28, 25, 0.94)' : 'rgba(12, 18, 32, 0.88)';
  ctx.fill();
  ctx.lineWidth = isCompiled ? 4.5 : 3;
  ctx.strokeStyle = isCompiled ? 'rgba(52, 211, 153, 0.92)' : 'rgba(148, 163, 184, 0.44)';
  ctx.stroke();

  let kicker: string;
  let title: string;
  let sub: string;

  if (!isCompiled) {
    kicker = 'BLANK CRYSTAL (γ = 0) · NO WEIGHTS';
    title = 'No Weight Pattern Projected';
    sub = 'Toggle Compiled (γ=1) to project Δn(x, z) mask';
  } else if (scenarioKind === 'image') {
    kicker = '8×8 WEIGHTS · Δn(x, z) MASK';
    title = 'Digit Template Bank (synthetic)';
    sub = 'Test matrix, not a trained model';
  } else if (scenarioKind === 'audio') {
    kicker = '8×8 WEIGHTS · Δn(x, z) MASK';
    title = 'DCT-II Filterbank (fixed transform)';
    sub = 'Standard transform, not a trained model';
  } else {
    kicker = '8×8 WEIGHTS · Δn(x, z) MASK';
    title = 'Hadamard H₈ Toy Token Readout';
    sub = 'Fixed matrix, not a trained language model';
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  ctx.font = '700 26px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = isCompiled ? '#34d399' : '#94a3b8';
  ctx.fillText(kicker, W * 0.5, H * 0.23);

  ctx.font = '700 42px "Inter", -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillStyle = isCompiled ? '#f8fafc' : '#cbd5e1';
  ctx.fillText(title, W * 0.5, H * 0.54);

  ctx.font = '600 24px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = isCompiled ? '#a7f3d0' : '#94a3b8';
  ctx.fillText(sub, W * 0.5, H * 0.81);

  handle.texture.needsUpdate = true;
}

// ---------------------------------------------------------------------------
// Shared Exact-Physics GLSL Sampling Library (Zero Faking)
// ---------------------------------------------------------------------------

const FIELD_OBSERVABLES_GLSL = /* glsl */ `
  uniform sampler2D uT0;
  uniform sampler2D uT1;
  uniform float uH;
  uniform float uIref;
  uniform float uIncoherentMix;

  struct FieldSample {
    vec2 E;
    float I;
    float Iinc;
    float S;
    float dI;
    float interfNorm;
    float psiNorm;
    float vSlope;
    float kappa;
    float dnScaled;
  };

  FieldSample sampleField(vec2 uv) {
    vec2 cUv = clamp(uv, 0.002, 0.998);
    vec4 t0 = texture2D(uT0, cUv);
    vec4 t1 = texture2D(uT1, cUv);
    FieldSample f;
    f.E = t0.xy;
    f.I = dot(t0.xy, t0.xy);
    f.Iinc = max(t0.z, 0.0);
    f.S = max(t0.w, 0.0);
    f.dI = f.I - f.Iinc;
    float eps = 1e-4 * max(uIref, 1e-6);
    float posN = f.dI > 0.0 ? clamp(f.dI / max(f.S * f.S - f.Iinc, eps), 0.0, 1.0) : 0.0;
    float negN = f.dI < 0.0 ? clamp(-f.dI / max(f.Iinc, eps), 0.0, 1.0) : 0.0;
    f.interfNorm = posN - negN;
    f.psiNorm = t1.r;
    f.vSlope = t1.g;
    f.kappa = t1.b;
    f.dnScaled = t1.a;
    return f;
  }

  float evalCoherentHeight(FieldSample f) {
    return uH * clamp(f.I / max(uIref, 1e-6), 0.0, 2.4);
  }

  float evalIncoherentHeight(FieldSample f) {
    return uH * clamp(f.Iinc / max(uIref, 1e-6), 0.0, 2.4);
  }

  float evalDisplayHeight(FieldSample f) {
    float hVal = mix(f.I, f.Iinc, uIncoherentMix);
    return uH * clamp(hVal / max(uIref, 1e-6), 0.0, 2.4);
  }
`;

function createChamferedSlabGeometry(): THREE.BufferGeometry {
  const hw = SLAB_W * 0.5;
  const hl = SLAB_L * 0.5;
  const ch = 0.22;

  const shape = new THREE.Shape();
  shape.moveTo(-hw + ch, -hl);
  shape.lineTo(hw - ch, -hl);
  shape.lineTo(hw, -hl + ch);
  shape.lineTo(hw, hl - ch);
  shape.lineTo(hw - ch, hl);
  shape.lineTo(-hw + ch, hl);
  shape.lineTo(-hw, hl - ch);
  shape.lineTo(-hw, -hl + ch);
  shape.closePath();

  const extrude = new THREE.ExtrudeGeometry(shape, {
    depth: SLAB_H - 0.08,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.04,
    bevelSegments: 2,
    curveSegments: 1,
  });

  extrude.rotateX(Math.PI * 0.5);
  extrude.translate(0, -0.04, 0);
  extrude.computeVertexNormals();
  return extrude;
}

function packFloat32ToHalfArray(src: Float32Array, dst: Uint16Array): void {
  const n = src.length;
  for (let i = 0; i < n; i++) {
    dst[i] = encodeHalf(src[i]);
  }
}

export class LightSurfaceEngine implements LightSurfaceRenderer {
  public readonly kind = 'webgl' as const;

  private readonly canvas: HTMLCanvasElement;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly disposables: Array<{ dispose(): void }> = [];

  // Texture upload mode (Float32 Linear -> HalfFloat Linear -> Float32 Nearest; NEVER 8-bit)
  private readonly texType: THREE.TextureDataType;
  private readonly texFilter: THREE.MagnificationTextureFilter;
  private t0Tex: THREE.DataTexture;
  private t1Tex: THREE.DataTexture;
  private texNx = 2;
  private texNz = 2;
  private t0HalfBuf: Uint16Array | null = null;
  private t1HalfBuf: Uint16Array | null = null;

  // Latest composed state & metadata
  private currentComposed: ComposedWavefield | null = null;
  private currentMeta: ScenarioMetadata | null = null;
  private currentInputVector: readonly number[] = [1, 1, 1, 1, 1, 1, 1, 1];
  private channelX: readonly number[] = DEFAULT_CHANNEL_X;

  // Shared GPU uniforms
  private readonly sharedUniforms: {
    uT0: { value: THREE.DataTexture };
    uT1: { value: THREE.DataTexture };
    uTexelSize: { value: THREE.Vector2 };
    uW0: { value: number };
    uW1: { value: number };
    uW2: { value: number };
    uW3: { value: number };
    uW4: { value: number };
    uW5: { value: number };
    uH: { value: number };
    uIref: { value: number };
    uIncoherentMix: { value: number };
    uWeightGamma: { value: number };
    uKDiff: { value: number };
    uScanZ: { value: number };
    uOpticalPhase: { value: number };
    uPockelsY: { value: number };
    uMaskVis: { value: number };
    uCatchmentPsi: { value: THREE.Vector2 };
  };

  // Dynamic 3D layer handles
  private readonly ghostVeilLines: THREE.LineSegments;
  private readonly pockelsGroup: THREE.Group;
  private readonly pockelsPlaneMesh: THREE.Mesh;
  private readonly pockelsBorder: THREE.LineLoop;
  private readonly pockelsBeams: THREE.LineSegments;
  private readonly pockelsForceArrows: THREE.LineSegments;
  private readonly weightMaskCallout: LabelPlaneHandle;
  private readonly weightMaskStemLine: THREE.Line;
  private readonly weightMaskStemPosAttr: THREE.BufferAttribute;
  private readonly weightMaskAnchorDot: THREE.Mesh;
  private readonly poyntingGroup: THREE.Group;
  private readonly poyntingLines: THREE.LineSegments;
  private readonly poyntingPosAttr: THREE.BufferAttribute;
  private readonly poyntingUvAttr: THREE.BufferAttribute;
  private readonly poyntingKappaAttr: THREE.BufferAttribute;
  private readonly poyntingCatchAttr: THREE.BufferAttribute;
  private readonly poyntingIntenAttr: THREE.BufferAttribute;
  private readonly crossSectionGroup: THREE.Group;
  private readonly ridgelineGroup: THREE.Group;
  private readonly scanPlaneGroup: THREE.Group;
  private readonly scanUpperLine: THREE.Line;

  // Input slit port handles
  private readonly inputSlotGroups: THREE.Group[] = [];
  private readonly inputCores: THREE.Mesh[] = [];
  private readonly inputStreaks: THREE.Mesh[] = [];
  private readonly inputCollars: THREE.Mesh[] = [];
  private readonly inputTagLabels: LabelSpriteHandle[] = [];
  private readonly inputHitMeshes: THREE.Mesh[] = [];

  // Output photodiode & ghost incoherent pillar handles
  private readonly detectorSlotGroups: THREE.Group[] = [];
  private readonly detectorPillars: THREE.Mesh[] = [];
  private readonly detectorCaps: THREE.Mesh[] = [];
  private readonly detectorHalos: THREE.Mesh[] = [];
  private readonly detectorGhostBoxes: THREE.Mesh[] = [];
  private readonly detectorGhostEdges: THREE.LineSegments[] = [];
  private readonly detectorLabels: LabelPlaneHandle[] = [];
  private readonly detectorHitMeshes: THREE.Mesh[] = [];
  private winnerCallout!: LabelPlaneHandle;

  // Raycaster & live hover state for interactive sensor tooltips
  private readonly raycaster = new THREE.Raycaster();
  private readonly pointerNdc = new THREE.Vector2();
  private hoveredKind: 'output' | 'input' | null = null;
  private hoveredIndex = -1;
  private lastRenderState: RenderControlState | null = null;
  private lastDispPowers = new Float64Array(NUM_CHANNELS);
  private lastTotalDispP = 0;
  private lastDispWinnerIdx = 0;
  private lastDispDarkestIdx = 0;
  private ambientCleanMode = false;
  private lastCssW = 0;
  private lastCssH = 0;
  private lastDpr = 0;

  private destroyed = false;

  constructor(canvas: HTMLCanvasElement, physics?: PhysicsSpec) {
    this.canvas = canvas;
    if (physics) {
      this.channelX = physics.channelX;
    }

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true,
    });
    this.renderer.setClearColor(0x070b14, 1);
    this.renderer.toneMapping = THREE.NoToneMapping;

    // Detect best floating-point texture format (strictly avoiding 8-bit quantization)
    const isWebGL2 = this.renderer.capabilities.isWebGL2;
    const hasFloatTex = isWebGL2 || this.renderer.extensions.has('OES_texture_float');
    const hasFloatLinear = this.renderer.extensions.has('OES_texture_float_linear');
    const hasHalfFloatTex = isWebGL2 || this.renderer.extensions.has('OES_texture_half_float');
    const hasHalfFloatLinear =
      isWebGL2 || this.renderer.extensions.has('OES_texture_half_float_linear');

    if (hasFloatTex && hasFloatLinear) {
      this.texType = THREE.FloatType;
      this.texFilter = THREE.LinearFilter;
    } else if (hasHalfFloatTex && hasHalfFloatLinear) {
      this.texType = THREE.HalfFloatType;
      this.texFilter = THREE.LinearFilter;
    } else if (hasFloatTex) {
      this.texType = THREE.FloatType;
      this.texFilter = THREE.NearestFilter;
    } else {
      this.texType = THREE.HalfFloatType;
      this.texFilter = THREE.NearestFilter;
    }

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x070b14);
    this.scene.fog = new THREE.FogExp2(0x070b14, 0.035);

    this.camera = new THREE.PerspectiveCamera(38, 16 / 10, 0.1, 60);

    // Initial 2x2 zero placeholder float textures
    this.t0Tex = this.createFieldDataTexture(2, 2);
    this.t1Tex = this.createFieldDataTexture(2, 2);

    this.sharedUniforms = {
      uT0: { value: this.t0Tex },
      uT1: { value: this.t1Tex },
      uTexelSize: { value: new THREE.Vector2(1 / 192, 1 / 128) },
      uW0: { value: 1 },
      uW1: { value: 0 },
      uW2: { value: 0 },
      uW3: { value: 0 },
      uW4: { value: 0 },
      uW5: { value: 0 },
      uH: { value: WAVE_H },
      uIref: { value: 1.0 },
      uIncoherentMix: { value: 0 },
      uWeightGamma: { value: 0 },
      uKDiff: { value: physics?.kDiff ?? 0.0254 },
      uScanZ: { value: 0.5 },
      uOpticalPhase: { value: 0 },
      uPockelsY: { value: 0.04 },
      uMaskVis: { value: 0 },
      uCatchmentPsi: { value: new THREE.Vector2(0, 0) },
    };

    // Build all 3D layers
    this.buildFloorGrid();
    this.buildDielectricCrystalSlab();
    this.buildInputFiberCouplers();
    this.buildOutputPhotodiodeArray();
    this.buildPrimaryWavefieldSurface();
    this.ghostVeilLines = this.buildGhostIncoherentVeil();

    const pockels = this.buildPockelsExplodedLayer();
    this.pockelsGroup = pockels.group;
    this.pockelsPlaneMesh = pockels.plane;
    this.pockelsBorder = pockels.border;
    this.pockelsBeams = pockels.beams;
    this.pockelsForceArrows = pockels.forceArrows;
    this.weightMaskCallout = pockels.callout;
    this.weightMaskStemLine = pockels.stemLine;
    this.weightMaskStemPosAttr = pockels.stemPosAttr;
    this.weightMaskAnchorDot = pockels.anchorDot;

    const poynting = this.buildPoyntingFluxLayer();
    this.poyntingGroup = poynting.group;
    this.poyntingLines = poynting.lines;
    this.poyntingPosAttr = poynting.posAttr;
    this.poyntingUvAttr = poynting.uvAttr;
    this.poyntingKappaAttr = poynting.kappaAttr;
    this.poyntingCatchAttr = poynting.catchAttr;
    this.poyntingIntenAttr = poynting.intenAttr;

    this.crossSectionGroup = this.buildMetrologyCrossSections();
    this.ridgelineGroup = this.buildRidgelineSlices();

    const scan = this.buildLaserScanPlane();
    this.scanPlaneGroup = scan.group;
    this.scanUpperLine = scan.upperLine;
  }

  private createFieldDataTexture(nx: number, nz: number): THREE.DataTexture {
    const len = nx * nz * 4;
    const data =
      this.texType === THREE.HalfFloatType ? new Uint16Array(len) : new Float32Array(len);
    const tex = new THREE.DataTexture(data, nx, nz, THREE.RGBAFormat, this.texType);
    tex.minFilter = this.texFilter;
    tex.magFilter = this.texFilter;
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.generateMipmaps = false;
    tex.needsUpdate = true;
    return tex;
  }

  private channelWorldX(index: number): number {
    const cx = this.channelX[index] ?? (-0.77 + (1.54 * index) / 7);
    return cx * (FIELD_W * 0.5);
  }

  private syncChannelPositions(): void {
    for (let i = 0; i < NUM_CHANNELS; i++) {
      const wx = this.channelWorldX(i);
      if (this.inputSlotGroups[i]) {
        this.inputSlotGroups[i].position.x = wx;
      }
      if (this.detectorSlotGroups[i]) {
        this.detectorSlotGroups[i].position.x = wx;
      }
    }
  }

  /**
   * Uploads exact CPU-composed Float32 textures (t0Rgba, t1Rgba), updates fixed
   * scenario normalization uniforms (iRef, catchment interval), and extracts
   * 3D Poynting flux streamlines.
   */
  public updateComposed(
    composed: ComposedWavefield,
    meta: ScenarioMetadata,
    inputVector?: readonly number[],
    physics?: PhysicsSpec,
  ): void {
    this.currentComposed = composed;
    this.currentMeta = meta;
    this.currentInputVector = inputVector ?? meta.inputVector;

    if (physics) {
      this.sharedUniforms.uKDiff.value = physics.kDiff;
      if (physics.channelX !== this.channelX) {
        this.channelX = physics.channelX;
        this.syncChannelPositions();
      }
    }

    const { nx, nz, t0Rgba, t1Rgba } = composed;

    // Recreate GPU textures only if dimensions change
    if (nx !== this.texNx || nz !== this.texNz) {
      this.t0Tex.dispose();
      this.t1Tex.dispose();
      this.texNx = nx;
      this.texNz = nz;
      this.t0Tex = this.createFieldDataTexture(nx, nz);
      this.t1Tex = this.createFieldDataTexture(nx, nz);
      this.sharedUniforms.uT0.value = this.t0Tex;
      this.sharedUniforms.uT1.value = this.t1Tex;
      this.sharedUniforms.uTexelSize.value.set(1 / nx, 1 / nz);
      if (this.texType === THREE.HalfFloatType) {
        this.t0HalfBuf = this.t0Tex.image.data as Uint16Array;
        this.t1HalfBuf = this.t1Tex.image.data as Uint16Array;
      }
    }

    if (this.texType === THREE.HalfFloatType) {
      if (!this.t0HalfBuf || this.t0HalfBuf.length !== t0Rgba.length) {
        this.t0HalfBuf = this.t0Tex.image.data as Uint16Array;
        this.t1HalfBuf = this.t1Tex.image.data as Uint16Array;
      }
      packFloat32ToHalfArray(t0Rgba, this.t0HalfBuf);
      packFloat32ToHalfArray(t1Rgba, this.t1HalfBuf!);
    } else {
      (this.t0Tex.image.data as Float32Array).set(t0Rgba);
      (this.t1Tex.image.data as Float32Array).set(t1Rgba);
    }

    this.t0Tex.needsUpdate = true;
    this.t1Tex.needsUpdate = true;

    // Fixed scenario reference normalization (NEVER per-frame re-normalized)
    this.sharedUniforms.uIref.value = Math.max(meta.refs.iRef, 1e-6);
    this.sharedUniforms.uCatchmentPsi.value.set(
      composed.winnerCatchmentPsi[0],
      composed.winnerCatchmentPsi[1],
    );

    // Update 3D Poynting streamline geometry
    this.updatePoyntingGeometry(composed);
  }

  private updatePoyntingGeometry(composed: ComposedWavefield): void {
    const polylines = extractPoyntingPolylines(composed, MAX_POYNTING_LINES);
    const posArr = this.poyntingPosAttr.array as Float32Array;
    const uvArr = this.poyntingUvAttr.array as Float32Array;
    const kapArr = this.poyntingKappaAttr.array as Float32Array;
    const catchArr = this.poyntingCatchAttr.array as Float32Array;
    const intArr = this.poyntingIntenAttr.array as Float32Array;

    const maxVerts = MAX_POYNTING_LINES * MAX_POYNTING_SEGMENTS_PER_LINE * 2;
    let vCursor = 0;

    for (let l = 0; l < polylines.length && l < MAX_POYNTING_LINES; l++) {
      const line = polylines[l];
      const len = line.u.length;
      const inCatch = line.inWinnerCatchment ? 1.0 : 0.0;
      const stride = len - 1 > MAX_POYNTING_SEGMENTS_PER_LINE ? 2 : 1;

      for (let i = 0; i + stride < len; i += stride) {
        if (vCursor + 2 > maxVerts) break;
        const iNext = Math.min(len - 1, i + stride);

        const u0 = line.u[i];
        const v0 = line.v[i];
        const u1 = line.u[iNext];
        const v1 = line.v[iNext];

        // Vertex 0
        const p0 = vCursor * 3;
        posArr[p0] = (u0 - 0.5) * FIELD_W;
        posArr[p0 + 1] = 0;
        posArr[p0 + 2] = (v0 - 0.5) * FIELD_L;
        const t0 = vCursor * 2;
        uvArr[t0] = u0;
        uvArr[t0 + 1] = v0;
        kapArr[vCursor] = line.kappa[i];
        catchArr[vCursor] = inCatch;
        intArr[vCursor] = line.intensity[i];
        vCursor++;

        // Vertex 1
        const p1 = vCursor * 3;
        posArr[p1] = (u1 - 0.5) * FIELD_W;
        posArr[p1 + 1] = 0;
        posArr[p1 + 2] = (v1 - 0.5) * FIELD_L;
        const t1 = vCursor * 2;
        uvArr[t1] = u1;
        uvArr[t1 + 1] = v1;
        kapArr[vCursor] = line.kappa[iNext];
        catchArr[vCursor] = inCatch;
        intArr[vCursor] = line.intensity[iNext];
        vCursor++;
      }
    }

    this.poyntingLines.geometry.setDrawRange(0, vCursor);
    this.poyntingPosAttr.needsUpdate = true;
    this.poyntingUvAttr.needsUpdate = true;
    this.poyntingKappaAttr.needsUpdate = true;
    this.poyntingCatchAttr.needsUpdate = true;
    this.poyntingIntenAttr.needsUpdate = true;
  }

  // -------------------------------------------------------------------------
  // 3D Layer Builders
  // -------------------------------------------------------------------------

  private buildFloorGrid(): void {
    const geom = new THREE.PlaneGeometry(24, 24, 1, 1);
    geom.rotateX(-Math.PI * 0.5);
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uScanZ: this.sharedUniforms.uScanZ,
      },
      vertexShader: /* glsl */ `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uScanZ;
        varying vec3 vWorldPos;
        void main() {
          vec2 p = vWorldPos.xz;
          float dist = length(p);
          float radialFade = exp(-dist * dist * 0.017);

          vec2 gridMajor = abs(fract(p * 0.5 - 0.5) - 0.5) / max(fwidth(p * 0.5), vec2(0.001));
          float majorLine = 1.0 - min(min(gridMajor.x, gridMajor.y), 1.0);

          vec2 gridMinor = abs(fract(p * 2.0 - 0.5) - 0.5) / max(fwidth(p * 2.0), vec2(0.001));
          float minorLine = 1.0 - min(min(gridMinor.x, gridMinor.y), 1.0);

          float scanWorldZ = mix(${(-FIELD_L * 0.5).toFixed(3)}, ${(FIELD_L * 0.5).toFixed(3)}, uScanZ);
          float scanHalo = exp(-pow((p.y - scanWorldZ) * 2.2, 2.0)) * smoothstep(5.4, 2.6, abs(p.x));

          vec3 col = vec3(0.24, 0.45, 0.72) * (majorLine * 0.24 + minorLine * 0.07);
          col += vec3(0.22, 0.74, 0.97) * scanHalo * 0.12;

          float alpha = (majorLine * 0.28 + minorLine * 0.09 + scanHalo * 0.14) * radialFade;
          if (alpha < 0.004) discard;
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
    const mesh = new THREE.Mesh(geom, mat);
    mesh.position.y = -SLAB_H - 0.025;
    this.scene.add(mesh);
    this.disposables.push(geom, mat);
  }

  private buildDielectricCrystalSlab(): void {
    const slabGeom = createChamferedSlabGeometry();
    const slabMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: true,
      uniforms: {
        uT0: this.sharedUniforms.uT0,
        uT1: this.sharedUniforms.uT1,
        uH: this.sharedUniforms.uH,
        uIref: this.sharedUniforms.uIref,
        uIncoherentMix: this.sharedUniforms.uIncoherentMix,
        uW0: this.sharedUniforms.uW0,
        uW1: this.sharedUniforms.uW1,
        uW2: this.sharedUniforms.uW2,
        uW5: this.sharedUniforms.uW5,
        uScanZ: this.sharedUniforms.uScanZ,
      },
      vertexShader: /* glsl */ `
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: /* glsl */ `
        ${FIELD_OBSERVABLES_GLSL}
        uniform float uW0;
        uniform float uW1;
        uniform float uW2;
        uniform float uW5;
        uniform float uScanZ;
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;

        void main() {
          vec3 N = normalize(vWorldNormal);
          vec3 V = normalize(cameraPosition - vWorldPos);
          float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.1);

          vec2 slabUv = vec2(
            (vWorldPos.x / ${FIELD_W.toFixed(4)}) + 0.5,
            (vWorldPos.z / ${FIELD_L.toFixed(4)}) + 0.5
          );
          FieldSample f = sampleField(slabUv);
          float normI = clamp(mix(f.I, f.Iinc, uIncoherentMix) / max(uIref, 1e-6), 0.0, 2.0);
          float dn = f.dnScaled;

          // Deep sapphire-obsidian thin-film LiNbO3 crystal body
          vec3 baseCol = mix(
            vec3(0.030, 0.052, 0.102),
            vec3(0.052, 0.108, 0.205),
            clamp(N.y * 0.5 + 0.5, 0.0, 1.0)
          );

          // Internal physical optical caustics (zero fake ripples)
          float glassWeight = uW0 + uW1;
          float internalCaustic = pow(clamp(normI, 0.0, 1.5), 1.25) * (0.42 + 0.58 * glassWeight);
          vec3 causticCol = mix(vec3(0.16, 0.44, 0.78), vec3(0.32, 0.82, 0.99), clamp(normI, 0.0, 1.0));
          baseCol += causticCol * internalCaustic * 0.58;

          // Emerald/coral Δn substrate imprint in Pockels Cutaway (Stage 2) & Ridgelines (Stage 5)
          float dnVis = (uW2 * 0.42 + uW5 * 0.65) * smoothstep(0.15, 0.85, N.y);
          vec3 dnCol = dn >= 0.0 ? vec3(0.16, 0.82, 0.58) : vec3(0.94, 0.38, 0.50);
          baseCol += dnCol * abs(dn) * dnVis * 0.44;

          // Precision Fresnel crystal rim lighting
          vec3 rimCol = mix(vec3(0.29, 0.58, 0.84), vec3(0.73, 0.90, 0.99), glassWeight * 0.55 + 0.25);
          baseCol += rimCol * fresnel * (0.56 + 0.34 * glassWeight);

          // Specular directional highlight
          vec3 L = normalize(vec3(0.55, 0.92, 0.45));
          vec3 H = normalize(L + V);
          float spec = pow(max(dot(N, H), 0.0), 48.0);
          baseCol += vec3(0.76, 0.92, 1.0) * spec * 0.34;

          // Laser scanline refraction glow inside crystal edge
          float scanBand = exp(-pow((slabUv.y - uScanZ) * 42.0, 2.0));
          baseCol += vec3(0.22, 0.78, 0.98) * scanBand * 0.24;

          float alpha = mix(0.89, 0.76, glassWeight * (1.0 - fresnel));
          gl_FragColor = vec4(baseCol, alpha);
        }
      `,
    });

    const slabMesh = new THREE.Mesh(slabGeom, slabMat);
    slabMesh.renderOrder = 1;
    this.scene.add(slabMesh);

    const edgesGeom = new THREE.EdgesGeometry(slabGeom, 24);
    const edgesMat = new THREE.LineBasicMaterial({
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.46,
    });
    const edges = new THREE.LineSegments(edgesGeom, edgesMat);
    edges.renderOrder = 2;
    this.scene.add(edges);

    this.disposables.push(slabGeom, slabMat, edgesGeom, edgesMat);
  }

  private buildInputFiberCouplers(): void {
    const group = new THREE.Group();
    const housingGeom = new THREE.CylinderGeometry(0.082, 0.092, 0.42, 12);
    housingGeom.rotateX(Math.PI * 0.5);
    const housingMat = new THREE.MeshBasicMaterial({ color: 0x162238 });

    const collarGeom = new THREE.CylinderGeometry(0.108, 0.108, 0.06, 12);
    collarGeom.rotateX(Math.PI * 0.5);

    const coreGeom = new THREE.SphereGeometry(0.062, 12, 12);
    const streakGeom = new THREE.PlaneGeometry(0.07, 0.82);
    streakGeom.rotateX(-Math.PI * 0.5);

    const zBase = -SLAB_L * 0.5;

    for (let i = 0; i < NUM_CHANNELS; i++) {
      const slot = new THREE.Group();
      slot.position.set(this.channelWorldX(i), 0, 0);

      const housing = new THREE.Mesh(housingGeom, housingMat);
      housing.position.set(0, -0.14, zBase - 0.24);
      slot.add(housing);

      const collarMat = new THREE.MeshBasicMaterial({ color: 0x2e75b6 });
      const collar = new THREE.Mesh(collarGeom, collarMat);
      collar.position.set(0, -0.14, zBase - 0.04);
      slot.add(collar);
      this.inputCollars.push(collar);
      this.disposables.push(collarMat);

      const coreMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.9,
      });
      const core = new THREE.Mesh(coreGeom, coreMat);
      core.position.set(0, -0.055, zBase + 0.025);
      slot.add(core);
      this.inputCores.push(core);
      this.disposables.push(coreMat);

      const streakMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.35,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const streak = new THREE.Mesh(streakGeom, streakMat);
      streak.position.set(0, 0.018, zBase - 0.44);
      slot.add(streak);
      this.inputStreaks.push(streak);
      this.disposables.push(streakMat);

      const slitTag = createLabelSprite(128, 72, 0.42, 0.24, 38, true);
      slitTag.sprite.position.set(0, -0.04, zBase - 0.62);
      paintSlitTag(slitTag, i, 'off');
      slot.add(slitTag.sprite);
      this.inputTagLabels.push(slitTag);
      this.disposables.push(slitTag.texture, slitTag.sprite.material as THREE.SpriteMaterial);

      // Invisible generous raycast hit box for interactive mouse-over description
      const inHitGeom = new THREE.BoxGeometry(0.64, 0.56, 1.1);
      const inHitMat = new THREE.MeshBasicMaterial({
        transparent: true,
        opacity: 0,
        depthWrite: false,
        colorWrite: false,
      });
      const inHit = new THREE.Mesh(inHitGeom, inHitMat);
      inHit.position.set(0, 0.0, zBase - 0.35);
      inHit.userData = { hoverKind: 'input', hoverIndex: i };
      slot.add(inHit);
      this.inputHitMeshes.push(inHit);
      this.disposables.push(inHitGeom, inHitMat);

      group.add(slot);
      this.inputSlotGroups.push(slot);
    }

    this.scene.add(group);
    this.disposables.push(housingGeom, housingMat, collarGeom, coreGeom, streakGeom);
  }

  private buildOutputPhotodiodeArray(): void {
    const group = new THREE.Group();
    const zOut = SLAB_L * 0.5 + 0.24;

    // Silicon detector substrate rail
    const railGeom = new THREE.BoxGeometry(SLAB_W * 0.94, 0.14, 0.46);
    const railMat = new THREE.MeshBasicMaterial({ color: 0x0d1628 });
    const rail = new THREE.Mesh(railGeom, railMat);
    rail.position.set(0, -SLAB_H + 0.07, zOut);
    group.add(rail);

    const railEdgeGeom = new THREE.EdgesGeometry(railGeom);
    const railEdgeMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.3,
    });
    const railEdge = new THREE.LineSegments(railEdgeGeom, railEdgeMat);
    railEdge.position.copy(rail.position);
    group.add(railEdge);

    const padGeom = new THREE.BoxGeometry(0.46, 0.06, 0.34);
    const padMat = new THREE.MeshBasicMaterial({ color: 0x1a2c4a });

    // Solid coherent pillar geometry (base at y = 0, unit height 1.0)
    const pillarGeom = new THREE.BoxGeometry(0.32, 1.0, 0.20);
    pillarGeom.translate(0, 0.5, 0);

    const capGeom = new THREE.BoxGeometry(0.36, 0.045, 0.24);

    const haloGeom = new THREE.BoxGeometry(0.44, 1.0, 0.30);
    haloGeom.translate(0, 0.5, 0);

    // Translucent wireframe ghost incoherent pillar (wider so edges are always legible!)
    const ghostBoxGeom = new THREE.BoxGeometry(0.42, 1.0, 0.28);
    ghostBoxGeom.translate(0, 0.5, 0);
    const ghostEdgesGeom = new THREE.EdgesGeometry(ghostBoxGeom);

    const baseY = -SLAB_H + 0.19;

    for (let k = 0; k < NUM_CHANNELS; k++) {
      const slot = new THREE.Group();
      slot.position.set(this.channelWorldX(k), 0, 0);

      const pad = new THREE.Mesh(padGeom, padMat);
      pad.position.set(0, -SLAB_H + 0.16, zOut);
      slot.add(pad);

      // Solid coherent pillar
      const pillarMat = new THREE.MeshBasicMaterial({
        color: 0x2e75b6,
        transparent: true,
        opacity: 0.85,
      });
      const pillar = new THREE.Mesh(pillarGeom, pillarMat);
      pillar.position.set(0, baseY, zOut);
      pillar.renderOrder = 6;
      slot.add(pillar);
      this.detectorPillars.push(pillar);
      this.disposables.push(pillarMat);

      const capMat = new THREE.MeshBasicMaterial({
        color: 0xe0f2fe,
        transparent: true,
        opacity: 0.92,
      });
      const cap = new THREE.Mesh(capGeom, capMat);
      cap.position.set(0, baseY + 0.08, zOut);
      cap.renderOrder = 7;
      slot.add(cap);
      this.detectorCaps.push(cap);
      this.disposables.push(capMat);

      const haloMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.15,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const halo = new THREE.Mesh(haloGeom, haloMat);
      halo.position.set(0, baseY, zOut);
      halo.renderOrder = 8;
      slot.add(halo);
      this.detectorHalos.push(halo);
      this.disposables.push(haloMat);

      // Translucent ghost incoherent pillar (P_inc / pRef)
      const ghostBoxMat = new THREE.MeshBasicMaterial({
        color: 0x94a3b8,
        transparent: true,
        opacity: 0.08,
        depthWrite: false,
      });
      const ghostBox = new THREE.Mesh(ghostBoxGeom, ghostBoxMat);
      ghostBox.position.set(0, baseY, zOut);
      ghostBox.renderOrder = 9;
      slot.add(ghostBox);
      this.detectorGhostBoxes.push(ghostBox);
      this.disposables.push(ghostBoxMat);

      const ghostEdgeMat = new THREE.LineBasicMaterial({
        color: 0xcbd5e1,
        transparent: true,
        opacity: 0.52,
        depthWrite: false,
      });
      const ghostEdges = new THREE.LineSegments(ghostEdgesGeom, ghostEdgeMat);
      ghostEdges.position.set(0, baseY, zOut);
      ghostEdges.renderOrder = 10;
      slot.add(ghostEdges);
      this.detectorGhostEdges.push(ghostEdges);
      this.disposables.push(ghostEdgeMat);

      // Physical 3D tilted output logit channel plaque seated cleanly outside the right sensor rail
      // Uses depthTest: true so it never floats over the chip or neighboring sensors when orbiting.
      const lbl = createLabelPlane(240, 96, 0.62, 0.25, 22, THREE.DoubleSide);
      lbl.mesh.position.set(0, -SLAB_H + 0.10, zOut + 0.46);
      lbl.mesh.rotation.x = -Math.PI * 0.34;
      paintOutputChannelLabel(lbl, String(k), 'normal');
      slot.add(lbl.mesh);
      this.detectorLabels.push(lbl);
      this.disposables.push(
        lbl.mesh.geometry,
        lbl.texture,
        lbl.mesh.material as THREE.MeshBasicMaterial,
      );

      // Invisible generous raycast hit box covering pad + pillar + label tile for mouse-over tooltips
      const outHitGeom = new THREE.BoxGeometry(0.66, 1.8, 1.15);
      const outHitMat = new THREE.MeshBasicMaterial({
        transparent: true,
        opacity: 0,
        depthWrite: false,
        colorWrite: false,
      });
      const outHit = new THREE.Mesh(outHitGeom, outHitMat);
      outHit.position.set(0, baseY + 0.65, zOut + 0.2);
      outHit.userData = { hoverKind: 'output', hoverIndex: k };
      slot.add(outHit);
      this.detectorHitMeshes.push(outHit);
      this.disposables.push(outHitGeom, outHitMat);

      group.add(slot);
      this.detectorSlotGroups.push(slot);
    }

    // Back-wall mounted Live Sensor Output Summary Plaque (right side of back wall, x = +SLAB_W/2 + 0.34)
    // Uses FrontSide facing -X + depthTest: true so it NEVER blocks the chip or output pads from any angle!
    const backWallX = SLAB_W * 0.5 + 0.34;
    this.winnerCallout = createLabelPlane(560, 148, 2.55, 0.67, 24, THREE.FrontSide);
    this.winnerCallout.mesh.position.set(backWallX, 0.78, 2.15);
    this.winnerCallout.mesh.rotation.y = -Math.PI * 0.5;
    this.winnerCallout.mesh.visible = false;
    group.add(this.winnerCallout.mesh);
    this.disposables.push(
      this.winnerCallout.mesh.geometry,
      this.winnerCallout.texture,
      this.winnerCallout.mesh.material as THREE.MeshBasicMaterial,
    );

    this.scene.add(group);
    this.disposables.push(
      railGeom,
      railMat,
      railEdgeGeom,
      railEdgeMat,
      padGeom,
      padMat,
      pillarGeom,
      capGeom,
      haloGeom,
      ghostBoxGeom,
      ghostEdgesGeom,
    );
  }

  private buildPrimaryWavefieldSurface(): void {
    const geom = new THREE.PlaneGeometry(FIELD_W, FIELD_L, 192, 128);
    geom.rotateX(-Math.PI * 0.5);

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: true,
      side: THREE.DoubleSide,
      uniforms: {
        uT0: this.sharedUniforms.uT0,
        uT1: this.sharedUniforms.uT1,
        uTexelSize: this.sharedUniforms.uTexelSize,
        uW0: this.sharedUniforms.uW0,
        uW1: this.sharedUniforms.uW1,
        uW2: this.sharedUniforms.uW2,
        uW3: this.sharedUniforms.uW3,
        uW4: this.sharedUniforms.uW4,
        uW5: this.sharedUniforms.uW5,
        uH: this.sharedUniforms.uH,
        uIref: this.sharedUniforms.uIref,
        uIncoherentMix: this.sharedUniforms.uIncoherentMix,
        uKDiff: this.sharedUniforms.uKDiff,
        uScanZ: this.sharedUniforms.uScanZ,
        uOpticalPhase: this.sharedUniforms.uOpticalPhase,
        uCatchmentPsi: this.sharedUniforms.uCatchmentPsi,
      },
      vertexShader: /* glsl */ `
        ${FIELD_OBSERVABLES_GLSL}
        uniform vec2 uTexelSize;
        uniform float uW0;
        uniform float uW1;
        uniform float uW2;
        uniform float uW3;
        uniform float uW4;
        uniform float uW5;

        varying vec2 vFieldUv;
        varying vec3 vNormalW;
        varying vec3 vWorldPos;

        float evalStageScale() {
          // Fixed apples-to-apples height across Stages 0, 1, 3, 4; slightly compacted under
          // lifted Pockels plane in Stage 2; flattens cleanly into Δn floor under Stage 5 ridgelines.
          return uW0 * 1.0 + uW1 * 1.0 + uW2 * 0.78 + uW3 * 1.0 + uW4 * 1.0 + uW5 * 0.04;
        }

        void main() {
          vec2 fieldUv = vec2(
            clamp((position.x / ${FIELD_W.toFixed(4)}) + 0.5, 0.0, 1.0),
            clamp((position.z / ${FIELD_L.toFixed(4)}) + 0.5, 0.0, 1.0)
          );
          vFieldUv = fieldUv;

          float sScale = evalStageScale();
          FieldSample f = sampleField(fieldUv);
          float h = evalDisplayHeight(f) * sScale;

          vec3 displaced = vec3(position.x, position.y + h + 0.018, position.z);

          // Exact finite-difference surface normal (zero fake ripples)
          float epsX = max(uTexelSize.x, 1.0 / 192.0);
          float epsZ = max(uTexelSize.y, 1.0 / 128.0);
          float hx = (evalDisplayHeight(sampleField(fieldUv + vec2(epsX, 0.0))) -
                      evalDisplayHeight(sampleField(fieldUv - vec2(epsX, 0.0)))) * sScale;
          float hz = (evalDisplayHeight(sampleField(fieldUv + vec2(0.0, epsZ))) -
                      evalDisplayHeight(sampleField(fieldUv - vec2(0.0, epsZ)))) * sScale;
          vec3 nObj = normalize(vec3(
            -hx / (2.0 * epsX * ${FIELD_W.toFixed(4)}),
            1.0,
            -hz / (2.0 * epsZ * ${FIELD_L.toFixed(4)})
          ));

          vec4 wp = modelMatrix * vec4(displaced, 1.0);
          vWorldPos = wp.xyz;
          vNormalW = normalize(mat3(modelMatrix) * nObj);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: /* glsl */ `
        ${FIELD_OBSERVABLES_GLSL}
        uniform float uW0;
        uniform float uW1;
        uniform float uW2;
        uniform float uW3;
        uniform float uW4;
        uniform float uW5;
        uniform float uKDiff;
        uniform float uScanZ;
        uniform float uOpticalPhase;
        uniform vec2 uCatchmentPsi;

        varying vec2 vFieldUv;
        varying vec3 vNormalW;
        varying vec3 vWorldPos;

        void main() {
          vec3 N = normalize(vNormalW);
          vec3 V = normalize(cameraPosition - vWorldPos);
          vec3 L1 = normalize(vec3(0.48, 0.90, 0.42));
          vec3 L2 = normalize(vec3(-0.62, 0.55, -0.35));
          float diff1 = max(dot(N, L1), 0.0);
          float diff2 = max(dot(N, L2), 0.0);
          float spec = pow(max(dot(N, normalize(L1 + V)), 0.0), 42.0);
          float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.6);

          FieldSample f = sampleField(vFieldUv);
          float iRefSafe = max(uIref, 1e-6);
          float dispI = mix(f.I, f.Iinc, uIncoherentMix);
          float normI = clamp(dispI / iRefSafe, 0.0, 1.8);
          float normVis = clamp(normI, 0.0, 1.0);
          float edgeMask =
            smoothstep(0.0, 0.035, vFieldUv.x) * smoothstep(1.0, 0.965, vFieldUv.x) *
            smoothstep(0.0, 0.025, vFieldUv.y) * smoothstep(1.0, 0.975, vFieldUv.y);

          // Exact signed interference tint factors (zero when uIncoherentMix == 1 or single-slit)
          float signedEff = f.interfNorm * (1.0 - uIncoherentMix);
          float posInterf = max(signedEff, 0.0);
          float negInterf = max(-signedEff, 0.0);

          // ------------------------------------------------------------------
          // STAGE 0 (V06): Single-Slit Fan — Dielectric Crystal Caustics
          // ------------------------------------------------------------------
          vec3 col0 = mix(vec3(0.028, 0.056, 0.115), vec3(0.14, 0.44, 0.78), pow(normVis, 0.78));
          col0 += vec3(0.24, 0.78, 0.99) * pow(normI, 1.25) * 0.85;
          col0 += vec3(0.84, 0.96, 1.0) * pow(clamp(normI, 0.0, 1.4), 2.4) * 0.52;
          col0 *= (0.76 + 0.34 * diff1 + 0.14 * diff2);
          col0 += vec3(0.75, 0.92, 1.0) * spec * (0.24 + 0.45 * normVis);
          col0 += vec3(0.20, 0.76, 0.94) * fresnel * normVis * 0.28;

          // ------------------------------------------------------------------
          // STAGE 1 (V06): Multi-Slit Self-Interference (0.6 signed interference)
          // ------------------------------------------------------------------
          vec3 col1 = col0;
          vec3 constructiveCyan = vec3(0.32, 0.88, 1.0);
          vec3 destructiveCoral = vec3(0.88, 0.32, 0.48);
          vec3 destructiveVoid = vec3(0.055, 0.032, 0.095);
          // 0.6 signed interference shading revealing crisp Young fringes & Talbot carpet
          col1 = mix(col1, mix(col1, constructiveCyan, 0.55) + vec3(0.25, 0.42, 0.52) * posInterf, posInterf * 0.6);
          col1 = mix(col1, mix(destructiveVoid, destructiveCoral, 0.42 * smoothstep(0.01, 0.22, f.Iinc / iRefSafe)), negInterf * 0.6);

          // ------------------------------------------------------------------
          // STAGE 2 (V03): Weight Compilation Cutaway (lower LiNbO3 wave)
          // ------------------------------------------------------------------
          vec3 col2 = mix(vec3(0.032, 0.058, 0.112), vec3(0.18, 0.48, 0.78), pow(normVis, 0.8));
          col2 += vec3(0.30, 0.78, 0.99) * pow(normI, 1.35) * 0.78;
          vec3 dnTint2 = f.dnScaled >= 0.0 ? vec3(0.20, 0.83, 0.60) : vec3(0.98, 0.44, 0.52);
          col2 += dnTint2 * abs(f.dnScaled) * 0.26;
          col2 *= (0.72 + 0.38 * diff1 + 0.18 * diff2);
          col2 += vec3(0.70, 0.90, 1.0) * spec * 0.26;

          // ------------------------------------------------------------------
          // STAGE 3 (V07): Signed Addition & Subtraction + visualized phase fronts (slowed carrier, not the true 1550 nm carrier)
          // ------------------------------------------------------------------
          float phi = atan(f.E.y, f.E.x);
          float kCarrier = 1.0 / (2.0 * max(uKDiff, 1e-4));
          float carrierWave = cos(phi + kCarrier * vFieldUv.y - uOpticalPhase);
          float phaseCrest = smoothstep(0.68, 0.96, carrierWave);
          float energyVis = smoothstep(0.012, 0.14, normI);

          vec3 base3 = mix(vec3(0.032, 0.054, 0.108), vec3(0.18, 0.50, 0.84), pow(normVis, 0.72));
          // Constructive crests (+) pierce cyan-white ABOVE the Ghost Incoherent Veil
          vec3 posCol3 = mix(vec3(0.22, 0.80, 0.99), vec3(0.90, 0.98, 1.0), pow(posInterf * normVis, 0.75));
          // Destructive troughs (-) sink into obsidian / violet-coral trenches BELOW the veil
          float ghostPresence = smoothstep(0.015, 0.20, f.Iinc / iRefSafe);
          vec3 negCol3 = mix(vec3(0.04, 0.025, 0.075), vec3(0.86, 0.28, 0.46), 0.36 + 0.44 * ghostPresence);

          vec3 col3 = base3;
          col3 = mix(col3, posCol3, posInterf * 0.88);
          col3 = mix(col3, negCol3, negInterf * 0.86);
          col3 *= (0.68 + 0.42 * diff1 + 0.16 * diff2);
          // Visualized wavefront lines from the field phase plus a slowed display carrier (the true carrier has ~11,000 cycles over the slab)
          vec3 crestCol = mix(vec3(0.45, 0.86, 1.0), vec3(0.96, 0.99, 1.0), posInterf);
          col3 += crestCol * phaseCrest * energyVis * (0.28 + 0.22 * posInterf) * (1.0 - uIncoherentMix * 0.65);
          col3 += vec3(0.92, 0.97, 1.0) * (spec * 0.36 + pow(clamp(normI, 0.0, 1.5), 2.8) * 0.34);

          // ------------------------------------------------------------------
          // STAGE 4 (V10): Convergence Metrology — Precision 3D Iso-Contours
          // ------------------------------------------------------------------
          float levelScaled = normI * 10.0;
          float fw = max(fwidth(levelScaled), 0.015);
          float contourDist = abs(fract(levelScaled - 0.5) - 0.5) / fw;
          float contourLine = 1.0 - smoothstep(0.0, 1.35, contourDist);

          float majorScaled = normI * 5.0;
          float fwMaj = max(fwidth(majorScaled), 0.015);
          float majorDist = abs(fract(majorScaled - 0.5) - 0.5) / fwMaj;
          float majorLine = 1.0 - smoothstep(0.0, 1.45, majorDist);

          vec2 mGrid = abs(fract(vFieldUv * vec2(8.0, 12.0) - 0.5) - 0.5) / max(fwidth(vFieldUv * vec2(8.0, 12.0)), vec2(0.002));
          float mLine = (1.0 - min(min(mGrid.x, mGrid.y), 1.0)) * 0.16;

          // Subtle highlight for stream-function catchment funnel into winning detector
          float inCatch = step(uCatchmentPsi.x, f.psiNorm) * step(f.psiNorm, uCatchmentPsi.y);
          float catchSpan = step(1e-4, uCatchmentPsi.y - uCatchmentPsi.x);

          vec3 col4 = mix(vec3(0.026, 0.044, 0.086), vec3(0.072, 0.145, 0.265), normVis) * (0.78 + 0.32 * diff1);
          col4 += vec3(0.10, 0.32, 0.52) * inCatch * catchSpan * (0.18 + 0.25 * normVis);
          col4 += vec3(0.22, 0.42, 0.68) * mLine;
          col4 += vec3(0.29, 0.58, 0.84) * contourLine * (0.42 + 0.45 * normVis);
          col4 += vec3(0.84, 0.95, 1.0) * majorLine * (0.48 + 0.48 * normVis);

          // ------------------------------------------------------------------
          // STAGE 5 (V04): Subtle ±Δn Floor beneath 64 Occluded Ridgelines
          // ------------------------------------------------------------------
          vec3 dnCol5 = f.dnScaled >= 0.0 ? vec3(0.18, 0.82, 0.58) : vec3(0.95, 0.38, 0.50);
          vec3 col5 = vec3(0.030, 0.050, 0.095) + dnCol5 * pow(abs(f.dnScaled), 0.85) * 0.40;
          col5 += vec3(0.18, 0.46, 0.76) * normVis * 0.16;

          vec3 finalCol =
            col0 * uW0 +
            col1 * uW1 +
            col2 * uW2 +
            col3 * uW3 +
            col4 * uW4 +
            col5 * uW5;

          // Live metrology scanline highlight across surface
          float scanDist = abs(vFieldUv.y - uScanZ);
          float scanCore = exp(-pow(scanDist * 135.0, 2.0));
          float scanGlow = exp(-pow(scanDist * 26.0, 2.0));
          finalCol += vec3(0.85, 0.97, 1.0) * scanCore * (0.72 + 0.38 * normVis);
          finalCol += vec3(0.22, 0.74, 0.97) * scanGlow * 0.22;

          float alpha = mix(0.92, 0.97, uW3 + uW4) * (0.35 + 0.65 * edgeMask);
          alpha = mix(alpha, 0.86, (uW0 + uW1) * (1.0 - normVis * 0.55));
          gl_FragColor = vec4(finalCol, alpha);
        }
      `,
    });

    const mesh = new THREE.Mesh(geom, mat);
    mesh.renderOrder = 3;
    this.scene.add(mesh);
    this.disposables.push(geom, mat);
  }

  /**
   * Stage 3 (V07) Ghost Incoherent Veil wireframe mesh at y = uH * I_inc / uIref.
   * depthWrite: false so constructive crests pierce cyan-white ABOVE the veil while
   * destructive trenches sink visibly BELOW it.
   */
  private buildGhostIncoherentVeil(): THREE.LineSegments {
    const nxLines = 44;
    const nzLines = 32;
    const xSegs = 96;
    const zSegs = 64;

    const totalSegs = nzLines * xSegs + nxLines * zSegs;
    const positions = new Float32Array(totalSegs * 2 * 3);
    const uvs = new Float32Array(totalSegs * 2 * 2);

    let p = 0;
    let u = 0;

    // Transverse lines (constant z)
    for (let iz = 0; iz < nzLines; iz++) {
      const vz = iz / (nzLines - 1);
      const z = (vz - 0.5) * FIELD_L;
      for (let ix = 0; ix < xSegs; ix++) {
        const vx0 = ix / xSegs;
        const vx1 = (ix + 1) / xSegs;
        positions[p++] = (vx0 - 0.5) * FIELD_W;
        positions[p++] = 0;
        positions[p++] = z;
        uvs[u++] = vx0;
        uvs[u++] = vz;

        positions[p++] = (vx1 - 0.5) * FIELD_W;
        positions[p++] = 0;
        positions[p++] = z;
        uvs[u++] = vx1;
        uvs[u++] = vz;
      }
    }

    // Longitudinal lines (constant x)
    for (let ix = 0; ix < nxLines; ix++) {
      const vx = ix / (nxLines - 1);
      const x = (vx - 0.5) * FIELD_W;
      for (let iz = 0; iz < zSegs; iz++) {
        const vz0 = iz / zSegs;
        const vz1 = (iz + 1) / zSegs;
        positions[p++] = x;
        positions[p++] = 0;
        positions[p++] = (vz0 - 0.5) * FIELD_L;
        uvs[u++] = vx;
        uvs[u++] = vz0;

        positions[p++] = x;
        positions[p++] = 0;
        positions[p++] = (vz1 - 0.5) * FIELD_L;
        uvs[u++] = vx;
        uvs[u++] = vz1;
      }
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geom.setAttribute('aFieldUv', new THREE.BufferAttribute(uvs, 2));

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uT0: this.sharedUniforms.uT0,
        uT1: this.sharedUniforms.uT1,
        uH: this.sharedUniforms.uH,
        uIref: this.sharedUniforms.uIref,
        uIncoherentMix: this.sharedUniforms.uIncoherentMix,
        uW0: this.sharedUniforms.uW0,
        uW1: this.sharedUniforms.uW1,
        uW2: this.sharedUniforms.uW2,
        uW3: this.sharedUniforms.uW3,
        uW4: this.sharedUniforms.uW4,
        uW5: this.sharedUniforms.uW5,
      },
      vertexShader: /* glsl */ `
        ${FIELD_OBSERVABLES_GLSL}
        attribute vec2 aFieldUv;
        uniform float uW0;
        uniform float uW1;
        uniform float uW2;
        uniform float uW3;
        uniform float uW4;
        uniform float uW5;

        varying float vIincNorm;
        varying float vDestructiveGap;

        void main() {
          FieldSample f = sampleField(aFieldUv);
          float sScale = uW0 * 1.0 + uW1 * 1.0 + uW2 * 0.78 + uW3 * 1.0 + uW4 * 1.0 + uW5 * 1.0;
          float y = evalIncoherentHeight(f) * sScale + 0.022;
          float iRefSafe = max(uIref, 1e-6);
          vIincNorm = f.Iinc / iRefSafe;
          // Positive when destructive interference carved a trench BELOW this incoherent veil
          vDestructiveGap = clamp((f.Iinc - f.I) / iRefSafe, 0.0, 1.0);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x, y, position.z, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uW1;
        uniform float uW3;
        uniform float uIncoherentMix;
        varying float vIincNorm;
        varying float vDestructiveGap;

        void main() {
          float veilWeight = max(uW3, max(uW1 * 0.24, uIncoherentMix * 0.45));
          if (veilWeight < 0.01) discard;
          float energyVis = smoothstep(0.008, 0.09, vIincNorm);
          if (energyVis < 0.01) discard;
          vec3 silverCol = vec3(0.74, 0.85, 0.96);
          vec3 trenchHint = vec3(0.98, 0.56, 0.64);
          vec3 col = mix(silverCol, trenchHint, smoothstep(0.02, 0.22, vDestructiveGap) * 0.65);
          float alpha = veilWeight * energyVis * (0.26 + 0.34 * smoothstep(0.02, 0.20, vDestructiveGap));
          gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.68));
        }
      `,
    });

    const lines = new THREE.LineSegments(geom, mat);
    lines.renderOrder = 6;
    this.scene.add(lines);
    this.disposables.push(geom, mat);
    return lines;
  }

  /**
   * Stage 2 (V03): Exploded upper ±Δn(x,z) Pockels plane (opacity ∝ γ) +
   * vertical coupling beams + transverse ray-bending force arrows (∂x Δn).
   */
  private buildPockelsExplodedLayer(): {
    group: THREE.Group;
    plane: THREE.Mesh;
    border: THREE.LineLoop;
    beams: THREE.LineSegments;
    forceArrows: THREE.LineSegments;
    callout: LabelPlaneHandle;
    stemLine: THREE.Line;
    stemPosAttr: THREE.BufferAttribute;
    anchorDot: THREE.Mesh;
  } {
    const group = new THREE.Group();

    // 1. Upper ±Δn(x,z) Pockels AI Weight Mask plane
    const planeGeom = new THREE.PlaneGeometry(SLAB_W * 0.96, SLAB_L * 0.96, 1, 1);
    planeGeom.rotateX(-Math.PI * 0.5);

    const planeMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: {
        uT0: this.sharedUniforms.uT0,
        uT1: this.sharedUniforms.uT1,
        uH: this.sharedUniforms.uH,
        uIref: this.sharedUniforms.uIref,
        uIncoherentMix: this.sharedUniforms.uIncoherentMix,
        uW2: this.sharedUniforms.uW2,
        uMaskVis: this.sharedUniforms.uMaskVis,
        uWeightGamma: this.sharedUniforms.uWeightGamma,
        uScanZ: this.sharedUniforms.uScanZ,
      },
      vertexShader: /* glsl */ `
        varying vec2 vFieldUv;
        void main() {
          vFieldUv = vec2(
            clamp((position.x / ${(SLAB_W * 0.96).toFixed(4)}) + 0.5, 0.0, 1.0),
            clamp((position.z / ${(SLAB_L * 0.96).toFixed(4)}) + 0.5, 0.0, 1.0)
          );
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        ${FIELD_OBSERVABLES_GLSL}
        uniform float uW2;
        uniform float uMaskVis;
        uniform float uWeightGamma;
        uniform float uScanZ;
        varying vec2 vFieldUv;

        void main() {
          if (uMaskVis < 0.01) discard;
          FieldSample f = sampleField(vFieldUv);
          float dn = f.dnScaled; // Already scaled by γ!

          vec2 cell = abs(fract(vFieldUv * 8.0 - 0.5) - 0.5) / max(fwidth(vFieldUv * 8.0), vec2(0.002));
          float gridLine = 1.0 - min(min(cell.x, cell.y), 1.0);

          vec3 posCol = vec3(0.20, 0.83, 0.60); // Emerald +Δn
          vec3 negCol = vec3(0.98, 0.44, 0.52); // Coral -Δn
          vec3 baseGlass = vec3(0.04, 0.08, 0.14);

          float mag = pow(abs(dn), 0.78);
          vec3 col = mix(baseGlass, dn >= 0.0 ? posCol : negCol, mag * 0.86);
          col += mix(vec3(0.35, 0.58, 0.82), vec3(0.65, 0.96, 0.82), uWeightGamma) * gridLine * 0.24;

          float scanBand = exp(-pow((vFieldUv.y - uScanZ) * 65.0, 2.0));
          col += vec3(0.82, 0.98, 1.0) * scanBand * 0.62;

          // Opacity scales cleanly: prominent on Stage 2 cutaway, translucent projection veil on all compiled stages
          float gammaVis = 0.14 + 0.86 * uWeightGamma;
          float alpha = (0.18 + 0.52 * mag + gridLine * 0.14 + scanBand * 0.24) * uMaskVis * gammaVis;
          gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.88));
        }
      `,
    });

    const plane = new THREE.Mesh(planeGeom, planeMat);
    plane.renderOrder = 7;
    group.add(plane);

    // Perimeter frame
    const hw = SLAB_W * 0.48;
    const hl = SLAB_L * 0.48;
    const borderGeom = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-hw, 0.005, -hl),
      new THREE.Vector3(hw, 0.005, -hl),
      new THREE.Vector3(hw, 0.005, hl),
      new THREE.Vector3(-hw, 0.005, hl),
    ]);
    const borderMat = new THREE.LineBasicMaterial({
      color: 0x34d399,
      transparent: true,
      opacity: 0,
    });
    const border = new THREE.LineLoop(borderGeom, borderMat);
    border.renderOrder = 8;
    group.add(border);

    // 2. Vertical Pockels E-field coupling beams
    const colsX = 6;
    const colsZ = 8;
    const segCount = colsX * colsZ;
    const beamPositions = new Float32Array(segCount * 2 * 3);
    const beamUvs = new Float32Array(segCount * 2 * 2);
    const beamEnds = new Float32Array(segCount * 2);

    let pIdx = 0;
    let uIdx = 0;
    let eIdx = 0;
    for (let iz = 0; iz < colsZ; iz++) {
      const vz = (iz + 0.5) / colsZ;
      const z = (vz - 0.5) * (SLAB_L * 0.88);
      for (let ix = 0; ix < colsX; ix++) {
        const vx = (ix + 0.5) / colsX;
        const x = (vx - 0.5) * (SLAB_W * 0.86);

        beamPositions[pIdx++] = x;
        beamPositions[pIdx++] = 1.0;
        beamPositions[pIdx++] = z;
        beamUvs[uIdx++] = vx;
        beamUvs[uIdx++] = vz;
        beamEnds[eIdx++] = 1.0;

        beamPositions[pIdx++] = x;
        beamPositions[pIdx++] = 0.0;
        beamPositions[pIdx++] = z;
        beamUvs[uIdx++] = vx;
        beamUvs[uIdx++] = vz;
        beamEnds[eIdx++] = 0.0;
      }
    }

    const beamsGeom = new THREE.BufferGeometry();
    beamsGeom.setAttribute('position', new THREE.BufferAttribute(beamPositions, 3));
    beamsGeom.setAttribute('aFieldUv', new THREE.BufferAttribute(beamUvs, 2));
    beamsGeom.setAttribute('aEnd', new THREE.BufferAttribute(beamEnds, 1));

    const beamsMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uT0: this.sharedUniforms.uT0,
        uT1: this.sharedUniforms.uT1,
        uH: this.sharedUniforms.uH,
        uIref: this.sharedUniforms.uIref,
        uIncoherentMix: this.sharedUniforms.uIncoherentMix,
        uW2: this.sharedUniforms.uW2,
        uMaskVis: this.sharedUniforms.uMaskVis,
        uWeightGamma: this.sharedUniforms.uWeightGamma,
        uPockelsY: this.sharedUniforms.uPockelsY,
        uScanZ: this.sharedUniforms.uScanZ,
        uOpticalPhase: this.sharedUniforms.uOpticalPhase,
      },
      vertexShader: /* glsl */ `
        ${FIELD_OBSERVABLES_GLSL}
        attribute vec2 aFieldUv;
        attribute float aEnd;
        uniform float uPockelsY;
        varying float vDeltaN;
        varying float vEnd;
        varying float vFieldZ;

        void main() {
          FieldSample f = sampleField(aFieldUv);
          vDeltaN = f.dnScaled;
          vEnd = aEnd;
          vFieldZ = aFieldUv.y;
          vec3 pos = vec3(position.x, position.y * uPockelsY, position.z);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uW2;
        uniform float uMaskVis;
        uniform float uWeightGamma;
        uniform float uScanZ;
        uniform float uOpticalPhase;
        varying float vDeltaN;
        varying float vEnd;
        varying float vFieldZ;

        void main() {
          float beamVis = max(uW2, uMaskVis * 0.45);
          if (beamVis < 0.02 || uWeightGamma < 0.02) discard;
          float pulse = 0.52 + 0.48 * sin(vEnd * 14.0 + uOpticalPhase * 2.4);
          float scanBoost = 1.0 + 1.25 * exp(-pow((vFieldZ - uScanZ) * 14.0, 2.0));
          vec3 col = vDeltaN >= 0.0 ? vec3(0.20, 0.85, 0.62) : vec3(0.98, 0.44, 0.52);
          float mag = 0.25 + 0.75 * abs(vDeltaN);
          float alpha = beamVis * uWeightGamma * mag * pulse * 0.40 * scanBoost;
          gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.80));
        }
      `,
    });

    const beams = new THREE.LineSegments(beamsGeom, beamsMat);
    beams.renderOrder = 6;
    group.add(beams);

    // 3. Subtle ray-bending force arrows (F_x ∝ ∂_x Δn) coupling Pockels gradient into lower wave
    const arrColsX = 8;
    const arrColsZ = 10;
    const arrowCount = arrColsX * arrColsZ;
    // Each arrow = 3 line segments (shaft + 2 chevron barbs) = 6 vertices
    const arrBasePos = new Float32Array(arrowCount * 6 * 3);
    const arrUvs = new Float32Array(arrowCount * 6 * 2);
    const arrLocal = new Float32Array(arrowCount * 6 * 2); // (localAlong, localPerpZ)

    const segDefs: ReadonlyArray<readonly [number, number, number, number]> = [
      [0.0, 0.0, 1.0, 0.0],       // Shaft
      [1.0, 0.0, 0.68, 0.24],     // Upper barb
      [1.0, 0.0, 0.68, -0.24],    // Lower barb
    ];

    let ap = 0;
    let au = 0;
    let al = 0;
    for (let iz = 0; iz < arrColsZ; iz++) {
      const vz = (iz + 0.5) / arrColsZ;
      const z = (vz - 0.5) * (FIELD_L * 0.88);
      for (let ix = 0; ix < arrColsX; ix++) {
        const vx = (ix + 0.5) / arrColsX;
        const x = (vx - 0.5) * (FIELD_W * 0.86);
        for (const [a0, p0, a1, p1] of segDefs) {
          arrBasePos[ap++] = x;
          arrBasePos[ap++] = 0;
          arrBasePos[ap++] = z;
          arrUvs[au++] = vx;
          arrUvs[au++] = vz;
          arrLocal[al++] = a0;
          arrLocal[al++] = p0;

          arrBasePos[ap++] = x;
          arrBasePos[ap++] = 0;
          arrBasePos[ap++] = z;
          arrUvs[au++] = vx;
          arrUvs[au++] = vz;
          arrLocal[al++] = a1;
          arrLocal[al++] = p1;
        }
      }
    }

    const forceGeom = new THREE.BufferGeometry();
    forceGeom.setAttribute('position', new THREE.BufferAttribute(arrBasePos, 3));
    forceGeom.setAttribute('aFieldUv', new THREE.BufferAttribute(arrUvs, 2));
    forceGeom.setAttribute('aLocal', new THREE.BufferAttribute(arrLocal, 2));

    const forceMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uT1: this.sharedUniforms.uT1,
        uTexelSize: this.sharedUniforms.uTexelSize,
        uW2: this.sharedUniforms.uW2,
        uWeightGamma: this.sharedUniforms.uWeightGamma,
        uPockelsY: this.sharedUniforms.uPockelsY,
      },
      vertexShader: /* glsl */ `
        uniform sampler2D uT1;
        uniform vec2 uTexelSize;
        uniform float uPockelsY;
        attribute vec2 aFieldUv;
        attribute vec2 aLocal;
        varying float vForceMag;
        varying float vForceSign;

        void main() {
          float dxUv = max(uTexelSize.x * 2.5, 0.014);
          float dnR = texture2D(uT1, clamp(aFieldUv + vec2(dxUv, 0.0), 0.002, 0.998)).a;
          float dnL = texture2D(uT1, clamp(aFieldUv - vec2(dxUv, 0.0), 0.002, 0.998)).a;
          // Physical ray-bending force proportional to +∂_x Δn (rays refract toward higher n!)
          float gradX = (dnR - dnL) * 1.45;
          float mag = clamp(abs(gradX), 0.0, 1.0);
          float sgn = gradX >= 0.0 ? 1.0 : -1.0;

          vForceMag = mag;
          vForceSign = sgn;

          float len = 0.06 + 0.34 * mag;
          float dx = sgn * aLocal.x * len;
          float dz = aLocal.y * len;
          float yMid = uPockelsY * 0.56;
          vec3 pos = vec3(position.x + dx, yMid, position.z + dz);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uW2;
        uniform float uWeightGamma;
        varying float vForceMag;
        varying float vForceSign;

        void main() {
          if (uW2 < 0.02 || uWeightGamma < 0.02) discard;
          float vis = smoothstep(0.05, 0.35, vForceMag);
          if (vis < 0.01) discard;
          vec3 col = vForceSign >= 0.0 ? vec3(0.28, 0.92, 0.72) : vec3(0.99, 0.54, 0.44);
          float alpha = uW2 * uWeightGamma * vis * 0.68;
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });

    const forceArrows = new THREE.LineSegments(forceGeom, forceMat);
    forceArrows.renderOrder = 8;
    group.add(forceArrows);

    // 4. Back-wall mounted AI Model Weight Mask Plaque (x = +SLAB_W/2 + 0.34, facing -X, FrontSide, depthTest: true)
    // Physically seated on the rear wall of the optical box so it NEVER blocks the chip or slits from any angle
    // and automatically backface-culls if the user orbits around behind the box.
    const backWallX = SLAB_W * 0.5 + 0.34;

    // Subtle architectural back-wall outline behind the chip
    const bwH = 2.75;
    const bwGeom = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(backWallX + 0.02, -SLAB_H, -SLAB_L * 0.5),
      new THREE.Vector3(backWallX + 0.02, -SLAB_H, SLAB_L * 0.5),
      new THREE.Vector3(backWallX + 0.02, -SLAB_H + bwH, SLAB_L * 0.5),
      new THREE.Vector3(backWallX + 0.02, -SLAB_H + bwH, -SLAB_L * 0.5),
    ]);
    const bwMat = new THREE.LineBasicMaterial({
      color: 0x64748b,
      transparent: true,
      opacity: 0.18,
      depthTest: true,
    });
    const bwFrame = new THREE.LineLoop(bwGeom, bwMat);
    bwFrame.renderOrder = 1;
    this.scene.add(bwFrame);

    const callout = createLabelPlane(920, 204, 4.45, 0.99, 24, THREE.FrontSide);
    callout.mesh.position.set(backWallX, 2.02, -0.55);
    callout.mesh.rotation.y = -Math.PI * 0.5;
    callout.mesh.visible = false;
    paintWeightMaskCallout(callout, 'image', false);
    this.scene.add(callout.mesh);

    const stemPos = new Float32Array(6);
    const stemGeom = new THREE.BufferGeometry();
    const stemPosAttr = new THREE.BufferAttribute(stemPos, 3);
    stemGeom.setAttribute('position', stemPosAttr);
    const stemMat = new THREE.LineBasicMaterial({
      color: 0x34d399,
      transparent: true,
      opacity: 0.72,
      depthTest: true,
    });
    const stemLine = new THREE.Line(stemGeom, stemMat);
    stemLine.renderOrder = 23;
    stemLine.visible = false;
    this.scene.add(stemLine);

    const dotGeom = new THREE.SphereGeometry(0.058, 12, 12);
    const dotMat = new THREE.MeshBasicMaterial({
      color: 0x34d399,
      transparent: true,
      opacity: 0.9,
      depthTest: true,
    });
    const anchorDot = new THREE.Mesh(dotGeom, dotMat);
    anchorDot.renderOrder = 23;
    anchorDot.visible = false;
    this.scene.add(anchorDot);

    this.scene.add(group);
    this.disposables.push(
      planeGeom,
      planeMat,
      borderGeom,
      borderMat,
      beamsGeom,
      beamsMat,
      forceGeom,
      forceMat,
      bwGeom,
      bwMat,
      callout.mesh.geometry,
      callout.texture,
      callout.mesh.material as THREE.MeshBasicMaterial,
      stemGeom,
      stemMat,
      dotGeom,
      dotMat,
    );

    return {
      group,
      plane,
      border,
      beams,
      forceArrows,
      callout,
      stemLine,
      stemPosAttr,
      anchorDot,
    };
  }

  /**
   * Stage 0 (faint diverging lines) & Stage 4 (heroic κ-tinted flux tubes + winner catchment):
   * 3D Poynting polylines riding directly on the optical wavefield surface.
   */
  private buildPoyntingFluxLayer(): {
    group: THREE.Group;
    lines: THREE.LineSegments;
    posAttr: THREE.BufferAttribute;
    uvAttr: THREE.BufferAttribute;
    kappaAttr: THREE.BufferAttribute;
    catchAttr: THREE.BufferAttribute;
    intenAttr: THREE.BufferAttribute;
  } {
    const group = new THREE.Group();
    const maxVerts = MAX_POYNTING_LINES * MAX_POYNTING_SEGMENTS_PER_LINE * 2;

    const posAttr = new THREE.BufferAttribute(new Float32Array(maxVerts * 3), 3);
    const uvAttr = new THREE.BufferAttribute(new Float32Array(maxVerts * 2), 2);
    const kappaAttr = new THREE.BufferAttribute(new Float32Array(maxVerts), 1);
    const catchAttr = new THREE.BufferAttribute(new Float32Array(maxVerts), 1);
    const intenAttr = new THREE.BufferAttribute(new Float32Array(maxVerts), 1);

    posAttr.setUsage(THREE.DynamicDrawUsage);
    uvAttr.setUsage(THREE.DynamicDrawUsage);
    kappaAttr.setUsage(THREE.DynamicDrawUsage);
    catchAttr.setUsage(THREE.DynamicDrawUsage);
    intenAttr.setUsage(THREE.DynamicDrawUsage);

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', posAttr);
    geom.setAttribute('aFieldUv', uvAttr);
    geom.setAttribute('aKappa', kappaAttr);
    geom.setAttribute('aCatchment', catchAttr);
    geom.setAttribute('aInten', intenAttr);
    geom.setDrawRange(0, 0);

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uT0: this.sharedUniforms.uT0,
        uT1: this.sharedUniforms.uT1,
        uH: this.sharedUniforms.uH,
        uIref: this.sharedUniforms.uIref,
        uIncoherentMix: this.sharedUniforms.uIncoherentMix,
        uW0: this.sharedUniforms.uW0,
        uW1: this.sharedUniforms.uW1,
        uW2: this.sharedUniforms.uW2,
        uW3: this.sharedUniforms.uW3,
        uW4: this.sharedUniforms.uW4,
        uW5: this.sharedUniforms.uW5,
      },
      vertexShader: /* glsl */ `
        ${FIELD_OBSERVABLES_GLSL}
        attribute vec2 aFieldUv;
        attribute float aKappa;
        attribute float aCatchment;
        attribute float aInten;
        uniform float uW0;
        uniform float uW1;
        uniform float uW2;
        uniform float uW3;
        uniform float uW4;
        uniform float uW5;

        varying float vKappa;
        varying float vCatchment;
        varying float vIntenNorm;
        varying float vZ;

        void main() {
          FieldSample f = sampleField(aFieldUv);
          float sScale = uW0 * 1.0 + uW1 * 1.0 + uW2 * 0.78 + uW3 * 1.0 + uW4 * 1.0 + uW5 * 1.0;
          float y = evalDisplayHeight(f) * sScale + 0.036;
          vKappa = aKappa;
          vCatchment = aCatchment;
          vIntenNorm = aInten / max(uIref, 1e-6);
          vZ = aFieldUv.y;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x, y, position.z, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uW0;
        uniform float uW4;
        uniform float uW5;
        varying float vKappa;
        varying float vCatchment;
        varying float vIntenNorm;
        varying float vZ;

        void main() {
          // Active prominently in Stage 4 (Convergence Metrology), subtly in Stage 0 (single-slit
          // hyperbolic divergence) and Stage 5 (winner catchment tubes)
          float stageAlpha = uW4 * 0.92 + uW0 * 0.42 + uW5 * vCatchment * 0.34;
          if (stageAlpha < 0.01) discard;

          float energyFade = smoothstep(0.002, 0.045, vIntenNorm);
          if (energyFade < 0.01) discard;

          // Color continuously by physical convergence κ = -∂x v:
          //   κ < 0 (diverging)  -> deep cobalt blue
          //   κ = 0 (collimated) -> sky cyan
          //   κ > 0 (converging) -> luminous ice-cyan
          float kNorm = clamp(vKappa * 0.75, -1.0, 1.0);
          vec3 divergeCol = vec3(0.20, 0.44, 0.94);
          vec3 neutralCol = vec3(0.24, 0.72, 0.96);
          vec3 convergeCol = vec3(0.66, 0.96, 1.0);
          vec3 col = kNorm < 0.0
            ? mix(neutralCol, divergeCol, -kNorm)
            : mix(neutralCol, convergeCol, kNorm);

          // Brighten winning detector catchment tubes so visitors trace the exact energy funnel
          col = mix(col, vec3(0.92, 0.99, 1.0), vCatchment * (0.45 + 0.35 * uW4));
          float catchBoost = 1.0 + vCatchment * (0.45 * uW4);
          float alpha = stageAlpha * energyFade * (0.48 + 0.42 * vZ) * catchBoost;
          gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.95));
        }
      `,
    });

    const lines = new THREE.LineSegments(geom, mat);
    lines.renderOrder = 9;
    lines.frustumCulled = false;
    group.add(lines);

    this.scene.add(group);
    this.disposables.push(geom, mat);

    return { group, lines, posAttr, uvAttr, kappaAttr, catchAttr, intenAttr };
  }

  private buildMetrologyCrossSections(): THREE.Group {
    const group = new THREE.Group();
    const slices: Array<{ zNorm: number; color: THREE.Color }> = [
      { zNorm: 0.015, color: new THREE.Color(0xfb7185) }, // z = 0 Coral Input
      { zNorm: 0.5, color: new THREE.Color(0x34d399) },   // z = L/2 Emerald Mid-Slab
      { zNorm: 0.985, color: new THREE.Color(0x38bdf8) }, // z = L Cyan Exit
    ];

    const segsX = 160;
    const width = FIELD_W;

    for (const slice of slices) {
      const zPos = (slice.zNorm - 0.5) * FIELD_L;

      const ribbonGeom = new THREE.PlaneGeometry(width, 1.0, segsX, 1);
      ribbonGeom.translate(0, 0.5, zPos);

      const ribbonMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uT0: this.sharedUniforms.uT0,
          uT1: this.sharedUniforms.uT1,
          uH: this.sharedUniforms.uH,
          uIref: this.sharedUniforms.uIref,
          uIncoherentMix: this.sharedUniforms.uIncoherentMix,
          uW4: this.sharedUniforms.uW4,
          uZNorm: { value: slice.zNorm },
          uColor: { value: slice.color },
        },
        vertexShader: /* glsl */ `
          ${FIELD_OBSERVABLES_GLSL}
          uniform float uZNorm;
          varying float vTopFrac;
          varying float vNormI;

          void main() {
            float u = clamp((position.x / ${width.toFixed(4)}) + 0.5, 0.0, 1.0);
            FieldSample f = sampleField(vec2(u, uZNorm));
            float h = evalDisplayHeight(f);
            vNormI = clamp(mix(f.I, f.Iinc, uIncoherentMix) / max(uIref, 1e-6), 0.0, 1.5);
            vTopFrac = position.y;
            vec3 pos = vec3(position.x, (h + 0.03) * position.y + 0.022, position.z);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform float uW4;
          uniform vec3 uColor;
          varying float vTopFrac;
          varying float vNormI;

          void main() {
            if (uW4 < 0.01) discard;
            float rim = smoothstep(0.86, 1.0, vTopFrac);
            float body = mix(0.06, 0.28, vTopFrac) * (0.32 + 0.68 * min(vNormI, 1.0));
            vec3 col = mix(uColor, vec3(0.95, 0.99, 1.0), rim * 0.65);
            float alpha = (body + rim * 0.64) * uW4;
            gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.92));
          }
        `,
      });

      const ribbon = new THREE.Mesh(ribbonGeom, ribbonMat);
      ribbon.renderOrder = 8;
      group.add(ribbon);

      const linePos = new Float32Array((segsX + 1) * 3);
      for (let i = 0; i <= segsX; i++) {
        linePos[i * 3] = (i / segsX - 0.5) * width;
        linePos[i * 3 + 1] = 0;
        linePos[i * 3 + 2] = zPos;
      }
      const lineGeom = new THREE.BufferGeometry();
      lineGeom.setAttribute('position', new THREE.BufferAttribute(linePos, 3));

      const lineMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: {
          uT0: this.sharedUniforms.uT0,
          uT1: this.sharedUniforms.uT1,
          uH: this.sharedUniforms.uH,
          uIref: this.sharedUniforms.uIref,
          uIncoherentMix: this.sharedUniforms.uIncoherentMix,
          uW4: this.sharedUniforms.uW4,
          uZNorm: { value: slice.zNorm },
          uColor: { value: slice.color },
        },
        vertexShader: /* glsl */ `
          ${FIELD_OBSERVABLES_GLSL}
          uniform float uZNorm;
          void main() {
            float u = clamp((position.x / ${width.toFixed(4)}) + 0.5, 0.0, 1.0);
            FieldSample f = sampleField(vec2(u, uZNorm));
            float h = evalDisplayHeight(f);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x, h + 0.056, position.z, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform float uW4;
          uniform vec3 uColor;
          void main() {
            if (uW4 < 0.01) discard;
            gl_FragColor = vec4(mix(uColor, vec3(1.0), 0.25), uW4);
          }
        `,
      });

      const line = new THREE.Line(lineGeom, lineMat);
      line.renderOrder = 10;
      group.add(line);

      this.disposables.push(ribbonGeom, ribbonMat, lineGeom, lineMat);
    }

    this.scene.add(group);
    return group;
  }

  /**
   * Stage 5 (V04): 64 batched occluded ridgelines at exact physical height uH * mix(I, I_inc) / uIref.
   */
  private buildRidgelineSlices(): THREE.Group {
    const group = new THREE.Group();
    const numSlices = 64;
    const segsX = 128;
    const width = FIELD_W;
    const length = FIELD_L;

    // 1. Batched occluding skirts (single draw call)
    const vertsPerSlice = (segsX + 1) * 2;
    const skirtPositions = new Float32Array(numSlices * vertsPerSlice * 3);
    const skirtUvs = new Float32Array(numSlices * vertsPerSlice * 2);
    const skirtTopFlag = new Float32Array(numSlices * vertsPerSlice);
    const skirtIndices: number[] = [];

    for (let s = 0; s < numSlices; s++) {
      const vz = s / (numSlices - 1);
      const z = (vz - 0.5) * length;
      const baseV = s * vertsPerSlice;

      for (let i = 0; i <= segsX; i++) {
        const vx = i / segsX;
        const x = (vx - 0.5) * width;

        const vBot = baseV + i * 2;
        skirtPositions[vBot * 3] = x;
        skirtPositions[vBot * 3 + 1] = 0;
        skirtPositions[vBot * 3 + 2] = z;
        skirtUvs[vBot * 2] = vx;
        skirtUvs[vBot * 2 + 1] = vz;
        skirtTopFlag[vBot] = 0;

        const vTop = vBot + 1;
        skirtPositions[vTop * 3] = x;
        skirtPositions[vTop * 3 + 1] = 1;
        skirtPositions[vTop * 3 + 2] = z;
        skirtUvs[vTop * 2] = vx;
        skirtUvs[vTop * 2 + 1] = vz;
        skirtTopFlag[vTop] = 1;

        if (i < segsX) {
          const nBot = baseV + (i + 1) * 2;
          const nTop = nBot + 1;
          skirtIndices.push(vBot, nBot, nTop, vBot, nTop, vTop);
        }
      }
    }

    const skirtGeom = new THREE.BufferGeometry();
    skirtGeom.setAttribute('position', new THREE.BufferAttribute(skirtPositions, 3));
    skirtGeom.setAttribute('aFieldUv', new THREE.BufferAttribute(skirtUvs, 2));
    skirtGeom.setAttribute('aTop', new THREE.BufferAttribute(skirtTopFlag, 1));
    skirtGeom.setIndex(skirtIndices);

    const skirtMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: true,
      side: THREE.DoubleSide,
      uniforms: {
        uT0: this.sharedUniforms.uT0,
        uT1: this.sharedUniforms.uT1,
        uH: this.sharedUniforms.uH,
        uIref: this.sharedUniforms.uIref,
        uIncoherentMix: this.sharedUniforms.uIncoherentMix,
        uW5: this.sharedUniforms.uW5,
      },
      vertexShader: /* glsl */ `
        ${FIELD_OBSERVABLES_GLSL}
        attribute vec2 aFieldUv;
        attribute float aTop;
        uniform float uW5;
        varying float vTop;
        varying float vZ;
        varying float vNormI;
        varying float vInterf;

        void main() {
          FieldSample f = sampleField(aFieldUv);
          float h = evalDisplayHeight(f);
          float y = aTop * h * (0.18 + 0.82 * uW5) + 0.02;
          vTop = aTop;
          vZ = aFieldUv.y;
          vNormI = clamp(mix(f.I, f.Iinc, uIncoherentMix) / max(uIref, 1e-6), 0.0, 1.5);
          vInterf = f.interfNorm * (1.0 - uIncoherentMix);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x, y, position.z, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uW5;
        varying float vTop;
        varying float vZ;
        varying float vNormI;
        varying float vInterf;

        void main() {
          if (uW5 < 0.02) discard;
          vec3 darkBase = vec3(0.030, 0.050, 0.098);
          vec3 ridgeBlue = mix(vec3(0.18, 0.46, 0.74), vec3(0.24, 0.76, 0.98), vZ);
          ridgeBlue = mix(ridgeBlue, vec3(0.75, 0.30, 0.48), max(-vInterf, 0.0) * 0.45);
          vec3 col = mix(darkBase, ridgeBlue, pow(vTop, 1.55) * (0.30 + 0.70 * min(vNormI, 1.0)));
          float alpha = mix(0.92, 0.76, vTop) * uW5;
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });

    const skirtMesh = new THREE.Mesh(skirtGeom, skirtMat);
    skirtMesh.renderOrder = 4;
    group.add(skirtMesh);

    // 2. Batched glowing ridge top curves (single draw call)
    const lineVertCount = numSlices * segsX * 2;
    const linePos = new Float32Array(lineVertCount * 3);
    const lineUvs = new Float32Array(lineVertCount * 2);
    let lp = 0;
    let lu = 0;
    for (let s = 0; s < numSlices; s++) {
      const vz = s / (numSlices - 1);
      const z = (vz - 0.5) * length;
      for (let i = 0; i < segsX; i++) {
        const vx0 = i / segsX;
        const vx1 = (i + 1) / segsX;

        linePos[lp++] = (vx0 - 0.5) * width;
        linePos[lp++] = 0;
        linePos[lp++] = z;
        lineUvs[lu++] = vx0;
        lineUvs[lu++] = vz;

        linePos[lp++] = (vx1 - 0.5) * width;
        linePos[lp++] = 0;
        linePos[lp++] = z;
        lineUvs[lu++] = vx1;
        lineUvs[lu++] = vz;
      }
    }

    const lineGeom = new THREE.BufferGeometry();
    lineGeom.setAttribute('position', new THREE.BufferAttribute(linePos, 3));
    lineGeom.setAttribute('aFieldUv', new THREE.BufferAttribute(lineUvs, 2));

    const lineMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uT0: this.sharedUniforms.uT0,
        uT1: this.sharedUniforms.uT1,
        uH: this.sharedUniforms.uH,
        uIref: this.sharedUniforms.uIref,
        uIncoherentMix: this.sharedUniforms.uIncoherentMix,
        uW5: this.sharedUniforms.uW5,
        uScanZ: this.sharedUniforms.uScanZ,
      },
      vertexShader: /* glsl */ `
        ${FIELD_OBSERVABLES_GLSL}
        attribute vec2 aFieldUv;
        uniform float uW5;
        varying float vZ;
        varying float vNormI;
        varying float vInterf;

        void main() {
          FieldSample f = sampleField(aFieldUv);
          float h = evalDisplayHeight(f);
          float y = h * (0.18 + 0.82 * uW5) + 0.028;
          vZ = aFieldUv.y;
          vNormI = clamp(mix(f.I, f.Iinc, uIncoherentMix) / max(uIref, 1e-6), 0.0, 1.5);
          vInterf = f.interfNorm * (1.0 - uIncoherentMix);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x, y, position.z, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uW5;
        uniform float uScanZ;
        varying float vZ;
        varying float vNormI;
        varying float vInterf;

        void main() {
          if (uW5 < 0.02) discard;
          float isEnd = step(0.98, vZ) + step(vZ, 0.02);
          float scanBoost = exp(-pow((vZ - uScanZ) * 28.0, 2.0));
          vec3 col = mix(vec3(0.28, 0.56, 0.84), vec3(0.56, 0.88, 1.0), vZ * 0.65 + min(vNormI, 1.0) * 0.35);
          col = mix(col, vec3(0.94, 0.46, 0.58), max(-vInterf, 0.0) * 0.42);
          col = mix(col, vec3(0.94, 0.99, 1.0), clamp(isEnd * 0.82 + scanBoost * 0.72, 0.0, 1.0));
          float alpha = (0.30 + 0.62 * vZ + 0.25 * min(vNormI, 1.0) + isEnd * 0.35 + scanBoost * 0.38) * uW5;
          gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
        }
      `,
    });

    const lines = new THREE.LineSegments(lineGeom, lineMat);
    lines.renderOrder = 5;
    group.add(lines);

    this.scene.add(group);
    this.disposables.push(skirtGeom, skirtMat, lineGeom, lineMat);
    return group;
  }

  /**
   * Enhanced Metrology Scan Curtain at uScanZ:
   *  - Translucent laser sheet
   *  - Signed interference fill curtain between I(x, scanZ) and I_inc(x, scanZ)
   *    (cyan constructive fill where I > I_inc, coral destructive fill where I < I_inc)
   *  - Solid coherent I(x, scanZ) curve
   *  - Dashed incoherent I_inc(x, scanZ) curve
   *  - Upper emerald scan bar on Pockels plane during Stage 2
   */
  private buildLaserScanPlane(): { group: THREE.Group; upperLine: THREE.Line } {
    const group = new THREE.Group();
    const width = SLAB_W * 1.01;
    const height = 1.24;

    // 1. Translucent vertical laser sheet
    const sheetGeom = new THREE.PlaneGeometry(width, height, 1, 1);
    sheetGeom.translate(0, height * 0.5 - 0.12, 0);

    const sheetMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uW1: this.sharedUniforms.uW1,
        uW2: this.sharedUniforms.uW2,
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uW1;
        uniform float uW2;
        varying vec2 vUv;
        void main() {
          float edgeX = smoothstep(0.0, 0.08, vUv.x) * smoothstep(1.0, 0.92, vUv.x);
          float sideBorder = (1.0 - smoothstep(0.0, 0.008, vUv.x)) + (1.0 - smoothstep(0.0, 0.008, 1.0 - vUv.x));
          float vertFade = smoothstep(1.0, 0.12, vUv.y) * smoothstep(0.0, 0.14, vUv.y);
          vec3 col = mix(vec3(0.22, 0.74, 0.97), vec3(0.86, 0.97, 1.0), clamp(sideBorder * 0.65, 0.0, 1.0));
          float alpha = (vertFade * 0.085 * edgeX + sideBorder * vertFade * 0.20) * (0.85 + 0.25 * max(uW1, uW2));
          gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.38));
        }
      `,
    });

    const sheet = new THREE.Mesh(sheetGeom, sheetMat);
    sheet.renderOrder = 10;
    group.add(sheet);

    // 2. Constructive (cyan) vs Destructive (coral) difference fill curtain between I and I_inc
    const segs = 192;
    const diffGeom = new THREE.PlaneGeometry(FIELD_W, 1.0, segs, 1);
    diffGeom.translate(0, 0.5, 0);

    const diffMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: {
        uT0: this.sharedUniforms.uT0,
        uT1: this.sharedUniforms.uT1,
        uH: this.sharedUniforms.uH,
        uIref: this.sharedUniforms.uIref,
        uIncoherentMix: this.sharedUniforms.uIncoherentMix,
        uW0: this.sharedUniforms.uW0,
        uW1: this.sharedUniforms.uW1,
        uW2: this.sharedUniforms.uW2,
        uW3: this.sharedUniforms.uW3,
        uW4: this.sharedUniforms.uW4,
        uW5: this.sharedUniforms.uW5,
        uScanZ: this.sharedUniforms.uScanZ,
      },
      vertexShader: /* glsl */ `
        ${FIELD_OBSERVABLES_GLSL}
        uniform float uW0;
        uniform float uW1;
        uniform float uW2;
        uniform float uW3;
        uniform float uW4;
        uniform float uW5;
        uniform float uScanZ;
        varying float vDeltaNorm;
        varying float vFrac;

        void main() {
          float u = clamp((position.x / ${FIELD_W.toFixed(4)}) + 0.5, 0.0, 1.0);
          FieldSample f = sampleField(vec2(u, uScanZ));
          float sScale = uW0 * 1.0 + uW1 * 1.0 + uW2 * 0.78 + uW3 * 1.0 + uW4 * 1.0 + uW5 * 1.0;
          float yCoh = evalCoherentHeight(f) * sScale + 0.035;
          float yInc = evalIncoherentHeight(f) * sScale + 0.035;
          float yLo = min(yCoh, yInc);
          float yHi = max(yCoh, yInc);
          float y = mix(yLo, yHi, position.y);
          vDeltaNorm = (f.I - f.Iinc) / max(uIref, 1e-6);
          vFrac = position.y;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x, y, 0.0, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uIncoherentMix;
        varying float vDeltaNorm;
        varying float vFrac;

        void main() {
          float mag = abs(vDeltaNorm);
          if (mag < 0.004) discard;
          vec3 col = vDeltaNorm >= 0.0
            ? vec3(0.20, 0.80, 0.99)   // Constructive fill (I > I_inc): cyan
            : vec3(0.98, 0.42, 0.52);  // Destructive fill (I < I_inc): coral
          float alpha = (0.28 + 0.28 * vFrac) * smoothstep(0.004, 0.04, mag) * (1.0 - uIncoherentMix * 0.75);
          gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.58));
        }
      `,
    });

    const diffCurtain = new THREE.Mesh(diffGeom, diffMat);
    diffCurtain.renderOrder = 11;
    group.add(diffCurtain);

    // 3. Solid coherent I(x, scanZ) profile curve
    const contourPos = new Float32Array((segs + 1) * 3);
    for (let i = 0; i <= segs; i++) {
      contourPos[i * 3] = (i / segs - 0.5) * FIELD_W;
      contourPos[i * 3 + 1] = 0;
      contourPos[i * 3 + 2] = 0;
    }
    const contourGeom = new THREE.BufferGeometry();
    contourGeom.setAttribute('position', new THREE.BufferAttribute(contourPos, 3));

    const contourMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uT0: this.sharedUniforms.uT0,
        uT1: this.sharedUniforms.uT1,
        uH: this.sharedUniforms.uH,
        uIref: this.sharedUniforms.uIref,
        uIncoherentMix: this.sharedUniforms.uIncoherentMix,
        uW0: this.sharedUniforms.uW0,
        uW1: this.sharedUniforms.uW1,
        uW2: this.sharedUniforms.uW2,
        uW3: this.sharedUniforms.uW3,
        uW4: this.sharedUniforms.uW4,
        uW5: this.sharedUniforms.uW5,
        uScanZ: this.sharedUniforms.uScanZ,
      },
      vertexShader: /* glsl */ `
        ${FIELD_OBSERVABLES_GLSL}
        uniform float uW0;
        uniform float uW1;
        uniform float uW2;
        uniform float uW3;
        uniform float uW4;
        uniform float uW5;
        uniform float uScanZ;
        varying float vNormI;
        varying float vDeltaSign;

        void main() {
          float u = clamp((position.x / ${FIELD_W.toFixed(4)}) + 0.5, 0.0, 1.0);
          FieldSample f = sampleField(vec2(u, uScanZ));
          float sScale = uW0 * 1.0 + uW1 * 1.0 + uW2 * 0.78 + uW3 * 1.0 + uW4 * 1.0 + uW5 * 1.0;
          float y = evalCoherentHeight(f) * sScale + 0.042;
          vNormI = clamp(f.I / max(uIref, 1e-6), 0.0, 1.5);
          vDeltaSign = f.interfNorm;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x, y, 0.0, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        varying float vNormI;
        varying float vDeltaSign;
        void main() {
          vec3 col = mix(vec3(0.24, 0.78, 0.99), vec3(0.95, 0.99, 1.0), 0.42 + 0.58 * min(vNormI, 1.0));
          col = mix(col, vec3(0.99, 0.56, 0.64), max(-vDeltaSign, 0.0) * 0.35);
          gl_FragColor = vec4(col, 0.96);
        }
      `,
    });

    const contourLine = new THREE.Line(contourGeom, contourMat);
    contourLine.renderOrder = 12;
    group.add(contourLine);

    // 4. Dashed incoherent I_inc(x, scanZ) profile curve
    const incGeom = new THREE.BufferGeometry();
    incGeom.setAttribute('position', new THREE.BufferAttribute(new Float32Array(contourPos), 3));

    const incMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uT0: this.sharedUniforms.uT0,
        uT1: this.sharedUniforms.uT1,
        uH: this.sharedUniforms.uH,
        uIref: this.sharedUniforms.uIref,
        uIncoherentMix: this.sharedUniforms.uIncoherentMix,
        uW0: this.sharedUniforms.uW0,
        uW1: this.sharedUniforms.uW1,
        uW2: this.sharedUniforms.uW2,
        uW3: this.sharedUniforms.uW3,
        uW4: this.sharedUniforms.uW4,
        uW5: this.sharedUniforms.uW5,
        uScanZ: this.sharedUniforms.uScanZ,
      },
      vertexShader: /* glsl */ `
        ${FIELD_OBSERVABLES_GLSL}
        uniform float uW0;
        uniform float uW1;
        uniform float uW2;
        uniform float uW3;
        uniform float uW4;
        uniform float uW5;
        uniform float uScanZ;
        varying float vU;
        varying float vIincNorm;

        void main() {
          float u = clamp((position.x / ${FIELD_W.toFixed(4)}) + 0.5, 0.0, 1.0);
          FieldSample f = sampleField(vec2(u, uScanZ));
          float sScale = uW0 * 1.0 + uW1 * 1.0 + uW2 * 0.78 + uW3 * 1.0 + uW4 * 1.0 + uW5 * 1.0;
          float y = evalIncoherentHeight(f) * sScale + 0.044;
          vU = u;
          vIincNorm = f.Iinc / max(uIref, 1e-6);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x, y, 0.0, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        varying float vU;
        varying float vIincNorm;
        void main() {
          // Crisp dashed pattern along x
          if (fract(vU * 38.0) > 0.52) discard;
          float vis = smoothstep(0.002, 0.03, vIincNorm);
          gl_FragColor = vec4(vec3(0.84, 0.90, 0.98), 0.78 * vis + 0.16);
        }
      `,
    });

    const incLine = new THREE.Line(incGeom, incMat);
    incLine.renderOrder = 12;
    group.add(incLine);

    // 5. Upper emerald scan bar tracing across lifted Pockels plane during Stage 2
    const upperGeom = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-SLAB_W * 0.48, 0, 0),
      new THREE.Vector3(SLAB_W * 0.48, 0, 0),
    ]);
    const upperMat = new THREE.LineBasicMaterial({
      color: 0x6ee7b7,
      transparent: true,
      opacity: 0,
    });
    const upperLine = new THREE.Line(upperGeom, upperMat);
    upperLine.renderOrder = 12;
    group.add(upperLine);

    this.scene.add(group);
    this.disposables.push(
      sheetGeom,
      sheetMat,
      diffGeom,
      diffMat,
      contourGeom,
      contourMat,
      incGeom,
      incMat,
      upperGeom,
      upperMat,
    );
    return { group, upperLine };
  }

  // -------------------------------------------------------------------------
  // Public Lifecycle & Per-Frame Render
  // -------------------------------------------------------------------------

  public resize(width?: number, height?: number, dpr?: number): void {
    if (this.destroyed) return;
    const resolvedDpr = Math.min(
      dpr ?? (typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1),
      2,
    );
    let w = width;
    let h = height;
    if (w === undefined || h === undefined) {
      const targetEl = this.canvas.parentElement ?? this.canvas;
      const rect = targetEl.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) {
        if (this.lastCssW > 0 && this.lastCssH > 0) {
          return;
        }
        w = Math.round(this.canvas.width / resolvedDpr) || 1280;
        h = Math.round(this.canvas.height / resolvedDpr) || 720;
      } else {
        w = rect.width;
        h = rect.height;
      }
    }
    const resolvedW = Math.max(1, Math.round(w));
    const resolvedH = Math.max(1, Math.round(h));
    if (
      resolvedW === this.lastCssW &&
      resolvedH === this.lastCssH &&
      resolvedDpr === this.lastDpr
    ) {
      return;
    }
    this.lastCssW = resolvedW;
    this.lastCssH = resolvedH;
    this.lastDpr = resolvedDpr;
    this.renderer.setPixelRatio(resolvedDpr);
    this.renderer.setSize(resolvedW, resolvedH, false);
    this.camera.aspect = resolvedW / resolvedH;
    this.camera.updateProjectionMatrix();
  }

  public render(state: RenderControlState, cameraOverride?: CameraPose): void {
    if (this.destroyed) return;
    this.lastRenderState = state;

    const [w0, w1, w2, w3, w4, w5] = computeStageWeights(state.stageProgress);
    const scanZ = clamp(state.scanZ, 0, 1);
    const gamma = clamp(state.weightGamma, 0, 1);
    const incMix = clamp(state.incoherentCompare, 0, 1);

    // Update GPU uniforms
    this.sharedUniforms.uW0.value = w0;
    this.sharedUniforms.uW1.value = w1;
    this.sharedUniforms.uW2.value = w2;
    this.sharedUniforms.uW3.value = w3;
    this.sharedUniforms.uW4.value = w4;
    this.sharedUniforms.uW5.value = w5;
    this.sharedUniforms.uScanZ.value = scanZ;
    this.sharedUniforms.uOpticalPhase.value = state.opticalPhase;
    this.sharedUniforms.uWeightGamma.value = gamma;
    this.sharedUniforms.uIncoherentMix.value = incMix;

    // Stage 3 Ghost Incoherent Veil visibility
    this.ghostVeilLines.visible = w3 > 0.01 || w1 > 0.05 || incMix > 0.02;

    // Projected AI Model Weight Mask Δn(x, z):
    // Full exploded cutaway on Stage 2 (w2), plus translucent projected mask veil
    // on EVERY stage whenever compiled weights (γ > 0) are active so every demo
    // visually shows where the AI model weights sculpt the optical wave.
    const isCompiled = gamma >= 0.5;
    const maskVis = Math.max(w2, gamma * 0.36);
    const pockelsY = w2 > 0.01 ? 1.36 + (POCKELS_MAX_Y - 1.36) * w2 : 1.36;
    this.sharedUniforms.uPockelsY.value = pockelsY;
    this.sharedUniforms.uMaskVis.value = maskVis;
    this.pockelsGroup.visible = maskVis > 0.01;
    this.pockelsPlaneMesh.position.y = pockelsY;
    this.pockelsBorder.position.y = pockelsY;
    const borderMat = this.pockelsBorder.material as THREE.LineBasicMaterial;
    borderMat.opacity = clamp(w2 * (0.30 + 0.52 * gamma) + (1 - w2) * gamma * 0.38, 0, 0.85);
    borderMat.color.setHex(gamma > 0.25 ? 0x34d399 : 0x60a5fa);
    this.pockelsBeams.visible = maskVis > 0.02 && gamma > 0.02;
    this.pockelsForceArrows.visible = w2 > 0.015 && gamma > 0.02;

    // Update Back-Wall Mounted AI Model Weight Mask Plaque (physically on x = +SLAB_W/2 + 0.34)
    const metaForMask = this.currentMeta;
    const backWallX = SLAB_W * 0.5 + 0.34;
    if (metaForMask && !this.ambientCleanMode) {
      const scenarioKind = metaForMask.modality.kind;
      paintWeightMaskCallout(this.weightMaskCallout, scenarioKind, isCompiled);
      this.weightMaskCallout.mesh.visible = true;

      if (isCompiled) {
        const zConn = -0.55;
        const maskEdgeX = SLAB_W * 0.48;
        const sArr = this.weightMaskStemPosAttr.array as Float32Array;
        sArr[0] = maskEdgeX;
        sArr[1] = pockelsY;
        sArr[2] = zConn;
        sArr[3] = backWallX - 0.02;
        sArr[4] = 1.54;
        sArr[5] = zConn;
        this.weightMaskStemPosAttr.needsUpdate = true;
        this.weightMaskStemLine.visible = true;
        this.weightMaskAnchorDot.position.set(maskEdgeX, pockelsY, zConn);
        this.weightMaskAnchorDot.visible = true;
      } else {
        this.weightMaskStemLine.visible = false;
        this.weightMaskAnchorDot.visible = false;
      }
    } else {
      this.weightMaskCallout.mesh.visible = false;
      this.weightMaskStemLine.visible = false;
      this.weightMaskAnchorDot.visible = false;
    }

    // Stage 0 / 4 / 5 Poynting streamlines visibility
    this.poyntingGroup.visible = w0 > 0.01 || w4 > 0.01 || w5 > 0.01;

    // Stage 4 Metrology cross-sections
    this.crossSectionGroup.visible = w4 > 0.01;

    // Stage 5 Occluded ridgelines
    this.ridgelineGroup.visible = w5 > 0.01;

    // Laser scan plane position
    const scanWorldZ = (scanZ - 0.5) * FIELD_L;
    this.scanPlaneGroup.position.z = scanWorldZ;
    this.scanUpperLine.position.y = pockelsY + 0.02;
    (this.scanUpperLine.material as THREE.LineBasicMaterial).opacity =
      w2 * (0.35 + 0.57 * gamma);

    // -----------------------------------------------------------------------
    // 8 Glowing Input Slit Ports on z = 0
    // Brightness & color driven by slitAlpha[m] and sign of inputVector[m]
    //   Phase 0 (x >= 0): cyan-blue  |  Phase pi (x < 0): warm amber/coral
    // -----------------------------------------------------------------------
    const inVec = this.currentInputVector;
    for (let m = 0; m < NUM_CHANNELS; m++) {
      const alpha = clamp(state.slitAlpha[m] ?? 0, 0, 1);
      const xVal = inVec[m] ?? 0;
      const amp = alpha * Math.min(1.5, Math.abs(xVal));
      const isPositive = xVal >= 0;

      const coreHex =
        alpha < 0.02 ? 0x1e293b : isPositive ? 0x38bdf8 : 0xfb923c;
      const streakHex = isPositive ? 0x38bdf8 : 0xfb7185;
      const collarHex =
        alpha < 0.02 ? 0x1e304d : isPositive ? 0x2e75b6 : 0xb45309;

      const coreScale = 0.52 + amp * 0.92;
      this.inputCores[m].scale.setScalar(coreScale);
      const coreMat = this.inputCores[m].material as THREE.MeshBasicMaterial;
      coreMat.color.setHex(coreHex);
      coreMat.opacity = alpha < 0.02 ? 0.22 : clamp(0.40 + amp * 0.60, 0.25, 1.0);

      const collarMat = this.inputCollars[m].material as THREE.MeshBasicMaterial;
      collarMat.color.setHex(collarHex);

      const streakMat = this.inputStreaks[m].material as THREE.MeshBasicMaterial;
      streakMat.color.setHex(streakHex);
      streakMat.opacity =
        alpha < 0.02 ? 0.0 : clamp((0.12 + amp * 0.44) * (0.72 + 0.28 * (w0 + w1)), 0, 0.72);

      if (this.inputTagLabels[m]) {
        this.inputTagLabels[m].sprite.visible = !this.ambientCleanMode;
        if (!this.ambientCleanMode) {
          paintSlitTag(this.inputTagLabels[m], m, alpha < 0.02 ? 'off' : isPositive ? 'pos' : 'neg');
        }
      }
    }

    // -----------------------------------------------------------------------
    // 8 Output Photodiode Logit Pillars (Solid Coherent vs Ghost Wireframe Incoherent)
    // Fixed normalization by meta.refs.pRef so 6x-8x coherent gain visibly towers!
    // -----------------------------------------------------------------------
    const composed = this.currentComposed;
    const meta = this.currentMeta;
    const pRef = Math.max(meta?.refs.pRef ?? 1.0, 1e-9);
    const pillarScaleMax = 0.34 + w4 * 0.36 + w5 * 1.18;
    const baseY = -SLAB_H + 0.19;

    // Compute live displayed powers, brightest (most light) & darkest (least light) sensor
    let totalDispP = 0;
    let dispWinnerIdx = 0;
    let dispWinnerP = -1;
    let dispDarkestIdx = 0;
    let dispDarkestP = Infinity;
    const dispPowers = this.lastDispPowers;
    for (let k = 0; k < NUM_CHANNELS; k++) {
      const pCoh = composed ? composed.coherentPowers[k] : 0;
      const pInc = composed ? composed.incoherentPowers[k] : 0;
      const dp = pCoh * (1 - incMix) + pInc * incMix;
      dispPowers[k] = dp;
      totalDispP += dp;
      if (dp > dispWinnerP) {
        dispWinnerP = dp;
        dispWinnerIdx = k;
      }
      if (dp < dispDarkestP) {
        dispDarkestP = dp;
        dispDarkestIdx = k;
      }
    }
    this.lastTotalDispP = totalDispP;
    this.lastDispWinnerIdx = dispWinnerIdx;
    this.lastDispDarkestIdx = dispDarkestIdx;
    const dispWinnerShare = totalDispP > 1e-9 ? dispWinnerP / totalDispP : 0;

    for (let k = 0; k < NUM_CHANNELS; k++) {
      const pInc = composed ? composed.incoherentPowers[k] : 0;
      const displayP = dispPowers[k];

      const normCoh = clamp(displayP / pRef, 0, 2.2);
      const normInc = clamp(pInc / pRef, 0, 2.2);
      const relLum = dispWinnerP > 1e-9 ? clamp(displayP / dispWinnerP, 0, 1) : 0;

      const isBrightest = composed !== null && k === dispWinnerIdx && displayP > 1e-6;
      const isDarkest =
        composed !== null &&
        totalDispP > 1e-6 &&
        (k === dispDarkestIdx || relLum < 0.06);
      const isHovered = this.hoveredKind === 'output' && this.hoveredIndex === k;

      const hSolid = Math.max(0.035, normCoh * pillarScaleMax);
      const hGhost = Math.max(0.035, normInc * pillarScaleMax);

      // Pure Optical Luminance Scale (bright cyan-white = most light -> calm blue -> dim slate = least light)
      // Zero distracting red on output sensors!
      this.detectorPillars[k].scale.set(1, hSolid, 1);
      this.detectorCaps[k].position.y = baseY + hSolid + 0.022;
      this.detectorHalos[k].scale.set(1, hSolid, 1);

      const pMat = this.detectorPillars[k].material as THREE.MeshBasicMaterial;
      if (isBrightest) {
        pMat.color.setHex(0x38bdf8);
        pMat.opacity = 0.96;
      } else if (isDarkest) {
        pMat.color.setHex(0x162033);
        pMat.opacity = isHovered ? 0.55 : 0.30;
      } else {
        pMat.color.setHex(0x2b6cb0);
        pMat.opacity = clamp(0.32 + relLum * 0.52 + (isHovered ? 0.16 : 0), 0.30, 0.90);
      }

      const cMat = this.detectorCaps[k].material as THREE.MeshBasicMaterial;
      cMat.color.setHex(
        isHovered ? 0xf8fafc : isBrightest ? 0xe0f2fe : isDarkest ? 0x334155 : 0x7dd3fc,
      );
      cMat.opacity = isHovered ? 1.0 : isBrightest ? 0.98 : isDarkest ? 0.38 : clamp(0.42 + relLum * 0.45, 0.40, 0.90);

      const hMat = this.detectorHalos[k].material as THREE.MeshBasicMaterial;
      hMat.color.setHex(isHovered ? 0xe0f2fe : 0x38bdf8);
      hMat.opacity = isHovered ? 0.32 : isBrightest ? 0.24 + w5 * 0.24 : 0.02 + relLum * 0.06;

      // Wireframe ghost incoherent pillar (P_inc / pRef)
      const showGhost = pInc > 1e-6;
      this.detectorGhostBoxes[k].visible = showGhost;
      this.detectorGhostEdges[k].visible = showGhost;
      this.detectorGhostBoxes[k].scale.set(1, hGhost, 1);
      this.detectorGhostEdges[k].scale.set(1, hGhost, 1);

      const gbMat = this.detectorGhostBoxes[k].material as THREE.MeshBasicMaterial;
      const geMat = this.detectorGhostEdges[k].material as THREE.LineBasicMaterial;
      const ghostEmph = 0.32 + w3 * 0.35 + w4 * 0.28 + w5 * 0.68;
      gbMat.opacity = 0.06 * ghostEmph;
      geMat.opacity = clamp(0.42 * ghostEmph, 0.14, 0.65);
      geMat.color.setHex(0xcbd5e1);

      // Update crisp tilted 3D output channel tile (pure luminance scale, zero red)
      if (this.detectorLabels[k]) {
        this.detectorLabels[k].mesh.visible = !this.ambientCleanMode;
        if (!this.ambientCleanMode) {
          const rawLabel = meta?.outputLabels[k] ?? String(k);
          const tileMode: 'brightest' | 'darkest' | 'normal' = isBrightest
            ? 'brightest'
            : isDarkest
              ? 'darkest'
              : 'normal';
          paintOutputChannelLabel(
            this.detectorLabels[k],
            formatShortOutputLabel(rawLabel),
            tileMode,
            isHovered,
          );
        }
      }
    }

    // Update Back-Wall Mounted Output Summary Plaque (right side of back wall, never blocking any sensor!)
    if (composed && meta && totalDispP > 1e-6 && !this.ambientCleanMode) {
      const winLabel = meta.outputLabels[dispWinnerIdx] ?? String(dispWinnerIdx);
      const calloutMode: 'locked' | 'blank' | 'flat' =
        state.weightGamma < 0.5
          ? 'blank'
          : incMix < 0.5 && dispWinnerShare >= 0.35
            ? 'locked'
            : 'flat';
      paintWinnerCallout(this.winnerCallout, winLabel, dispWinnerShare * 100, calloutMode);
      this.winnerCallout.mesh.visible = true;
    } else {
      this.winnerCallout.mesh.visible = false;
    }

    // -----------------------------------------------------------------------
    // Camera Choreography (6 Stages + Aspect-Aware FOV + Optional Override)
    // -----------------------------------------------------------------------
    const pose =
      cameraOverride ??
      sampleStageCameraPose(
        state.stageProgress,
        state.orbitYawOffset ?? 0,
        state.orbitPitchOffset ?? 0,
      );
    const aspectComp = clamp(1.42 / Math.max(0.82, this.camera.aspect), 1.0, 1.24);
    const effectiveFov = pose.fov * aspectComp;
    if (Math.abs(this.camera.fov - effectiveFov) > 0.02) {
      this.camera.fov = effectiveFov;
      this.camera.updateProjectionMatrix();
    }
    this.camera.position.set(pose.eye[0], pose.eye[1], pose.eye[2]);
    this.camera.lookAt(pose.target[0], pose.target[1], pose.target[2]);

    this.renderer.render(this.scene, this.camera);
  }

  public setHoveredTarget(kind: 'output' | 'input' | null, index: number): void {
    this.hoveredKind = kind;
    this.hoveredIndex = index;
  }

  public setAmbientCleanMode(enabled: boolean): void {
    this.ambientCleanMode = enabled;
  }

  public pickHoverTarget(clientX: number, clientY: number): LightSurfaceHoverInfo | null {
    if (this.destroyed || !this.currentMeta) return null;
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;

    this.pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);

    const targets: THREE.Object3D[] = [...this.detectorHitMeshes, ...this.inputHitMeshes];
    const hits = this.raycaster.intersectObjects(targets, false);
    if (hits.length === 0) return null;

    const ud = hits[0].object.userData as { hoverKind?: 'output' | 'input'; hoverIndex?: number };
    const idx = ud.hoverIndex ?? -1;
    if (idx < 0 || idx >= NUM_CHANNELS) return null;

    const meta = this.currentMeta;
    const st = this.lastRenderState;
    const isCompiled = (st?.weightGamma ?? 0) >= 0.5;
    const isIncoh = (st?.incoherentCompare ?? 0) >= 0.5;

    if (ud.hoverKind === 'output') {
      const label = meta.outputLabels[idx] ?? String(idx);
      const dp = this.lastDispPowers[idx] ?? 0;
      const sharePct = this.lastTotalDispP > 1e-9 ? (dp / this.lastTotalDispP) * 100 : 0;
      const pctStr = sharePct >= 99.95 ? '99.9%' : sharePct < 0.1 && sharePct > 0 ? '<0.1%' : `${sharePct.toFixed(1)}%`;

      const isBrightest = this.lastTotalDispP > 1e-6 && idx === this.lastDispWinnerIdx;
      const isDarkest =
        this.lastTotalDispP > 1e-6 &&
        (idx === this.lastDispDarkestIdx || sharePct < 1.0);

      if (isBrightest && isCompiled && !isIncoh && sharePct >= 35) {
        return {
          kind: 'output',
          index: idx,
          title: `Output Sensor "${label}"`,
          badge: 'MOST LIGHT · PREDICTION',
          metric: `${pctStr} of output light hitting this sensor`,
          description:
            'Constructive wave interference concentrates the most light here — the brightest sensor is the predicted output.',
          tone: 'brightest',
        };
      }
      if (isBrightest) {
        return {
          kind: 'output',
          index: idx,
          title: `Output Sensor "${label}"`,
          badge: isCompiled ? 'PEAK LIGHT (FLAT)' : 'HIGHEST RAW LIGHT (γ=0)',
          metric: `${pctStr} of output light hitting this sensor`,
          description: isCompiled
            ? 'Highest light share right now, but without full coherent multi-slit interference it does not lock sharply.'
            : 'Plain unprogrammed LiNbO₃ (γ=0) has no weight pattern yet — light spreads broadly across sensors.',
          tone: 'brightest',
        };
      }
      if (isDarkest) {
        return {
          kind: 'output',
          index: idx,
          title: `Output Sensor "${label}"`,
          badge: 'LEAST LIGHT · CANCELLED',
          metric: `${pctStr} of output light hitting this sensor`,
          description:
            'Out-of-phase waves cancel destructively here, so little light reaches this photodiode.',
          tone: 'darkest',
        };
      }
      return {
        kind: 'output',
        index: idx,
        title: `Output Sensor "${label}"`,
        badge: 'LOW LIGHT',
        metric: `${pctStr} of output light hitting this sensor`,
        description:
          'Partial wave intensity hitting this detector — dimmer than the winning prediction sensor.',
        tone: 'normal',
      };
    }

    // Input slit hover info
    const alpha = st?.slitAlpha[idx] ?? 0;
    const xVal = this.currentInputVector[idx] ?? 0;
    const isPos = xVal >= 0;
    const inLbl = meta.inputLabels[idx] ?? `Slit S${idx + 1}`;
    if (alpha < 0.02) {
      return {
        kind: 'input',
        index: idx,
        title: `Input Slit S${idx + 1} (${inLbl})`,
        badge: 'SLIT OFF',
        metric: `Encoded value ${xVal >= 0 ? '+' : ''}${xVal.toFixed(2)}`,
        description: `Currently muted. Press key ${idx + 1} or click S${idx + 1} in the console to fire this slit.`,
        tone: 'off',
      };
    }
    return {
      kind: 'input',
      index: idx,
      title: `Input Slit S${idx + 1} (${inLbl})`,
      badge: isPos ? 'POSITIVE PHASE (+)' : 'NEGATIVE PHASE (−, π SHIFT)',
      metric: `Amplitude ${xVal >= 0 ? '+' : ''}${xVal.toFixed(2)} · ${(alpha * 100).toFixed(0)}% open`,
      description: isPos
        ? 'Coherent 1550 nm input wave injected at 0 rad phase into the LiNbO₃ crystal.'
        : 'Coherent 1550 nm input wave injected with a π-radian phase flip for optical subtraction.',
      tone: isPos ? 'pos' : 'neg',
    };
  }

  public destroy(): void {
    if (this.destroyed) return;
    this.destroyed = true;
    this.t0Tex.dispose();
    this.t1Tex.dispose();
    for (const item of this.disposables) {
      item.dispose();
    }
    this.disposables.length = 0;
    this.renderer.dispose();
  }

  public dispose(): void {
    this.destroy();
  }
}

export { LightSurfaceEngine as WebGLLightSurfaceEngine };
