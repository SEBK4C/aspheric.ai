/**
 * Verifies the Light Surface propagation core (scripts/bake-light-surface.ts) against
 * closed-form solutions and checks convergence of the baked scenarios under grid, step,
 * window and paraxial-approximation changes.
 *
 * The baker's grid is fixed at import time from LS_NX / LS_NFFT / LS_SUBSTEPS /
 * LS_NONPARAXIAL, so each configuration runs in its own child process.
 *
 * Usage:
 *   node --experimental-strip-types scripts/verify-light-surface-core.ts [out.json]
 */

import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { BakedWavefieldManifest } from '../src/light-surface/types';

const SELF = fileURLToPath(import.meta.url);
const REPO = path.resolve(path.dirname(SELF), '..');
const BAKED = process.env.LS_BAKED_DIR || path.join(REPO, 'assets', 'light-surface', 'baked');

interface ChildResult {
  config: Record<string, string>;
  grid: { nx: number; nfft: number; substeps: number; window: number };
  analytic?: Record<string, number>;
  scenarios: { id: string; Mre: number[][]; Mim: number[][]; share: number; fop: number; correct: number }[];
}

async function child(): Promise<void> {
  const core = await import('./bake-light-surface.ts');
  const {
    CHANNEL_X,
    DX,
    K_DIFF,
    K0_EFF,
    MODE_SIGMA,
    NFFT,
    NX,
    NZ,
    PAD,
    SUBSTEPS,
    TOTAL_STEPS,
    UNIT_MODES,
    X_PAD,
    analyticBlankExit,
    propagateAndRecordExact,
    projectTransferMatrix,
    synthesizeDeltaN,
  } = core;

  const zeros = new Float64Array(NFFT);
  const relL2 = (aRe: ArrayLike<number>, aIm: ArrayLike<number>, bRe: ArrayLike<number>, bIm: ArrayLike<number>, i0: number, i1: number): number => {
    let num = 0;
    let den = 0;
    for (let i = i0; i < i1; i++) {
      num += (aRe[i] - bRe[i]) ** 2 + (aIm[i] - bIm[i]) ** 2;
      den += bRe[i] ** 2 + bIm[i] ** 2;
    }
    return Math.sqrt(num / den);
  };

  const result: ChildResult = {
    config: Object.fromEntries(Object.entries(process.env).filter(([k]) => k.startsWith('LS_')).map(([k, v]) => [k, String(v)])),
    grid: { nx: NX, nfft: NFFT, substeps: SUBSTEPS, window: NFFT / NX },
    scenarios: [],
  };

  if (process.env.LS_ANALYTIC === '1') {
    const a: Record<string, number> = {};

    // 1. Free diffraction of the input beams (centre-most and outermost) vs closed form
    for (const m of [3, 7]) {
      const f = propagateAndRecordExact(UNIT_MODES[m], zeros, null);
      const an = analyticBlankExit(m);
      a[`free_S${m + 1}_exit_relL2_inWindow`] = relL2(f.endRePad, f.endImPad, an.re, an.im, PAD, PAD + NX);
      a[`free_S${m + 1}_exit_relL2_fullDomain`] = relL2(f.endRePad, f.endImPad, an.re, an.im, 0, NFFT);
    }

    // 2. Two-beam (Young) interference, S2 + S7 on the blank slab: exit intensity vs closed form,
    //    plus the fringe period at the exit near x = 0 vs the analytic 2π·2K·z/d (far-field limit
    //    corrected for the Gaussian curvature by fitting both curves the same way).
    {
      const re0 = new Float64Array(NFFT);
      for (let i = 0; i < NFFT; i++) re0[i] = UNIT_MODES[1][i] + UNIT_MODES[6][i];
      const f = propagateAndRecordExact(re0, zeros, null);
      const a1 = analyticBlankExit(1);
      const a6 = analyticBlankExit(6);
      const anRe = new Float64Array(NFFT);
      const anIm = new Float64Array(NFFT);
      for (let i = 0; i < NFFT; i++) {
        anRe[i] = a1.re[i] + a6.re[i];
        anIm[i] = a1.im[i] + a6.im[i];
      }
      a.young_S2S7_exit_field_relL2 = relL2(f.endRePad, f.endImPad, anRe, anIm, PAD, PAD + NX);
      const intNum = (re: ArrayLike<number>, im: ArrayLike<number>): number[] => {
        const out: number[] = [];
        for (let i = PAD; i < PAD + NX; i++) out.push(re[i] * re[i] + im[i] * im[i]);
        return out;
      };
      const iSim = intNum(f.endRePad, f.endImPad);
      const iAn = intNum(anRe, anIm);
      let num = 0;
      let den = 0;
      for (let i = 0; i < NX; i++) {
        num += (iSim[i] - iAn[i]) ** 2;
        den += iAn[i] ** 2;
      }
      a.young_S2S7_exit_intensity_relL2 = Math.sqrt(num / den);
      // fringe maxima positions (|x| < 0.5) -> mean spacing
      const peaks = (arr: number[]): number[] => {
        const p: number[] = [];
        for (let i = 1; i < arr.length - 1; i++) {
          const x = X_PAD[PAD + i];
          if (Math.abs(x) < 0.5 && arr[i] > arr[i - 1] && arr[i] >= arr[i + 1]) {
            // parabolic sub-cell refinement
            const d = (arr[i - 1] - arr[i + 1]) / (2 * (arr[i - 1] - 2 * arr[i] + arr[i + 1]));
            p.push(x + d * DX);
          }
        }
        return p;
      };
      const spacing = (p: number[]): number => (p.length > 1 ? (p[p.length - 1] - p[0]) / (p.length - 1) : NaN);
      const pSim = spacing(peaks(iSim));
      const pAn = spacing(peaks(iAn));
      const d = CHANNEL_X[6] - CHANNEL_X[1];
      a.young_fringe_period_sim = pSim;
      a.young_fringe_period_closedForm = pAn;
      a.young_fringe_period_farField = (2 * Math.PI * 2 * K_DIFF * 1) / d;
      a.young_fringe_period_relErr = Math.abs(pSim - pAn) / pAn;
    }

    // 3. Thin lens: quadratic input phase focusing at z = f; compare every recorded slice
    {
      const sigma = 0.25;
      const fz = 0.5;
      const lensRe = new Float64Array(NFFT);
      const lensIm = new Float64Array(NFFT);
      // 1/s0 = 1/σ² + i/(2 K f)
      const invS0Re = 1 / (sigma * sigma);
      const invS0Im = 1 / (2 * K_DIFF * fz);
      for (let i = 0; i < NFFT; i++) {
        const x = X_PAD[i];
        const amp = Math.exp(-0.5 * x * x * invS0Re);
        const ph = -0.5 * x * x * invS0Im;
        lensRe[i] = amp * Math.cos(ph);
        lensIm[i] = amp * Math.sin(ph);
      }
      const f = propagateAndRecordExact(lensRe, lensIm, null);
      // s0 = 1 / (invS0Re + i invS0Im)
      const den0 = invS0Re * invS0Re + invS0Im * invS0Im;
      const s0Re = invS0Re / den0;
      const s0Im = -invS0Im / den0;
      let worst = 0;
      let focalErr = 0;
      let peakSim = 0;
      let peakAn = 0;
      for (let iz = 0; iz < NZ; iz++) {
        const z = iz / (NZ - 1);
        const sRe = s0Re;
        const sIm = s0Im + 2 * K_DIFF * z;
        // E = sqrt(s0/s) exp(-x²/(2s))
        const ratioRe = (s0Re * sRe + s0Im * sIm) / (sRe * sRe + sIm * sIm);
        const ratioIm = (s0Im * sRe - s0Re * sIm) / (sRe * sRe + sIm * sIm);
        const rMag = Math.sqrt(Math.hypot(ratioRe, ratioIm));
        const rArg = 0.5 * Math.atan2(ratioIm, ratioRe);
        const sMag2 = sRe * sRe + sIm * sIm;
        let num = 0;
        let den = 0;
        let pS = 0;
        let pA = 0;
        for (let ix = 0; ix < NX; ix++) {
          const x = X_PAD[PAD + ix];
          const eRe = (-x * x * sRe) / (2 * sMag2);
          const eIm = (x * x * sIm) / (2 * sMag2);
          const mag = rMag * Math.exp(eRe);
          const ar = mag * Math.cos(eIm + rArg);
          const ai = mag * Math.sin(eIm + rArg);
          const br = f.re[iz * NX + ix];
          const bi = f.im[iz * NX + ix];
          num += (br - ar) ** 2 + (bi - ai) ** 2;
          den += ar * ar + ai * ai;
          pS = Math.max(pS, br * br + bi * bi);
          pA = Math.max(pA, ar * ar + ai * ai);
        }
        const e = Math.sqrt(num / den);
        worst = Math.max(worst, e);
        if (Math.abs(z - fz) < 0.5 / (NZ - 1) + 1e-12) {
          focalErr = e;
          peakSim = pS;
          peakAn = pA;
        }
      }
      a.thinLens_maxSlice_relL2 = worst;
      a.thinLens_focalPlane_relL2 = focalErr;
      a.thinLens_focalPeak_relErr = Math.abs(peakSim - peakAn) / peakAn;
    }

    // 4. Graded-index lens Δn(x) = −g x² (exercises the Δn phase screen + Strang splitting):
    //    matched Gaussian eigenmode w = (K/(k0L g))^¼ must propagate unchanged with phase β = −K/w²,
    //    and an offset beam must oscillate as x_c(z) = x0 cos(Ω z), Ω = 2√(K k0L g).
    {
      const g = 1.0e-3;
      const dn = new Float64Array(TOTAL_STEPS * NX);
      for (let s = 0; s < TOTAL_STEPS; s++) {
        for (let ix = 0; ix < NX; ix++) {
          const x = X_PAD[PAD + ix];
          dn[s * NX + ix] = -g * x * x;
        }
      }
      const w = Math.pow(K_DIFF / (K0_EFF * g), 0.25);
      const beta = -K_DIFF / (w * w);
      const eig = new Float64Array(NFFT);
      for (let i = 0; i < NFFT; i++) eig[i] = Math.exp((-X_PAD[i] * X_PAD[i]) / (2 * w * w));
      const f = propagateAndRecordExact(eig, zeros, dn);
      const anRe = new Float64Array(NFFT);
      const anIm = new Float64Array(NFFT);
      for (let i = 0; i < NFFT; i++) {
        anRe[i] = eig[i] * Math.cos(beta);
        anIm[i] = eig[i] * Math.sin(beta);
      }
      a.grin_eigenmode_exit_relL2 = relL2(f.endRePad, f.endImPad, anRe, anIm, PAD, PAD + NX);
      a.grin_eigenmode_waist = w;

      const x0 = 0.3;
      const off = new Float64Array(NFFT);
      for (let i = 0; i < NFFT; i++) off[i] = Math.exp(-((X_PAD[i] - x0) ** 2) / (2 * w * w));
      const fo = propagateAndRecordExact(off, zeros, dn);
      const omega = 2 * Math.sqrt(K_DIFF * K0_EFF * g);
      let worstCentroid = 0;
      let worstInt = 0;
      for (let iz = 0; iz < NZ; iz++) {
        const z = iz / (NZ - 1);
        const xc = x0 * Math.cos(omega * z);
        let s0 = 0;
        let s1 = 0;
        let num = 0;
        let den = 0;
        for (let ix = 0; ix < NX; ix++) {
          const x = X_PAD[PAD + ix];
          const I = fo.re[iz * NX + ix] ** 2 + fo.im[iz * NX + ix] ** 2;
          const Ia = Math.exp(-((x - xc) ** 2) / (w * w));
          s0 += I;
          s1 += I * x;
          num += (I - Ia) ** 2;
          den += Ia * Ia;
        }
        worstCentroid = Math.max(worstCentroid, Math.abs(s1 / s0 - xc));
        worstInt = Math.max(worstInt, Math.sqrt(num / den));
      }
      a.grin_offsetBeam_maxCentroidErr_norm = worstCentroid;
      a.grin_offsetBeam_maxCentroidErr_um = worstCentroid * 150;
      a.grin_offsetBeam_maxIntensity_relL2 = worstInt;
    }
    void MODE_SIGMA;
    result.analytic = a;
  }

  // Baked scenarios: recompute M on this grid from the saved programming patterns
  const manifest: BakedWavefieldManifest = JSON.parse(fs.readFileSync(path.join(BAKED, 'manifest.json'), 'utf8'));
  const patterns = JSON.parse(fs.readFileSync(path.join(BAKED, 'control-patterns.json'), 'utf8')) as {
    scenarios: { id: string; theta: number[][] }[];
  };
  for (const sc of manifest.scenarios) {
    const pat = patterns.scenarios.find((p) => p.id === sc.id);
    if (!pat) throw new Error(`no control pattern for ${sc.id}`);
    const theta = Float64Array.from(pat.theta.flat());
    const dnTotal = new Float64Array(TOTAL_STEPS * NX);
    const dnRaw = new Float64Array(TOTAL_STEPS * NX);
    synthesizeDeltaN(theta, dnTotal, dnRaw);
    const fields = [];
    for (let m = 0; m < 8; m++) fields.push(propagateAndRecordExact(UNIT_MODES[m], zeros, dnTotal));
    const M = projectTransferMatrix(fields);
    const W = sc.weightMatrix;
    const x = sc.inputVector;
    const P: number[] = [];
    for (let j = 0; j < 8; j++) {
      let r = 0;
      let i = 0;
      for (let k = 0; k < 8; k++) {
        r += M.re[j][k] * x[k];
        i += M.im[j][k] * x[k];
      }
      P.push(r * r + i * i);
    }
    const share = P[sc.topOutputIndex] / P.reduce((s, v) => s + v, 0);
    let sumAbsOv = 0;
    let sumM2 = 0;
    for (let j = 0; j < 8; j++) {
      let r = 0;
      let i = 0;
      for (let k = 0; k < 8; k++) {
        r += W[j][k] * M.re[j][k];
        i += W[j][k] * M.im[j][k];
        sumM2 += M.re[j][k] ** 2 + M.im[j][k] ** 2;
      }
      sumAbsOv += Math.hypot(r, i);
    }
    const fop = (sumAbsOv * sumAbsOv) / (8 * sumM2);
    const protos = sc.id === 'llm-token' ? W : sc.modality.presetInputs;
    let correct = 0;
    protos.forEach((v, c) => {
      const p: number[] = [];
      for (let j = 0; j < 8; j++) {
        let r = 0;
        let i = 0;
        for (let k = 0; k < 8; k++) {
          r += M.re[j][k] * v[k];
          i += M.im[j][k] * v[k];
        }
        p.push(r * r + i * i);
      }
      if (p.indexOf(Math.max(...p)) === c) correct += 1;
    });
    result.scenarios.push({ id: sc.id, Mre: M.re, Mim: M.im, share, fop, correct });
  }
  process.stdout.write(`@@RESULT@@${JSON.stringify(result)}\n`);
}

