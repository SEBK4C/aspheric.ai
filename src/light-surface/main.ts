import type {
  BakedWavefieldManifest,
  ComposedWavefield,
  LightSurfaceController,
  LoadedScenarioBasis,
  PhysicsSpec,
  RenderControlState,
  ScenarioMetadata,
  StageIndex,
} from './types';
import {
  CHAPTERS,
  MAX_STAGE_PROGRESS,
  STAGES,
  activeStageFromProgress,
  clamp,
  computeStageChoreography,
  slitAlphaFromRamp,
  smoothstep,
  type SlitAlphaTuple,
} from './chapters';
import {
  computeBlankSlabBasis,
  loadLightSurfaceManifest as loadManifest,
  loadScenarioBasis,
} from './loader';
import { composeWavefield, createComposeScratch } from './compose';
import {
  WebGLLightSurfaceEngine,
  type CameraPose,
  type LightSurfaceRenderer,
} from './engine-webgl';
import { Fallback2DLightSurfaceEngine } from './engine-fallback2d';
import { LightSurfaceHUD } from './hud';

export { CHAPTERS, STAGES } from './chapters';

export type LightSurfaceEngine = LightSurfaceRenderer;

export interface MountOptions {
  readonly bakedBasePath?: string;
  readonly preferCanvas2D?: boolean;
  readonly autoTour?: boolean;
  readonly ambientCleanMode?: boolean;
}

export interface StandaloneOptions {
  readonly bakedBasePath?: string;
  readonly preferCanvas2D?: boolean;
  readonly ambientCleanMode?: boolean;
}

declare global {
  interface Window {
    __ASPHERIC_CONTROLLER__?: LightSurfaceController;
    __ASPHERIC_MANUAL_MOUNT__?: boolean;
    AsphericLightSurface?: LightSurfaceController & {
      mountLightSurface: typeof mountLightSurface;
      createStandaloneEngine: typeof createStandaloneEngine;
      CHAPTERS: typeof CHAPTERS;
      STAGES: typeof STAGES;
    };
  }
}

interface ScalarTween {
  active: boolean;
  from: number;
  to: number;
  elapsed: number;
  duration: number;
}

function makeSlitTuple(src?: readonly number[]): SlitAlphaTuple {
  return [
    clamp(src?.[0] ?? 0, 0, 1),
    clamp(src?.[1] ?? 0, 0, 1),
    clamp(src?.[2] ?? 0, 0, 1),
    clamp(src?.[3] ?? 0, 0, 1),
    clamp(src?.[4] ?? 0, 0, 1),
    clamp(src?.[5] ?? 0, 0, 1),
    clamp(src?.[6] ?? 0, 0, 1),
    clamp(src?.[7] ?? 0, 0, 1),
  ];
}

function getPresetInputVector(meta: ScenarioMetadata, presetIndex: number): readonly number[] {
  const presets = meta.modality.presetInputs;
  if (presets.length === 0) return meta.inputVector;
  const idx = clamp(Math.round(presetIndex), 0, presets.length - 1);
  return presets[idx] ?? meta.inputVector;
}

function sumSlitAlpha(alpha: readonly number[]): number {
  let s = 0;
  for (let i = 0; i < 8; i++) {
    s += clamp(alpha[i] ?? 0, 0, 1);
  }
  return s;
}

/**
 * Staircase curve over t in [0, 1] mapping cleanly from 1 slit -> 8 slits
 * with gentle micro-dwells near each integer step so the superlinear pillar
 * climb (~2% -> 12% -> 27% -> 48% -> 100%) reads unmistakably.
 */
function evaluateStaircaseRamp(t: number): number {
  const u = clamp(t, 0, 1) * 7; // 7 transitions: 1->2..7->8
  const step = Math.floor(u);
  const frac = u - step;
  const eased = smoothstep(0.18, 0.88, frac);
  return clamp(1 + step + eased, 1, 8);
}

function createEngine(
  canvas: HTMLCanvasElement,
  physics: PhysicsSpec,
  preferCanvas2D = false,
): { engine: LightSurfaceEngine; kind: 'webgl' | 'canvas2d' } {
  if (!preferCanvas2D) {
    try {
      const engine = new WebGLLightSurfaceEngine(canvas, physics);
      return { engine, kind: 'webgl' };
    } catch (err) {
      console.warn(
        '[AsphericLightSurface] WebGL unavailable, falling back to Canvas2D:',
        err instanceof Error ? err.message : String(err),
      );
    }
  }
  const engine = new Fallback2DLightSurfaceEngine(canvas, physics);
  return { engine, kind: 'canvas2d' };
}

function defaultState(): RenderControlState {
  const initChoreo = computeStageChoreography(0);
  return {
    stageProgress: 0,
    scenarioIndex: 0,
    inputPresetIndex: 4,
    slitAlpha: makeSlitTuple(initChoreo.slitAlpha),
    weightGamma: initChoreo.weightGamma,
    incoherentCompare: 0,
    rampOrder: 'lr',
    scanZ: 0.28,
    opticalPhase: 0.4,
    orbitYawOffset: 0,
    orbitPitchOffset: 0,
  };
}

let activeController: LightSurfaceController | null = null;

/**
 * Standalone headless/canvas-only engine for HyperFrames 1080p deterministic rendering
 * or custom embeds without the full scrollytelling DOM chrome.
 */
