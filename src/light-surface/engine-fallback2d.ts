/**
 * Aspheric AI — Light Surface v2 High-DPI Isometric Canvas2D Fallback Engine
 *
 * Implements the exact same `LightSurfaceRenderer` contract as `LightSurfaceEngine`
 * (`updateComposed`, `render`, `resize`, `destroy`) for environments where WebGL is
 * unavailable. Renders occluded ridgelines, signed interference coloring, ghost
 * incoherent reference curves, Poynting streamlines, Pockels cutaway, scan curtain,
 * and coherent-vs-ghost output logit bars using fixed scenario normalization.
 */

import type {
  ComposedWavefield,
  PhysicsSpec,
  RenderControlState,
  ScenarioMetadata,
} from './types';
import {
  clamp,
  type CameraPose,
  type LightSurfaceRenderer,
} from './engine-webgl';
import { extractPoyntingPolylines, type PoyntingPolyline } from './compose';

interface Pt2D {
  x: number;
  y: number;
}

const DEFAULT_CHANNEL_X: readonly number[] = [
  -0.77, -0.55, -0.33, -0.11, 0.11, 0.33, 0.55, 0.77,
];

function projectIso(
  u: number,
  v: number,
  h: number,
  ox: number,
  oy: number,
  ux: number,
  uy: number,
  vx: number,
  vy: number,
  hScale: number,
): Pt2D {
  return {
    x: ox + (u - 0.5) * ux + (v - 0.5) * vx,
    y: oy + (u - 0.5) * uy + (v - 0.5) * vy - h * hScale,
  };
}

export class Fallback2DLightSurfaceEngine implements LightSurfaceRenderer {
  public readonly kind = 'canvas2d' as const;

  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private currentComposed: ComposedWavefield | null = null;
  private currentMeta: ScenarioMetadata | null = null;
  private currentInputVector: readonly number[] = [1, 1, 1, 1, 1, 1, 1, 1];
  private channelX: readonly number[] = DEFAULT_CHANNEL_X;
  private cachedPolylines: PoyntingPolyline[] = [];

  private width = 760;
  private height = 460;
  private dpr = 1;
  private hasSized = false;

