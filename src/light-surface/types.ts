/**
 * Shared TypeScript v2 Data Contract — Multi-Slit Green's-Function Superposition
 *
 * Unifies:
 *  - scripts/bake-light-surface.ts  (Adjoint SS-BPM multi-slit compiler & Green's basis baker)
 *  - src/light-surface/compose.ts   (Exact CPU/GPU linear superposition, Poynting ψ, κ, ΔI)
 *  - src/light-surface/engine-*.ts  (3D WebGL/GLSL & Canvas2D renderers, zero-faking observables)
 *  - src/light-surface/hud.ts       (Concrete Image/Audio/LLM inputs, slit chips, phasor walk)
 *  - HyperFrames 1080p v2 video driver
 *
 * Exact Binary Layouts:
 *  1) `scenario-<i>.green.f16` (786,432 bytes for NX=192, NZ=128):
 *     Little-endian Uint16Array storing IEEE 754 binary16 values, 4 layers of (NZ * NX * 4):
 *       layer l = m >> 1  (l in 0..3, covering slits m = 0..7)
 *       channel c = 2 * (m & 1) + (0 for Re(G_m), 1 for Im(G_m))
 *       index = 4 * (nx * (nz * l + iz) + ix) + c
 *     Uploadable directly to WebGL2 `THREE.DataArrayTexture(u16, nx, nz, 4)` (RGBA16F)
 *     or decoded to Float32Array on CPU for exact Poynting ψ, v, κ composition.
 *
 *  2) `scenario-<i>.dn.u16` (49,152 bytes for NX=192, NZ=128):
 *     Little-endian Uint16Array of length (nx * nz), row-major [iz * nx + ix]:
 *       Δn(x,z) mapped linearly from [dnMin, dnMax] -> [0, 65535].
 */

export interface PhysicsSpec {
  readonly pde: string;
  readonly material: string;
  readonly wavelengthNm: number;
  /** Index used in the paraxial PDE: the TM₀ slab-mode effective index (= effectiveIndexNeff) */
  readonly baseIndexN0: number;
  /** TM₀ slab-mode effective index from the slab-mode solver */
  readonly effectiveIndexNeff: number;
  /** TM₀ slab-mode group index (sets the optical transit time) */
  readonly groupIndexNg: number;
  /** Bulk extraordinary index of the film material (reference only) */
  readonly bulkIndexNe: number;
  readonly pockelsR33PmV: number;
  /** Programmed region length (z) */
  readonly slabLengthMm: number;
  /** Simulated transverse window (x) */
  readonly slabWidthMm: number;
  readonly slabThicknessNm: number;
  readonly cladding: string;
  /** Peak-to-peak programmable Δn cap used by the optimizer */
  readonly maxDeltaNpp: number;
  /** Programming-pixel pitch in x (µm) */
  readonly ctrlPixelPitchUm: number;
  /** Electrostatic fringing blur applied to each pixel (µm FWHM) */
  readonly ctrlFringingFwhmUm: number;
  /** Pitch of the smooth control rows in z (µm) */
  readonly ctrlZPitchUm: number;
  readonly staticFeatures: string;
  /** n_g · L / c over the programmed length (ps) */
  readonly opticalLatencyPs: number;
  /** Where each device parameter comes from, and whether it is demonstrated, derived or a projection */
  readonly parameterSources: readonly {
    readonly name: string;
    readonly value: string;
    readonly status: 'demonstrated' | 'derived' | 'projection';
    readonly source: string;
  }[];
  readonly nx: number;
  readonly nz: number;
  readonly dzNormalized: number;
  readonly kDiff: number;
  readonly k0: number;
  readonly modeSigma: number;
  readonly channelX: readonly number[];
  /** Power quantum per Poynting flux tube: Δψ = σ√π / 6 */
  readonly deltaPsi: number;
}

export interface ImageModalityData {
  readonly kind: 'image';
  readonly title: string;
  readonly subtitle: string;
  /** All 8 class glyphs (each is 8 strings of length 8 with '#' = lit, '.' = dark) */
  readonly glyphs: readonly (readonly string[])[];
  /** Fixed 8x8 binary phase mask K[row][col] in {-1, +1} mapping row -> signed slit amplitude */
  readonly phaseMask: readonly (readonly number[])[];
  /** Default active glyph index (4 = digit glyph "4") */
  readonly defaultPresetIndex: number;
  /** Preset labels ('0'..'7') */
  readonly presetLabels: readonly string[];
  /** Normalized signed input vectors x̂ for each of the 8 clickable glyphs */
  readonly presetInputs: readonly (readonly number[])[];
}

export interface AudioModalityData {
  readonly kind: 'audio';
  readonly title: string;
  readonly subtitle: string;
  readonly sampleRateHz: number;
  /** Preset labels (e.g. 'A2 110Hz'..'770Hz') */
  readonly presetLabels: readonly string[];
  readonly defaultPresetIndex: number;
  /** 64-sample waveform s[0..63] for each clickable harmonic tone preset */
  readonly presetWaveforms: readonly (readonly number[])[];
  /** Normalized signed 8-frame mean input vectors x̂ for each clickable tone preset */
  readonly presetInputs: readonly (readonly number[])[];
}