export async function createStandaloneEngine(
  canvas: HTMLCanvasElement,
  options: StandaloneOptions = {},
): Promise<LightSurfaceController> {
  const basePath = options.bakedBasePath;
  const manifest: BakedWavefieldManifest = await loadManifest(basePath);
  const blankBasis = computeBlankSlabBasis(manifest.physics);
  const composeScratch = createComposeScratch(manifest.physics.nx, manifest.physics.nz);

  // Preload all scenarios so deterministic single-frame renders are 100% synchronous
  const basisCache = new Map<number, LoadedScenarioBasis>();
  await Promise.all(
    manifest.scenarios.map(async (_sc: ScenarioMetadata, idx: number) => {
      const basis: LoadedScenarioBasis = await loadScenarioBasis(manifest, idx, basePath);
      basisCache.set(idx, basis);
    }),
  );

  const { engine, kind: rendererKind } = createEngine(
    canvas,
    manifest.physics,
    options.preferCanvas2D,
  );
  if (options.ambientCleanMode) {
    engine.setAmbientCleanMode?.(true);
  }

  const firstMeta = manifest.scenarios[0];
  if (!firstMeta) {
    throw new Error('Light Surface manifest contains no scenarios');
  }
  const state: RenderControlState = {
    ...defaultState(),
    inputPresetIndex: firstMeta.modality.defaultPresetIndex,
  };

  let lastComposed: ComposedWavefield | null = null;
  let lastComposeKey = '';

  const renderNow = (cameraOverride?: CameraPose): void => {
    const n = manifest.scenarios.length;
    if (n === 0) return;
    const scIdx = ((state.scenarioIndex % n) + n) % n;
    const meta = manifest.scenarios[scIdx];
    const basis = basisCache.get(scIdx);
    if (!basis) return;

    const inputVec = getPresetInputVector(meta, state.inputPresetIndex);
    const key = [
      scIdx,
      state.inputPresetIndex,
      Math.round(state.weightGamma * 1000),
      ...state.slitAlpha.map((a) => Math.round(a * 1000)),
    ].join('|');

    if (key !== lastComposeKey || !lastComposed) {
      lastComposeKey = key;
      lastComposed = composeWavefield(
        basis,
        blankBasis,
        manifest.physics,
        meta,
        inputVec,
        state.slitAlpha,
        state.weightGamma,
        composeScratch,
      );
      engine.updateComposed(lastComposed, meta, inputVec, manifest.physics);
    }

    engine.resize();
    engine.render(state, cameraOverride);
  };

  renderNow();

  const controller: LightSurfaceController = {
    setStage(index: StageIndex): void {
      state.stageProgress = clamp(index, 0, MAX_STAGE_PROGRESS);
      const ch = computeStageChoreography(state.stageProgress);
      state.slitAlpha = makeSlitTuple(ch.slitAlpha);
      state.weightGamma = ch.weightGamma;
      renderNow();
    },
    setStageProgress(progress: number): void {
      state.stageProgress = clamp(progress, 0, MAX_STAGE_PROGRESS);
      const ch = computeStageChoreography(state.stageProgress);
      state.slitAlpha = makeSlitTuple(ch.slitAlpha);
      state.weightGamma = ch.weightGamma;
      renderNow();
    },
    setScenario(index: number): void {
      const n = manifest.scenarios.length;
      state.scenarioIndex = ((index % n) + n) % n;
      state.inputPresetIndex =
        manifest.scenarios[state.scenarioIndex]?.modality.defaultPresetIndex ?? 0;
      renderNow();
    },
    setInputPreset(presetIndex: number): void {
      const meta = manifest.scenarios[state.scenarioIndex];
      const maxP = Math.max(0, (meta?.modality.presetInputs.length ?? 1) - 1);
      state.inputPresetIndex = clamp(Math.round(presetIndex), 0, maxP);
      renderNow();
    },
    setSlitAlpha(alpha: readonly number[]): void {
      state.slitAlpha = makeSlitTuple(alpha);
      renderNow();
    },
    setWeightGamma(gamma: number): void {
      state.weightGamma = clamp(gamma, 0, 1);
      renderNow();
    },
    setIncoherentCompare(mix: number): void {
      state.incoherentCompare = clamp(mix, 0, 1);
      renderNow();
    },
    setAutoTour(): void {
      // Standalone engine is externally driven
    },
    renderDeterministic(next: RenderControlState, cameraOverride?: CameraPose): void {
      const n = manifest.scenarios.length;
      state.stageProgress = clamp(next.stageProgress, 0, MAX_STAGE_PROGRESS);
      state.scenarioIndex = ((next.scenarioIndex % n) + n) % n;
      const meta = manifest.scenarios[state.scenarioIndex];
      const maxP = Math.max(0, (meta?.modality.presetInputs.length ?? 1) - 1);
      state.inputPresetIndex = clamp(Math.round(next.inputPresetIndex), 0, maxP);
      state.slitAlpha = makeSlitTuple(next.slitAlpha);
      state.weightGamma = clamp(next.weightGamma, 0, 1);
      state.incoherentCompare = clamp(next.incoherentCompare, 0, 1);
      state.rampOrder = next.rampOrder === 'center' ? 'center' : 'lr';
      state.scanZ = clamp(next.scanZ, 0, 1);
      state.opticalPhase = next.opticalPhase;
      state.orbitYawOffset = next.orbitYawOffset ?? 0;
      state.orbitPitchOffset = next.orbitPitchOffset ?? 0;
      renderNow(cameraOverride);
    },
    getState() {
      return {
        ...state,
        slitAlpha: makeSlitTuple(state.slitAlpha),
        activeStage: activeStageFromProgress(state.stageProgress),
        renderer: rendererKind,
      };
    },
    destroy(): void {
      engine.destroy();
    },
  };

  activeController = controller;
  return controller;
}

/**
 * Mounts the full 6-stage Helion-style Light Surface v2 sticky scrollytelling experience.
 */