  constructor(canvas: HTMLCanvasElement, physics?: PhysicsSpec) {
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not initialize 2D fallback canvas context');
    }
    this.canvas = canvas;
    this.ctx = ctx;
    if (physics) {
      this.channelX = physics.channelX;
    }
  }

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
      this.channelX = physics.channelX;
    }
    this.cachedPolylines = extractPoyntingPolylines(composed, 20);
  }

  public resize(width?: number, height?: number, dpr?: number): void {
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
        if (this.hasSized) {
          return;
        }
        w = Math.round(this.canvas.width / resolvedDpr) || 760;
        h = Math.round(this.canvas.height / resolvedDpr) || 460;
      } else {
        w = rect.width;
        h = rect.height;
      }
    }
    const resolvedW = Math.max(240, Math.round(w));
    const resolvedH = Math.max(180, Math.round(h));
    if (
      this.hasSized &&
      resolvedW === this.width &&
      resolvedH === this.height &&
      resolvedDpr === this.dpr
    ) {
      return;
    }
    this.hasSized = true;
    this.dpr = resolvedDpr;
    this.width = resolvedW;
    this.height = resolvedH;
    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);
  }

  private sampleField(
    composed: ComposedWavefield,
    iRef: number,
    u: number,
    v: number,
  ): {
    cohNorm: number;
    incNorm: number;
    interfNorm: number;
    dnScaled: number;
  } {
    const { nx, nz, t0Rgba, t1Rgba } = composed;
    const ix = Math.min(nx - 1, Math.max(0, Math.round(u * (nx - 1))));
    const iz = Math.min(nz - 1, Math.max(0, Math.round(v * (nz - 1))));
    const o = (iz * nx + ix) << 2;

    const er = t0Rgba[o];
    const ei = t0Rgba[o + 1];
    const I = er * er + ei * ei;
    const Iinc = Math.max(0, t0Rgba[o + 2]);
    const S = Math.max(0, t0Rgba[o + 3]);
    const dI = I - Iinc;
    const eps = 1e-4 * iRef;

    const posN = dI > 0 ? clamp(dI / Math.max(S * S - Iinc, eps), 0, 1) : 0;
    const negN = dI < 0 ? clamp(-dI / Math.max(Iinc, eps), 0, 1) : 0;

    return {
      cohNorm: clamp(I / iRef, 0, 2.2),
      incNorm: clamp(Iinc / iRef, 0, 2.2),
      interfNorm: posN - negN,
      dnScaled: t1Rgba[o + 3],
    };
  }

  public render(state: RenderControlState, _cameraOverride?: CameraPose): void {
    const ctx = this.ctx;
    const composed = this.currentComposed;
    const meta = this.currentMeta;

    const stage = clamp(Math.round(state.stageProgress), 0, 5);
    const scanZ = clamp(state.scanZ, 0, 1);
    const gamma = clamp(state.weightGamma, 0, 1);
    const incMix = clamp(state.incoherentCompare, 0, 1);
    const iRef = Math.max(meta?.refs.iRef ?? 1.0, 1e-6);
    const pRef = Math.max(meta?.refs.pRef ?? 1.0, 1e-9);

    const VW = 760;
    const VH = 460;

    ctx.save();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.fillStyle = '#070b14';
    ctx.fillRect(0, 0, this.width, this.height);

    const scale = Math.min(this.width / VW, this.height / VH);
    const tx = (this.width - VW * scale) * 0.5;
    const ty = (this.height - VH * scale) * 0.5;
    ctx.translate(tx, ty);
    ctx.scale(scale, scale);

    // Subtle precision background grid
    ctx.strokeStyle = 'rgba(148, 184, 224, 0.045)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let gx = 32; gx < VW; gx += 32) {
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, VH);
    }
    for (let gy = 32; gy < VH; gy += 32) {
      ctx.moveTo(0, gy);
      ctx.lineTo(VW, gy);
    }
    ctx.stroke();

    const ox = 380;
    const oy = stage === 2 ? 302 : 258;
    const ux = 310;
    const uy = -78;
    const vx = 290;
    const vy = 122;
    const hScale = stage === 2 ? 68 : 92;

    // 1. Chamfered dark dielectric LiNbO3 crystal base slab
    const c00 = projectIso(0, 0, 0, ox, oy, ux, uy, vx, vy, 1);
    const c10 = projectIso(1, 0, 0, ox, oy, ux, uy, vx, vy, 1);
    const c11 = projectIso(1, 1, 0, ox, oy, ux, uy, vx, vy, 1);
    const c01 = projectIso(0, 1, 0, ox, oy, ux, uy, vx, vy, 1);
    const th = 26;

    ctx.fillStyle = 'rgba(12, 22, 42, 0.92)';
    ctx.beginPath();
    ctx.moveTo(c00.x, c00.y);
    ctx.lineTo(c01.x, c01.y);
    ctx.lineTo(c01.x, c01.y + th);
    ctx.lineTo(c00.x, c00.y + th);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(9, 16, 32, 0.95)';
    ctx.beginPath();
    ctx.moveTo(c01.x, c01.y);
    ctx.lineTo(c11.x, c11.y);
    ctx.lineTo(c11.x, c11.y + th);
    ctx.lineTo(c01.x, c01.y + th);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(13, 24, 46, 0.86)';
    ctx.beginPath();
    ctx.moveTo(c00.x, c00.y);
    ctx.lineTo(c10.x, c10.y);
    ctx.lineTo(c11.x, c11.y);
    ctx.lineTo(c01.x, c01.y);
    ctx.closePath();
    ctx.fill();

    // 2. 8 Glowing Input Slit Ports on z = 0 (phase 0 = cyan, phase pi = amber/coral)
    for (let m = 0; m < 8; m++) {
      const alpha = clamp(state.slitAlpha[m] ?? 0, 0, 1);
      const xVal = this.currentInputVector[m] ?? 0;
      const uPort = ((this.channelX[m] ?? 0) + 1) * 0.5;
      const pPort = projectIso(uPort, -0.02, 0, ox, oy, ux, uy, vx, vy, 1);
      const isPos = xVal >= 0;
      const radius = 2.6 + alpha * Math.min(1.3, Math.abs(xVal)) * 3.4;

      ctx.beginPath();
      ctx.arc(pPort.x, pPort.y, radius, 0, Math.PI * 2);
      if (alpha < 0.02) {
        ctx.fillStyle = 'rgba(51, 65, 85, 0.45)';
      } else {
        ctx.fillStyle = isPos
          ? `rgba(56, 189, 248, ${(0.45 + 0.55 * alpha).toFixed(2)})`
          : `rgba(251, 146, 60, ${(0.45 + 0.55 * alpha).toFixed(2)})`;
      }
      ctx.fill();
    }

    if (!composed) {
      ctx.restore();
      return;
    }

    const slices = 46;
    const cols = 64;

    // 3. Occluded Ridgeline Wavefield Surface with exact signed interference coloring
    for (let iz = 0; iz < slices; iz++) {
      const v = iz / (slices - 1);
      const pStart = projectIso(0, v, 0, ox, oy, ux, uy, vx, vy, hScale);
      const pEnd = projectIso(1, v, 0, ox, oy, ux, uy, vx, vy, hScale);

      // Occluding dark skirt
      ctx.beginPath();
      for (let ix = 0; ix < cols; ix++) {
        const u = ix / (cols - 1);
        const s = this.sampleField(composed, iRef, u, v);
        const hVal = s.cohNorm * (1 - incMix) + s.incNorm * incMix;
        const p = projectIso(u, v, hVal, ox, oy, ux, uy, vx, vy, hScale);
        if (ix === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.lineTo(pEnd.x, pEnd.y);
      ctx.lineTo(pStart.x, pStart.y);
      ctx.closePath();
      ctx.fillStyle = 'rgba(8, 14, 27, 0.84)';
      ctx.fill();

      // Ghost incoherent reference curve on Stage 3 (V07) every 3rd slice
      if ((stage === 3 || incMix > 0.05) && iz % 3 === 0) {
        ctx.save();
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        for (let ix = 0; ix < cols; ix++) {
          const u = ix / (cols - 1);
          const s = this.sampleField(composed, iRef, u, v);
          const p = projectIso(u, v, s.incNorm, ox, oy, ux, uy, vx, vy, hScale);
          if (ix === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle = 'rgba(203, 213, 225, 0.34)';
        ctx.lineWidth = 0.9;
        ctx.stroke();
        ctx.restore();
      }

      // Signed-interference colored ridge curve
      const showSigned = (stage === 1 || stage === 3 || stage === 5) && incMix < 0.85;
      const isEdge = iz === 0 || iz === slices - 1;
      for (let ix = 0; ix < cols - 1; ix++) {
        const u0 = ix / (cols - 1);
        const u1 = (ix + 1) / (cols - 1);
        const s0 = this.sampleField(composed, iRef, u0, v);
        const s1 = this.sampleField(composed, iRef, u1, v);
        const h0 = s0.cohNorm * (1 - incMix) + s0.incNorm * incMix;
        const h1 = s1.cohNorm * (1 - incMix) + s1.incNorm * incMix;
        const p0 = projectIso(u0, v, h0, ox, oy, ux, uy, vx, vy, hScale);
        const p1 = projectIso(u1, v, h1, ox, oy, ux, uy, vx, vy, hScale);

        const interf = (s0.interfNorm + s1.interfNorm) * 0.5 * (1 - incMix);
        let strokeCol: string;
        if (isEdge) {
          strokeCol = '#e0f2fe';
        } else if (showSigned && interf > 0.12) {
          strokeCol = `rgba(56, 205, 252, ${(0.42 + 0.55 * interf).toFixed(2)})`;
        } else if (showSigned && interf < -0.12) {
          strokeCol = `rgba(248, 104, 134, ${(0.38 + 0.50 * -interf).toFixed(2)})`;
        } else {
          strokeCol = `rgba(74, 147, 212, ${(0.28 + 0.62 * v).toFixed(2)})`;
        }

        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.strokeStyle = strokeCol;
        ctx.lineWidth = isEdge ? 1.8 : 1.1;
        ctx.stroke();
      }
    }

    // 4. Stage 0 (faint) & Stage 4 (heroic) Poynting Flux Polylines tinted by κ
    if (stage === 0 || stage === 4) {
      const baseAlpha = stage === 4 ? 0.85 : 0.36;
      for (const line of this.cachedPolylines) {
        ctx.beginPath();
        const step = Math.max(1, Math.floor(line.u.length / 40));
        let started = false;
        let avgKappa = 0;
        let nPts = 0;
        for (let i = 0; i < line.u.length; i += step) {
          const u = line.u[i];
          const v = line.v[i];
          const hNorm = clamp(line.intensity[i] / iRef, 0, 2.2);
          const p = projectIso(u, v, hNorm, ox, oy, ux, uy, vx, vy, hScale);
          if (!started) {
            ctx.moveTo(p.x, p.y - 2);
            started = true;
          } else {
            ctx.lineTo(p.x, p.y - 2);
          }
          avgKappa += line.kappa[i];
          nPts++;
        }
        const meanK = nPts > 0 ? avgKappa / nPts : 0;
        if (line.inWinnerCatchment && stage === 4) {
          ctx.strokeStyle = `rgba(224, 248, 255, ${baseAlpha.toFixed(2)})`;
          ctx.lineWidth = 1.6;
        } else if (meanK >= 0) {
          ctx.strokeStyle = `rgba(103, 232, 249, ${(baseAlpha * 0.78).toFixed(2)})`;
          ctx.lineWidth = 1.05;
        } else {
          ctx.strokeStyle = `rgba(59, 130, 246, ${(baseAlpha * 0.72).toFixed(2)})`;
          ctx.lineWidth = 1.0;
        }
        ctx.stroke();
      }
    }

    // 5. Stage 2 (V03): Exploded Upper Pockels ±Δn Plane (opacity ∝ weightGamma)
    if (stage === 2) {
      const oyTop = 148;
      if (gamma > 0.02) {
        ctx.save();
        ctx.strokeStyle = `rgba(52, 211, 153, ${(0.36 * gamma).toFixed(2)})`;
        ctx.setLineDash([3, 4]);
        ctx.lineWidth = 1;
        for (let gx = 0.14; gx <= 0.88; gx += 0.24) {
          for (let gz = 0.14; gz <= 0.88; gz += 0.24) {
            const topP = projectIso(gx, gz, 0, ox, oyTop, ux, uy, vx, vy, 1);
            const botP = projectIso(gx, gz, 0, ox, oy, ux, uy, vx, vy, 1);
            ctx.beginPath();
            ctx.moveTo(topP.x, topP.y);
            ctx.lineTo(botP.x, botP.y);
            ctx.stroke();
          }
        }
        ctx.restore();
      }

      const t00 = projectIso(0, 0, 0, ox, oyTop, ux, uy, vx, vy, 1);
      const t10 = projectIso(1, 0, 0, ox, oyTop, ux, uy, vx, vy, 1);
      const t11 = projectIso(1, 1, 0, ox, oyTop, ux, uy, vx, vy, 1);
      const t01 = projectIso(0, 1, 0, ox, oyTop, ux, uy, vx, vy, 1);
      ctx.fillStyle = `rgba(12, 34, 30, ${(0.22 + 0.52 * gamma).toFixed(2)})`;
      ctx.strokeStyle =
        gamma > 0.25
          ? `rgba(52, 211, 153, ${(0.3 + 0.45 * gamma).toFixed(2)})`
          : 'rgba(96, 165, 250, 0.42)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(t00.x, t00.y);
      ctx.lineTo(t10.x, t10.y);
      ctx.lineTo(t11.x, t11.y);
      ctx.lineTo(t01.x, t01.y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // 6. Enhanced Scan Curtain at scanZ: solid I vs dashed I_inc with cyan/coral difference fill
    {
      const cohPts: Pt2D[] = new Array(cols);
      const incPts: Pt2D[] = new Array(cols);
      for (let ix = 0; ix < cols; ix++) {
        const u = ix / (cols - 1);
        const s = this.sampleField(composed, iRef, u, scanZ);
        cohPts[ix] = projectIso(u, scanZ, s.cohNorm, ox, oy, ux, uy, vx, vy, hScale);
        incPts[ix] = projectIso(u, scanZ, s.incNorm, ox, oy, ux, uy, vx, vy, hScale);
      }

      // Difference fill strips (cyan constructive, coral destructive)
      for (let ix = 0; ix < cols - 1; ix++) {
        const isConstructive = cohPts[ix].y + cohPts[ix + 1].y < incPts[ix].y + incPts[ix + 1].y;
        ctx.beginPath();
        ctx.moveTo(cohPts[ix].x, cohPts[ix].y);
        ctx.lineTo(cohPts[ix + 1].x, cohPts[ix + 1].y);
        ctx.lineTo(incPts[ix + 1].x, incPts[ix + 1].y);
        ctx.lineTo(incPts[ix].x, incPts[ix].y);
        ctx.closePath();
        ctx.fillStyle = isConstructive
          ? 'rgba(56, 189, 248, 0.28)'
          : 'rgba(251, 113, 133, 0.30)';
        ctx.fill();
      }

      // Dashed incoherent I_inc curve
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      for (let ix = 0; ix < cols; ix++) {
        if (ix === 0) ctx.moveTo(incPts[ix].x, incPts[ix].y);
        else ctx.lineTo(incPts[ix].x, incPts[ix].y);
      }
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.78)';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();

      // Solid coherent I curve
      ctx.beginPath();
      for (let ix = 0; ix < cols; ix++) {
        if (ix === 0) ctx.moveTo(cohPts[ix].x, cohPts[ix].y);
        else ctx.lineTo(cohPts[ix].x, cohPts[ix].y);
      }
      ctx.strokeStyle = '#bae6fd';
      ctx.lineWidth = 2.1;
      ctx.stroke();
    }

    // 7. 8 Output Logit Pillars at z = L (Solid Coherent vs Wireframe Ghost Incoherent)
    const barScale = stage === 5 ? 92 : stage === 4 ? 52 : 34;
    for (let k = 0; k < 8; k++) {
      const uBin = ((this.channelX[k] ?? 0) + 1) * 0.5;
      const pBase = projectIso(uBin, 1.05, 0, ox, oy, ux, uy, vx, vy, 1);

      const pCoh = composed.coherentPowers[k];
      const pInc = composed.incoherentPowers[k];
      const dispP = pCoh * (1 - incMix) + pInc * incMix;
      const hCoh = Math.max(3, clamp(dispP / pRef, 0, 2.2) * barScale);
      const hInc = Math.max(3, clamp(pInc / pRef, 0, 2.2) * barScale);

      const isWinner = k === composed.winnerIndex && pCoh > 1e-6;
      const isCancelled = k === composed.cancelledIndex && pInc > 1e-6 && pCoh < 0.65 * pInc;

      // Solid coherent bar
      const bw = 11;
      ctx.fillStyle = isWinner
        ? 'rgba(56, 189, 248, 0.92)'
        : isCancelled
          ? 'rgba(190, 60, 98, 0.75)'
          : 'rgba(46, 117, 182, 0.65)';
      ctx.fillRect(pBase.x - bw * 0.5, pBase.y - hCoh, bw, hCoh);

      // Ghost incoherent wireframe cage
      if (pInc > 1e-6) {
        const gw = 15;
        ctx.strokeStyle = isCancelled
          ? 'rgba(253, 164, 175, 0.78)'
          : 'rgba(203, 213, 225, 0.68)';
        ctx.lineWidth = 1.1;
        ctx.strokeRect(pBase.x - gw * 0.5, pBase.y - hInc, gw, hInc);
      }

      // Direct output logit label below each bar
      const rawLbl = meta?.outputLabels[k] ?? String(k);
      const shortLbl = rawLbl.includes(' ') && rawLbl.endsWith('Hz') ? rawLbl.split(' ')[0] : rawLbl;
      ctx.font = isWinner
        ? '700 10px "JetBrains Mono", monospace'
        : '500 9px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = isWinner ? '#38bdf8' : isCancelled ? '#fda4af' : '#94a3b8';
      ctx.fillText(shortLbl, pBase.x, pBase.y + 14);

      if (isWinner) {
        const totalP = composed.coherentPowers.reduce((acc, v) => acc + v, 0);
        const sharePct = totalP > 1e-9 ? ((pCoh / totalP) * 100).toFixed(1) : '0.0';
        ctx.font = '700 10px "JetBrains Mono", monospace';
        ctx.fillStyle = '#e0f2fe';
        ctx.fillText(`PRED: ${rawLbl} (${sharePct}%)`, pBase.x, pBase.y - hCoh - 8);
      }
    }

    // Crystal slab rim highlight
    ctx.strokeStyle = 'rgba(147, 197, 253, 0.45)';
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(c00.x, c00.y);
    ctx.lineTo(c10.x, c10.y);
    ctx.lineTo(c11.x, c11.y);
    ctx.lineTo(c01.x, c01.y);
    ctx.closePath();
    ctx.stroke();

    ctx.restore();
  }

  public destroy(): void {
    this.cachedPolylines = [];
  }

  public dispose(): void {
    this.destroy();
  }
}
