import type { PhysicsSpec, RenderControlState, ScenarioMetadata } from './types';
import { CHAPTERS, activeChapterFromProgress, clamp } from './chapters';
import { interpolateScenarioTelemetry } from './loader';

export interface HUDMountElements {
  readonly railContainer: HTMLElement;
  readonly badgeEl?: HTMLElement | null;
  readonly zScanOverlayEl?: HTMLElement | null;
  readonly pdeFooterEl?: HTMLElement | null;
  readonly fidelityFooterEl?: HTMLElement | null;
  readonly energyFooterEl?: HTMLElement | null;
  readonly latencyFooterEl?: HTMLElement | null;
}

/**
 * Synchronized Side Neural / Optical Telemetry Rail:
 *  - Input Vector x (8 channels)
 *  - Compiled 8x8 Signed Weight Matrix W (+ emerald additions / - coral subtractions)
 *    with a live glowing column scan cursor locked to scanZ
 *  - Constructive (+) / Destructive (-) Interference Balance Meter
 *  - Optical Matrix Output & Softmax Logit Prediction bars
 */
export class LightSurfaceHUD {
  private readonly scenarios: readonly ScenarioMetadata[];
  private readonly physics: PhysicsSpec;
  private readonly els: HUDMountElements;

  // Cached DOM refs for 60fps zero-thrash updates
  private readonly inputBarFills: HTMLElement[] = [];
  private readonly inputBarLabels: HTMLElement[] = [];
  private readonly matrixCells: HTMLElement[][] = [];
  private readonly matrixColHeaders: HTMLElement[] = [];
  private readonly matrixScanStageEl: HTMLElement;
  private readonly matrixLayerTagEl: HTMLElement;
  private readonly interfPosBarEl: HTMLElement;
  private readonly interfNegBarEl: HTMLElement;
  private readonly interfPosValEl: HTMLElement;
  private readonly interfNegValEl: HTMLElement;
  private readonly logitRows: HTMLElement[] = [];
  private readonly logitLabels: HTMLElement[] = [];
  private readonly logitBarFills: HTMLElement[] = [];
  private readonly logitValues: HTMLElement[] = [];
  private readonly cosSimBadgeEl: HTMLElement;
  private readonly topTokenEl: HTMLElement;

  private lastActiveStage = -1;
  private lastScenarioKey = '';

