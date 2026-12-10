import type {
  AudioModalityData,
  ComposedWavefield,
  ImageModalityData,
  LlmModalityData,
  PhysicsSpec,
  RenderControlState,
  ScenarioMetadata,
} from './types';
import { CHAPTERS, activeStageFromProgress, clamp } from './chapters';

const SVG_NS = 'http://www.w3.org/2000/svg';

/**
 * Authentic human handwritten pen strokes (viewBox 0 0 8 8) aligned to each
 * digit's 8×8 optical phase-mask sample grid. Uses organic human slant,
 * asymmetry, and multi-pass translucent ink opacity layers (outer bleed,
 * semi-transparent ink wash, and subtle nib-pressure core) so the +1/-1
 * phase-mask cells shine cleanly through real handwriting.
 */
interface HandwrittenDigitSpec {
  readonly main: readonly string[];
  /** Optional heavier pen-pressure downstroke segments for natural nib weight */
  readonly pressure: readonly string[];
}

const HANDWRITTEN_DIGIT_STROKES: Readonly<Record<string, HandwrittenDigitSpec>> = {
  '0': {
    main: [
      'M 5.65 1.18 C 4.78 0.28, 2.52 0.34, 1.78 1.56 C 1.05 2.74, 0.96 5.26, 1.72 6.58 C 2.34 7.62, 4.72 7.68, 5.76 6.46 C 6.72 5.34, 6.86 2.66, 6.18 1.38 C 5.82 0.72, 4.92 0.54, 4.26 0.88',
    ],
    pressure: [
      'M 1.78 1.56 C 1.12 2.74, 1.04 5.18, 1.72 6.58',
      'M 6.56 3.25 C 6.66 4.68, 6.32 5.82, 5.76 6.46',
    ],
  },
  '1': {
    main: [
      'M 2.16 1.88 C 2.66 1.52, 3.34 1.04, 3.82 0.48 C 3.66 2.28, 3.44 4.96, 3.32 7.36',
      'M 2.12 7.52 C 2.94 7.36, 3.92 7.26, 4.92 7.38',
    ],
    pressure: [
      'M 3.76 0.92 C 3.60 2.78, 3.42 5.05, 3.34 7.12',
    ],
  },
  '2': {
    main: [
      'M 1.54 1.92 C 1.86 0.68, 3.58 0.30, 5.16 0.62 C 6.38 0.88, 6.72 1.78, 6.24 2.84 C 5.56 4.24, 3.56 5.48, 1.48 7.36 C 2.92 7.16, 4.76 7.56, 6.82 7.18',
    ],
    pressure: [
      'M 5.65 0.82 C 6.52 1.18, 6.62 2.02, 6.18 2.94 C 5.62 4.12, 3.98 5.25, 2.35 6.58',
    ],
  },
  '3': {
    main: [
      'M 1.56 1.02 C 2.86 0.44, 5.38 0.34, 6.24 1.14 C 6.76 1.68, 6.34 2.88, 4.96 3.36 C 4.02 3.68, 3.06 3.56, 2.64 3.66 C 4.38 3.62, 6.46 4.04, 6.64 5.44 C 6.78 6.52, 5.76 7.36, 4.16 7.52 C 2.96 7.64, 1.92 7.38, 1.32 6.96',
    ],
    pressure: [
      'M 6.18 1.14 C 6.66 1.74, 6.24 2.82, 5.12 3.30',
      'M 6.08 4.44 C 6.72 5.18, 6.64 6.46, 5.48 7.18',
    ],
  },
  '4': {
    main: [
      'M 2.06 0.56 C 1.82 1.78, 1.48 3.16, 1.24 4.42 C 2.88 4.48, 4.86 4.26, 6.76 4.32',
      'M 5.78 0.54 C 5.58 2.62, 5.38 5.12, 5.26 7.58',
    ],
    pressure: [
      'M 1.96 0.96 C 1.72 2.18, 1.44 3.32, 1.28 4.32',
      'M 5.72 1.02 C 5.54 2.95, 5.38 5.18, 5.28 7.28',
    ],
  },
  '5': {
    main: [
      'M 1.86 0.78 C 1.66 1.64, 1.46 2.58, 1.38 3.58 C 2.68 3.08, 5.14 3.16, 6.16 4.18 C 6.82 4.88, 6.68 6.24, 5.72 7.02 C 4.66 7.72, 2.48 7.58, 1.36 6.44',
      'M 1.72 0.80 C 3.24 0.66, 4.98 0.44, 6.68 0.56',
    ],
    pressure: [
      'M 5.82 3.92 C 6.76 4.68, 6.72 6.08, 5.72 7.02',
    ],
  },
  '6': {
    main: [
      'M 5.84 0.72 C 4.46 0.30, 2.52 0.54, 1.78 1.68 C 1.12 2.74, 1.04 5.22, 1.68 6.48 C 2.34 7.62, 4.82 7.68, 5.96 6.72 C 6.76 5.98, 6.78 4.46, 5.76 3.78 C 4.68 3.12, 2.58 3.34, 1.44 4.12',
    ],
    pressure: [
      'M 1.78 1.68 C 1.14 2.86, 1.08 5.16, 1.68 6.48',
      'M 6.42 4.68 C 6.62 5.54, 6.32 6.38, 5.66 6.92',
    ],
  },
  '7': {
    main: [
      'M 1.24 1.06 C 1.34 0.76, 1.54 0.72, 2.18 0.70 C 3.68 0.64, 5.18 0.46, 6.62 0.58 C 6.16 1.64, 5.32 2.94, 4.44 4.56 C 3.88 5.58, 3.52 6.56, 3.24 7.58',
    ],
    pressure: [
      'M 6.42 0.94 C 5.82 2.08, 4.96 3.62, 3.92 5.64',
    ],
  },
};

export interface HUDMountElements {
  readonly railContainer: HTMLElement;
  readonly badgeEl?: HTMLElement | null;
  readonly zScanOverlayEl?: HTMLElement | null;
  readonly pdeFooterEl?: HTMLElement | null;
  readonly slitsFooterEl?: HTMLElement | null;
  readonly gainFooterEl?: HTMLElement | null;
  readonly relocatedFooterEl?: HTMLElement | null;
  readonly fidelityFooterEl?: HTMLElement | null;
  readonly latencyFooterEl?: HTMLElement | null;
}

export interface HUDCallbacks {
  readonly onSelectInputPreset: (presetIndex: number) => void;
  readonly onToggleSlit: (slitIndex: number) => void;
  readonly onSoloSlit: (slitIndex: number) => void;
  readonly onRampChange: (rampValue: number) => void;
  readonly onTogglePlayRamp: () => void;
  readonly onToggleRampOrder: () => void;
  readonly onToggleWeightGamma: () => void;
  readonly onIncoherentHoldChange: (held: boolean) => void;
}

export interface HUDUpdatePayload {
  readonly state: RenderControlState;
  readonly meta: ScenarioMetadata;
  readonly composed: ComposedWavefield;
  readonly inputVector: readonly number[];
  readonly rampValue: number;
  readonly rampPlaying: boolean;
}

interface PhasorPlotHandles {
  readonly labelEl: HTMLElement;
  readonly magEl: HTMLElement;
  readonly stepLines: SVGLineElement[];
  readonly stepDots: SVGCircleElement[];
  readonly resLine: SVGLineElement;
  readonly resDot: SVGCircleElement;
}

function createSvgEl<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs: Record<string, string | number>,
): SVGElementTagNameMap[K] {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, String(v));
  }
  return el;
}

function formatPowerPct(ratio: number): string {
  const pct = ratio * 100;
  if (pct < 0.05) return '0%';
  if (pct < 1) return '<1%';
  if (pct < 10) return `${pct.toFixed(1)}%`;
  return `${Math.round(pct)}%`;
}

function formatGain(gain: number): string {
  if (!Number.isFinite(gain) || gain <= 0) return '0.0×';
  if (gain >= 100) return `${Math.round(gain)}×`;
  return `${gain.toFixed(1)}×`;
}