function runChild(env: Record<string, string>): ChildResult {
  const r = spawnSync(process.execPath, ['--experimental-strip-types', '--no-warnings', SELF], {
    env: { ...process.env, ...env, LS_VERIFY_CHILD: '1' },
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
  });
  const line = (r.stdout || '').split('\n').find((l) => l.startsWith('@@RESULT@@'));
  if (r.status !== 0 || !line) {
    throw new Error(`child failed (${JSON.stringify(env)}): ${r.stderr}`);
  }
  return JSON.parse(line.slice('@@RESULT@@'.length)) as ChildResult;
}

function matrixDiff(a: ChildResult['scenarios'][number], b: ChildResult['scenarios'][number]): { maxAbs: number; relFro: number } {
  let maxAbs = 0;
  let num = 0;
  let den = 0;
  for (let j = 0; j < 8; j++) {
    for (let k = 0; k < 8; k++) {
      const d = Math.hypot(a.Mre[j][k] - b.Mre[j][k], a.Mim[j][k] - b.Mim[j][k]);
      maxAbs = Math.max(maxAbs, d);
      num += d * d;
      den += b.Mre[j][k] ** 2 + b.Mim[j][k] ** 2;
    }
  }
  return { maxAbs, relFro: Math.sqrt(num / den) };
}