  constructor(
    els: HUDMountElements,
    scenarios: readonly ScenarioMetadata[],
    physics: PhysicsSpec,
  ) {
    this.els = els;
    this.scenarios = scenarios;
    this.physics = physics;

    const root = els.railContainer;
    root.innerHTML = '';

    // 1. Input Vector x module
    const inputMod = document.createElement('div');
    inputMod.className = 'ls-hud-module ls-hud-input';
    inputMod.innerHTML = `
      <div class="ls-hud-head">
        <span class="ls-hud-kicker">INPUT VECTOR x</span>
        <span class="ls-hud-sub">8-CH LASER</span>
      </div>
      <div class="ls-input-bars" data-role="input-bars"></div>
    `;
    const inputBarsWrap = inputMod.querySelector('[data-role="input-bars"]') as HTMLElement;
    for (let i = 0; i < 8; i++) {
      const col = document.createElement('div');
      col.className = 'ls-input-col';
      const track = document.createElement('div');
      track.className = 'ls-input-track';
      const fill = document.createElement('div');
      fill.className = 'ls-input-fill';
      track.appendChild(fill);
      const lbl = document.createElement('span');
      lbl.className = 'ls-input-lbl';
      lbl.textContent = `x${i}`;
      col.appendChild(track);
      col.appendChild(lbl);
      inputBarsWrap.appendChild(col);
      this.inputBarFills.push(fill);
      this.inputBarLabels.push(lbl);
    }

    // 2. Compiled 8x8 Weight Matrix W module
    const matMod = document.createElement('div');
    matMod.className = 'ls-hud-module ls-hud-matrix';
    matMod.innerHTML = `
      <div class="ls-hud-head">
        <span class="ls-hud-kicker">WEIGHTS W → Δn(x,z)</span>
        <span class="ls-hud-stage" data-role="scan-stage">z=0.00mm</span>
      </div>
      <div class="ls-matrix-subrow">
        <span class="ls-matrix-layer" data-role="layer-tag">mlp.down_proj</span>
        <span class="ls-matrix-legend">
          <i class="ls-dot-pos"></i>+add
          <i class="ls-dot-neg"></i>&minus;sub
        </span>
      </div>
      <div class="ls-matrix-colheads" data-role="col-heads"></div>
      <div class="ls-matrix-grid" data-role="matrix-grid" role="img" aria-label="8 by 8 signed neural weight matrix heatmap"></div>
    `;
    this.matrixScanStageEl = matMod.querySelector('[data-role="scan-stage"]') as HTMLElement;
    this.matrixLayerTagEl = matMod.querySelector('[data-role="layer-tag"]') as HTMLElement;
    const colHeadsWrap = matMod.querySelector('[data-role="col-heads"]') as HTMLElement;
    const gridWrap = matMod.querySelector('[data-role="matrix-grid"]') as HTMLElement;

    for (let c = 0; c < 8; c++) {
      const h = document.createElement('span');
      h.className = 'ls-matrix-ch';
      h.textContent = String(c);
      colHeadsWrap.appendChild(h);
      this.matrixColHeaders.push(h);
    }

    for (let r = 0; r < 8; r++) {
      const rowCells: HTMLElement[] = [];
      for (let c = 0; c < 8; c++) {
        const cell = document.createElement('span');
        cell.className = 'ls-matrix-cell';
        gridWrap.appendChild(cell);
        rowCells.push(cell);
      }
      this.matrixCells.push(rowCells);
    }

    // 3. Constructive / Destructive Interference Meter
    const interfMod = document.createElement('div');
    interfMod.className = 'ls-hud-module ls-hud-interf';
    interfMod.innerHTML = `
      <div class="ls-hud-head">
        <span class="ls-hud-kicker">INTERFERENCE BALANCE</span>
        <span class="ls-hud-sub">AT SCAN z</span>
      </div>
      <div class="ls-interf-bar">
        <div class="ls-interf-pos" data-role="interf-pos"></div>
        <div class="ls-interf-neg" data-role="interf-neg"></div>
      </div>
      <div class="ls-interf-nums">
        <span class="ls-interf-pos-txt">+ CONSTRUCTIVE <strong data-role="interf-pos-val">62%</strong></span>
        <span class="ls-interf-neg-txt">&minus; CANCEL <strong data-role="interf-neg-val">38%</strong></span>
      </div>
    `;
    this.interfPosBarEl = interfMod.querySelector('[data-role="interf-pos"]') as HTMLElement;
    this.interfNegBarEl = interfMod.querySelector('[data-role="interf-neg"]') as HTMLElement;
    this.interfPosValEl = interfMod.querySelector('[data-role="interf-pos-val"]') as HTMLElement;
    this.interfNegValEl = interfMod.querySelector('[data-role="interf-neg-val"]') as HTMLElement;

    // 4. Optical Matrix Output & Softmax Logit Readout
    const logitMod = document.createElement('div');
    logitMod.className = 'ls-hud-module ls-hud-logits';
    logitMod.innerHTML = `
      <div class="ls-hud-head">
        <span class="ls-hud-kicker">OPTICAL LOGITS |E(x,L)|²</span>
        <span class="ls-hud-fidelity" data-role="cos-sim">cos 0.98</span>
      </div>
      <div class="ls-top-prediction">
        <span class="ls-top-label">PREDICTED TOKEN</span>
        <span class="ls-top-token" data-role="top-token">"light"</span>
      </div>
      <div class="ls-logit-list" data-role="logit-list"></div>
    `;
    this.cosSimBadgeEl = logitMod.querySelector('[data-role="cos-sim"]') as HTMLElement;
    this.topTokenEl = logitMod.querySelector('[data-role="top-token"]') as HTMLElement;
    const logitList = logitMod.querySelector('[data-role="logit-list"]') as HTMLElement;

    for (let k = 0; k < 8; k++) {
      const row = document.createElement('div');
      row.className = 'ls-logit-row';
      const lbl = document.createElement('span');
      lbl.className = 'ls-logit-lbl';
      lbl.textContent = `y${k}`;
      const track = document.createElement('div');
      track.className = 'ls-logit-track';
      const fill = document.createElement('div');
      fill.className = 'ls-logit-fill';
      track.appendChild(fill);
      const val = document.createElement('span');
      val.className = 'ls-logit-val';
      val.textContent = '0%';
      row.appendChild(lbl);
      row.appendChild(track);
      row.appendChild(val);
      logitList.appendChild(row);
      this.logitRows.push(row);
      this.logitLabels.push(lbl);
      this.logitBarFills.push(fill);
      this.logitValues.push(val);
    }

    root.appendChild(inputMod);
    root.appendChild(matMod);
    root.appendChild(interfMod);
    root.appendChild(logitMod);

    if (this.els.pdeFooterEl) {
      this.els.pdeFooterEl.textContent = this.physics.pde;
    }
  }