/**
 * Synchronized v2 Neural / Optical Instrumentation Console:
 *  1. Concrete Real-World Input Card (8×8 handwritten digit / 64-sample audio waveform / LLM prompt)
 *  2. Interactive Slit Toggle Chips (S1–S8, click toggle, dbl-click / long-press solo) +
 *     Progressive 1→8 Superposition Scrubber + Blank⟷Compiled (γ) + Hold-to-Compare "No Interference"
 *  3. Synchronized 8×8 Signed Weight Matrix W → Δn(x,z) with scan cursor & active slit columns
 *  4. Live Exact Complex Phasor Walk SVG (Winner tip-to-tail alignment vs. Cancelled curl-back)
 *  5. Detector Readout Bars (Coherent P_coh vs. Ghost Incoherent P_inc vs. Digital |W x̂|²) + Honest Metrics
 */
export class LightSurfaceHUD {
  private readonly physics: PhysicsSpec;
  private readonly els: HUDMountElements;
  private readonly callbacks: HUDCallbacks;

  // Module 1: Concrete Modality Input Card
  private readonly modalityKickerEl: HTMLElement;
  private readonly modalitySubEl: HTMLElement;
  private readonly modalityNoteEl: HTMLElement;
  private readonly modalityBodyEl: HTMLElement;
  private readonly modalityPresetBarEl: HTMLElement;
  private modalityPresetButtons: HTMLButtonElement[] = [];
  private modalitySlitElements: HTMLElement[] = [];
  private modalityAudioBands: SVGRectElement[] = [];
  private modalityLlmBlankEl: HTMLElement | null = null;

  // Module 2: Slit Chips + Ramp Scrubber + Physics Toggles
  private readonly activeSlitsBadgeEl: HTMLElement;
  private readonly slitButtons: HTMLButtonElement[] = [];
  private readonly slitFillBars: HTMLElement[] = [];
  private readonly slitPolarityEls: HTMLElement[] = [];
  private readonly slitAlphaBars: HTMLElement[] = [];
  private readonly playRampBtn: HTMLButtonElement;
  private readonly rampSlider: HTMLInputElement;
  private readonly rampReadoutEl: HTMLElement;
  private readonly rampOrderBtn: HTMLButtonElement;
  private readonly gammaToggleBtn: HTMLButtonElement;
  private readonly gammaToggleValEl: HTMLElement;
  private readonly incohHoldBtn: HTMLButtonElement;

  // Module 3: 8×8 Signed Weight Matrix
  private readonly matrixScanStageEl: HTMLElement;
  private readonly matrixLayerTagEl: HTMLElement;
  private readonly bakeReportEl: HTMLElement;
  private readonly matrixGridEl: HTMLElement;
  private readonly matrixColHeaders: HTMLElement[] = [];
  private readonly matrixCells: HTMLElement[][] = [];

  // Module 4: Exact Phasor Walk SVGs
  private readonly phasorGainBadgeEl: HTMLElement;
  private readonly phasorWinner: PhasorPlotHandles;
  private readonly phasorCancelled: PhasorPlotHandles;

  // Module 5: Optical Readout Bars & Honest Metrics
  private readonly cosSimBadgeEl: HTMLElement;
  private readonly topPredictionBoxEl: HTMLElement;
  private readonly topLabelEl: HTMLElement;
  private readonly topPredictionEl: HTMLElement;
  private readonly topPeakPctEl: HTMLElement;
  private readonly logitRows: HTMLElement[] = [];
  private readonly logitLabels: HTMLElement[] = [];
  private readonly logitCohFills: HTMLElement[] = [];
  private readonly logitIncOutlines: HTMLElement[] = [];
  private readonly logitRefTicks: HTMLElement[] = [];
  private readonly logitValues: HTMLElement[] = [];
  private readonly metricSlitsEl: HTMLElement;
  private readonly metricGainEl: HTMLElement;
  private readonly metricRelocatedEl: HTMLElement;
  private readonly metricCosineEl: HTMLElement;

  // Dirty-tracking state to avoid DOM churn at 60fps
  private lastModalityKey = '';
  private lastMatrixScenarioKey = '';
  private lastActiveScanCol = -1;
  private lastComposedRef: ComposedWavefield | null = null;
  private lastSlitMaskKey = '';
  private lastIncohHeld = false;
  private lastRenderedIncohMode = false;
  private lastRenderedGammaBucket = -1;
  private lastGammaOn = -1;
  private lastRampPlaying = false;
  private lastRampOrder = '';

  // Cleanup listeners
  private readonly cleanupFns: Array<() => void> = [];

  constructor(
    els: HUDMountElements,
    physics: PhysicsSpec,
    callbacks: HUDCallbacks,
  ) {
    this.els = els;
    this.physics = physics;
    this.callbacks = callbacks;

    const root = els.railContainer;
    root.innerHTML = '';

    // -------------------------------------------------------------------------
    // 1. CONCRETE MODALITY INPUT CARD
    // -------------------------------------------------------------------------
    const modalityMod = document.createElement('div');
    modalityMod.className = 'ls-hud-module ls-hud-modality';
    modalityMod.innerHTML = `
      <div class="ls-hud-head">
        <span class="ls-hud-kicker" data-role="mod-kicker">INPUT · DIGIT GLYPH</span>
        <span class="ls-hud-sub" data-role="mod-sub">8×8 PHASE MASK</span>
      </div>
      <div class="ls-modality-note" data-role="mod-note"></div>
      <div class="ls-modality-body" data-role="mod-body"></div>
      <div class="ls-preset-bar" data-role="mod-presets" role="group" aria-label="Input presets"></div>
    `;
    this.modalityKickerEl = modalityMod.querySelector('[data-role="mod-kicker"]') as HTMLElement;
    this.modalitySubEl = modalityMod.querySelector('[data-role="mod-sub"]') as HTMLElement;
    this.modalityNoteEl = modalityMod.querySelector('[data-role="mod-note"]') as HTMLElement;
    this.modalityBodyEl = modalityMod.querySelector('[data-role="mod-body"]') as HTMLElement;
    this.modalityPresetBarEl = modalityMod.querySelector('[data-role="mod-presets"]') as HTMLElement;

    // -------------------------------------------------------------------------
    // 2. INTERACTIVE SLIT CHIPS (S1–S8) + RAMP SCRUBBER + PHYSICS TOGGLES
    // -------------------------------------------------------------------------
    const slitsMod = document.createElement('div');
    slitsMod.className = 'ls-hud-module ls-hud-slits';
    slitsMod.innerHTML = `
      <div class="ls-hud-head">
        <span class="ls-hud-kicker">INPUT SLITS S1–S8</span>
        <span class="ls-hud-stage" data-role="active-slits-badge">1/8 ON</span>
      </div>
      <div class="ls-slit-grid" data-role="slit-grid" role="group" aria-label="Interactive laser slits S1 through S8"></div>
      <div class="ls-slit-hint">Click toggle · Dbl-click/hold solo · Keys 1–8</div>
      <div class="ls-ramp-row">
        <button type="button" class="ls-mini-btn ls-play-btn" data-role="play-ramp" aria-pressed="false">Play 1→8</button>
        <input type="range" class="ls-ramp-slider" data-role="ramp-slider" min="0" max="8" step="0.01" value="1" aria-label="Progressive slit superposition count" />
        <span class="ls-ramp-val" data-role="ramp-val">1/8</span>
        <button type="button" class="ls-mini-btn ls-order-btn" data-role="ramp-order" title="Toggle slit buildup order">L→R</button>
      </div>
      <div class="ls-physics-row">
        <button type="button" class="ls-toggle-btn" data-role="gamma-toggle" role="switch" aria-checked="false">
          <span class="ls-toggle-dot" aria-hidden="true"></span>
          <span class="ls-toggle-lbl" data-role="gamma-val">Blank (γ=0)</span>
        </button>
        <button type="button" class="ls-hold-btn" data-role="incoh-hold" aria-pressed="false" title="Press and hold to remove optical interference">
          Hold: No Interf.
        </button>
      </div>
    `;
    this.activeSlitsBadgeEl = slitsMod.querySelector('[data-role="active-slits-badge"]') as HTMLElement;
    const slitGrid = slitsMod.querySelector('[data-role="slit-grid"]') as HTMLElement;
    this.playRampBtn = slitsMod.querySelector('[data-role="play-ramp"]') as HTMLButtonElement;
    this.rampSlider = slitsMod.querySelector('[data-role="ramp-slider"]') as HTMLInputElement;
    this.rampReadoutEl = slitsMod.querySelector('[data-role="ramp-val"]') as HTMLElement;
    this.rampOrderBtn = slitsMod.querySelector('[data-role="ramp-order"]') as HTMLButtonElement;
    this.gammaToggleBtn = slitsMod.querySelector('[data-role="gamma-toggle"]') as HTMLButtonElement;
    this.gammaToggleValEl = slitsMod.querySelector('[data-role="gamma-val"]') as HTMLElement;
    this.incohHoldBtn = slitsMod.querySelector('[data-role="incoh-hold"]') as HTMLButtonElement;

    for (let m = 0; m < 8; m++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ls-slit-chip';
      btn.setAttribute('role', 'switch');
      btn.setAttribute('aria-checked', 'false');
      btn.setAttribute('aria-label', `Toggle Slit S${m + 1} (double-click to solo)`);
      btn.dataset.slit = String(m);

      const fill = document.createElement('span');
      fill.className = 'ls-slit-fill';
      fill.setAttribute('aria-hidden', 'true');

      const pol = document.createElement('span');
      pol.className = 'ls-slit-pol';
      pol.textContent = '+';

      const lbl = document.createElement('span');
      lbl.className = 'ls-slit-lbl';
      lbl.textContent = `S${m + 1}`;

      const alphaBar = document.createElement('span');
      alphaBar.className = 'ls-slit-alpha';
      alphaBar.setAttribute('aria-hidden', 'true');

      btn.appendChild(fill);
      btn.appendChild(pol);
      btn.appendChild(lbl);
      btn.appendChild(alphaBar);
      slitGrid.appendChild(btn);

      this.slitButtons.push(btn);
      this.slitFillBars.push(fill);
      this.slitPolarityEls.push(pol);
      this.slitAlphaBars.push(alphaBar);

      // Click = toggle; Double-click OR 420ms touch/pointer long-press = solo
      let longPressTimer = 0;
      let longPressTriggered = false;

      const cancelLongPress = (): void => {
        if (longPressTimer) {
          window.clearTimeout(longPressTimer);
          longPressTimer = 0;
        }
      };

      const onPtrDown = (e: PointerEvent): void => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        longPressTriggered = false;
        cancelLongPress();
        longPressTimer = window.setTimeout(() => {
          longPressTimer = 0;
          longPressTriggered = true;
          this.callbacks.onSoloSlit(m);
        }, 420);
      };

      const onClick = (): void => {
        if (longPressTriggered) {
          longPressTriggered = false;
          return;
        }
        this.callbacks.onToggleSlit(m);
      };

      const onDblClick = (e: MouseEvent): void => {
        e.preventDefault();
        cancelLongPress();
        this.callbacks.onSoloSlit(m);
      };

      btn.addEventListener('pointerdown', onPtrDown);
      btn.addEventListener('pointerup', cancelLongPress);
      btn.addEventListener('pointercancel', cancelLongPress);
      btn.addEventListener('pointerleave', cancelLongPress);
      btn.addEventListener('click', onClick);
      btn.addEventListener('dblclick', onDblClick);

      this.cleanupFns.push(() => {
        cancelLongPress();
        btn.removeEventListener('pointerdown', onPtrDown);
        btn.removeEventListener('pointerup', cancelLongPress);
        btn.removeEventListener('pointercancel', cancelLongPress);
        btn.removeEventListener('pointerleave', cancelLongPress);
        btn.removeEventListener('click', onClick);
        btn.removeEventListener('dblclick', onDblClick);
      });
    }

