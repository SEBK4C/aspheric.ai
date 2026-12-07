/**
 * Shared TypeScript data contract between:
 *  - scripts/bake-light-surface.ts (Split-Step Fourier BPM offline compiler)
 *  - src/light-surface/*           (Browser WebGL/Three.js 3D engine & HUD)
 *  - HyperFrames 1080p video driver
 *
 * Binary payload layout (`scenario-<id>.bin`):
 *   4 contiguous Uint16Array planes, each of length (nx * nz), row-major [iz * nx + ix]:
 *     Plane 0: intensity         |E(x,z)|² normalized to [0, 1] -> [0, 65535]
 *     Plane 1: phase             arg(E(x,z)) mapped from [-π, π] -> [0, 65535]
 *     Plane 2: deltaN            Δn(x,z) mapped from [dnMin, dnMax] -> [0, 65535]
 *     Plane 3: interferenceSign  signed constructive(+) / destructive(-) field [-1, +1] -> [0, 65535]
 */

export interface PhysicsSpec {
  readonly pde: string;
  readonly material: string;
  readonly wavelengthNm: number;
  readonly baseIndexN0: number;
  readonly pockelsR33PmV: number;
  readonly slabLengthMm: number;
  readonly slabWidthMm: number;
  readonly slabThicknessNm: number;
  readonly nx: number;
  readonly nz: number;
  readonly dzNormalized: number;
  readonly kDiff: number;
  readonly k0: number;
}

export interface ScanZTelemetry {
  /** Normalized propagation position z in [0, 1] */
  readonly z: number;
  /** Fraction of optical power carried in constructive (+) channels at this z */
  readonly constructiveFraction: number;
  /** Fraction of optical power experiencing destructive (-) cancellation at this z */
  readonly destructiveFraction: number;
  /** Total integrated optical power at this z (verifies energy conservation) */
  readonly totalPower: number;
  /** Peak intensity |E|² along this transverse slice */
  readonly peakIntensity: number;
  /** Mean refractive index modulation magnitude |Δn| at this z */
  readonly meanAbsDeltaN: number;
  /** Active weight-matrix row/layer progress index [0..7] corresponding to z */
  readonly activeWeightStage: number;
  /** 8-bin transverse energy profile at this z (normalized 0..1) */
  readonly channelProfile: readonly number[];
}

export interface ScenarioMetadata {
  readonly id: string;
  readonly index: number;
  readonly name: string;
  readonly shortName: string;
  readonly modelTag: string;
  readonly layerTag: string;
  readonly description: string;
  readonly binaryFile: string;
  readonly byteLength: number;

  /** Input embedding vector x (length 8, values in [0, 1]) */
  readonly inputVector: readonly number[];
  readonly inputLabels: readonly string[];

  /** Compiled 8x8 signed neural weight matrix W[outIdx][inIdx] in [-1, +1] */
  readonly weightMatrix: readonly (readonly number[])[];

  /** Exact digital matrix-vector reference y_ref = W * x (normalized) */
  readonly targetLogits: readonly number[];
  /** Physical optical detector readout |E(x_k, L)|² across 8 output bins (normalized) */
  readonly opticalLogits: readonly number[];
  /** Softmax probability distribution computed from optical readout */
  readonly softmaxProbs: readonly number[];
  readonly outputLabels: readonly string[];
  readonly topOutputIndex: number;

  /** Physics verification & compilation fidelity metrics */
  readonly metrics: {
    readonly energyConservation: number;
    readonly cosineSimilarity: number;
    readonly peakDeltaN: number;
    readonly positiveWeightCount: number;
    readonly negativeWeightCount: number;
    readonly opticalLatencyPs: number;
    readonly estimatedEnergyFjPerMac: number;
  };

  /** Encoding bounds to decode Uint16 binary planes back to physical values */
  readonly bounds: {
    readonly intensityMax: number;
    readonly dnMin: number;
    readonly dnMax: number;
  };

  /** Pre-computed telemetry samples along z (length = 32) for zero-jank laser-scan HUD readout */
  readonly zTelemetry: readonly ScanZTelemetry[];
}

export interface BakedWavefieldManifest {
  readonly version: number;
  readonly generatedAt: string;
  readonly physics: PhysicsSpec;
  readonly scenarios: readonly ScenarioMetadata[];
}

export interface DecodedWavefield {
  readonly meta: ScenarioMetadata;
  readonly nx: number;
  readonly nz: number;
  /** Float32Array length nx * nz, normalized [0, 1] */
  readonly intensity: Float32Array;
  /** Float32Array length nx * nz, radians in [-π, π] */
  readonly phase: Float32Array;
  /** Float32Array length nx * nz, physical signed Δn normalized to [-1, +1] */
  readonly deltaN: Float32Array;
  /** Float32Array length nx * nz, constructive (+) vs destructive (-) coherence in [-1, +1] */
  readonly interferenceSign: Float32Array;
}

export type TopologyMode =
  | 0 // Chapter 1: V06 Dielectric Glass + Volumetric Caustics
  | 1 // Chapter 2: V03 Exploded Vertical Pockels Cutaway
  | 2 // Chapter 3: V07 Complex Phase Wavefield (|E|² + arg E)
  | 3 // Chapter 4: V10 Precision 3D Iso-Contours + Cross-Sections
  | 4; // Chapter 5: V04 Optical Ridgeline + Logit Detector Readout

export interface RenderControlState {
  /** Continuous chapter progress in [0, 4] for smooth 3D morphing between topologies */
  chapterProgress: number;
  /** Active baked neural layer scenario index (0..2) */
  scenarioIndex: number;
  /** Optional target scenario for smooth weight-morph transition */
  targetScenarioIndex?: number;
  /** Blend factor [0, 1] between scenarioIndex and targetScenarioIndex */
  scenarioBlend?: number;
  /** Animated laser metrology scan plane position along z in [0, 1] */
  scanZ: number;
  /** Optical carrier phase shimmer in radians */
  opticalPhase: number;
  /** Camera orbit yaw offset in radians */
  orbitYawOffset?: number;
  /** Camera orbit pitch offset in radians */
  orbitPitchOffset?: number;
}

export interface LightSurfaceController {
  setChapter(index: TopologyMode, immediate?: boolean): void;
  setChapterProgress(progress: number): void;
  setScenario(index: number): void;
  setAutoTour(enabled: boolean): void;
  /** Deterministic single-frame render API (used by HyperFrames & visual tests) */
  renderDeterministic(state: RenderControlState): void;
  getState(): Readonly<RenderControlState & { activeChapter: TopologyMode; renderer: 'webgl' | 'canvas2d' }>;
  destroy(): void;
}
