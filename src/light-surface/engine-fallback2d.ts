import type { DecodedWavefield, RenderControlState } from './types';
import type { LightSurfaceRenderer } from './engine-webgl';
import { activeChapterFromProgress, clamp } from './chapters';

interface Pt2D {
  x: number;
  y: number;
}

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
  private readonly wavefields: readonly DecodedWavefield[];
  private width = 720;
  private height = 460;
  private dpr = 1;

  constructor(canvas: HTMLCanvasElement, wavefields: readonly DecodedWavefield[]) {
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not initialize 2D fallback canvas context');
    }
    this.canvas = canvas;
    this.ctx = ctx;
    this.wavefields = wavefields;
  }

  public resize(width: number, height: number, dpr: number): void {
    this.dpr = Math.min(dpr || 1, 2);
    this.width = Math.max(240, Math.round(width));
    this.height = Math.max(180, Math.round(height));
    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);
  }

  private sampleBlended(
    wfA: DecodedWavefield,
    wfB: DecodedWavefield,
    blend: number,
    u: number,
    v: number,
  ): { inten: number; phase: number; dn: number; sign: number } {
    const ix = Math.min(wfA.nx - 1, Math.max(0, Math.round(u * (wfA.nx - 1))));
    const iz = Math.min(wfA.nz - 1, Math.max(0, Math.round(v * (wfA.nz - 1))));
    const idx = iz * wfA.nx + ix;

    if (blend <= 0.001 || wfA === wfB) {
      return {
        inten: wfA.intensity[idx],
        phase: wfA.phase[idx],
        dn: wfA.deltaN[idx],
        sign: wfA.interferenceSign[idx],
      };
    }
    const ixB = Math.min(wfB.nx - 1, Math.max(0, Math.round(u * (wfB.nx - 1))));
    const izB = Math.min(wfB.nz - 1, Math.max(0, Math.round(v * (wfB.nz - 1))));
    const idxB = izB * wfB.nx + ixB;
    return {
      inten: wfA.intensity[idx] * (1 - blend) + wfB.intensity[idxB] * blend,
      phase: wfA.phase[idx] * (1 - blend) + wfB.phase[idxB] * blend,
      dn: wfA.deltaN[idx] * (1 - blend) + wfB.deltaN[idxB] * blend,
      sign: wfA.interferenceSign[idx] * (1 - blend) + wfB.interferenceSign[idxB] * blend,
    };
  }

  public render(state: RenderControlState): void {
    const ctx = this.ctx;
    const count = this.wavefields.length;
    const idxA = ((state.scenarioIndex % count) + count) % count;
    const idxB =
      state.targetScenarioIndex !== undefined
        ? ((state.targetScenarioIndex % count) + count) % count
        : idxA;
    const blend = clamp(state.scenarioBlend ?? 0, 0, 1);
    const wfA = this.wavefields[idxA];
    const wfB = this.wavefields[idxB];
    const mode = activeChapterFromProgress(state.chapterProgress);
    const scanZ = clamp(state.scanZ, 0, 1);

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

    // Precision grid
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
    const oy = mode === 1 ? 302 : 254;
    const ux = 310;
    const uy = -78;
    const vx = 290;
    const vy = 122;
    const hScale = mode === 1 ? 66 : 94;

    // Chamfered dark dielectric LiNbO3 crystal base slab
    const c00 = projectIso(0, 0, 0, ox, oy, ux, uy, vx, vy, 1);
    const c10 = projectIso(1, 0, 0, ox, oy, ux, uy, vx, vy, 1);
    const c11 = projectIso(1, 1, 0, ox, oy, ux, uy, vx, vy, 1);
    const c01 = projectIso(0, 1, 0, ox, oy, ux, uy, vx, vy, 1);
    const th = 28;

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

    const slices = 46;
    const cols = 64;

    if (mode === 0) {
      // V06: Dielectric Glass + Volumetric Caustics
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let iz = 0; iz < slices; iz++) {
        const v = iz / (slices - 1);
        ctx.beginPath();
        for (let ix = 0; ix < cols; ix++) {
          const u = ix / (cols - 1);
          const s = this.sampleBlended(wfA, wfB, blend, u, v);
          const p = projectIso(u, v, s.inten, ox, oy, ux, uy, vx, vy, hScale * 0.78);
          if (ix === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle = `rgba(56, 189, 248, ${(0.12 + 0.34 * v).toFixed(2)})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }
      ctx.restore();
    } else if (mode === 2) {
      // V07: Complex Phase Wavefield
      for (let iz = 0; iz < slices - 1; iz++) {
        const v0 = iz / (slices - 1);
        const v1 = (iz + 1) / (slices - 1);
        for (let ix = cols - 2; ix >= 0; ix--) {
          const u0 = ix / (cols - 1);
          const u1 = (ix + 1) / (cols - 1);
          const s00 = this.sampleBlended(wfA, wfB, blend, u0, v0);
          const s10 = this.sampleBlended(wfA, wfB, blend, u1, v0);
          const s11 = this.sampleBlended(wfA, wfB, blend, u1, v1);
          const s01 = this.sampleBlended(wfA, wfB, blend, u0, v1);
          const avgI = (s00.inten + s10.inten + s11.inten + s01.inten) * 0.25;
          const hue = s00.sign >= 0 ? 198 + Math.sin(s00.phase) * 28 : 342 - Math.cos(s00.phase) * 24;
          const lum = 12 + avgI * 52;
          const p0 = projectIso(u0, v0, s00.inten, ox, oy, ux, uy, vx, vy, hScale);
          const p1 = projectIso(u1, v0, s10.inten, ox, oy, ux, uy, vx, vy, hScale);
          const p2 = projectIso(u1, v1, s11.inten, ox, oy, ux, uy, vx, vy, hScale);
          const p3 = projectIso(u0, v1, s01.inten, ox, oy, ux, uy, vx, vy, hScale);
          ctx.fillStyle = `hsl(${hue.toFixed(0)}, 76%, ${lum.toFixed(0)}%)`;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.lineTo(p3.x, p3.y);
          ctx.closePath();
          ctx.fill();
        }
      }
    } else {
      // V03 (lower waveguide), V10 (iso-contours), or V04 (ridgelines)
      for (let iz = 0; iz < slices; iz++) {
        const v = iz / (slices - 1);
        const pStart = projectIso(0, v, 0, ox, oy, ux, uy, vx, vy, hScale);
        const pEnd = projectIso(1, v, 0, ox, oy, ux, uy, vx, vy, hScale);
        ctx.beginPath();
        for (let ix = 0; ix < cols; ix++) {
          const u = ix / (cols - 1);
          const s = this.sampleBlended(wfA, wfB, blend, u, v);
          const p = projectIso(u, v, s.inten, ox, oy, ux, uy, vx, vy, hScale);
          if (ix === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.lineTo(pEnd.x, pEnd.y);
        ctx.lineTo(pStart.x, pStart.y);
        ctx.closePath();
        ctx.fillStyle = 'rgba(9, 15, 28, 0.84)';
        ctx.fill();

        ctx.beginPath();
        for (let ix = 0; ix < cols; ix++) {
          const u = ix / (cols - 1);
          const s = this.sampleBlended(wfA, wfB, blend, u, v);
          const p = projectIso(u, v, s.inten, ox, oy, ux, uy, vx, vy, hScale);
          if (ix === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        const isEdge = iz === 0 || iz === slices - 1;
        ctx.strokeStyle = isEdge
          ? '#e0f2fe'
          : `rgba(74, 147, 212, ${(0.28 + 0.65 * v).toFixed(2)})`;
        ctx.lineWidth = isEdge ? 1.8 : 1.05;
        ctx.stroke();
      }

      if (mode === 1) {
        // V03: Exploded upper Pockels Δn(x,z) plane + coupling dashed lines
        const oyTop = 148;
        ctx.strokeStyle = 'rgba(52, 211, 153, 0.35)';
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
        ctx.setLineDash([]);

        const t00 = projectIso(0, 0, 0, ox, oyTop, ux, uy, vx, vy, 1);
        const t10 = projectIso(1, 0, 0, ox, oyTop, ux, uy, vx, vy, 1);
        const t11 = projectIso(1, 1, 0, ox, oyTop, ux, uy, vx, vy, 1);
        const t01 = projectIso(0, 1, 0, ox, oyTop, ux, uy, vx, vy, 1);
        ctx.fillStyle = 'rgba(12, 34, 30, 0.72)';
        ctx.strokeStyle = 'rgba(52, 211, 153, 0.68)';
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

      if (mode === 3) {
        // V10: z=0, z=L/2, z=L highlighted cross-sections
        const crossSlices: Array<{ z: number; col: string }> = [
          { z: 0.01, col: '#fb7185' },
          { z: 0.5, col: '#34d399' },
          { z: 0.99, col: '#38bdf8' },
        ];
        for (const cs of crossSlices) {
          ctx.beginPath();
          for (let ix = 0; ix < cols; ix++) {
            const u = ix / (cols - 1);
            const s = this.sampleBlended(wfA, wfB, blend, u, cs.z);
            const p = projectIso(u, cs.z, s.inten, ox, oy, ux, uy, vx, vy, hScale);
            if (ix === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          }
          ctx.strokeStyle = cs.col;
          ctx.lineWidth = 2.2;
          ctx.stroke();
        }
      }
    }

    // Sweeping laser scanline contour across every mode
    ctx.beginPath();
    for (let ix = 0; ix < cols; ix++) {
      const u = ix / (cols - 1);
      const s = this.sampleBlended(wfA, wfB, blend, u, scanZ);
      const p = projectIso(u, scanZ, s.inten, ox, oy, ux, uy, vx, vy, mode === 0 ? hScale * 0.78 : hScale);
      if (ix === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.strokeStyle = '#bae6fd';
    ctx.lineWidth = 2.2;
    ctx.stroke();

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

  public dispose(): void {
    // Nothing to release for Canvas2D
  }
}