  public update(state: RenderControlState): void {
    const count = this.scenarios.length;
    if (count === 0) return;

    const idxA = ((state.scenarioIndex % count) + count) % count;
    const idxB =
      state.targetScenarioIndex !== undefined
        ? ((state.targetScenarioIndex % count) + count) % count
        : idxA;
    const blend = clamp(state.scenarioBlend ?? 0, 0, 1);
    const metaA = this.scenarios[idxA];
    const metaB = this.scenarios[idxB];
    const activeMeta = blend > 0.5 ? metaB : metaA;
    const scanZ = clamp(state.scanZ, 0, 1);

    const telemetry = interpolateScenarioTelemetry(metaA, metaB, blend, scanZ);
    const zMm = scanZ * this.physics.slabLengthMm;

    // Update stage header badge & corner z-scan telemetry
    const activeChapter = activeChapterFromProgress(state.chapterProgress);
    if (this.els.badgeEl) {
      this.els.badgeEl.textContent = CHAPTERS[activeChapter].topologyBadge;
    }
    if (this.els.zScanOverlayEl) {
      this.els.zScanOverlayEl.textContent = `z-scan: ${zMm.toFixed(2)} / ${this.physics.slabLengthMm.toFixed(1)} mm`;
    }
    this.matrixScanStageEl.textContent = `z=${zMm.toFixed(2)}mm · col ${telemetry.activeWeightStage}`;

    // Update Input Vector + Matrix Weights + Logit Bars when scenario or blend changes
    const scenarioKey = `${idxA}:${idxB}:${Math.round(blend * 40)}`;
    if (scenarioKey !== this.lastScenarioKey) {
      this.lastScenarioKey = scenarioKey;
      this.matrixLayerTagEl.textContent = `${activeMeta.modelTag} · ${activeMeta.layerTag}`;

      // Input vector bars
      for (let i = 0; i < 8; i++) {
        const v =
          (metaA.inputVector[i] ?? 0) * (1 - blend) + (metaB.inputVector[i] ?? 0) * blend;
        this.inputBarFills[i].style.height = `${Math.round(clamp(v, 0.05, 1) * 100)}%`;
        this.inputBarLabels[i].textContent = activeMeta.inputLabels[i] ?? `x${i}`;
      }

      // 8x8 Weight Matrix cell colors
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const wA = metaA.weightMatrix[r]?.[c] ?? 0;
          const wB = metaB.weightMatrix[r]?.[c] ?? 0;
          const w = wA * (1 - blend) + wB * blend;
          const mag = clamp(Math.abs(w), 0, 1);
          const cell = this.matrixCells[r][c];
          if (w >= 0) {
            const alpha = (0.14 + mag * 0.84).toFixed(2);
            cell.style.backgroundColor = `rgba(52, 211, 153, ${alpha})`;
          } else {
            const alpha = (0.14 + mag * 0.84).toFixed(2);
            cell.style.backgroundColor = `rgba(251, 113, 133, ${alpha})`;
          }
          cell.title = `W[${r},${c}] = ${w >= 0 ? '+' : ''}${w.toFixed(2)}`;
        }
      }

