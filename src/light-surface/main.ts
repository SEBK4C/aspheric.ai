import type {
  LightSurfaceController,
  RenderControlState,
  TopologyMode,
} from './types';
import {
  CHAPTERS,
  activeChapterFromProgress,
  clamp,
  smoothstep,
} from './chapters';
import { loadLightSurfaceData, type LoadedLightSurfaceData } from './loader';
import {
  WebGLLightSurfaceEngine,
  type LightSurfaceRenderer,
} from './engine-webgl';
import { Fallback2DLightSurfaceEngine } from './engine-fallback2d';
import { LightSurfaceHUD } from './hud';

export { CHAPTERS } from './chapters';
export { loadLightSurfaceData } from './loader';

export interface MountOptions {
  readonly bakedBaseUrl?: string;
  readonly preferCanvas2D?: boolean;
  readonly autoTour?: boolean;
}

export interface StandaloneOptions {
  readonly bakedBaseUrl?: string;
  readonly preferCanvas2D?: boolean;
  readonly data?: LoadedLightSurfaceData;
}

declare global {
  interface Window {
    __ASPHERIC_CONTROLLER__?: LightSurfaceController;
  }
}

function createRenderer(
  canvas: HTMLCanvasElement,
  data: LoadedLightSurfaceData,
  preferCanvas2D = false,
): LightSurfaceRenderer {
  if (!preferCanvas2D) {
    try {
      return new WebGLLightSurfaceEngine(canvas, data.wavefields);
    } catch (err) {
      console.warn(
        '[AsphericLightSurface] WebGL unavailable, falling back to Canvas2D:',
        err instanceof Error ? err.message : String(err),
      );
    }
  }
  return new Fallback2DLightSurfaceEngine(canvas, data.wavefields);
}

/**
 * Standalone headless/canvas-only engine for HyperFrames 1080p deterministic rendering
 * or custom embeds without the full scrollytelling DOM chrome.
 */
export async function createStandaloneEngine(
  canvas: HTMLCanvasElement,
  options: StandaloneOptions = {},
): Promise<LightSurfaceController> {
  const data = options.data ?? (await loadLightSurfaceData(options.bakedBaseUrl));
  const renderer = createRenderer(canvas, data, options.preferCanvas2D);

  const state: RenderControlState = {
    chapterProgress: 0,
    scenarioIndex: 0,
    targetScenarioIndex: 0,
    scenarioBlend: 0,
    scanZ: 0.35,
    opticalPhase: 0,
    orbitYawOffset: 0,
    orbitPitchOffset: 0,
  };

  const syncSize = (): void => {
    const rect = canvas.getBoundingClientRect();
    const w = rect.width || canvas.width || 1280;
    const h = rect.height || canvas.height || 720;
    renderer.resize(w, h, window.devicePixelRatio || 1);
  };

  syncSize();
  renderer.render(state);

  return {
    setChapter(index: TopologyMode): void {
      state.chapterProgress = clamp(index, 0, 4);
      renderer.render(state);
    },
    setChapterProgress(progress: number): void {
      state.chapterProgress = clamp(progress, 0, 4);
      renderer.render(state);
    },
    setScenario(index: number): void {
      const n = data.wavefields.length;
      state.scenarioIndex = ((index % n) + n) % n;
      state.targetScenarioIndex = state.scenarioIndex;
      state.scenarioBlend = 0;
      renderer.render(state);
    },
    setAutoTour(): void {
      // Standalone engine is externally driven
    },
    renderDeterministic(next: RenderControlState): void {
      state.chapterProgress = clamp(next.chapterProgress, 0, 4);
      state.scenarioIndex = next.scenarioIndex;
      state.targetScenarioIndex = next.targetScenarioIndex ?? next.scenarioIndex;
      state.scenarioBlend = clamp(next.scenarioBlend ?? 0, 0, 1);
      state.scanZ = clamp(next.scanZ, 0, 1);
      state.opticalPhase = next.opticalPhase;
      state.orbitYawOffset = next.orbitYawOffset ?? 0;
      state.orbitPitchOffset = next.orbitPitchOffset ?? 0;
      syncSize();
      renderer.render(state);
    },
    getState() {
      return {
        ...state,
        activeChapter: activeChapterFromProgress(state.chapterProgress),
        renderer: renderer.kind,
      };
    },
    destroy(): void {
      renderer.dispose();
    },
  };
}