    // Wire ramp scrubber & physics controls
    const onPlayClick = (): void => this.callbacks.onTogglePlayRamp();
    const onRampInput = (): void => {
      this.callbacks.onRampChange(parseFloat(this.rampSlider.value));
    };
    const onOrderClick = (): void => this.callbacks.onToggleRampOrder();
    const onGammaClick = (): void => this.callbacks.onToggleWeightGamma();

    const setIncohHeld = (held: boolean): void => {
      if (held === this.lastIncohHeld) return;
      this.lastIncohHeld = held;
      this.incohHoldBtn.classList.toggle('is-held', held);
      this.incohHoldBtn.setAttribute('aria-pressed', held ? 'true' : 'false');
      this.callbacks.onIncoherentHoldChange(held);
    };

    const onIncohDown = (e: PointerEvent): void => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      try {
        this.incohHoldBtn.setPointerCapture(e.pointerId);
      } catch {
        // Ignore synthetic capture failures
      }
      setIncohHeld(true);
    };
    const onIncohUp = (): void => setIncohHeld(false);
    const onIncohKeyDown = (e: KeyboardEvent): void => {
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        setIncohHeld(true);
      }
    };
    const onIncohKeyUp = (e: KeyboardEvent): void => {
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        setIncohHeld(false);
      }
    };

    this.playRampBtn.addEventListener('click', onPlayClick);
    this.rampSlider.addEventListener('input', onRampInput);
    this.rampOrderBtn.addEventListener('click', onOrderClick);
    this.gammaToggleBtn.addEventListener('click', onGammaClick);
    this.incohHoldBtn.addEventListener('pointerdown', onIncohDown);
    this.incohHoldBtn.addEventListener('pointerup', onIncohUp);
    this.incohHoldBtn.addEventListener('pointercancel', onIncohUp);
    this.incohHoldBtn.addEventListener('lostpointercapture', onIncohUp);
    this.incohHoldBtn.addEventListener('blur', onIncohUp);
    this.incohHoldBtn.addEventListener('keydown', onIncohKeyDown);
    this.incohHoldBtn.addEventListener('keyup', onIncohKeyUp);

    this.cleanupFns.push(() => {
      this.playRampBtn.removeEventListener('click', onPlayClick);
      this.rampSlider.removeEventListener('input', onRampInput);
      this.rampOrderBtn.removeEventListener('click', onOrderClick);
      this.gammaToggleBtn.removeEventListener('click', onGammaClick);
      this.incohHoldBtn.removeEventListener('pointerdown', onIncohDown);
      this.incohHoldBtn.removeEventListener('pointerup', onIncohUp);
      this.incohHoldBtn.removeEventListener('pointercancel', onIncohUp);
      this.incohHoldBtn.removeEventListener('lostpointercapture', onIncohUp);
      this.incohHoldBtn.removeEventListener('blur', onIncohUp);
      this.incohHoldBtn.removeEventListener('keydown', onIncohKeyDown);
      this.incohHoldBtn.removeEventListener('keyup', onIncohKeyUp);
    });

    // -------------------------------------------------------------------------
    // 3. SYNCHRONIZED 8×8 SIGNED WEIGHT MATRIX W → Δn(x,z)
    // -------------------------------------------------------------------------
    const matMod = document.createElement('div');
    matMod.className = 'ls-hud-module ls-hud-matrix';
    matMod.innerHTML = `
      <div class="ls-hud-head">
        <span class="ls-hud-kicker">8×8 WEIGHTS → Δn(x,z) MASK</span>
        <span class="ls-hud-stage" data-role="scan-stage">z=0.00mm</span>
      </div>
      <div class="ls-matrix-subrow">
        <span class="ls-matrix-layer" data-role="layer-tag">optical.linear</span>
        <span class="ls-matrix-legend">
          <i class="ls-dot-pos"></i>+add
          <i class="ls-dot-neg"></i>&minus;sub
        </span>
      </div>
      <div class="ls-matrix-colheads" data-role="col-heads"></div>
      <div class="ls-matrix-grid" data-role="matrix-grid" role="img" aria-label="8 by 8 signed weight matrix heatmap"></div>
      <div class="ls-matrix-subrow ls-bake-report">
        <span class="ls-matrix-layer" data-role="bake-report"></span>
      </div>
    `;
    this.matrixScanStageEl = matMod.querySelector('[data-role="scan-stage"]') as HTMLElement;
    this.matrixLayerTagEl = matMod.querySelector('[data-role="layer-tag"]') as HTMLElement;
    this.bakeReportEl = matMod.querySelector('[data-role="bake-report"]') as HTMLElement;
    const colHeadsWrap = matMod.querySelector('[data-role="col-heads"]') as HTMLElement;
    this.matrixGridEl = matMod.querySelector('[data-role="matrix-grid"]') as HTMLElement;

    for (let c = 0; c < 8; c++) {
      const h = document.createElement('span');
      h.className = 'ls-matrix-ch';
      h.textContent = `S${c + 1}`;
      colHeadsWrap.appendChild(h);
      this.matrixColHeaders.push(h);
    }

    for (let r = 0; r < 8; r++) {
      const rowCells: HTMLElement[] = [];
      for (let c = 0; c < 8; c++) {
        const cell = document.createElement('span');
        cell.className = 'ls-matrix-cell';
        this.matrixGridEl.appendChild(cell);
        rowCells.push(cell);
      }
      this.matrixCells.push(rowCells);
    }

    // -------------------------------------------------------------------------
    // 4. LIVE EXACT COMPLEX PHASOR WALK SVG (WINNER VS. CANCELLED)
    // -------------------------------------------------------------------------
    const phasorMod = document.createElement('div');
    phasorMod.className = 'ls-hud-module ls-hud-phasor';
    phasorMod.innerHTML = `
      <div class="ls-hud-head">
        <span class="ls-hud-kicker">PHASOR WALK Σ αₘx̂ₘMⱼₘ</span>
        <span class="ls-hud-fidelity" data-role="phasor-gain">Γ 1.0×</span>
      </div>
      <div class="ls-phasor-pair" data-role="phasor-pair"></div>
    `;
    this.phasorGainBadgeEl = phasorMod.querySelector('[data-role="phasor-gain"]') as HTMLElement;
    const phasorPair = phasorMod.querySelector('[data-role="phasor-pair"]') as HTMLElement;
    this.phasorWinner = this.buildPhasorCard('WINNER (+)', 'is-winner');
    this.phasorCancelled = this.buildPhasorCard('CANCELLED (−)', 'is-cancelled');
    phasorPair.appendChild(this.phasorWinner.labelEl.parentElement!.parentElement!);
    phasorPair.appendChild(this.phasorCancelled.labelEl.parentElement!.parentElement!);

    // -------------------------------------------------------------------------
    // 5. OPTICAL PREDICTION OUTPUT BARS & HONEST METRICS
    // -------------------------------------------------------------------------
    const logitMod = document.createElement('div');
    logitMod.className = 'ls-hud-module ls-hud-logits';
    logitMod.innerHTML = `
      <div class="ls-hud-head">
        <span class="ls-hud-kicker">DETECTOR READOUT |E(x,L)|²</span>
        <span class="ls-hud-fidelity" data-role="cos-sim">cos 0.00</span>
      </div>
      <div class="ls-top-prediction" data-role="top-box">
        <span class="ls-top-label" data-role="top-label">PREDICTED</span>
        <span class="ls-top-token" data-role="top-token">—</span>
        <span class="ls-top-peak" data-role="top-peak">0% pk</span>
      </div>
      <div class="ls-logit-legend">
        <span><i class="ls-leg-coh"></i>Coherent</span>
        <span><i class="ls-leg-inc"></i>Incoherent</span>
        <span><i class="ls-leg-ref"></i>|Wx̂|² ref</span>
      </div>
      <div class="ls-logit-list" data-role="logit-list"></div>
      <div class="ls-honest-metrics">
        <div class="ls-hm-item">
          <span class="ls-hm-k">SLITS</span>
          <span class="ls-hm-v" data-role="hm-slits">1/8</span>
        </div>
        <div class="ls-hm-item">
          <span class="ls-hm-k">GAIN Γ</span>
          <span class="ls-hm-v" data-role="hm-gain">1.0×</span>
        </div>
        <div class="ls-hm-item">
          <span class="ls-hm-k">RELOC M(L)</span>
          <span class="ls-hm-v" data-role="hm-reloc">0.0%</span>
        </div>
        <div class="ls-hm-item">
          <span class="ls-hm-k">COSINE</span>
          <span class="ls-hm-v" data-role="hm-cos">0.00</span>
        </div>
      </div>
    `;
    this.cosSimBadgeEl = logitMod.querySelector('[data-role="cos-sim"]') as HTMLElement;
    this.topPredictionBoxEl = logitMod.querySelector('[data-role="top-box"]') as HTMLElement;
    this.topLabelEl = logitMod.querySelector('[data-role="top-label"]') as HTMLElement;
    this.topPredictionEl = logitMod.querySelector('[data-role="top-token"]') as HTMLElement;
    this.topPeakPctEl = logitMod.querySelector('[data-role="top-peak"]') as HTMLElement;
    this.metricSlitsEl = logitMod.querySelector('[data-role="hm-slits"]') as HTMLElement;
    this.metricGainEl = logitMod.querySelector('[data-role="hm-gain"]') as HTMLElement;
    this.metricRelocatedEl = logitMod.querySelector('[data-role="hm-reloc"]') as HTMLElement;
    this.metricCosineEl = logitMod.querySelector('[data-role="hm-cos"]') as HTMLElement;
    const logitList = logitMod.querySelector('[data-role="logit-list"]') as HTMLElement;

    for (let k = 0; k < 8; k++) {
      const row = document.createElement('div');
      row.className = 'ls-logit-row';

      const lbl = document.createElement('span');
      lbl.className = 'ls-logit-lbl';
      lbl.textContent = `y${k}`;

      const track = document.createElement('div');
      track.className = 'ls-logit-track';

      const incOutline = document.createElement('div');
      incOutline.className = 'ls-logit-inc';
      incOutline.title = 'Incoherent sum P_inc / pRef';

      const cohFill = document.createElement('div');
      cohFill.className = 'ls-logit-fill';

      const refTick = document.createElement('div');
      refTick.className = 'ls-logit-ref';
      refTick.title = 'Digital reference |W x̂|²';

      track.appendChild(incOutline);
      track.appendChild(cohFill);
      track.appendChild(refTick);

      const val = document.createElement('span');
      val.className = 'ls-logit-val';
      val.textContent = '0%';

      row.appendChild(lbl);
      row.appendChild(track);
      row.appendChild(val);
      logitList.appendChild(row);

      this.logitRows.push(row);
      this.logitLabels.push(lbl);
      this.logitCohFills.push(cohFill);
      this.logitIncOutlines.push(incOutline);
      this.logitRefTicks.push(refTick);
      this.logitValues.push(val);
    }

    root.appendChild(modalityMod);
    root.appendChild(slitsMod);
    root.appendChild(matMod);
    root.appendChild(phasorMod);
    root.appendChild(logitMod);

    if (this.els.pdeFooterEl) {
      this.els.pdeFooterEl.textContent = this.physics.pde;
    }
  }

  private buildPhasorCard(title: string, variantClass: string): PhasorPlotHandles {
    const card = document.createElement('div');
    card.className = `ls-phasor-card ${variantClass}`;

    const head = document.createElement('div');
    head.className = 'ls-phasor-head';
    const labelEl = document.createElement('span');
    labelEl.className = 'ls-phasor-lbl';
    labelEl.textContent = title;
    const magEl = document.createElement('span');
    magEl.className = 'ls-phasor-mag';
    magEl.textContent = '|A|=0.00';
    head.appendChild(labelEl);
    head.appendChild(magEl);

    const svg = createSvgEl('svg', {
      viewBox: '-1.2 -1.2 2.4 2.4',
      class: 'ls-phasor-svg',
      role: 'img',
      'aria-label': `${title} complex phasor walk`,
    });

    // Concentric polar rings + Re/Im axes
    svg.appendChild(createSvgEl('circle', { cx: 0, cy: 0, r: 1.0, class: 'ls-ph-ring' }));
    svg.appendChild(createSvgEl('circle', { cx: 0, cy: 0, r: 0.5, class: 'ls-ph-ring ls-ph-ring-inner' }));
    svg.appendChild(createSvgEl('line', { x1: -1.12, y1: 0, x2: 1.12, y2: 0, class: 'ls-ph-axis' }));
    svg.appendChild(createSvgEl('line', { x1: 0, y1: -1.12, x2: 0, y2: 1.12, class: 'ls-ph-axis' }));

    const stepLines: SVGLineElement[] = [];
    const stepDots: SVGCircleElement[] = [];
    for (let m = 0; m < 8; m++) {
      const line = createSvgEl('line', {
        x1: 0,
        y1: 0,
        x2: 0,
        y2: 0,
        class: 'ls-ph-step',
      });
      const dot = createSvgEl('circle', {
        cx: 0,
        cy: 0,
        r: 0.045,
        class: 'ls-ph-dot',
      });
      svg.appendChild(line);
      svg.appendChild(dot);
      stepLines.push(line);
      stepDots.push(dot);
    }

    const resLine = createSvgEl('line', {
      x1: 0,
      y1: 0,
      x2: 0,
      y2: 0,
      class: 'ls-ph-resultant',
    });
    const resDot = createSvgEl('circle', {
      cx: 0,
      cy: 0,
      r: 0.085,
      class: 'ls-ph-res-dot',
    });
    svg.appendChild(resLine);
    svg.appendChild(resDot);

    card.appendChild(head);
    card.appendChild(svg);

    return { labelEl, magEl, stepLines, stepDots, resLine, resDot };
  }

  /**
   * One line with the results measured when this pattern was baked (the simulated device uses
   * published, demonstrated parameters: see manifest.physics.parameterSources).
   */
  private renderBakeReport(meta: ScenarioMetadata): void {
    const m = meta.metrics;
    const p = this.physics;
    if (!this.bakeReportEl || typeof m.operatorFidelity !== 'number') return;
    const parts = [
      `Simulated: fidelity ${m.operatorFidelity.toFixed(3)}`,
      typeof m.classCorrect === 'number' ? `${m.classCorrect}/8 correct` : null,
      `${(m.targetPowerShare * 100).toFixed(1)}% to target`,
      typeof m.targetInsertionLossDb === 'number' ? `${m.targetInsertionLossDb.toFixed(1)} dB loss` : null,
      typeof m.deltaNPeakToPeak === 'number' ? `Δn ${(m.deltaNPeakToPeak * 1e3).toFixed(2)}×10⁻³ p-p` : null,
      `${m.opticalLatencyPs.toFixed(0)} ps`,
    ].filter((v): v is string => v !== null);
    const sources = p.parameterSources ?? [];
    const projections = sources.filter((s) => s.status === 'projection');
    if (projections.length > 0) {
      // Any parameter beyond what has been demonstrated is named on screen, not only in the tooltip
      parts.push(`PROJECTION: ${projections.map((s) => `${s.name} ${s.value}`).join(', ')}`);
    }
    this.bakeReportEl.textContent = parts.join(' · ');
    const lines = [
      `${p.slabLengthMm} mm × ${p.slabWidthMm} mm slab, ${p.material}. ` +
        (projections.length > 0
          ? `Projected (not yet demonstrated): ${projections.map((s) => s.name).join(', ')}.`
          : 'All device parameters at published, demonstrated values.'),
      ...sources.map((s) => `${s.name}: ${s.value} (${s.status}; ${s.source})`),
      'Loss counts only light that misses the 8 output beams; material, facet and coupling losses are not included.',
    ];
    this.bakeReportEl.title = lines.join('\n');
  }

  private renderModalityCard(
    meta: ScenarioMetadata,
    presetIndex: number,
    inputVector: readonly number[],
    winnerLabel: string,
  ): void {
    const mod = meta.modality;
    this.modalitySlitElements = [];
    this.modalityAudioBands = [];
    this.modalityLlmBlankEl = null;
    this.modalityBodyEl.innerHTML = '';
    this.modalityPresetBarEl.innerHTML = '';
    this.modalityPresetButtons = [];

    if (mod.kind === 'image') {
      this.modalityKickerEl.textContent = 'INPUT · DIGIT GLYPH';
      this.modalitySubEl.textContent = '8×8 PHASE MASK';
      this.modalityNoteEl.textContent =
        '8×8 bitmap digit glyph through binary phase mask K ∈ {−1, +1}⁸ˣ⁸ → 8 signed laser slits';
      this.renderImageModality(mod, presetIndex);
    } else if (mod.kind === 'audio') {
      this.modalityKickerEl.textContent = 'INPUT · AUDIO WAVE';
      this.modalitySubEl.textContent = `${(mod.sampleRateHz / 1000).toFixed(1)} kHz · DCT-II`;
      this.modalityNoteEl.textContent = mod.subtitle || '';
      this.renderAudioModality(mod, presetIndex, inputVector);
    } else {
      this.modalityKickerEl.textContent = 'INPUT · TOY TOKEN TASK';
      this.modalitySubEl.textContent = 'HADAMARD H₈';
      this.modalityNoteEl.textContent = mod.subtitle || '';
      this.renderLlmModality(mod, presetIndex, inputVector, winnerLabel);
    }

    // Build preset selector buttons
    const labels = mod.presetLabels;
    this.modalityPresetBarEl.className =
      labels.length >= 6 ? 'ls-preset-bar is-grid' : 'ls-preset-bar is-row';

    labels.forEach((label, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `ls-preset-btn${idx === presetIndex ? ' is-active' : ''}`;
      btn.setAttribute('aria-pressed', idx === presetIndex ? 'true' : 'false');
      btn.textContent = label;
      btn.addEventListener('click', () => {
        this.callbacks.onSelectInputPreset(idx);
      });
      this.modalityPresetBarEl.appendChild(btn);
      this.modalityPresetButtons.push(btn);
    });
  }

  private renderImageModality(mod: ImageModalityData, presetIndex: number): void {
    const safeIdx = clamp(presetIndex, 0, Math.max(0, mod.glyphs.length - 1));
    const glyph = mod.glyphs[safeIdx] ?? [];

    const wrap = document.createElement('div');
    wrap.className = 'ls-digit-wrap';

    const grid = document.createElement('div');
    grid.className = 'ls-digit-grid';
    grid.setAttribute('role', 'img');
    grid.setAttribute(
      'aria-label',
      `8 by 8 digit glyph ${mod.presetLabels[safeIdx] ?? safeIdx} encoded into slits S1 through S8`,
    );

    for (let r = 0; r < 8; r++) {
      const rowEl = document.createElement('div');
      rowEl.className = 'ls-digit-row';
      rowEl.dataset.slitRow = String(r);
      rowEl.title = `Row ${r + 1} → Slit S${r + 1} (click to toggle)`;
      rowEl.addEventListener('click', () => this.callbacks.onToggleSlit(r));

      const tag = document.createElement('span');
      tag.className = 'ls-digit-rowtag';
      tag.textContent = `S${r + 1}`;
      rowEl.appendChild(tag);

      const line = glyph[r] ?? '........';
      for (let c = 0; c < 8; c++) {
        const lit = line[c] === '#';
        const sign = mod.phaseMask[r]?.[c] ?? 1;
        const px = document.createElement('span');
        px.className = lit
          ? sign >= 0
            ? 'ls-digit-px is-lit is-pos'
            : 'ls-digit-px is-lit is-neg'
          : 'ls-digit-px';
        rowEl.appendChild(px);
      }

      grid.appendChild(rowEl);
      this.modalitySlitElements.push(rowEl);
    }

    // Translucent multi-layer handwritten ink overlay directly over the 8×8 pixel grid
    const digitKey = String(mod.presetLabels[safeIdx] ?? safeIdx).trim();
    const spec = HANDWRITTEN_DIGIT_STROKES[digitKey];
    if (spec && spec.main.length > 0) {
      const inkSvg = createSvgEl('svg', {
        viewBox: '0 0 8 8',
        class: 'ls-digit-ink-overlay',
        'aria-hidden': 'true',
      });

      const filterId = `ls-ink-soft-${digitKey}`;
      const defs = createSvgEl('defs', {});
      const filter = createSvgEl('filter', {
        id: filterId,
        x: '-25%',
        y: '-25%',
        width: '150%',
        height: '150%',
      });
      filter.appendChild(createSvgEl('feGaussianBlur', { stdDeviation: '0.26' }));
      defs.appendChild(filter);
      inkSvg.appendChild(defs);

      // Layer 1: Soft translucent ink-bleed feather (analog paper/sensor anti-aliasing)
      const haloGroup = createSvgEl('g', {
        class: 'ls-ink-layer-halo',
        filter: `url(#${filterId})`,
      });
      // Layer 2: Translucent handwritten ink wash (lets +1/-1 phase pixels shine through)
      const washGroup = createSvgEl('g', { class: 'ls-ink-layer-wash' });
      // Layer 3: Natural downstroke pen-pressure swell
      const pressureGroup = createSvgEl('g', { class: 'ls-ink-layer-pressure' });
      // Layer 4: Delicate pen-nib centerline
      const nibGroup = createSvgEl('g', { class: 'ls-ink-layer-nib' });

      for (const d of spec.main) {
        haloGroup.appendChild(createSvgEl('path', { d, class: 'ls-ink-halo' }));
        washGroup.appendChild(createSvgEl('path', { d, class: 'ls-ink-wash' }));
        nibGroup.appendChild(createSvgEl('path', { d, class: 'ls-ink-nib' }));
      }
      for (const d of spec.pressure) {
        pressureGroup.appendChild(createSvgEl('path', { d, class: 'ls-ink-pressure' }));
      }

      inkSvg.appendChild(haloGroup);
      inkSvg.appendChild(washGroup);
      inkSvg.appendChild(pressureGroup);
      inkSvg.appendChild(nibGroup);
      grid.appendChild(inkSvg);
    }

    const legend = document.createElement('div');
    legend.className = 'ls-digit-legend';
    legend.innerHTML = `
      <div class="ls-digit-readout">
        <span class="ls-digit-badge">DIGIT ${mod.presetLabels[safeIdx] ?? safeIdx}</span>
        <span class="ls-digit-note">S<sub>r+1</sub> = Σ<sub>c</sub> px · K<sub>r,c</sub></span>
      </div>
      <div class="ls-digit-signs">
        <span><i class="ls-sign-ink"></i>Illustrative ink</span>
        <span><i class="ls-sign-pos"></i>+1 (0 rad)</span>
        <span><i class="ls-sign-neg"></i>&minus;1 (&pi; rad)</span>
      </div>
    `;

    wrap.appendChild(grid);
    wrap.appendChild(legend);
    this.modalityBodyEl.appendChild(wrap);
  }

  private renderAudioModality(
    mod: AudioModalityData,
    presetIndex: number,
    inputVector: readonly number[],
  ): void {
    const safeIdx = clamp(presetIndex, 0, Math.max(0, mod.presetWaveforms.length - 1));
    const samples = mod.presetWaveforms[safeIdx] ?? [];
    const n = Math.max(1, samples.length);
    const maxAbs = Math.max(
      0.15,
      ...samples.map((s) => Math.abs(s)),
    );

    const w = 256;
    const h = 66;
    const midY = 30;
    const amp = 22;

    const svg = createSvgEl('svg', {
      viewBox: `0 0 ${w} ${h}`,
      class: 'ls-audio-svg',
      role: 'img',
      'aria-label': `64-sample audio waveform ${mod.presetLabels[safeIdx] ?? ''} split into 8 slit bands`,
    });

    const bandW = w / 8;
    for (let m = 0; m < 8; m++) {
      const sign = (inputVector[m] ?? 0) >= 0 ? 'is-pos' : 'is-neg';
      const rect = createSvgEl('rect', {
        x: (m * bandW + 0.8).toFixed(2),
        y: 2,
        width: (bandW - 1.6).toFixed(2),
        height: h - 14,
        rx: 2,
        class: `ls-audio-band ${sign}`,
      });
      rect.addEventListener('click', () => this.callbacks.onToggleSlit(m));
      svg.appendChild(rect);
      this.modalityAudioBands.push(rect);

      const lbl = createSvgEl('text', {
        x: ((m + 0.5) * bandW).toFixed(1),
        y: h - 2,
        'text-anchor': 'middle',
        class: 'ls-audio-band-lbl',
      });
      lbl.textContent = `S${m + 1}`;
      svg.appendChild(lbl);
    }

    // Zero baseline
    svg.appendChild(
      createSvgEl('line', {
        x1: 0,
        y1: midY,
        x2: w,
        y2: midY,
        class: 'ls-audio-zero',
      }),
    );

    // 64-sample waveform path
    const pts: string[] = [];
    for (let i = 0; i < n; i++) {
      const x = ((i + 0.5) / n) * w;
      const y = midY - (samples[i] / maxAbs) * amp;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    svg.appendChild(
      createSvgEl('polyline', {
        points: pts.join(' '),
        class: 'ls-audio-wave',
      }),
    );

    this.modalityBodyEl.appendChild(svg);
  }

  private renderLlmModality(
    mod: LlmModalityData,
    presetIndex: number,
    inputVector: readonly number[],
    winnerLabel: string,
  ): void {
    const promptBox = document.createElement('div');
    promptBox.className = 'ls-llm-prompt';

    const prefixSpan = document.createElement('span');
    prefixSpan.className = 'ls-llm-prefix';
    // The prompt shown must be the selected preset's prompt, not always the default one.
    const presetLabel = mod.presetLabels[clamp(presetIndex, 0, Math.max(0, mod.presetLabels.length - 1))] ?? '';
    const presetPrefix = presetLabel.replace(/\s*_{2,}\s*$/, '').trim();
    prefixSpan.textContent = presetPrefix || mod.promptPrefix;

    const blankSpan = document.createElement('span');
    blankSpan.className = 'ls-llm-blank';
    blankSpan.textContent = `[ ${winnerLabel || mod.promptBlank} ]`;
    this.modalityLlmBlankEl = blankSpan;

    promptBox.appendChild(prefixSpan);
    promptBox.appendChild(blankSpan);
    this.modalityBodyEl.appendChild(promptBox);

    const featGrid = document.createElement('div');
    featGrid.className = 'ls-llm-features';

    const maxAbs = Math.max(0.15, ...inputVector.map((v) => Math.abs(v)));
    for (let m = 0; m < 8; m++) {
      const val = inputVector[m] ?? 0;
      const row = document.createElement('div');
      row.className = `ls-llm-feat ${val >= 0 ? 'is-pos' : 'is-neg'}`;
      row.title = `S${m + 1}: ${mod.featureNames[m] ?? `f${m}`} (${val >= 0 ? '+' : ''}${val.toFixed(2)})`;
      row.addEventListener('click', () => this.callbacks.onToggleSlit(m));

      const name = document.createElement('span');
      name.className = 'ls-llm-fname';
      name.textContent = `${m + 1}·${mod.featureNames[m] ?? `f${m}`}`;

      const barWrap = document.createElement('span');
      barWrap.className = 'ls-llm-fbar-wrap';
      const bar = document.createElement('span');
      bar.className = 'ls-llm-fbar';
      bar.style.width = `${Math.round(clamp(Math.abs(val) / maxAbs, 0.08, 1) * 100)}%`;
      barWrap.appendChild(bar);

      row.appendChild(name);
      row.appendChild(barWrap);
      featGrid.appendChild(row);
      this.modalitySlitElements.push(row);
    }

    this.modalityBodyEl.appendChild(featGrid);
  }

  private updatePhasorPlot(
    plot: PhasorPlotHandles,
    title: string,
    reArr: Float64Array,
    imArr: Float64Array,
    inputVector: readonly number[],
    scale: number,
  ): void {
    let curX = 0;
    let curY = 0;

    for (let m = 0; m < 8; m++) {
      const re = reArr[m] ?? 0;
      const im = imArr[m] ?? 0;
      const mag = Math.hypot(re, im);
      const nextX = curX + re;
      const nextY = curY + im;

      const line = plot.stepLines[m];
      const dot = plot.stepDots[m];

      if (mag > 1e-5) {
        const x1 = clamp(curX * scale, -1.12, 1.12);
        const y1 = clamp(-curY * scale, -1.12, 1.12);
        const x2 = clamp(nextX * scale, -1.12, 1.12);
        const y2 = clamp(-nextY * scale, -1.12, 1.12);
        line.setAttribute('x1', x1.toFixed(3));
        line.setAttribute('y1', y1.toFixed(3));
        line.setAttribute('x2', x2.toFixed(3));
        line.setAttribute('y2', y2.toFixed(3));
        line.setAttribute(
          'class',
          (inputVector[m] ?? 0) >= 0 ? 'ls-ph-step is-pos' : 'ls-ph-step is-neg',
        );
        line.style.display = '';

        dot.setAttribute('cx', x2.toFixed(3));
        dot.setAttribute('cy', y2.toFixed(3));
        dot.setAttribute(
          'class',
          (inputVector[m] ?? 0) >= 0 ? 'ls-ph-dot is-pos' : 'ls-ph-dot is-neg',
        );
        dot.style.display = '';
      } else {
        line.style.display = 'none';
        dot.style.display = 'none';
      }

      curX = nextX;
      curY = nextY;
    }

    const resMag = Math.hypot(curX, curY);
    const rx = clamp(curX * scale, -1.12, 1.12);
    const ry = clamp(-curY * scale, -1.12, 1.12);
    plot.resLine.setAttribute('x2', rx.toFixed(3));
    plot.resLine.setAttribute('y2', ry.toFixed(3));
    plot.resDot.setAttribute('cx', rx.toFixed(3));
    plot.resDot.setAttribute('cy', ry.toFixed(3));
    plot.labelEl.textContent = title;
    plot.magEl.textContent = `|A|=${resMag.toFixed(2)}`;
  }

  public update(payload: HUDUpdatePayload): void {
    const { state, meta, composed, inputVector, rampValue, rampPlaying } = payload;
    const scanZ = clamp(state.scanZ, 0, 1);
    const zMm = scanZ * this.physics.slabLengthMm;
    const activeStage = activeStageFromProgress(state.stageProgress);
    const winnerIdx = clamp(composed.winnerIndex, 0, 7);
    const cancelledIdx = clamp(composed.cancelledIndex, 0, 7);
    const winnerLabel = meta.outputLabels[winnerIdx] ?? `y${winnerIdx}`;
    const cancelledLabel = meta.outputLabels[cancelledIdx] ?? `y${cancelledIdx}`;

    // Stage badge & z-scan overlay
    if (this.els.badgeEl) {
      this.els.badgeEl.textContent = CHAPTERS[activeStage].topologyBadge;
    }
    if (this.els.zScanOverlayEl) {
      this.els.zScanOverlayEl.textContent = `z-scan: ${zMm.toFixed(2)} / ${this.physics.slabLengthMm.toFixed(1)} mm`;
    }

    const activeScanCol = clamp(Math.floor(scanZ * 8), 0, 7);
    this.matrixScanStageEl.textContent = `z=${zMm.toFixed(2)}mm · col ${activeScanCol + 1}`;

    // 1. Rebuild Concrete Modality Input Card when scenario or preset changes
    const modalityKey = `${meta.id}:${state.inputPresetIndex}`;
    if (modalityKey !== this.lastModalityKey) {
      this.lastModalityKey = modalityKey;
      this.renderModalityCard(meta, state.inputPresetIndex, inputVector, winnerLabel);
    } else if (this.modalityLlmBlankEl && meta.modality.kind === 'llm') {
      this.modalityLlmBlankEl.textContent = `[ ${winnerLabel} ]`;
    }

    // 2. Sync Slit Chips (S1–S8), Ramp Scrubber, Gamma Toggle, Modality Row Highlights
    const maxInputAbs = Math.max(0.15, ...inputVector.map((v) => Math.abs(v)));
    const slitMaskParts: string[] = [];
    let onCount = 0;

    for (let m = 0; m < 8; m++) {
      const a = clamp(state.slitAlpha[m] ?? 0, 0, 1);
      const xVal = inputVector[m] ?? 0;
      const isOn = a > 0.12;
      if (isOn) onCount++;
      slitMaskParts.push(`${Math.round(a * 20)}:${xVal >= 0 ? '+' : '-'}`);

      const btn = this.slitButtons[m];
      btn.classList.toggle('is-on', isOn);
      btn.classList.toggle('is-pos', xVal >= 0);
      btn.classList.toggle('is-neg', xVal < 0);
      btn.setAttribute('aria-checked', isOn ? 'true' : 'false');

      const fillPct = Math.round(clamp(Math.abs(xVal) / maxInputAbs, 0.08, 1) * 100);
      this.slitFillBars[m].style.height = `${fillPct}%`;
      this.slitPolarityEls[m].textContent = xVal >= 0 ? '+' : '−';
      this.slitAlphaBars[m].style.transform = `scaleX(${a.toFixed(3)})`;
    }

    const activeSlitsLabel = `${onCount}/8 ON`;
    this.activeSlitsBadgeEl.textContent = activeSlitsLabel;

    const slitMaskKey = `${modalityKey}|${slitMaskParts.join(',')}`;
    if (slitMaskKey !== this.lastSlitMaskKey) {
      this.lastSlitMaskKey = slitMaskKey;
      for (let m = 0; m < 8; m++) {
        const isOn = (state.slitAlpha[m] ?? 0) > 0.12;
        this.modalitySlitElements[m]?.classList.toggle('is-slit-on', isOn);
        this.modalitySlitElements[m]?.classList.toggle('is-slit-off', !isOn);
        this.modalityAudioBands[m]?.classList.toggle('is-slit-on', isOn);
        this.modalityAudioBands[m]?.classList.toggle('is-slit-off', !isOn);
        this.matrixColHeaders[m]?.classList.toggle('is-slit-on', isOn);
        this.matrixColHeaders[m]?.classList.toggle('is-slit-off', !isOn);
        for (let r = 0; r < 8; r++) {
          this.matrixCells[r][m]?.classList.toggle('is-slit-muted', !isOn);
        }
      }
    }

    // Ramp scrubber sync (don't fight active pointer drag unless value differs meaningfully)
    const sliderStr = clamp(rampValue, 0, 8).toFixed(2);
    if (document.activeElement !== this.rampSlider && this.rampSlider.value !== sliderStr) {
      this.rampSlider.value = sliderStr;
    }
    this.rampReadoutEl.textContent =
      Math.abs(rampValue - Math.round(rampValue)) < 0.05
        ? `${Math.round(rampValue)}/8`
        : `${rampValue.toFixed(1)}/8`;

    if (rampPlaying !== this.lastRampPlaying) {
      this.lastRampPlaying = rampPlaying;
      this.playRampBtn.classList.toggle('is-active', rampPlaying);
      this.playRampBtn.setAttribute('aria-pressed', rampPlaying ? 'true' : 'false');
      this.playRampBtn.textContent = rampPlaying ? 'Stop' : 'Play 1→8';
    }

    if (state.rampOrder !== this.lastRampOrder) {
      this.lastRampOrder = state.rampOrder;
      this.rampOrderBtn.textContent = state.rampOrder === 'center' ? 'Center' : 'L→R';
    }

    const gammaVal = clamp(state.weightGamma, 0, 1);
    const gammaOnInt = Math.round(gammaVal * 100);
    if (gammaOnInt !== this.lastGammaOn) {
      this.lastGammaOn = gammaOnInt;
      const isCompiled = gammaVal >= 0.5;
      this.gammaToggleBtn.classList.toggle('is-compiled', isCompiled);
      this.gammaToggleBtn.setAttribute('aria-checked', isCompiled ? 'true' : 'false');
      // Only the two end states are simulated (blank Δn = 0 and the full compiled pattern);
      // the field shown switches at γ = 0.5, so label the state actually displayed.
      this.gammaToggleValEl.textContent = isCompiled ? 'Compiled (γ=1)' : 'Blank (γ=0)';
      this.matrixGridEl.classList.toggle('is-blank-slab', gammaVal < 0.08);
    }

    // 3. Update 8×8 Weight Matrix cell colors when scenario changes
    const matrixKey = `${meta.id}`;
    if (matrixKey !== this.lastMatrixScenarioKey) {
      this.lastMatrixScenarioKey = matrixKey;
      const modelSubtitle =
        meta.modality.kind === 'image'
          ? 'Synthetic digit template bank · 8×8'
          : meta.modality.kind === 'audio'
            ? 'Fixed 8-pt DCT-II filterbank'
            : 'Fixed Hadamard H₈/√8 (toy)';
      this.matrixLayerTagEl.textContent = modelSubtitle;
      this.renderBakeReport(meta);

      let maxW = 0.01;
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          maxW = Math.max(maxW, Math.abs(meta.weightMatrix[r]?.[c] ?? 0));
        }
      }

      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const w = meta.weightMatrix[r]?.[c] ?? 0;
          const mag = clamp(Math.abs(w) / maxW, 0, 1);
          const cell = this.matrixCells[r][c];
          const alpha = (0.14 + mag * 0.84).toFixed(2);
          cell.style.backgroundColor =
            w >= 0 ? `rgba(52, 211, 153, ${alpha})` : `rgba(251, 113, 133, ${alpha})`;
          cell.title = `W[${meta.outputLabels[r] ?? r}, S${c + 1}] = ${w >= 0 ? '+' : ''}${w.toFixed(3)}`;
        }
      }
    }

    // Highlight active sweeping scan column on weight matrix
    if (activeScanCol !== this.lastActiveScanCol) {
      if (this.lastActiveScanCol >= 0) {
        this.matrixColHeaders[this.lastActiveScanCol]?.classList.remove('is-scan');
        for (let r = 0; r < 8; r++) {
          this.matrixCells[r][this.lastActiveScanCol]?.classList.remove('is-scan');
        }
      }
      this.matrixColHeaders[activeScanCol]?.classList.add('is-scan');
      for (let r = 0; r < 8; r++) {
        this.matrixCells[r][activeScanCol]?.classList.add('is-scan');
      }
      this.lastActiveScanCol = activeScanCol;
    }

    // 4 & 5. Update Phasor Walk + Detector Output Bars + Honest Metrics when composed field changes
    const showIncoherent = state.incoherentCompare > 0.5;
    const gammaBucket = gammaVal > 0.15 ? 1 : 0;
    if (
      composed !== this.lastComposedRef ||
      showIncoherent !== this.lastRenderedIncohMode ||
      gammaBucket !== this.lastRenderedGammaBucket
    ) {
      this.lastComposedRef = composed;
      this.lastRenderedIncohMode = showIncoherent;
      this.lastRenderedGammaBucket = gammaBucket;

      // Compute shared complex-plane scale across winner & cancelled walks so lengths compare honestly
      const winRe = composed.phasorsRe[winnerIdx] ?? new Float64Array(8);
      const winIm = composed.phasorsIm[winnerIdx] ?? new Float64Array(8);
      const canRe = composed.phasorsRe[cancelledIdx] ?? new Float64Array(8);
      const canIm = composed.phasorsIm[cancelledIdx] ?? new Float64Array(8);

      let maxExtent = 0.2;
      for (const pair of [
        [winRe, winIm],
        [canRe, canIm],
      ] as const) {
        let px = 0;
        let py = 0;
        for (let m = 0; m < 8; m++) {
          px += pair[0][m] ?? 0;
          py += pair[1][m] ?? 0;
          maxExtent = Math.max(maxExtent, Math.hypot(px, py));
        }
      }
      const scale = 1.0 / (maxExtent * 1.12);

      this.updatePhasorPlot(
        this.phasorWinner,
        `WIN · ${winnerLabel}`,
        winRe,
        winIm,
        inputVector,
        scale,
      );
      this.updatePhasorPlot(
        this.phasorCancelled,
        `CANCEL · ${cancelledLabel}`,
        canRe,
        canIm,
        inputVector,
        scale,
      );

      const gainStr = formatGain(composed.winnerCoherentGain);
      this.phasorGainBadgeEl.textContent = `Γ ${gainStr}`;

      // Detector readout bars — fixed scenario pRef normalization (NEVER per-frame normalized!)
      const pRef = Math.max(meta.refs.pRef, 1e-6);
      const maxTargetPower = Math.max(...meta.targetPowers, 1e-6);
      const winPowerRatio = clamp(
        (showIncoherent
          ? composed.incoherentPowers[winnerIdx]
          : composed.coherentPowers[winnerIdx]) / pRef,
        0,
        1.25,
      );

      const isUncompiled = gammaVal < 0.5;
      this.topPredictionBoxEl.classList.toggle('is-uncompiled', isUncompiled || showIncoherent);
      if (onCount === 0) {
        this.topLabelEl.textContent = 'NO INPUT';
        this.topPredictionEl.textContent = '—';
        this.topPeakPctEl.textContent = '0% pk';
      } else if (isUncompiled) {
        this.topLabelEl.textContent = 'BLANK SLAB (γ=0)';
        this.topPredictionEl.textContent = 'No weights loaded';
        this.topPeakPctEl.textContent = `${formatPowerPct(winPowerRatio)} raw`;
      } else if (showIncoherent) {
        this.topLabelEl.textContent = 'NO INTERFERENCE';
        this.topPredictionEl.textContent = `"${winnerLabel}" (flat)`;
        this.topPeakPctEl.textContent = `${formatPowerPct(winPowerRatio)} inc`;
      } else {
        this.topLabelEl.textContent = 'PREDICTED';
        this.topPredictionEl.textContent = `"${winnerLabel}"`;
        this.topPeakPctEl.textContent = `${formatPowerPct(winPowerRatio)} pk`;
      }

      for (let k = 0; k < 8; k++) {
        const cohRatio = clamp((composed.coherentPowers[k] ?? 0) / pRef, 0, 1.15);
        const incRatio = clamp((composed.incoherentPowers[k] ?? 0) / pRef, 0, 1.15);
        const refRatio = clamp((composed.digitalRefPowers[k] ?? 0) / maxTargetPower, 0, 1.0);
        const activeRatio = showIncoherent ? incRatio : cohRatio;

        const isTop = onCount > 0 && k === winnerIdx;
        this.logitRows[k].classList.toggle('is-top', isTop);
        this.logitRows[k].classList.toggle('is-incoh-mode', showIncoherent);
        this.logitLabels[k].textContent = meta.outputLabels[k] ?? `y${k}`;

        this.logitCohFills[k].style.width = `${clamp(activeRatio * 100, activeRatio > 1e-4 ? 1.5 : 0, 100).toFixed(1)}%`;
        this.logitIncOutlines[k].style.width = `${clamp(incRatio * 100, incRatio > 1e-4 ? 1.5 : 0, 100).toFixed(1)}%`;
        this.logitRefTicks[k].style.left = `${clamp(refRatio * 100, 0, 99).toFixed(1)}%`;
        this.logitRefTicks[k].style.opacity = gammaVal > 0.15 ? '0.92' : '0.28';
        this.logitValues[k].textContent = formatPowerPct(activeRatio);
        const lblName = meta.outputLabels[k] ?? `y${k}`;
        this.logitRows[k].title = isTop
          ? isUncompiled
            ? `Sensor "${lblName}": highest raw light (${formatPowerPct(activeRatio)} of reference) on blank slab (γ=0, no weights)`
            : `Sensor "${lblName}": MOST LIGHT hitting sensor (${formatPowerPct(activeRatio)} of reference) → Prediction`
          : activeRatio < 0.04
            ? `Sensor "${lblName}": LEAST LIGHT hitting sensor (${formatPowerPct(activeRatio)}) — waves cancel destructively here`
            : `Sensor "${lblName}": ${formatPowerPct(activeRatio)} of reference light hitting this photodiode`;
      }

      // Honest metrics (never inflated!)
      const cosVal = clamp(composed.cosineVsDigital, 0, 1);
      const relocPct = clamp(composed.relocatedFractionM * 100, 0, 200);
      const slitsText = `${composed.activeSlitCount}/8`;

      this.cosSimBadgeEl.textContent = `cos ${cosVal.toFixed(3)}`;
      this.metricSlitsEl.textContent = slitsText;
      this.metricGainEl.textContent = gainStr;
      this.metricRelocatedEl.textContent = `${relocPct.toFixed(1)}%`;
      this.metricCosineEl.textContent = cosVal.toFixed(3);

      // Sync bottom hardware footer telemetry
      if (this.els.slitsFooterEl) {
        this.els.slitsFooterEl.textContent = slitsText;
      }
      if (this.els.gainFooterEl) {
        this.els.gainFooterEl.textContent = gainStr;
      }
      if (this.els.relocatedFooterEl) {
        this.els.relocatedFooterEl.textContent = `${relocPct.toFixed(1)}%`;
      }
      if (this.els.fidelityFooterEl) {
        this.els.fidelityFooterEl.textContent = `${(cosVal * 100).toFixed(1)}%`;
      }
      if (this.els.latencyFooterEl) {
        this.els.latencyFooterEl.textContent = `${meta.metrics.opticalLatencyPs.toFixed(1)} ps`;
      }
    }
  }

  public destroy(): void {
    for (const fn of this.cleanupFns) {
      fn();
    }
    this.cleanupFns.length = 0;
  }
}