      // Output logits & softmax probabilities
      let topIdx = 0;
      const blendedProbs: number[] = [];
      for (let k = 0; k < 8; k++) {
        const p =
          (metaA.softmaxProbs[k] ?? 0) * (1 - blend) + (metaB.softmaxProbs[k] ?? 0) * blend;
        blendedProbs.push(p);
        if (p > blendedProbs[topIdx]) topIdx = k;
      }
      const maxProb = Math.max(...blendedProbs, 0.01);

      for (let k = 0; k < 8; k++) {
        const prob = blendedProbs[k];
        const barPct = clamp((prob / maxProb) * 100, 4, 100);
        const isTop = k === topIdx;
        this.logitRows[k].classList.toggle('is-top', isTop);
        this.logitLabels[k].textContent = activeMeta.outputLabels[k] ?? `y${k}`;
        this.logitBarFills[k].style.width = `${barPct.toFixed(1)}%`;
        this.logitValues[k].textContent = `${Math.round(prob * 100)}%`;
      }

      const cosSim =
        metaA.metrics.cosineSimilarity * (1 - blend) + metaB.metrics.cosineSimilarity * blend;
      const energyCons =
        metaA.metrics.energyConservation * (1 - blend) + metaB.metrics.energyConservation * blend;
      const latencyPs =
        metaA.metrics.opticalLatencyPs * (1 - blend) + metaB.metrics.opticalLatencyPs * blend;

      this.cosSimBadgeEl.textContent = `cos ${cosSim.toFixed(4)}`;
      this.topTokenEl.textContent = `"${activeMeta.outputLabels[topIdx] ?? `y${topIdx}`}"`;

      if (this.els.fidelityFooterEl) {
        this.els.fidelityFooterEl.textContent = `${(cosSim * 100).toFixed(2)}%`;
      }
      if (this.els.energyFooterEl) {
        this.els.energyFooterEl.textContent = `${(energyCons * 100).toFixed(1)}%`;
      }
      if (this.els.latencyFooterEl) {
        this.els.latencyFooterEl.textContent = `${latencyPs.toFixed(1)} ps`;
      }
    }

    // Highlight active weight column synchronized to sweeping 3D scanZ
    const activeStage = clamp(telemetry.activeWeightStage, 0, 7);
    if (activeStage !== this.lastActiveStage) {
      if (this.lastActiveStage >= 0) {
        this.matrixColHeaders[this.lastActiveStage]?.classList.remove('is-active');
        for (let r = 0; r < 8; r++) {
          this.matrixCells[r][this.lastActiveStage]?.classList.remove('is-scan');
        }
      }
      this.matrixColHeaders[activeStage]?.classList.add('is-active');
      for (let r = 0; r < 8; r++) {
        this.matrixCells[r][activeStage]?.classList.add('is-scan');
      }
      this.lastActiveStage = activeStage;
    }

    // Update live constructive / destructive interference balance meter
    const posPct = clamp(telemetry.constructiveFraction * 100, 5, 95);
    const negPct = 100 - posPct;
    this.interfPosBarEl.style.width = `${posPct.toFixed(1)}%`;
    this.interfNegBarEl.style.width = `${negPct.toFixed(1)}%`;
    this.interfPosValEl.textContent = `${Math.round(posPct)}%`;
    this.interfNegValEl.textContent = `${Math.round(negPct)}%`;
  }
}