/**
 * Mounts the full Helion-Energy-caliber sticky scrollytelling Light Surface experience.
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

  const data = await loadLightSurfaceData(options.bakedBaseUrl);
  const renderer = createRenderer(canvas, data, options.preferCanvas2D);

  const badgeEl = root.querySelector('[data-ls="topology-badge"]') as HTMLElement | null;
  const zScanOverlayEl = root.querySelector('[data-ls="z-scan-overlay"]') as HTMLElement | null;
  const pdeFooterEl = root.querySelector('[data-ls="footer-pde"]') as HTMLElement | null;
  const fidelityFooterEl = root.querySelector('[data-ls="footer-fidelity"]') as HTMLElement | null;
  const energyFooterEl = root.querySelector('[data-ls="footer-energy"]') as HTMLElement | null;
  const latencyFooterEl = root.querySelector('[data-ls="footer-latency"]') as HTMLElement | null;
  const scenarioBar = root.querySelector('[data-ls="scenario-bar"]') as HTMLElement | null;
  const chapterStepBar = root.querySelector('[data-ls="chapter-steps"]') as HTMLElement | null;
  const autoTourBtn = root.querySelector('[data-ls="auto-tour"]') as HTMLButtonElement | null;
  const chapterCards = Array.from(
    root.querySelectorAll<HTMLElement>('[data-ls-chapter]'),
  );
  const mobileNarrativeEl = root.querySelector(
    '[data-ls="mobile-narrative"]',
  ) as HTMLElement | null;

  const hud = new LightSurfaceHUD(
    {
      railContainer: hudRail,
      badgeEl,
      zScanOverlayEl,
      pdeFooterEl,
      fidelityFooterEl,
      energyFooterEl,
      latencyFooterEl,
    },
    data.manifest.scenarios,
    data.manifest.physics,
  );

  // Sync scenario buttons with loaded manifest metadata
  const scenarioButtons: HTMLButtonElement[] = [];
  if (scenarioBar) {
    scenarioBar.innerHTML = '';
    data.manifest.scenarios.forEach((sc, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `ls-pill-btn${idx === 0 ? ' is-active' : ''}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
      btn.dataset.scenario = String(idx);
      btn.textContent = sc.shortName;
      scenarioBar.appendChild(btn);
      scenarioButtons.push(btn);
    });
  }

  // Sync chapter step buttons (01..05)
  const chapterButtons: HTMLButtonElement[] = [];
  if (chapterStepBar) {
    chapterStepBar.innerHTML = '';
    CHAPTERS.forEach((ch, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `ls-step-btn${idx === 0 ? ' is-active' : ''}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
      btn.setAttribute('title', `${ch.code} · ${ch.title}`);
      btn.dataset.chapter = String(idx);
      btn.textContent = ch.code;
      chapterStepBar.appendChild(btn);
      chapterButtons.push(btn);
    });
  }

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const state: RenderControlState = {
    chapterProgress: 0,
    scenarioIndex: 0,
    targetScenarioIndex: 0,
    scenarioBlend: 0,
    scanZ: 0.28,
    opticalPhase: 0.4,
    orbitYawOffset: 0,
    orbitPitchOffset: 0,
  };

  let targetChapterProgress = 0;
  let targetOrbitYaw = 0;
  let targetOrbitPitch = 0;
  let autoTour = Boolean(options.autoTour);
  let autoTourClock = 0;
  let scenarioMorphT = 1;
  let deterministicLocked = false;
  let inView = true;
  let destroyed = false;
  let rafId = 0;
  let lastFrameMs = 0;
  let lastActiveChapter: TopologyMode = 0;
  let manualChapterLockUntil = 0;

  const isDesktopScrolly = (): boolean => window.innerWidth >= 1024;

  function updateMobileNarrative(chIdx: TopologyMode): void {
    if (!mobileNarrativeEl) return;
    const ch = CHAPTERS[chIdx];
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

  function syncChapterUI(progress: number, force = false): void {
    const active = activeChapterFromProgress(progress);
    if (!force && active === lastActiveChapter) return;
    lastActiveChapter = active;

    chapterCards.forEach((card) => {
      const idx = Number(card.dataset.lsChapter);
      card.classList.toggle('is-active', idx === active);
    });
    chapterButtons.forEach((btn, idx) => {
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
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
    });
  }

  function setAutoTourInternal(enabled: boolean): void {
    autoTour = enabled;
    if (autoTourBtn) {
      autoTourBtn.classList.toggle('is-active', enabled);
      autoTourBtn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
      autoTourBtn.textContent = enabled ? 'Tour: On' : 'Auto-Tour';
    }
    if (enabled) {
      autoTourClock = state.chapterProgress * 5.2;
    }
  }

  function startScenarioMorph(nextIdx: number): void {
    const n = data.wavefields.length;
    const target = ((nextIdx % n) + n) % n;
    const currentTarget = state.targetScenarioIndex ?? state.scenarioIndex;
    if (target === currentTarget && scenarioMorphT >= 0.99) return;

    // Commit current visual state as new source
    if (scenarioMorphT >= 0.5) {
      state.scenarioIndex = currentTarget;
    }
    state.targetScenarioIndex = target;
    state.scenarioBlend = 0;
    scenarioMorphT = 0;
    syncScenarioButtons(target);

    if (reducedMotion || deterministicLocked) {
      state.scenarioIndex = target;
      state.targetScenarioIndex = target;
      state.scenarioBlend = 0;
      scenarioMorphT = 1;
      renderFrameNow();
    }
  }

  function setChapterInternal(index: TopologyMode, immediate = false, scrollCard = false): void {
    const clamped = clamp(index, 0, 4) as TopologyMode;
    setAutoTourInternal(false);
    targetChapterProgress = clamped;
    if (immediate || reducedMotion) {
      state.chapterProgress = clamped;
    }
    if (scrollCard && isDesktopScrolly()) {
      const card = chapterCards.find((c) => Number(c.dataset.lsChapter) === clamped);
      if (card) {
        manualChapterLockUntil = performance.now() + 900;
        const rect = card.getBoundingClientRect();
        const targetScrollY =
          window.scrollY + rect.top - window.innerHeight * 0.34 + rect.height * 0.25;
        window.scrollTo({ top: Math.max(0, targetScrollY), behavior: 'smooth' });
      }
    }
    syncChapterUI(clamped);
    if (immediate || reducedMotion) {
      renderFrameNow();
    }
  }

  // Wire button & chapter card events
  scenarioButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => startScenarioMorph(idx));
  });

  chapterButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () =>
      setChapterInternal(idx as TopologyMode, false, true),
    );
  });

  chapterCards.forEach((card) => {
    card.addEventListener('click', () => {
      const idx = Number(card.dataset.lsChapter) as TopologyMode;
      setChapterInternal(idx, false, true);
    });
  });

  if (autoTourBtn) {
    autoTourBtn.addEventListener('click', () => {
      setAutoTourInternal(!autoTour);
    });
  }

  // Pointer drag-to-orbit on the 3D canvas
  let dragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragBaseYaw = 0;
  let dragBasePitch = 0;

  const onPointerDown = (e: PointerEvent): void => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    dragging = true;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    dragBaseYaw = targetOrbitYaw;
    dragBasePitch = targetOrbitPitch;
    canvas.classList.add('is-dragging');
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch {
      // Ignore capture errors on synthetic events
    }
  };

  const onPointerMove = (e: PointerEvent): void => {
    if (!dragging) return;
    const dx = e.clientX - dragStartX;
    const dy = e.clientY - dragStartY;
    targetOrbitYaw = clamp(dragBaseYaw - dx * 0.0042, -0.58, 0.58);
    targetOrbitPitch = clamp(dragBasePitch + dy * 0.0028, -0.26, 0.34);
    if (reducedMotion) {
      state.orbitYawOffset = targetOrbitYaw;
      state.orbitPitchOffset = targetOrbitPitch;
      renderFrameNow();
    }
  };

  const onPointerUp = (e: PointerEvent): void => {
    if (!dragging) return;
    dragging = false;
    canvas.classList.remove('is-dragging');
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
  canvas.addEventListener('dblclick', onDoubleClick);

  // Desktop sticky scrollytelling scroll sync
  let scrollRafPending = false;
  const computeScrollChapterProgress = (): void => {
    scrollRafPending = false;
    if (
      deterministicLocked ||
      autoTour ||
      !isDesktopScrolly() ||
      chapterCards.length < 2 ||
      performance.now() < manualChapterLockUntil
    ) {
      return;
    }

    const focalY = window.innerHeight * 0.42;
    const centers = chapterCards.map((card) => {
      const r = card.getBoundingClientRect();
      return r.top + r.height * 0.42;
    });

    if (focalY <= centers[0]) {
      targetChapterProgress = 0;
      return;
    }
    const lastIdx = centers.length - 1;
    if (focalY >= centers[lastIdx]) {
      targetChapterProgress = lastIdx;
      return;
    }

    for (let i = 0; i < lastIdx; i++) {
      if (focalY >= centers[i] && focalY <= centers[i + 1]) {
        const span = Math.max(1, centers[i + 1] - centers[i]);
        targetChapterProgress = i + clamp((focalY - centers[i]) / span, 0, 1);
        return;
      }
    }
  };

  const onScroll = (): void => {
    if (!scrollRafPending) {
      scrollRafPending = true;
      window.requestAnimationFrame(computeScrollChapterProgress);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  // ResizeObserver for crisp DPR-scaled WebGL canvas sizing
  const stageWrap = canvas.parentElement ?? root;
  const syncCanvasSize = (): void => {
    const rect = stageWrap.getBoundingClientRect();
    const w = Math.max(260, rect.width);
    const h = Math.max(220, rect.height);
    renderer.resize(w, h, window.devicePixelRatio || 1);
  };

  const resizeObserver = new ResizeObserver(() => {
    syncCanvasSize();
    renderFrameNow();
  });
  resizeObserver.observe(stageWrap);

  // Pause rendering when completely off-screen
  const visibilityObserver = new IntersectionObserver(
    (entries) => {
      inView = entries[0]?.isIntersecting ?? true;
    },
    { threshold: 0.02 },
  );
  visibilityObserver.observe(root);

  function renderFrameNow(): void {
    renderer.render(state);
    hud.update(state);
    syncChapterUI(state.chapterProgress);
  }

  // Initial state paint
  updateMobileNarrative(0);
  syncCanvasSize();
  computeScrollChapterProgress();
  state.chapterProgress = targetChapterProgress;
  renderFrameNow();
  root.setAttribute('data-ls-ready', renderer.kind);

  // Main 60fps animation loop
  const tick = (nowMs: number): void => {
    if (destroyed) return;
    rafId = window.requestAnimationFrame(tick);

    if (deterministicLocked || !inView) {
      lastFrameMs = nowMs;
      return;
    }

    const dt = lastFrameMs > 0 ? Math.min(0.05, (nowMs - lastFrameMs) * 0.001) : 0.016;
    lastFrameMs = nowMs;

    if (reducedMotion) {
      return;
    }

    // Continuous smooth laser scan plane sweep along z in [0, 1]
    state.scanZ = (state.scanZ + dt * 0.145) % 1.0;
    state.opticalPhase += dt * 2.15;

    // Auto-tour progression across chapters 0 -> 4 + scenario cycling
    if (autoTour) {
      autoTourClock += dt;
      const segDur = 5.2;
      const totalCycle = segDur * 5;
      const prevLap = Math.floor((autoTourClock - dt) / totalCycle);
      const currLap = Math.floor(autoTourClock / totalCycle);
      if (currLap > prevLap && data.wavefields.length > 1) {
        startScenarioMorph(((state.targetScenarioIndex ?? state.scenarioIndex) + 1) % data.wavefields.length);
      }

      const cycleT = autoTourClock % totalCycle;
      const segIdx = Math.floor(cycleT / segDur);
      const segFrac = (cycleT % segDur) / segDur;
      // Hold cleanly for first 68% of each chapter, glide smoothly in final 32%
      const moveFrac = smoothstep(0.68, 1.0, segFrac);
      if (segIdx < 4) {
        targetChapterProgress = segIdx + moveFrac;
      } else {
        targetChapterProgress = 4 * (1 - moveFrac);
      }
    }

    // Smooth scenario GPU morph
    if (scenarioMorphT < 1) {
      scenarioMorphT = Math.min(1, scenarioMorphT + dt / 0.82);
      state.scenarioBlend = smoothstep(0, 1, scenarioMorphT);
      if (scenarioMorphT >= 1 && state.targetScenarioIndex !== undefined) {
        state.scenarioIndex = state.targetScenarioIndex;
        state.scenarioBlend = 0;
      }
    }

    // Smoothly damp chapter progress & pointer orbit
    const damp = 1 - Math.exp(-dt * 8.5);
    state.chapterProgress += (targetChapterProgress - state.chapterProgress) * damp;
    state.orbitYawOffset = (state.orbitYawOffset ?? 0) + (targetOrbitYaw - (state.orbitYawOffset ?? 0)) * damp;
    state.orbitPitchOffset = (state.orbitPitchOffset ?? 0) + (targetOrbitPitch - (state.orbitPitchOffset ?? 0)) * damp;

    renderFrameNow();
  };

  if (!reducedMotion) {
    rafId = window.requestAnimationFrame(tick);
  }

  const controller: LightSurfaceController = {
    setChapter(index: TopologyMode, immediate = false): void {
      deterministicLocked = false;
      setChapterInternal(index, immediate, false);
    },
    setChapterProgress(progress: number): void {
      deterministicLocked = false;
      setAutoTourInternal(false);
      targetChapterProgress = clamp(progress, 0, 4);
      state.chapterProgress = targetChapterProgress;
      renderFrameNow();
    },
    setScenario(index: number): void {
      startScenarioMorph(index);
    },
    setAutoTour(enabled: boolean): void {
      deterministicLocked = false;
      setAutoTourInternal(enabled);
    },
    renderDeterministic(next: RenderControlState): void {
      deterministicLocked = true;
      autoTour = false;
      state.chapterProgress = clamp(next.chapterProgress, 0, 4);
      targetChapterProgress = state.chapterProgress;
      const n = data.wavefields.length;
      state.scenarioIndex = ((next.scenarioIndex % n) + n) % n;
      state.targetScenarioIndex =
        next.targetScenarioIndex !== undefined
          ? ((next.targetScenarioIndex % n) + n) % n
          : state.scenarioIndex;
      state.scenarioBlend = clamp(next.scenarioBlend ?? 0, 0, 1);
      scenarioMorphT = state.scenarioBlend > 0 ? state.scenarioBlend : 1;
      state.scanZ = clamp(next.scanZ, 0, 1);
      state.opticalPhase = next.opticalPhase;
      state.orbitYawOffset = next.orbitYawOffset ?? 0;
      state.orbitPitchOffset = next.orbitPitchOffset ?? 0;
      targetOrbitYaw = state.orbitYawOffset;
      targetOrbitPitch = state.orbitPitchOffset;

      syncScenarioButtons(
        state.scenarioBlend > 0.5 ? state.targetScenarioIndex : state.scenarioIndex,
      );
      syncChapterUI(state.chapterProgress, true);
      syncCanvasSize();
      renderFrameNow();
    },
    getState() {
      return {
        ...state,
        activeChapter: activeChapterFromProgress(state.chapterProgress),
        renderer: renderer.kind,
      };
    },
    destroy(): void {
      destroyed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      canvas.removeEventListener('dblclick', onDoubleClick);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      renderer.dispose();
    },
  };

  window.__ASPHERIC_CONTROLLER__ = controller;
  return controller;
}

// Auto-mount on page load unless explicitly controlled externally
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