export interface LlmModalityData {
  readonly kind: 'llm';
  readonly title: string;
  readonly subtitle: string;
  readonly promptPrefix: string;
  readonly promptBlank: string;
  readonly presetLabels: readonly string[];
  readonly defaultPresetIndex: number;
  readonly featureNames: readonly string[];
  /** Normalized signed 8-dim semantic feature vectors x̂ for each prompt preset */
  readonly presetInputs: readonly (readonly number[])[];
}

export type InputModalityData = ImageModalityData | AudioModalityData | LlmModalityData;

export interface ScenarioMetadata {
  readonly id: 'image-digit' | 'audio-pitch' | 'llm-token';
  readonly index: number;
  readonly name: string;
  readonly shortName: string;
  readonly categoryTag: string;
  readonly layerTag: string;
  readonly description: string;

  /** Binary Green's-function basis file (IEEE Float16, 4 layers RGBA) */
  readonly greenFile: string;
  readonly greenByteLength: number;
  /** Binary Δn(x,z) refractive-index plane (Uint16) */
  readonly deltaNFile: string;
  readonly deltaNByteLength: number;

  /** Concrete real-world input modality data (8x8 digit / 64-sample audio / LLM prompt) */
  readonly modality: InputModalityData;

  /** Default normalized signed input vector x̂ (length 8, ‖x̂‖ = 1) */
  readonly inputVector: readonly number[];
  readonly inputLabels: readonly string[];

  /** Target 8x8 signed linear operator W[outIdx][inIdx] (orthonormal / Hadamard / DCT-II) */
  readonly weightMatrix: readonly (readonly number[])[];

  /**
   * Exact complex optical transfer matrix M[j][m] = Δx · Σ_i ĝ_j(x_i) · G_m(x_i, L)
   * Enables microsecond exact detector readout & phasor walk for ANY slit subset α and input x:
   *   A_j = Σ_m α_m x̂_m M[j][m],   P_coh[j] = |A_j|²,   P_inc[j] = Σ_m |α_m x̂_m M[j][m]|²
   */
  readonly opticalMatrixRe: readonly (readonly number[])[];
  readonly opticalMatrixIm: readonly (readonly number[])[];

  /** Blank-slab (γ = 0) complex transfer matrix M0[j][m] for instant Blank vs Compiled comparison */
  readonly blankMatrixRe: readonly (readonly number[])[];
  readonly blankMatrixIm: readonly (readonly number[])[];

  /** Reference full-input target |W x̂|² and optical |M x̂|² */
  readonly targetPowers: readonly number[];
  readonly opticalPowers: readonly number[];
  readonly outputLabels: readonly string[];
  readonly topOutputIndex: number;

  /** Progressive 1→8 slit superposition ladder P_target(k) / P_target(8) (length 8) */
  readonly opticalLadder: readonly number[];
  readonly referenceLadder: readonly number[];

  /** Fixed scenario normalization constants (never per-frame normalized so k² buildup stays true!) */
  readonly refs: {
    /** Peak intensity |E|² of full N=8 compiled field */
    readonly iRef: number;
    /** Winning detector power P_win at N=8, γ=1 */
    readonly pRef: number;
    /** Peak |Δn| for normalized display */
    readonly dnAbsMax: number;
    readonly dnMin: number;
    readonly dnMax: number;
  };

  /** Verified physical & mathematical metrics measured at bake time */
  readonly metrics: {
    readonly operatorFidelity: number;
    readonly randomCosineMean: number;
    readonly randomCosineMin: number;
    readonly energyConservation: number;
    readonly targetPowerShare: number;
    readonly coherentGainRatio: number;
    readonly singleSlitPerplexity: number;
    readonly peakDeltaN: number;
    readonly opticalLatencyPs: number;
    readonly classAccuracy8of8: number;
    /** Number of the 8 class prototypes whose brightest output is the correct one */
    readonly classCorrect: number;
    /** Fraction of the default input's power that reaches the 8 output modes */
    readonly modeThroughput: number;
    /** −10 log10(P_target / P_in) for the default input (no material/facet loss included) */
    readonly targetInsertionLossDb: number;
    /** Mean over single-beam inputs of the power reaching the 8 output modes */
    readonly meanModeTransmission: number;
    /** Worst over the 8 class prototypes of 10 log10(max wrong output / correct output) */
    readonly worstCrosstalkDb: number;
    /** Smallest correct-output power share over the 8 class prototypes */
    readonly minPrototypeShare: number;
    /** Peak-to-peak programmed Δn actually used */
    readonly deltaNPeakToPeak: number;
  };
}

export interface BakedWavefieldManifest {
  readonly version: 2;
  readonly generatedAt: string;
  readonly physics: PhysicsSpec;
  readonly scenarios: readonly ScenarioMetadata[];
}