export async function mountLightSurface(
  rootOrSelector: HTMLElement | string = '#light-surface-root',
  options: MountOptions = {},
): Promise<LightSurfaceController> {
  const root =
    typeof rootOrSelector === 'string'
      ? (document.querySelector(rootOrSelector) as HTMLElement | null)
      : rootOrSelector;

  if (!root) {
    throw new Error(`Light Surface mount root not found: ${String(rootOrSelector)}`);
  }

  const canvas = root.querySelector('[data-ls="canvas"]') as HTMLCanvasElement | null;
  const hudRail = root.querySelector('[data-ls="hud-rail"]') as HTMLElement | null;
  if (!canvas || !hudRail) {
    throw new Error('Light Surface markup missing [data-ls="canvas"] or [data-ls="hud-rail"]');
  }

  const basePath = options.bakedBasePath;
  const manifest: BakedWavefieldManifest = await loadManifest(basePath);
  const blankBasis = computeBlankSlabBasis(manifest.physics);
  const composeScratch = createComposeScratch(manifest.physics.nx, manifest.physics.nz);

  const basisCache = new Map<number, LoadedScenarioBasis>();
  const basisPromises = new Map<number, Promise<LoadedScenarioBasis>>();

  const ensureScenarioBasis = (idx: number): Promise<LoadedScenarioBasis> => {
    const existing = basisCache.get(idx);
    if (existing) return Promise.resolve(existing);
    const inFlight = basisPromises.get(idx);
    if (inFlight) return inFlight;
    const created: Promise<LoadedScenarioBasis> = loadScenarioBasis(
      manifest,
      idx,
      basePath,
    ).then((basis: LoadedScenarioBasis) => {
      basisCache.set(idx, basis);
      return basis;
    });
    basisPromises.set(idx, created);
    return created;
  };

  // Load ONLY initial scenario 0 immediately for fast startup;
  // Scenarios 1 (Audio) & 2 (LLM) load strictly on demand when their tabs are selected.
  await ensureScenarioBasis(0);

  const { engine, kind: rendererKind } = createEngine(
    canvas,
    manifest.physics,
    options.preferCanvas2D,
  );
  if (options.ambientCleanMode) {
    engine.setAmbientCleanMode?.(true);
  }

  // Locate DOM controls & footer readouts
  const badgeEl = root.querySelector('[data-ls="topology-badge"]') as HTMLElement | null;
  const zScanOverlayEl = root.querySelector('[data-ls="z-scan-overlay"]') as HTMLElement | null;
  const pdeFooterEl = root.querySelector('[data-ls="footer-pde"]') as HTMLElement | null;
  const slitsFooterEl = root.querySelector('[data-ls="footer-slits"]') as HTMLElement | null;
  const gainFooterEl = root.querySelector('[data-ls="footer-gain"]') as HTMLElement | null;
  const relocatedFooterEl = root.querySelector('[data-ls="footer-relocated"]') as HTMLElement | null;
  const fidelityFooterEl = root.querySelector('[data-ls="footer-fidelity"]') as HTMLElement | null;
  const latencyFooterEl = root.querySelector('[data-ls="footer-latency"]') as HTMLElement | null;

  const scenarioBar = root.querySelector('[data-ls="scenario-bar"]') as HTMLElement | null;
  const stageStepBar = root.querySelector('[data-ls="stage-steps"], [data-ls="chapter-steps"]') as HTMLElement | null;
  const autoTourBtn = root.querySelector('[data-ls="auto-tour"]') as HTMLButtonElement | null;
  const videoModeBtn = root.querySelector('[data-ls="video-mode"]') as HTMLButtonElement | null;
  const videoPanelEl = root.querySelector('[data-ls="video-panel"]') as HTMLElement | null;
  const videoBackBtn = root.querySelector('[data-ls="video-back"]') as HTMLButtonElement | null;
  const showcaseVideoEl = root.querySelector('[data-ls="showcase-video"]') as HTMLVideoElement | null;
  const stageBodyEl = root.querySelector('[data-ls="stage-body"]') as HTMLElement | null;
  let videoModeActive = false;
  const narrativeCol = root.querySelector('.ls-narrative-col') as HTMLElement | null;
  const stageCards = Array.from(
    root.querySelectorAll<HTMLElement>('[data-ls-stage], [data-ls-chapter]'),
  );
  const mobileNarrativeEl = root.querySelector(
    '[data-ls="mobile-narrative"]',
  ) as HTMLElement | null;

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const firstMeta = manifest.scenarios[0];
  if (!firstMeta) {
    throw new Error('Light Surface manifest contains no scenarios');
  }
  const state: RenderControlState = {
    ...defaultState(),
    inputPresetIndex: firstMeta.modality.defaultPresetIndex,
  };

  // Smooth interactive state & tweens
  let targetStageProgress = 0;
  let targetOrbitYaw = 0;
  let targetOrbitPitch = 0;
  let autoTour = Boolean(options.autoTour);
  let autoTourClock = 0;
  let deterministicLocked = false;
  let inView = true;
  let destroyed = false;
  let rafId = 0;
  let lastFrameMs = 0;
  let lastActiveStage: StageIndex = 0;
  let manualStageLockUntil = 0;

  // Scroll ownership: manual overrides hold until user scrolls > 0.5 stage away
  let manualOverride = false;
  let overrideStageAnchor = 0;
  let stage6AutoRampArmed = true;
  let userExplicitlySetBlank = false;

  // Progressive 1->8 ramp playback state (6s buildup)
  let rampPlaying = false;
  let rampClock = 0;
  let rampValue = sumSlitAlpha(state.slitAlpha);
  const RAMP_PLAY_DURATION_S = 6.0;

  // Per-slit 280ms smooth tweens
  const targetSlitAlpha: SlitAlphaTuple = makeSlitTuple(state.slitAlpha);
  const slitTweens: ScalarTween[] = Array.from({ length: 8 }, (_, m) => ({
    active: false,
    from: state.slitAlpha[m],
    to: state.slitAlpha[m],
    elapsed: 0,
    duration: 0.28,
  }));

  // Weight gamma smooth tween (320ms)
  let targetWeightGamma = state.weightGamma;
  const gammaTween: ScalarTween = {
    active: false,
    from: state.weightGamma,
    to: state.weightGamma,
    elapsed: 0,
    duration: 0.32,
  };

  // Hold-to-compare incoherent blend target (120ms snap)
  let targetIncoherentCompare = 0;

  // Input preset linear vector tween (200ms — exact PDE solution by linearity!)
  const initialInputVec = getPresetInputVector(firstMeta, state.inputPresetIndex);
  let currentInputVector: number[] = Array.from(initialInputVec);
  let inputFromVector: number[] = Array.from(initialInputVec);
  let inputTargetVector: number[] = Array.from(initialInputVec);
  let inputTweenElapsed = 1;
  const INPUT_TWEEN_DURATION_S = 0.2;

  // Scenario fade-through-darkness transition (NEVER illegal PDE crossfading!)
  let fadePhase: 'idle' | 'fading-out' | 'fading-in' = 'idle';
  let fadeEnvelope = 1;
  let fadeElapsed = 0;
  let pendingScenarioIndex: number | null = null;
  const FADE_OUT_DURATION_S = 0.22;
  const FADE_IN_DURATION_S = 0.28;

  // Cached exact wavefield composition
  let cachedComposed: ComposedWavefield | null = null;
  let cachedComposeKey = '';

  const isDesktopScrolly = (): boolean => window.innerWidth >= 1024;

  function claimManualOverride(): void {
    manualOverride = true;
    overrideStageAnchor = targetStageProgress;
    if (autoTour) {
      setAutoTourInternal(false);
    }
  }

  function tweenSlitTo(m: number, nextVal: number, duration = 0.28): void {
    const clamped = clamp(nextVal, 0, 1);
    targetSlitAlpha[m] = clamped;
    if (reducedMotion || deterministicLocked) {
      state.slitAlpha[m] = clamped;
      slitTweens[m].active = false;
      return;
    }
    slitTweens[m] = {
      active: true,
      from: state.slitAlpha[m],
      to: clamped,
      elapsed: 0,
      duration,
    };
  }

  function tweenGammaTo(nextGamma: number, duration = 0.32): void {
    const clamped = clamp(nextGamma, 0, 1);
    targetWeightGamma = clamped;
    if (reducedMotion || deterministicLocked) {
      state.weightGamma = clamped;
      gammaTween.active = false;
      return;
    }
    gammaTween.active = true;
    gammaTween.from = state.weightGamma;
    gammaTween.to = clamped;
    gammaTween.elapsed = 0;
    gammaTween.duration = duration;
  }

  function applySlitAlphaImmediate(nextAlpha: SlitAlphaTuple): void {
    for (let m = 0; m < 8; m++) {
      state.slitAlpha[m] = nextAlpha[m];
      targetSlitAlpha[m] = nextAlpha[m];
      slitTweens[m].active = false;
    }
    rampValue = sumSlitAlpha(state.slitAlpha);
  }

  function selectInputPresetInternal(presetIndex: number, immediate = false): void {
    const meta = manifest.scenarios[state.scenarioIndex];
    if (!meta) return;
    const maxP = Math.max(0, meta.modality.presetInputs.length - 1);
    const clamped = clamp(Math.round(presetIndex), 0, maxP);
    state.inputPresetIndex = clamped;
    const nextVec = getPresetInputVector(meta, clamped);

    if (immediate || reducedMotion || deterministicLocked) {
      currentInputVector = Array.from(nextVec);
      inputFromVector = Array.from(nextVec);
      inputTargetVector = Array.from(nextVec);
      inputTweenElapsed = INPUT_TWEEN_DURATION_S;
      renderFrameNow();
      return;
    }

    inputFromVector = Array.from(currentInputVector);
    inputTargetVector = Array.from(nextVec);
    inputTweenElapsed = 0;
  }

  function startScenarioDarknessFade(nextIdx: number): void {
    const n = manifest.scenarios.length;
    if (n === 0) return;
    const target = ((nextIdx % n) + n) % n;

    // Kick off basis load immediately if not cached
    void ensureScenarioBasis(target);
    syncScenarioButtons(target);

    if (target === state.scenarioIndex && fadePhase === 'idle') {
      return;
    }

    if (reducedMotion || deterministicLocked) {
      pendingScenarioIndex = null;
      fadePhase = 'idle';
      fadeEnvelope = 1;
      void ensureScenarioBasis(target).then(() => {
        state.scenarioIndex = target;
        const meta = manifest.scenarios[target];
        selectInputPresetInternal(meta?.modality.defaultPresetIndex ?? 0, true);
        renderFrameNow();
      });
      return;
    }

    pendingScenarioIndex = target;
    if (fadePhase !== 'fading-out') {
      fadePhase = 'fading-out';
      fadeElapsed = (1 - fadeEnvelope) * FADE_OUT_DURATION_S;
    }
  }

  function startPlayRamp(userInitiated: boolean): void {
    if (userInitiated) {
      claimManualOverride();
    }
    rampPlaying = true;
    rampClock = 0;
    rampValue = 1;
    // Ensure compiled weights are on so superlinear gain is crystal clear
    tweenGammaTo(1, 0.35);
    applySlitAlphaImmediate(slitAlphaFromRamp(1, state.rampOrder));
    if (reducedMotion) {
      rampPlaying = false;
      rampValue = 8;
      applySlitAlphaImmediate(slitAlphaFromRamp(8, state.rampOrder));
      state.weightGamma = 1;
      renderFrameNow();
    }
  }

  function stopPlayRamp(): void {
    rampPlaying = false;
  }

  // Build HUD with interactive callbacks
  const hud = new LightSurfaceHUD(
    {
      railContainer: hudRail,
      badgeEl,
      zScanOverlayEl,
      pdeFooterEl,
      slitsFooterEl,
      gainFooterEl,
      relocatedFooterEl,
      fidelityFooterEl,
      latencyFooterEl,
    },
    manifest.physics,
    {
      onSelectInputPreset(presetIndex: number): void {
        deterministicLocked = false;
        // When a visitor clicks a digit / audio note / LLM prompt while still in
        // Stage 0/1 blank-slab mode, automatically engage compiled weights + slits
        // so the Light Surface actually classifies the input they selected.
        if (!userExplicitlySetBlank && targetWeightGamma < 0.5) {
          claimManualOverride();
          state.weightGamma = 1;
          targetWeightGamma = 1;
          gammaTween.active = false;
          if (sumSlitAlpha(targetSlitAlpha) < 1.5) {
            applySlitAlphaImmediate([1, 1, 1, 1, 1, 1, 1, 1]);
          }
        }
        selectInputPresetInternal(presetIndex, true);
      },
      onToggleSlit(slitIndex: number): void {
        deterministicLocked = false;
        stopPlayRamp();
        claimManualOverride();
        const nextVal = targetSlitAlpha[slitIndex] > 0.5 ? 0 : 1;
        tweenSlitTo(slitIndex, nextVal, 0.28);
        rampValue = sumSlitAlpha(targetSlitAlpha);
        if (reducedMotion) renderFrameNow();
      },
      onSoloSlit(slitIndex: number): void {
        deterministicLocked = false;
        stopPlayRamp();
        claimManualOverride();
        for (let m = 0; m < 8; m++) {
          tweenSlitTo(m, m === slitIndex ? 1 : 0, 0.28);
        }
        rampValue = 1;
        if (reducedMotion) renderFrameNow();
      },
      onRampChange(nextRamp: number): void {
        deterministicLocked = false;
        stopPlayRamp();
        claimManualOverride();
        rampValue = clamp(nextRamp, 0, 8);
        applySlitAlphaImmediate(slitAlphaFromRamp(rampValue, state.rampOrder));
        renderFrameNow();
      },
      onTogglePlayRamp(): void {
        deterministicLocked = false;
        if (rampPlaying) {
          stopPlayRamp();
        } else {
          startPlayRamp(true);
        }
      },
      onToggleRampOrder(): void {
        deterministicLocked = false;
        state.rampOrder = state.rampOrder === 'lr' ? 'center' : 'lr';
        if (manualOverride || rampPlaying) {
          applySlitAlphaImmediate(slitAlphaFromRamp(rampValue, state.rampOrder));
        }
        renderFrameNow();
      },
      onToggleWeightGamma(): void {
        deterministicLocked = false;
        claimManualOverride();
        const nextGamma = targetWeightGamma >= 0.5 ? 0 : 1;
        userExplicitlySetBlank = nextGamma < 0.5;
        tweenGammaTo(nextGamma, 0.32);
        if (reducedMotion) renderFrameNow();
      },
      onIncoherentHoldChange(held: boolean): void {
        deterministicLocked = false;
        targetIncoherentCompare = held ? 1 : 0;
        if (reducedMotion) {
          state.incoherentCompare = targetIncoherentCompare;
          renderFrameNow();
        }
      },
    },
  );

  // Build Scenario Radiogroup (Image · Audio · LLM)
  const scenarioButtons: HTMLButtonElement[] = [];
  if (scenarioBar) {
    scenarioBar.setAttribute('role', 'radiogroup');
    scenarioBar.innerHTML = '';
    manifest.scenarios.forEach((sc, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `ls-pill-btn${idx === 0 ? ' is-active' : ''}`;
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', idx === 0 ? 'true' : 'false');
      btn.dataset.scenario = String(idx);
      btn.textContent = sc.shortName;
      scenarioBar.appendChild(btn);
      scenarioButtons.push(btn);
    });
  }

  // Build 6 Stage Step Buttons (01..06)
  const stageButtons: HTMLButtonElement[] = [];
  if (stageStepBar) {
    stageStepBar.innerHTML = '';
    CHAPTERS.forEach((ch, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `ls-step-btn${idx === 0 ? ' is-active' : ''}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
      btn.setAttribute('title', `${ch.code} · ${ch.title}`);
      btn.dataset.stage = String(idx);
      btn.textContent = ch.code;
      stageStepBar.appendChild(btn);
      stageButtons.push(btn);
    });
  }

  function updateMobileNarrative(stIdx: StageIndex): void {
    if (!mobileNarrativeEl) return;
    const ch = CHAPTERS[stIdx];
    mobileNarrativeEl.innerHTML = `
      <div class="ls-card-tag">${ch.tag}</div>
      <h3 class="ls-card-title">${ch.title}</h3>
      <p class="ls-card-lead">${ch.lead}</p>
      <p class="ls-card-body">${ch.body}</p>
      <div class="ls-card-formula">
        <span>${ch.formulaLabel}</span>
        <code>${ch.formulaValue}</code>
      </div>
    `;
  }

  let lastAutoTourScrolledStage = -1;
  const narrativeScrollTween: ScalarTween = {
    active: false,
    from: 0,
    to: 0,
    elapsed: 0,
    duration: 0.28,
  };

  function scrollStageCardIntoView(stageIdx: StageIndex): void {
    if (!isDesktopScrolly() || !narrativeCol) return;
    const card = stageCards.find(
      (c) => Number(c.dataset.lsStage ?? c.dataset.lsChapter) === stageIdx,
    );
    if (!card) return;
    const baseOffset = stageCards[0]?.offsetTop ?? 0;
    const targetTop = Math.max(0, card.offsetTop - baseOffset);
    manualStageLockUntil = performance.now() + 650;
    if (reducedMotion) {
      narrativeScrollTween.active = false;
      narrativeCol.scrollTop = targetTop;
      return;
    }
    narrativeScrollTween.active = true;
    narrativeScrollTween.from = narrativeCol.scrollTop;
    narrativeScrollTween.to = targetTop;
    narrativeScrollTween.elapsed = 0;
    narrativeScrollTween.duration = 0.28;
  }

  function syncStageUI(progress: number, force = false): void {
    const active = activeStageFromProgress(progress);
    if (!force && active === lastActiveStage) return;
    lastActiveStage = active;

    stageCards.forEach((card) => {
      const rawIdx = card.dataset.lsStage ?? card.dataset.lsChapter;
      const idx = Number(rawIdx);
      card.classList.toggle('is-active', idx === active);
    });
    stageButtons.forEach((btn, idx) => {
      const on = idx === active;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    updateMobileNarrative(active);
  }

  function syncScenarioButtons(activeIdx: number): void {
    scenarioButtons.forEach((btn, idx) => {
      const on = idx === activeIdx;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-checked', on ? 'true' : 'false');
    });
  }

  function setAutoTourInternal(enabled: boolean): void {
    autoTour = enabled;
    root?.classList.toggle('is-auto-tour', enabled);
    if (autoTourBtn) {
      autoTourBtn.classList.toggle('is-active', enabled);
      autoTourBtn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
      autoTourBtn.textContent = enabled ? 'Tour: On' : 'Auto-Tour';
    }
    if (enabled) {
      manualOverride = false;
      userExplicitlySetBlank = false;
      stopPlayRamp();
      const startIdx = activeStageFromProgress(state.stageProgress);
      autoTourClock = startIdx * 6.6;
      lastAutoTourScrolledStage = startIdx;
      scrollStageCardIntoView(startIdx);
    } else {
      lastAutoTourScrolledStage = -1;
    }
  }

  function setStageInternal(index: StageIndex, immediate = false, scrollCard = false): void {
    const clamped = clamp(index, 0, MAX_STAGE_PROGRESS) as StageIndex;
    setAutoTourInternal(false);
    manualOverride = false;
    stopPlayRamp();
    targetStageProgress = clamped;

    if (clamped < 5) {
      stage6AutoRampArmed = true;
    }

    if (immediate || reducedMotion) {
      state.stageProgress = clamped;
      const choreo = computeStageChoreography(clamped);
      applySlitAlphaImmediate(choreo.slitAlpha);
      state.weightGamma = choreo.weightGamma;
      targetWeightGamma = choreo.weightGamma;
      gammaTween.active = false;
    }

    if (scrollCard && isDesktopScrolly()) {
      scrollStageCardIntoView(clamped);
    }

    syncStageUI(clamped);
    if (immediate || reducedMotion) {
      renderFrameNow();
    }
  }

  // Wire header controls & narrative cards
  scenarioButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      deterministicLocked = false;
      startScenarioDarknessFade(idx);
    });
  });

  stageButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      deterministicLocked = false;
      setStageInternal(idx as StageIndex, false, true);
    });
  });

  stageCards.forEach((card) => {
    const onActivate = (): void => {
      deterministicLocked = false;
      const idx = Number(card.dataset.lsStage ?? card.dataset.lsChapter) as StageIndex;
      setStageInternal(idx, false, true);
    };
    card.addEventListener('click', onActivate);
    card.addEventListener('keydown', (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onActivate();
      }
    });
  });

  if (autoTourBtn) {
    autoTourBtn.addEventListener('click', () => {
      deterministicLocked = false;
      if (videoModeActive) setVideoMode(false);
      setAutoTourInternal(!autoTour);
    });
  }

  function setVideoMode(enabled: boolean): void {
    videoModeActive = enabled;
    if (videoPanelEl) videoPanelEl.hidden = !enabled;
    if (stageBodyEl) stageBodyEl.hidden = enabled;
    if (videoModeBtn) {
      videoModeBtn.classList.toggle('is-active', enabled);
      videoModeBtn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
      videoModeBtn.textContent = enabled ? 'Live 3D' : '1080p Video';
    }
    if (enabled) {
      setAutoTourInternal(false);
      if (showcaseVideoEl) {
        void showcaseVideoEl.play().catch(() => {});
      }
    } else {
      if (showcaseVideoEl) {
        showcaseVideoEl.pause();
      }
      engine.resize();
      renderFrameNow();
    }
  }

  if (videoModeBtn) {
    videoModeBtn.addEventListener('click', () => {
      deterministicLocked = false;
      setVideoMode(!videoModeActive);
    });
  }
  if (videoBackBtn) {
    videoBackBtn.addEventListener('click', () => setVideoMode(false));
  }

  // Keyboard shortcuts 1–8 (toggle slit; Shift+1–8 solos slit) when section is visible
  const onKeyDown = (e: KeyboardEvent): void => {
    if (!inView || deterministicLocked) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const target = e.target as HTMLElement | null;
    if (
      target &&
      (target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.isContentEditable)
    ) {
      return;
    }

    let slitIdx = -1;
    if (e.code.startsWith('Digit') && e.code.length === 6) {
      const n = Number(e.code.charAt(5));
      if (n >= 1 && n <= 8) slitIdx = n - 1;
    } else if (e.key >= '1' && e.key <= '8') {
      slitIdx = Number(e.key) - 1;
    }

    if (slitIdx >= 0 && slitIdx < 8) {
      e.preventDefault();
      stopPlayRamp();
      claimManualOverride();
      if (e.shiftKey) {
        for (let m = 0; m < 8; m++) {
          tweenSlitTo(m, m === slitIdx ? 1 : 0, 0.28);
        }
        rampValue = 1;
      } else {
        const nextVal = targetSlitAlpha[slitIdx] > 0.5 ? 0 : 1;
        tweenSlitTo(slitIdx, nextVal, 0.28);
        rampValue = sumSlitAlpha(targetSlitAlpha);
      }
      if (reducedMotion) renderFrameNow();
    }
  };
  window.addEventListener('keydown', onKeyDown);

  // Pointer drag-to-orbit on 3D canvas
  const viewportEl = canvas.parentElement as HTMLElement | null;
  const hoverTooltipEl = root.querySelector('[data-ls="hover-tooltip"]') as HTMLElement | null;
  let dragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragBaseYaw = 0;
  let dragBasePitch = 0;

  const hideHoverTooltip = (): void => {
    if (hoverTooltipEl) {
      hoverTooltipEl.hidden = true;
    }
    engine.setHoveredTarget?.(null, -1);
    canvas.style.cursor = dragging ? 'grabbing' : 'grab';
  };

  const onPointerDown = (e: PointerEvent): void => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    dragging = true;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    dragBaseYaw = targetOrbitYaw;
    dragBasePitch = targetOrbitPitch;
    hideHoverTooltip();
    canvas.classList.add('is-dragging');
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic capture failures
    }
  };

  const onPointerMove = (e: PointerEvent): void => {
    if (dragging) {
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      targetOrbitYaw = clamp(dragBaseYaw - dx * 0.0042, -0.58, 0.58);
      targetOrbitPitch = clamp(dragBasePitch + dy * 0.0028, -0.26, 0.34);
      if (reducedMotion) {
        state.orbitYawOffset = targetOrbitYaw;
        state.orbitPitchOffset = targetOrbitPitch;
        renderFrameNow();
      }
      return;
    }

    // Hover raycast for interactive 3D output sensor & input slit descriptions
    if (e.pointerType !== 'mouse' || !hoverTooltipEl || !viewportEl) return;
    const hit = engine.pickHoverTarget?.(e.clientX, e.clientY) ?? null;
    if (!hit) {
      hideHoverTooltip();
      return;
    }

    engine.setHoveredTarget?.(hit.kind, hit.index);
    canvas.style.cursor = 'pointer';
    hoverTooltipEl.className = `ls-hover-tooltip is-${hit.tone}`;
    hoverTooltipEl.innerHTML = `
      <span class="ls-tt-badge">${hit.badge}</span>
      <span class="ls-tt-title">${hit.title}</span>
      <span class="ls-tt-metric">${hit.metric}</span>
      <span class="ls-tt-desc">${hit.description}</span>
    `;
    hoverTooltipEl.hidden = false;

    const vpRect = viewportEl.getBoundingClientRect();
    const ttW = hoverTooltipEl.offsetWidth || 236;
    const ttH = hoverTooltipEl.offsetHeight || 86;
    let tx = e.clientX - vpRect.left + 14;
    let ty = e.clientY - vpRect.top - ttH - 12;
    if (tx + ttW > vpRect.width - 10) {
      tx = Math.max(10, e.clientX - vpRect.left - ttW - 14);
    }
    if (ty < 42) {
      ty = Math.min(vpRect.height - ttH - 10, e.clientY - vpRect.top + 16);
    }
    hoverTooltipEl.style.transform = `translate(${Math.round(tx)}px, ${Math.round(ty)}px)`;
  };

  const onPointerUp = (e: PointerEvent): void => {
    if (!dragging) return;
    dragging = false;
    canvas.classList.remove('is-dragging');
    canvas.style.cursor = 'grab';
    try {
      canvas.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore
    }
  };

  const onDoubleClick = (): void => {
    targetOrbitYaw = 0;
    targetOrbitPitch = 0;
    if (reducedMotion) {
      state.orbitYawOffset = 0;
      state.orbitPitchOffset = 0;
      renderFrameNow();
    }
  };

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointercancel', onPointerUp);
  canvas.addEventListener('pointerleave', hideHoverTooltip);
  canvas.addEventListener('dblclick', onDoubleClick);

  // Desktop sticky scrollytelling scroll sync across 6 stages [0, 5]
  let scrollRafPending = false;
  const computeScrollStageProgress = (): void => {
    scrollRafPending = false;
    if (
      deterministicLocked ||
      autoTour ||
      narrativeScrollTween.active ||
      !isDesktopScrolly() ||
      !narrativeCol ||
      stageCards.length < 2 ||
      performance.now() < manualStageLockUntil
    ) {
      return;
    }

    const colRect = narrativeCol.getBoundingClientRect();
    const focalY = colRect.top + 36;
    const tops = stageCards.map((card) => card.getBoundingClientRect().top);

    let nextProgress = 0;
    if (focalY <= tops[0]) {
      nextProgress = 0;
    } else {
      const lastIdx = tops.length - 1;
      if (focalY >= tops[lastIdx]) {
        nextProgress = Math.min(MAX_STAGE_PROGRESS, lastIdx);
      } else {
        for (let i = 0; i < lastIdx; i++) {
          if (focalY >= tops[i] && focalY <= tops[i + 1]) {
            const span = Math.max(1, tops[i + 1] - tops[i]);
            nextProgress = i + clamp((focalY - tops[i]) / span, 0, 1);
            break;
          }
        }
      }
    }

    targetStageProgress = clamp(nextProgress, 0, MAX_STAGE_PROGRESS);

    // Release manual override smoothly once the user scrolls > 0.5 stage away
    if (manualOverride && Math.abs(targetStageProgress - overrideStageAnchor) > 0.5) {
      manualOverride = false;
      stopPlayRamp();
    }

    if (targetStageProgress < 4.2) {
      stage6AutoRampArmed = true;
    }
  };

  const onScroll = (): void => {
    if (!scrollRafPending) {
      scrollRafPending = true;
      window.requestAnimationFrame(computeScrollStageProgress);
    }
  };
  const onNarrativeUserScroll = (): void => {
    narrativeScrollTween.active = false;
    if (!autoTour) return;
    setAutoTourInternal(false);
  };

  narrativeCol?.addEventListener('scroll', onScroll, { passive: true });
  narrativeCol?.addEventListener('wheel', onNarrativeUserScroll, { passive: true });
  narrativeCol?.addEventListener('touchmove', onNarrativeUserScroll, { passive: true });

  // ResizeObserver + window resize for crisp DPR-scaled WebGL/Canvas2D sizing
  const stageWrap = canvas.parentElement ?? root;
  const onViewportResize = (): void => {
    if (destroyed || videoModeActive) return;
    engine.resize();
    renderFrameNow();
  };
  const resizeObserver = new ResizeObserver(onViewportResize);
  resizeObserver.observe(stageWrap);
  window.addEventListener('resize', onViewportResize);

  // Pause rendering when completely off-screen
  const visibilityObserver = new IntersectionObserver(
    (entries) => {
      inView = entries[0]?.isIntersecting ?? true;
    },
    { threshold: 0.02 },
  );
  visibilityObserver.observe(root);

  function renderFrameNow(): void {
    const n = manifest.scenarios.length;
    if (n === 0) return;
    const scIdx = ((state.scenarioIndex % n) + n) % n;
    const meta = manifest.scenarios[scIdx];
    const basis = basisCache.get(scIdx);
    if (!basis) return;

    // Effective slit amplitudes attenuated cleanly by darkness-fade envelope during scenario swaps
    const effectiveAlpha: SlitAlphaTuple = [
      state.slitAlpha[0] * fadeEnvelope,
      state.slitAlpha[1] * fadeEnvelope,
      state.slitAlpha[2] * fadeEnvelope,
      state.slitAlpha[3] * fadeEnvelope,
      state.slitAlpha[4] * fadeEnvelope,
      state.slitAlpha[5] * fadeEnvelope,
      state.slitAlpha[6] * fadeEnvelope,
      state.slitAlpha[7] * fadeEnvelope,
    ];

    const key = [
      scIdx,
      Math.round(state.weightGamma * 1000),
      ...effectiveAlpha.map((a) => Math.round(a * 1000)),
      ...currentInputVector.map((x) => Math.round(x * 1000)),
    ].join('|');

    let composed: ComposedWavefield;
    if (key !== cachedComposeKey || !cachedComposed) {
      cachedComposeKey = key;
      composed = composeWavefield(
        basis,
        blankBasis,
        manifest.physics,
        meta,
        currentInputVector,
        effectiveAlpha,
        state.weightGamma,
        composeScratch,
      );
      cachedComposed = composed;
      engine.updateComposed(composed, meta, currentInputVector, manifest.physics);
    } else {
      composed = cachedComposed;
    }

    const renderState: RenderControlState =
      fadeEnvelope < 0.999
        ? { ...state, slitAlpha: effectiveAlpha }
        : state;

    engine.render(renderState);
    hud.update({
      state: renderState,
      meta,
      composed,
      inputVector: currentInputVector,
      rampValue,
      rampPlaying,
    });
    syncStageUI(state.stageProgress);
  }

  // Initial paint
  updateMobileNarrative(0);
  engine.resize();
  computeScrollStageProgress();
  state.stageProgress = targetStageProgress;
  const startChoreo = computeStageChoreography(state.stageProgress);
  applySlitAlphaImmediate(startChoreo.slitAlpha);
  state.weightGamma = startChoreo.weightGamma;
  targetWeightGamma = startChoreo.weightGamma;
  renderFrameNow();
  root.setAttribute('data-ls-ready', rendererKind);
  window.dispatchEvent(
    new CustomEvent('aspheric:light-surface-ready', { detail: { renderer: rendererKind } }),
  );

  // Main 60fps animation loop
  const tick = (nowMs: number): void => {
    if (destroyed) return;
    rafId = window.requestAnimationFrame(tick);

    if (deterministicLocked || !inView || videoModeActive) {
      lastFrameMs = nowMs;
      return;
    }

    const dt = lastFrameMs > 0 ? Math.min(0.05, (nowMs - lastFrameMs) * 0.001) : 0.016;
    lastFrameMs = nowMs;

    if (reducedMotion) return;

    // Continuous laser metrology scan plane sweep & carrier phase
    state.scanZ = (state.scanZ + dt * 0.145) % 1.0;
    state.opticalPhase += dt * 2.15;

    // Auto-tour progression across all 6 stages (0 -> 5) + clean darkness-fade scenario cycling
    // Smoothly scrolls the active narrative stage card into alignment beside the sticky 3D stage.
    if (autoTour) {
      autoTourClock += dt;
      const segDur = 6.6;
      const totalCycle = segDur * 6;
      const prevLap = Math.floor((autoTourClock - dt) / totalCycle);
      const currLap = Math.floor(autoTourClock / totalCycle);
      if (currLap > prevLap && manifest.scenarios.length > 1) {
        const nextScenario =
          ((pendingScenarioIndex ?? state.scenarioIndex) + 1) % manifest.scenarios.length;
        startScenarioDarknessFade(nextScenario);
        stage6AutoRampArmed = true;
      }

      const cycleT = autoTourClock % totalCycle;
      const segIdx = Math.floor(cycleT / segDur) as StageIndex;
      const segFrac = (cycleT % segDur) / segDur;
      const moveFrac = smoothstep(0.76, 1.0, segFrac);
      if (segIdx < 5) {
        targetStageProgress = segIdx + moveFrac;
      } else {
        targetStageProgress = 5 * (1 - moveFrac);
      }

      if (segIdx !== lastAutoTourScrolledStage) {
        lastAutoTourScrolledStage = segIdx;
        scrollStageCardIntoView(segIdx);
      }
    }

    // Scenario darkness-fade transition (α -> 0, swap basis, re-ignite — zero PDE crossfade)
    if (fadePhase === 'fading-out') {
      fadeElapsed += dt;
      const t = clamp(fadeElapsed / FADE_OUT_DURATION_S, 0, 1);
      fadeEnvelope = 1 - smoothstep(0, 1, t);
      if (t >= 1 && pendingScenarioIndex !== null && basisCache.has(pendingScenarioIndex)) {
        state.scenarioIndex = pendingScenarioIndex;
        pendingScenarioIndex = null;
        const meta = manifest.scenarios[state.scenarioIndex];
        state.inputPresetIndex = meta?.modality.defaultPresetIndex ?? 0;
        const freshVec = getPresetInputVector(meta, state.inputPresetIndex);
        currentInputVector = Array.from(freshVec);
        inputFromVector = Array.from(freshVec);
        inputTargetVector = Array.from(freshVec);
        inputTweenElapsed = INPUT_TWEEN_DURATION_S;
        fadePhase = 'fading-in';
        fadeElapsed = 0;
        fadeEnvelope = 0;
      }
    } else if (fadePhase === 'fading-in') {
      fadeElapsed += dt;
      const t = clamp(fadeElapsed / FADE_IN_DURATION_S, 0, 1);
      fadeEnvelope = smoothstep(0, 1, t);
      if (t >= 1) {
        fadeEnvelope = 1;
        fadePhase = 'idle';
      }
    }

    // Input preset vector tween (within same scenario — linear PDE exact!)
    if (inputTweenElapsed < INPUT_TWEEN_DURATION_S) {
      inputTweenElapsed = Math.min(INPUT_TWEEN_DURATION_S, inputTweenElapsed + dt);
      const t = smoothstep(0, 1, inputTweenElapsed / INPUT_TWEEN_DURATION_S);
      for (let m = 0; m < 8; m++) {
        currentInputVector[m] =
          (inputFromVector[m] ?? 0) + ((inputTargetVector[m] ?? 0) - (inputFromVector[m] ?? 0)) * t;
      }
    }

    // Smooth deterministic scroll of the left explanation panel (never jumps main window)
    if (narrativeScrollTween.active && narrativeCol) {
      narrativeScrollTween.elapsed = Math.min(
        narrativeScrollTween.duration,
        narrativeScrollTween.elapsed + dt,
      );
      const u = clamp(narrativeScrollTween.elapsed / narrativeScrollTween.duration, 0, 1);
      // Cubic ease-out for crisp immediate response
      const eased = 1 - Math.pow(1 - u, 3);
      narrativeCol.scrollTop =
        narrativeScrollTween.from + (narrativeScrollTween.to - narrativeScrollTween.from) * eased;
      manualStageLockUntil = performance.now() + 180;
      if (u >= 1) {
        narrativeCol.scrollTop = narrativeScrollTween.to;
        narrativeScrollTween.active = false;
      }
    }

    // Damped stage progress & pointer orbit
    const damp = 1 - Math.exp(-dt * 8.5);
    state.stageProgress += (targetStageProgress - state.stageProgress) * damp;
    state.orbitYawOffset =
      (state.orbitYawOffset ?? 0) + (targetOrbitYaw - (state.orbitYawOffset ?? 0)) * damp;
    state.orbitPitchOffset =
      (state.orbitPitchOffset ?? 0) + (targetOrbitPitch - (state.orbitPitchOffset ?? 0)) * damp;

    // Hold-to-compare incoherent blend (fast 120ms snap)
    const incohRate = targetIncoherentCompare > state.incoherentCompare ? 22 : 16;
    state.incoherentCompare +=
      (targetIncoherentCompare - state.incoherentCompare) * (1 - Math.exp(-dt * incohRate));
    if (Math.abs(targetIncoherentCompare - state.incoherentCompare) < 0.002) {
      state.incoherentCompare = targetIncoherentCompare;
    }

    // Auto-trigger live 1->8 staircase on entering Stage 6 (index 5) if not manually overridden
    if (
      !manualOverride &&
      !rampPlaying &&
      stage6AutoRampArmed &&
      state.stageProgress >= 4.72
    ) {
      stage6AutoRampArmed = false;
      state.rampOrder = 'lr';
      startPlayRamp(false);
    }

    // Drive slitAlpha & weightGamma from either Play 1->8, Manual Tweens, or 6-Stage Choreography
    if (rampPlaying) {
      rampClock += dt;
      const rampDur = autoTour ? 4.2 : RAMP_PLAY_DURATION_S;
      const frac = clamp(rampClock / rampDur, 0, 1);
      rampValue = evaluateStaircaseRamp(frac);
      const nextAlpha = slitAlphaFromRamp(rampValue, state.rampOrder);
      for (let m = 0; m < 8; m++) {
        state.slitAlpha[m] = nextAlpha[m];
        targetSlitAlpha[m] = nextAlpha[m];
        slitTweens[m].active = false;
      }
      if (gammaTween.active) {
        gammaTween.elapsed = Math.min(gammaTween.duration, gammaTween.elapsed + dt);
        const gt = smoothstep(0, 1, gammaTween.elapsed / gammaTween.duration);
        state.weightGamma = gammaTween.from + (gammaTween.to - gammaTween.from) * gt;
        if (gammaTween.elapsed >= gammaTween.duration) gammaTween.active = false;
      }
      if (frac >= 1) {
        rampPlaying = false;
        rampValue = 8;
        applySlitAlphaImmediate([1, 1, 1, 1, 1, 1, 1, 1]);
      }
    } else if (manualOverride) {
      for (let m = 0; m < 8; m++) {
        const tw = slitTweens[m];
        if (tw.active) {
          tw.elapsed = Math.min(tw.duration, tw.elapsed + dt);
          const t = smoothstep(0, 1, tw.elapsed / tw.duration);
          state.slitAlpha[m] = tw.from + (tw.to - tw.from) * t;
          if (tw.elapsed >= tw.duration) {
            state.slitAlpha[m] = tw.to;
            tw.active = false;
          }
        }
      }
      if (gammaTween.active) {
        gammaTween.elapsed = Math.min(gammaTween.duration, gammaTween.elapsed + dt);
        const t = smoothstep(0, 1, gammaTween.elapsed / gammaTween.duration);
        state.weightGamma = gammaTween.from + (gammaTween.to - gammaTween.from) * t;
        if (gammaTween.elapsed >= gammaTween.duration) {
          state.weightGamma = gammaTween.to;
          gammaTween.active = false;
        }
      }
      rampValue = sumSlitAlpha(state.slitAlpha);
    } else {
      // Scripted 6-stage physical choreography smoothly tracked
      const choreo = computeStageChoreography(state.stageProgress);
      const physDamp = 1 - Math.exp(-dt * 11.0);
      for (let m = 0; m < 8; m++) {
        state.slitAlpha[m] += (choreo.slitAlpha[m] - state.slitAlpha[m]) * physDamp;
        targetSlitAlpha[m] = choreo.slitAlpha[m];
        slitTweens[m].active = false;
      }
      state.weightGamma += (choreo.weightGamma - state.weightGamma) * physDamp;
      targetWeightGamma = choreo.weightGamma;
      gammaTween.active = false;
      rampValue = sumSlitAlpha(state.slitAlpha);
    }

    renderFrameNow();
  };

  if (!reducedMotion) {
    rafId = window.requestAnimationFrame(tick);
  }

  const controller: LightSurfaceController = {
    setStage(index: StageIndex, immediate = false): void {
      deterministicLocked = false;
      setStageInternal(index, immediate, false);
    },
    setStageProgress(progress: number): void {
      deterministicLocked = false;
      setAutoTourInternal(false);
      manualOverride = false;
      stopPlayRamp();
      targetStageProgress = clamp(progress, 0, MAX_STAGE_PROGRESS);
      state.stageProgress = targetStageProgress;
      const choreo = computeStageChoreography(state.stageProgress);
      applySlitAlphaImmediate(choreo.slitAlpha);
      state.weightGamma = choreo.weightGamma;
      targetWeightGamma = choreo.weightGamma;
      renderFrameNow();
    },
    setScenario(index: number): void {
      deterministicLocked = false;
      startScenarioDarknessFade(index);
    },
    setInputPreset(presetIndex: number): void {
      deterministicLocked = false;
      selectInputPresetInternal(presetIndex);
    },
    setSlitAlpha(alpha: readonly number[]): void {
      deterministicLocked = false;
      stopPlayRamp();
      claimManualOverride();
      const next = makeSlitTuple(alpha);
      for (let m = 0; m < 8; m++) {
        tweenSlitTo(m, next[m], 0.28);
      }
      rampValue = sumSlitAlpha(next);
      if (reducedMotion) renderFrameNow();
    },
    setWeightGamma(gamma: number): void {
      deterministicLocked = false;
      claimManualOverride();
      tweenGammaTo(gamma, 0.32);
      if (reducedMotion) renderFrameNow();
    },
    setIncoherentCompare(mix: number): void {
      deterministicLocked = false;
      targetIncoherentCompare = clamp(mix, 0, 1);
      if (reducedMotion) {
        state.incoherentCompare = targetIncoherentCompare;
        renderFrameNow();
      }
    },
    setAutoTour(enabled: boolean): void {
      deterministicLocked = false;
      setAutoTourInternal(enabled);
    },
    renderDeterministic(next: RenderControlState): void {
      deterministicLocked = true;
      autoTour = false;
      rampPlaying = false;
      manualOverride = true;
      fadePhase = 'idle';
      fadeEnvelope = 1;
      pendingScenarioIndex = null;

      const n = manifest.scenarios.length;
      state.stageProgress = clamp(next.stageProgress, 0, MAX_STAGE_PROGRESS);
      targetStageProgress = state.stageProgress;
      state.scenarioIndex = ((next.scenarioIndex % n) + n) % n;

      const meta = manifest.scenarios[state.scenarioIndex];
      const maxP = Math.max(0, (meta?.modality.presetInputs.length ?? 1) - 1);
      state.inputPresetIndex = clamp(Math.round(next.inputPresetIndex), 0, maxP);

      const vec = getPresetInputVector(meta, state.inputPresetIndex);
      currentInputVector = Array.from(vec);
      inputFromVector = Array.from(vec);
      inputTargetVector = Array.from(vec);
      inputTweenElapsed = INPUT_TWEEN_DURATION_S;

      applySlitAlphaImmediate(makeSlitTuple(next.slitAlpha));
      state.weightGamma = clamp(next.weightGamma, 0, 1);
      targetWeightGamma = state.weightGamma;
      gammaTween.active = false;

      state.incoherentCompare = clamp(next.incoherentCompare, 0, 1);
      targetIncoherentCompare = state.incoherentCompare;
      state.rampOrder = next.rampOrder === 'center' ? 'center' : 'lr';
      state.scanZ = clamp(next.scanZ, 0, 1);
      state.opticalPhase = next.opticalPhase;
      state.orbitYawOffset = next.orbitYawOffset ?? 0;
      state.orbitPitchOffset = next.orbitPitchOffset ?? 0;
      targetOrbitYaw = state.orbitYawOffset;
      targetOrbitPitch = state.orbitPitchOffset;

      syncScenarioButtons(state.scenarioIndex);
      syncStageUI(state.stageProgress, true);
      engine.resize();

      if (basisCache.has(state.scenarioIndex)) {
        renderFrameNow();
      } else {
        void ensureScenarioBasis(state.scenarioIndex).then(() => renderFrameNow());
      }
    },
    getState() {
      return {
        ...state,
        slitAlpha: makeSlitTuple(state.slitAlpha),
        activeStage: activeStageFromProgress(state.stageProgress),
        renderer: rendererKind,
      };
    },
    destroy(): void {
      destroyed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      narrativeCol?.removeEventListener('scroll', onScroll);
      narrativeCol?.removeEventListener('wheel', onNarrativeUserScroll);
      narrativeCol?.removeEventListener('touchmove', onNarrativeUserScroll);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onViewportResize);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      canvas.removeEventListener('pointerleave', hideHoverTooltip);
      canvas.removeEventListener('dblclick', onDoubleClick);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      hud.destroy();
      engine.destroy();
      if (activeController === controller) {
        activeController = null;
      }
    },
  };

  activeController = controller;
  window.__ASPHERIC_CONTROLLER__ = controller;
  return controller;
}

// Top-level LightSurfaceController exports so `window.AsphericLightSurface`
// directly implements LightSurfaceController (plus mountLightSurface / createStandaloneEngine)
export function setStage(index: StageIndex, immediate?: boolean): void {
  activeController?.setStage(index, immediate);
}

export function setStageProgress(progress: number): void {
  activeController?.setStageProgress(progress);
}

export function setScenario(index: number): void {
  activeController?.setScenario(index);
}

export function setInputPreset(presetIndex: number): void {
  activeController?.setInputPreset(presetIndex);
}

export function setSlitAlpha(alpha: readonly number[]): void {
  activeController?.setSlitAlpha(alpha);
}

export function setWeightGamma(gamma: number): void {
  activeController?.setWeightGamma(gamma);
}

export function setIncoherentCompare(mix: number): void {
  activeController?.setIncoherentCompare(mix);
}

export function setAutoTour(enabled: boolean): void {
  activeController?.setAutoTour(enabled);
}

export function renderDeterministic(state: RenderControlState): void {
  activeController?.renderDeterministic(state);
}

export function getState(): Readonly<
  RenderControlState & { activeStage: StageIndex; renderer: 'webgl' | 'canvas2d' }
> {
  if (activeController) {
    return activeController.getState();
  }
  return {
    ...defaultState(),
    activeStage: 0,
    renderer: 'webgl',
  };
}

export function destroy(): void {
  activeController?.destroy();
}

// Auto-mount on page load unless explicitly controlled externally (e.g. HyperFrames)
if (typeof document !== 'undefined') {
  const autoInit = (): void => {
    if (window.__ASPHERIC_MANUAL_MOUNT__) return;
    const root = document.getElementById('light-surface-root');
    if (root) {
      void mountLightSurface(root);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', autoInit, { once: true });
  } else {
    autoInit();
  }
}