function parent(): void {
  const outPath = process.argv[2];
  const configs: { name: string; env: Record<string, string> }[] = [
    { name: 'production (NX 192, NFFT 1024, 2 substeps)', env: { LS_ANALYTIC: '1' } },
    { name: 'x-grid ×2 (NX 384, NFFT 2048)', env: { LS_NX: '384', LS_NFFT: '2048', LS_ANALYTIC: '1' } },
    { name: 'z-steps ×4 (8 substeps)', env: { LS_SUBSTEPS: '8', LS_ANALYTIC: '1' } },
    { name: 'x ×2 and z ×4', env: { LS_NX: '384', LS_NFFT: '2048', LS_SUBSTEPS: '8' } },
    { name: 'window ×2 (NFFT 2048)', env: { LS_NFFT: '2048' } },
    { name: 'exact Helmholtz propagator (non-paraxial)', env: { LS_NONPARAXIAL: '1' } },
  ];
  const results = configs.map((c) => {
    const t0 = performance.now();
    const r = runChild(c.env);
    console.log(`ran ${c.name} in ${((performance.now() - t0) / 1000).toFixed(1)} s`);
    return { name: c.name, ...r };
  });
  const prod = results[0];
  const finest = results[3];

  console.log('\n== Analytic benchmarks ==');
  for (const r of results) {
    if (!r.analytic) continue;
    console.log(`-- ${r.name}`);
    for (const [k, v] of Object.entries(r.analytic)) console.log(`   ${k.padEnd(44)} ${v.toExponential(3)}`);
  }

  console.log('\n== Baked scenarios: change of transfer matrix M vs production ==');
  const table: Record<string, unknown>[] = [];
  for (const r of results.slice(1)) {
    for (let s = 0; s < r.scenarios.length; s++) {
      const d = matrixDiff(r.scenarios[s], prod.scenarios[s]);
      const row = {
        config: r.name,
        scenario: r.scenarios[s].id,
        maxAbsDeltaM: d.maxAbs,
        relFroDeltaM: d.relFro,
        share: r.scenarios[s].share,
        shareProd: prod.scenarios[s].share,
        fop: r.scenarios[s].fop,
        fopProd: prod.scenarios[s].fop,
        correct: r.scenarios[s].correct,
      };
      table.push(row);
      console.log(
        `${r.name.padEnd(44)} ${r.scenarios[s].id.padEnd(12)} |ΔM|max=${d.maxAbs.toExponential(2)} relFro=${d.relFro.toExponential(2)} share ${prod.scenarios[s].share.toFixed(4)}→${r.scenarios[s].share.toFixed(4)} F_op ${prod.scenarios[s].fop.toFixed(4)}→${r.scenarios[s].fop.toFixed(4)} ${r.scenarios[s].correct}/8`,
      );
    }
  }
  void finest;
  if (outPath) {
    fs.writeFileSync(
      outPath,
      JSON.stringify(
        {
          generatedAt: new Date().toISOString(),
          analytic: results.filter((r) => r.analytic).map((r) => ({ name: r.name, grid: r.grid, ...r.analytic })),
          convergence: table,
        },
        null,
        2,
      ),
    );
    console.log(`\nwrote ${outPath}`);
  }
}

if (process.env.LS_VERIFY_CHILD === '1') {
  await child();
} else {
  parent();
}