/** Loaded per-scenario basis arrays (compiled γ=1 from disk + blank γ=0 computed analytically) */
export interface LoadedScenarioBasis {
  readonly meta: ScenarioMetadata;
  readonly nx: number;
  readonly nz: number;
  /** Float32 decoded compiled basis G_m: 8 slits × (nz * nx), separate Re and Im for cache-friendly CPU math */
  readonly greenRe: readonly Float32Array[];
  readonly greenIm: readonly Float32Array[];
  /** Raw Float16 packed Uint16Array (4 * nz * nx * 4) for optional direct WebGL2 DataArrayTexture upload */
  readonly greenHalfRaw: Uint16Array;
  /** Physical Δn(x,z) normalized to [-1, +1] by refs.dnAbsMax */
  readonly deltaNNorm: Float32Array;
}

/** Exact composed field for any (slitAlpha, inputVector, weightGamma) — zero faking */
export interface ComposedWavefield {
  readonly nx: number;
  readonly nz: number;
  /** Float32 RGBA texture payload: (Re E, Im E, I_inc, S) */
  readonly t0Rgba: Float32Array;
  /** Float32 RGBA texture payload: (ψ/Δψ, v = Jx/I, κ = -∂x v, γ·Δn_norm) */
  readonly t1Rgba: Float32Array;
  /** Exact mode-projected detector coherent powers P_coh[0..7] */
  readonly coherentPowers: Float64Array;
  /** Exact incoherent sum detector powers P_inc[0..7] */
  readonly incoherentPowers: Float64Array;
  /** Exact digital matrix reference |W(α ∘ x̂)|²[0..7] */
  readonly digitalRefPowers: Float64Array;
  /** Softmax probabilities derived from coherentPowers */
  readonly softmaxProbs: Float64Array;
  /** Exact complex phasor terms [detector j][slit m] = α_m x̂_m M_jm for tip-to-tail phasor walk */
  readonly phasorsRe: readonly Float64Array[];
  readonly phasorsIm: readonly Float64Array[];
  readonly activeSlitCount: number;
  readonly winnerIndex: number;
  readonly cancelledIndex: number;
  /** Coherent gain at winner: Γ_win = P_coh[win] / max(P_inc[win], eps) */
  readonly winnerCoherentGain: number;
  /** Exact relocated-light interference metric at exit: M(L) = ∫|ΔI|dx / ∫I_inc dx */
  readonly relocatedFractionM: number;
  /** Cosine similarity between coherentPowers and digitalRefPowers */
  readonly cosineVsDigital: number;
  /** Poynting stream-function interval [ψ_lo, ψ_hi] catching rays entering winning detector */
  readonly winnerCatchmentPsi: readonly [number, number];
}

export type StageIndex = 0 | 1 | 2 | 3 | 4 | 5;
export type RampOrder = 'lr' | 'center';

export interface RenderControlState {
  /** Continuous 6-stage scroll/tour progress in [0, 5] */
  stageProgress: number;
  /** Active scenario index: 0 = Image, 1 = Audio, 2 = LLM */
  scenarioIndex: number;
  /** Active concrete input preset within scenario (e.g. digit 0..7 or harmonic tone 0..7) */
  inputPresetIndex: number;
  /** Per-slit activation amplitudes α_m in [0, 1] (length 8) */
  slitAlpha: [number, number, number, number, number, number, number, number];
  /** Weight compilation drive strength γ in [0, 1] (0 = blank slab, 1 = compiled Δn) */
  weightGamma: number;
  /** Hold-to-compare incoherent blend in [0, 1] (0 = exact coherent |ΣE_m|², 1 = incoherent Σ|E_m|²) */
  incoherentCompare: number;
  /** Slit ramp activation order */
  rampOrder: RampOrder;
  /** Animated laser metrology scan plane position along z in [0, 1] */
  scanZ: number;
  /** Optical carrier phase in radians */
  opticalPhase: number;
  /** Camera orbit yaw offset in radians */
  orbitYawOffset?: number;
  /** Camera orbit pitch offset in radians */
  orbitPitchOffset?: number;
}

export interface LightSurfaceController {
  setStage(index: StageIndex, immediate?: boolean): void;
  setStageProgress(progress: number): void;
  setScenario(index: number): void;
  setInputPreset(presetIndex: number): void;
  setSlitAlpha(alpha: readonly number[]): void;
  setWeightGamma(gamma: number): void;
  setIncoherentCompare(mix: number): void;
  setAutoTour(enabled: boolean): void;
  /** Deterministic single-frame render API (for HyperFrames 1080p video & automated tests) */
  renderDeterministic(
    state: RenderControlState,
    cameraOverride?: {
      readonly eye: readonly [number, number, number];
      readonly target: readonly [number, number, number];
      readonly fov: number;
    },
  ): void;
  getState(): Readonly<RenderControlState & { activeStage: StageIndex; renderer: 'webgl' | 'canvas2d' }>;
  destroy(): void;
}
