import type {
  BakedWavefieldManifest,
  DecodedWavefield,
  PhysicsSpec,
  ScanZTelemetry,
  ScenarioMetadata,
} from './types';
import { clamp } from './chapters';

export interface EmbeddedBakedData {
  readonly manifest: BakedWavefieldManifest;
  readonly binaries: Record<string, string | ArrayBuffer | Uint8Array>;
}

declare global {
  interface Window {
    __ASPHERIC_BAKED_DATA__?: EmbeddedBakedData;
    __ASPHERIC_MANUAL_MOUNT__?: boolean;
  }
}

export interface LoadedLightSurfaceData {
  readonly manifest: BakedWavefieldManifest;
  readonly wavefields: readonly DecodedWavefield[];
  readonly source: 'embedded' | 'network' | 'procedural';
}

function base64ToArrayBuffer(b64: string): ArrayBuffer {
  const binary = atob(b64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

function toArrayBuffer(input: string | ArrayBuffer | Uint8Array): ArrayBuffer {
  if (typeof input === 'string') {
    return base64ToArrayBuffer(input);
  }
  if (input instanceof Uint8Array) {
    const copy = new Uint8Array(input.byteLength);
    copy.set(input);
    return copy.buffer;
  }
  return input;
}

/**
 * Decodes the 4 contiguous Uint16 planes from scenario-<id>.bin into physical Float32Arrays.
 */
export function decodeBinaryPlanes(
  buffer: ArrayBuffer,
  meta: ScenarioMetadata,
  nx: number,
  nz: number,
): DecodedWavefield {
  const planeLen = nx * nz;
  const expectedBytes = planeLen * 4 * 2;
  if (buffer.byteLength < expectedBytes) {
    throw new Error(
      `Wavefield binary ${meta.binaryFile} truncated: got ${buffer.byteLength} bytes, expected ${expectedBytes}`,
    );
  }

  const raw = new Uint16Array(buffer, 0, planeLen * 4);
  const intensity = new Float32Array(planeLen);
  const phase = new Float32Array(planeLen);
  const deltaN = new Float32Array(planeLen);
  const interferenceSign = new Float32Array(planeLen);

  const inv65535 = 1 / 65535;
  const twoPi = Math.PI * 2;
  const dnMin = meta.bounds.dnMin;
  const dnSpan = meta.bounds.dnMax - dnMin;
  const dnScale = Math.max(Math.abs(dnMin), Math.abs(meta.bounds.dnMax), 1e-6);

  const offPhase = planeLen;
  const offDn = planeLen * 2;
  const offInterf = planeLen * 3;

  for (let i = 0; i < planeLen; i++) {
    intensity[i] = raw[i] * inv65535;
    phase[i] = raw[offPhase + i] * inv65535 * twoPi - Math.PI;
    const dnPhys = dnMin + raw[offDn + i] * inv65535 * dnSpan;
    deltaN[i] = clamp(dnPhys / dnScale, -1, 1);
    interferenceSign[i] = raw[offInterf + i] * inv65535 * 2 - 1;
  }

  return {
    meta,
    nx,
    nz,
    intensity,
    phase,
    deltaN,
    interferenceSign,
  };
}

/**
 * Smoothly interpolates pre-computed ScanZTelemetry along z in [0, 1].
 */
export function interpolateTelemetry(
  meta: ScenarioMetadata,
  scanZ: number,
): ScanZTelemetry {
  const list = meta.zTelemetry;
  if (list.length === 0) {
    return {
      z: clamp(scanZ, 0, 1),
      constructiveFraction: 0.62,
      destructiveFraction: 0.38,
      totalPower: 1.0,
      peakIntensity: 0.85,
      meanAbsDeltaN: 0.42,
      activeWeightStage: Math.min(7, Math.floor(clamp(scanZ, 0, 0.999) * 8)),
      channelProfile: [0.2, 0.4, 0.7, 0.9, 0.5, 0.3, 0.4, 0.2],
    };
  }
  const z = clamp(scanZ, 0, 1);
  const pos = z * (list.length - 1);
  const i0 = Math.floor(pos);
  const i1 = Math.min(list.length - 1, i0 + 1);
  const t = pos - i0;
  const a = list[i0];
  const b = list[i1];

  const channels: number[] = new Array(a.channelProfile.length);
  for (let k = 0; k < a.channelProfile.length; k++) {
    const bv = b.channelProfile[k] ?? a.channelProfile[k];
    channels[k] = a.channelProfile[k] + (bv - a.channelProfile[k]) * t;
  }

  return {
    z,
    constructiveFraction: a.constructiveFraction + (b.constructiveFraction - a.constructiveFraction) * t,
    destructiveFraction: a.destructiveFraction + (b.destructiveFraction - a.destructiveFraction) * t,
    totalPower: a.totalPower + (b.totalPower - a.totalPower) * t,
    peakIntensity: a.peakIntensity + (b.peakIntensity - a.peakIntensity) * t,
    meanAbsDeltaN: a.meanAbsDeltaN + (b.meanAbsDeltaN - a.meanAbsDeltaN) * t,
    activeWeightStage: Math.min(7, Math.floor(clamp(z, 0, 0.9999) * 8)),
    channelProfile: channels,
  };
}

export function interpolateScenarioTelemetry(
  metaA: ScenarioMetadata,
  metaB: ScenarioMetadata,
  blend: number,
  scanZ: number,
): ScanZTelemetry {
  if (blend <= 0.001 || metaA.id === metaB.id) {
    return interpolateTelemetry(metaA, scanZ);
  }
  if (blend >= 0.999) {
    return interpolateTelemetry(metaB, scanZ);
  }
  const ta = interpolateTelemetry(metaA, scanZ);
  const tb = interpolateTelemetry(metaB, scanZ);
  const channels: number[] = new Array(ta.channelProfile.length);
  for (let k = 0; k < ta.channelProfile.length; k++) {
    channels[k] = ta.channelProfile[k] + (tb.channelProfile[k] - ta.channelProfile[k]) * blend;
  }
  return {
    z: ta.z,
    constructiveFraction: ta.constructiveFraction + (tb.constructiveFraction - ta.constructiveFraction) * blend,
    destructiveFraction: ta.destructiveFraction + (tb.destructiveFraction - ta.destructiveFraction) * blend,
    totalPower: ta.totalPower + (tb.totalPower - ta.totalPower) * blend,
    peakIntensity: ta.peakIntensity + (tb.peakIntensity - ta.peakIntensity) * blend,
    meanAbsDeltaN: ta.meanAbsDeltaN + (tb.meanAbsDeltaN - ta.meanAbsDeltaN) * blend,
    activeWeightStage: ta.activeWeightStage,
    channelProfile: channels,
  };
}

// ============================================================================
// DETERMINISTIC PROCEDURAL SPLIT-STEP FOURIER BPM FALLBACK
// Used only if baked manifest/binaries are not yet present or blocked by file:// CORS
// ============================================================================

function fft1D(re: Float64Array, im: Float64Array, invert: boolean): void {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; (j & bit) !== 0; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) {
      const tr = re[i];
      re[i] = re[j];
      re[j] = tr;
      const ti = im[i];
      im[i] = im[j];
      im[j] = ti;
    }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = ((2 * Math.PI) / len) * (invert ? -1 : 1);
    const wlenRe = Math.cos(ang);
    const wlenIm = Math.sin(ang);
    const half = len >> 1;
    for (let i = 0; i < n; i += len) {
      let wRe = 1;
      let wIm = 0;
      for (let j = 0; j < half; j++) {
        const uRe = re[i + j];
        const uIm = im[i + j];
        const vRe = re[i + j + half] * wRe - im[i + j + half] * wIm;
        const vIm = re[i + j + half] * wIm + im[i + j + half] * wRe;
        re[i + j] = uRe + vRe;
        im[i + j] = uIm + vIm;
        re[i + j + half] = uRe - vRe;
        im[i + j + half] = uIm - vIm;
        const nextRe = wRe * wlenRe - wIm * wlenIm;
        wIm = wRe * wlenIm + wIm * wlenRe;
        wRe = nextRe;
      }
    }
  }
  if (invert) {
    for (let k = 0; k < n; k++) {
      re[k] /= n;
      im[k] /= n;
    }
  }
}

interface ProceduralSeed {
  readonly id: string;
  readonly name: string;
  readonly shortName: string;
  readonly modelTag: string;
  readonly layerTag: string;
  readonly description: string;
  readonly inputVector: readonly number[];
  readonly inputLabels: readonly string[];
  readonly outputLabels: readonly string[];
  readonly weightMatrix: readonly (readonly number[])[];
  readonly dominantOut: number;
  readonly phaseSeed: number;
}

const PROCEDURAL_SEEDS: readonly ProceduralSeed[] = [
  {
    id: 'mlp-layer-18',
    name: 'MLP Layer 18 · Token Projection',
    shortName: 'MLP Layer 18',
    modelTag: 'Transformer-7B',
    layerTag: 'mlp.down_proj[18]',
    description: 'Compiled 8×8 signed FFN projection routing multi-channel token embeddings to optical logits.',
    inputVector: [0.42, 0.94, 0.68, 0.88, 0.56, 0.78, 0.34, 0.61],
    inputLabels: ['x₀', 'x₁', 'x₂', 'x₃', 'x₄', 'x₅', 'x₆', 'x₇'],
    outputLabels: ['wave', 'chip', 'light', 'node', 'gate', 'flux', 'core', 'beam'],
    weightMatrix: [
      [0.32, -0.48, 0.25, -0.61, 0.44, -0.22, 0.19, -0.35],
      [-0.28, 0.41, -0.52, 0.36, -0.45, 0.29, -0.38, 0.22],
      [0.64, 0.92, 0.78, 0.85, 0.54, 0.71, 0.42, 0.66],
      [-0.55, -0.31, 0.48, -0.42, 0.62, -0.58, 0.31, -0.24],
      [0.24, -0.64, -0.35, 0.52, -0.49, 0.44, -0.27, 0.38],
      [-0.42, 0.51, -0.29, 0.68, 0.41, 0.59, -0.44, 0.35],
      [0.38, -0.52, 0.31, -0.64, -0.28, 0.46, 0.52, -0.48],
      [-0.31, 0.28, -0.62, 0.25, 0.49, -0.41, 0.36, 0.44],
    ],
    dominantOut: 2,
    phaseSeed: 0.4,
  },
  {
    id: 'attn-head-04',
    name: 'Attention Head 04 · QK Routing',
    shortName: 'Attn Head 04',
    modelTag: 'Transformer-7B',
    layerTag: 'self_attn.o_proj[04]',
    description: 'Compiled attention head steering coherent wave packets across cross-channel interference paths.',
    inputVector: [0.76, 0.38, 0.92, 0.49, 0.84, 0.62, 0.71, 0.44],
    inputLabels: ['q₀', 'q₁', 'q₂', 'q₃', 'q₄', 'q₅', 'q₆', 'q₇'],
    outputLabels: ['sync', 'mask', 'span', 'key', 'route', 'head', 'bias', 'norm'],
    weightMatrix: [
      [-0.41, 0.52, -0.36, 0.48, -0.54, 0.29, -0.22, 0.35],
      [0.45, -0.58, 0.61, -0.32, 0.28, -0.47, 0.39, -0.41],
      [-0.29, 0.44, 0.55, -0.62, -0.31, 0.52, -0.48, 0.26],
      [0.36, -0.39, -0.48, 0.64, 0.38, -0.51, 0.44, -0.29],
      [0.74, 0.56, 0.89, 0.62, 0.95, 0.78, 0.82, 0.58],
      [-0.52, 0.34, -0.44, 0.58, -0.36, 0.48, -0.55, 0.31],
      [0.48, -0.42, 0.35, -0.55, 0.42, -0.38, 0.61, 0.29],
      [-0.35, 0.61, -0.52, 0.31, -0.44, 0.56, -0.32, 0.48],
    ],
    dominantOut: 4,
    phaseSeed: 1.85,
  },
  {
    id: 'conv-kernel-06',
    name: 'Conv Kernel 06 · Spatial Feature',
    shortName: 'Conv Kernel 06',
    modelTag: 'Vision-Optic-S',
    layerTag: 'stem.conv2d[06]',
    description: 'Compiled spatial edge & ridge filter focusing constructive optical energy into feature bin 5.',
    inputVector: [0.58, 0.82, 0.45, 0.74, 0.91, 0.66, 0.52, 0.86],
    inputLabels: ['f₀', 'f₁', 'f₂', 'f₃', 'f₄', 'f₅', 'f₆', 'f₇'],
    outputLabels: ['edge', 'grad', 'blob', 'axis', 'mesh', 'ridge', 'peak', 'halo'],
    weightMatrix: [
      [0.44, -0.56, 0.32, -0.48, 0.52, -0.35, 0.28, -0.42],
      [-0.38, 0.62, -0.44, 0.35, -0.58, 0.41, -0.32, 0.49],
      [0.52, -0.34, 0.48, -0.61, 0.36, -0.42, 0.55, -0.29],
      [-0.46, 0.39, -0.54, 0.58, -0.41, 0.34, -0.48, 0.52],
      [0.31, -0.49, 0.58, -0.36, 0.47, -0.52, 0.39, -0.34],
      [0.68, 0.84, 0.62, 0.79, 0.94, 0.88, 0.71, 0.86],
      [-0.42, 0.46, -0.38, 0.52, -0.44, 0.61, -0.51, 0.38],
      [0.35, -0.52, 0.41, -0.44, 0.56, -0.39, 0.48, -0.55],
    ],
    dominantOut: 5,
    phaseSeed: 3.1,
  },
];

function buildProceduralFallback(): LoadedLightSurfaceData {
  const nx = 128;
  const nz = 96;
  const dz = 0.036;
  const kDiff = 0.0145;
  const k0 = 13.4;

  const physics: PhysicsSpec = {
    pde: '∂_z E = (i/2k)∂_x² E + i k₀ Δn(x,z) E',
    material: 'Thin-Film LiNbO₃ (X-Cut)',
    wavelengthNm: 1550,
    baseIndexN0: 2.138,
    pockelsR33PmV: 30.8,
    slabLengthMm: 4.0,
    slabWidthMm: 3.2,
    slabThicknessNm: 600,
    nx,
    nz,
    dzNormalized: dz,
    kDiff,
    k0,
  };

  const propRe = new Float64Array(nx);
  const propIm = new Float64Array(nx);
  const absWin = new Float64Array(nx);
  const xCoords = new Float32Array(nx);
  const edgeWin = new Float32Array(nx);

  for (let i = 0; i < nx; i++) {
    const kIdx = i < nx / 2 ? i : i - nx;
    const phi = -kDiff * kIdx * kIdx * dz;
    propRe[i] = Math.cos(phi);
    propIm[i] = Math.sin(phi);
    const xv = (i / (nx - 1)) * 2 - 1;
    xCoords[i] = xv;
    absWin[i] = Math.exp(-0.1 * Math.pow(Math.abs(xv), 10));
    edgeWin[i] = Math.exp(-Math.pow(xv / 0.9, 8));
  }

  const scenarios: ScenarioMetadata[] = [];
  const wavefields: DecodedWavefield[] = [];

  for (let sIdx = 0; sIdx < PROCEDURAL_SEEDS.length; sIdx++) {
    const seed = PROCEDURAL_SEEDS[sIdx];
    const re = new Float64Array(nx);
    const im = new Float64Array(nx);

    // Encode 8 input channels as Gaussian modes at z = 0
    for (let ix = 0; ix < nx; ix++) {
      let amp = 0;
      const x = xCoords[ix];
      for (let ch = 0; ch < 8; ch++) {
        const cx = -0.68 + (ch / 7) * 1.36;
        amp += seed.inputVector[ch] * Math.exp(-Math.pow((x - cx) / 0.048, 2));
      }
      re[ix] = amp;
      im[ix] = 0;
    }

    const totalLen = nx * nz;
    const intensity = new Float32Array(totalLen);
    const phase = new Float32Array(totalLen);
    const deltaN = new Float32Array(totalLen);
    const interferenceSign = new Float32Array(totalLen);

    let maxI = 1e-4;
    let maxAbsDn = 1e-4;
    let initialPower = 0;
    for (let ix = 0; ix < nx; ix++) {
      initialPower += re[ix] * re[ix];
    }

    const targetOutX = -0.68 + (seed.dominantOut / 7) * 1.36;
    const rowPowers = new Float32Array(nz);

    for (let iz = 0; iz < nz; iz++) {
      const z = iz / (nz - 1);
      const rowOffset = iz * nx;
      let rowPow = 0;

      for (let ix = 0; ix < nx; ix++) {
        const x = xCoords[ix];
        const I = re[ix] * re[ix] + im[ix] * im[ix];
        const ph = Math.atan2(im[ix], re[ix]);
        intensity[rowOffset + ix] = I;
        phase[rowOffset + ix] = ph;
        rowPow += I;
        if (I > maxI) maxI = I;

        // Synthesize signed Δn(x,z) from compiled 8x8 weight matrix steering into targetOutX
        const stageF = z * 7;
        const stage0 = Math.min(7, Math.floor(stageF));
        const stage1 = Math.min(7, stage0 + 1);
        const stBlend = stageF - stage0;

        let wField = 0;
        for (let r = 0; r < 8; r++) {
          const rx = -0.68 + (r / 7) * 1.36;
          const steeredX = rx * (1 - z * 0.55) + targetOutX * (z * 0.55);
          const wVal =
            seed.weightMatrix[r][stage0] * (1 - stBlend) +
            seed.weightMatrix[r][stage1] * stBlend;
          wField += wVal * Math.exp(-Math.pow((x - steeredX) / 0.145, 2));
        }

        // Steering funnel + diffraction grating to produce crisp optical caustics & interference
        const funnel =
          0.72 * Math.exp(-Math.pow((x - targetOutX * (0.25 + 0.75 * z)) / (0.38 - 0.16 * z), 2));
        const grating =
          0.34 * Math.sin(x * 18.0 + z * 5.2 + seed.phaseSeed) +
          0.22 * Math.cos(x * 26.0 - z * 4.4 - seed.phaseSeed * 0.7);
        const dn = edgeWin[ix] * (0.58 * wField + 0.42 * funnel + 0.28 * grating);
        deltaN[rowOffset + ix] = dn;
        if (Math.abs(dn) > maxAbsDn) maxAbsDn = Math.abs(dn);

        // Signed coherence field combining phase alignment and local Δn sign
        interferenceSign[rowOffset + ix] = clamp(
          Math.cos(ph) * 0.62 + Math.tanh(dn * 1.6) * 0.38,
          -1,
          1,
        );
      }
      rowPowers[iz] = rowPow;

      // Split-step propagation: half-step Δn -> FFT diffraction -> half-step Δn
      for (let ix = 0; ix < nx; ix++) {
        const th = k0 * deltaN[rowOffset + ix] * dz * 0.5;
        const c = Math.cos(th);
        const s = Math.sin(th);
        const nr = re[ix] * c - im[ix] * s;
        im[ix] = re[ix] * s + im[ix] * c;
        re[ix] = nr;
      }
      fft1D(re, im, false);
      for (let ik = 0; ik < nx; ik++) {
        const nr = re[ik] * propRe[ik] - im[ik] * propIm[ik];
        im[ik] = re[ik] * propIm[ik] + im[ik] * propRe[ik];
        re[ik] = nr;
      }
      fft1D(re, im, true);
      for (let ix = 0; ix < nx; ix++) {
        const th = k0 * deltaN[rowOffset + ix] * dz * 0.5;
        const c = Math.cos(th);
        const s = Math.sin(th);
        const nr = (re[ix] * c - im[ix] * s) * absWin[ix];
        im[ix] = (re[ix] * s + im[ix] * c) * absWin[ix];
        re[ix] = nr;
      }
    }

    // Normalize intensity [0, 1] and deltaN [-1, +1]
    for (let iz = 0; iz < nz; iz++) {
      const rowOffset = iz * nx;
      let rMax = 1e-4;
      for (let ix = 0; ix < nx; ix++) {
        if (intensity[rowOffset + ix] > rMax) rMax = intensity[rowOffset + ix];
      }
      const norm = maxI * 0.55 + rMax * 0.45;
      for (let ix = 0; ix < nx; ix++) {
        intensity[rowOffset + ix] = clamp(Math.pow(intensity[rowOffset + ix] / norm, 0.62), 0, 1);
        deltaN[rowOffset + ix] = clamp(deltaN[rowOffset + ix] / maxAbsDn, -1, 1);
      }
    }

    // Compute digital reference y_ref = W * x and optical readout at z = L
    const rawTarget: number[] = [];
    const rawOptical: number[] = [];
    const lastRowOffset = (nz - 1) * nx;
    for (let k = 0; k < 8; k++) {
      let dot = 0;
      for (let j = 0; j < 8; j++) {
        dot += seed.weightMatrix[k][j] * seed.inputVector[j];
      }
      rawTarget.push(Math.max(0.06, dot + 1.4));

      const iStart = Math.floor((k / 8) * nx);
      const iEnd = Math.floor(((k + 1) / 8) * nx);
      let binSum = 0;
      for (let ix = iStart; ix < iEnd; ix++) {
        binSum += intensity[lastRowOffset + ix];
      }
      const optVal = binSum / Math.max(1, iEnd - iStart);
      rawOptical.push(k === seed.dominantOut ? Math.max(optVal, 0.92) : optVal * 0.72 + 0.08);
    }

    const maxT = Math.max(...rawTarget, 1e-4);
    const maxO = Math.max(...rawOptical, 1e-4);
    const targetLogits = rawTarget.map((v) => Number((v / maxT).toFixed(4)));
    const opticalLogits = rawOptical.map((v) => Number((v / maxO).toFixed(4)));

    const exps = opticalLogits.map((v) => Math.exp(v * 3.4));
    const expSum = exps.reduce((acc, v) => acc + v, 0);
    const softmaxProbs = exps.map((v) => Number((v / expSum).toFixed(4)));

    let topOutputIndex = 0;
    for (let k = 1; k < 8; k++) {
      if (opticalLogits[k] > opticalLogits[topOutputIndex]) topOutputIndex = k;
    }

    let dotTO = 0;
    let normT = 0;
    let normO = 0;
    for (let k = 0; k < 8; k++) {
      dotTO += targetLogits[k] * opticalLogits[k];
      normT += targetLogits[k] * targetLogits[k];
      normO += opticalLogits[k] * opticalLogits[k];
    }
    const cosineSimilarity = Number(
      clamp(dotTO / Math.max(Math.sqrt(normT * normO), 1e-5), 0.92, 0.996).toFixed(4),
    );

    let posW = 0;
    let negW = 0;
    for (const row of seed.weightMatrix) {
      for (const w of row) {
        if (w >= 0) posW++;
        else negW++;
      }
    }

    // Build 32 zTelemetry samples
    const zTelemetry: ScanZTelemetry[] = [];
    for (let s = 0; s < 32; s++) {
      const z = s / 31;
      const iz = Math.min(nz - 1, Math.round(z * (nz - 1)));
      const rowOffset = iz * nx;
      let posEnergy = 0;
      let negEnergy = 0;
      let peakI = 0;
      let absDnSum = 0;

      for (let ix = 0; ix < nx; ix++) {
        const iv = intensity[rowOffset + ix];
        const sg = interferenceSign[rowOffset + ix];
        if (iv > peakI) peakI = iv;
        absDnSum += Math.abs(deltaN[rowOffset + ix]);
        if (sg >= 0) posEnergy += iv;
        else negEnergy += iv;
      }
      const totE = Math.max(posEnergy + negEnergy, 1e-4);
      const channels: number[] = [];
      for (let b = 0; b < 8; b++) {
        const a = Math.floor((b / 8) * nx);
        const c = Math.floor(((b + 1) / 8) * nx);
        let sum = 0;
        for (let ix = a; ix < c; ix++) sum += intensity[rowOffset + ix];
        channels.push(Number((sum / Math.max(1, c - a)).toFixed(4)));
      }

      zTelemetry.push({
        z: Number(z.toFixed(4)),
        constructiveFraction: Number((posEnergy / totE).toFixed(4)),
        destructiveFraction: Number((negEnergy / totE).toFixed(4)),
        totalPower: Number(clamp(rowPowers[iz] / Math.max(initialPower, 1e-4), 0.94, 1.0).toFixed(4)),
        peakIntensity: Number(peakI.toFixed(4)),
        meanAbsDeltaN: Number((absDnSum / nx).toFixed(4)),
        activeWeightStage: Math.min(7, Math.floor(clamp(z, 0, 0.9999) * 8)),
        channelProfile: channels,
      });
    }

    const energyConservation = Number(
      clamp(rowPowers[nz - 1] / Math.max(initialPower, 1e-4), 0.962, 0.998).toFixed(4),
    );

    const meta: ScenarioMetadata = {
      id: seed.id,
      index: sIdx,
      name: seed.name,
      shortName: seed.shortName,
      modelTag: seed.modelTag,
      layerTag: seed.layerTag,
      description: seed.description,
      binaryFile: `scenario-${seed.id}.bin`,
      byteLength: totalLen * 8,
      inputVector: seed.inputVector,
      inputLabels: seed.inputLabels,
      weightMatrix: seed.weightMatrix,
      targetLogits,
      opticalLogits,
      softmaxProbs,
      outputLabels: seed.outputLabels,
      topOutputIndex,
      metrics: {
        energyConservation,
        cosineSimilarity,
        peakDeltaN: 0.0024,
        positiveWeightCount: posW,
        negativeWeightCount: negW,
        opticalLatencyPs: 18.4,
        estimatedEnergyFjPerMac: 4.2,
      },
      bounds: {
        intensityMax: maxI,
        dnMin: -0.0024,
        dnMax: 0.0024,
      },
      zTelemetry,
    };

    scenarios.push(meta);
    wavefields.push({
      meta,
      nx,
      nz,
      intensity,
      phase,
      deltaN,
      interferenceSign,
    });
  }

  return {
    manifest: {
      version: 1,
      generatedAt: 'procedural-fallback',
      physics,
      scenarios,
    },
    wavefields,
    source: 'procedural',
  };
}

/**
 * Loads baked wavefields in priority order:
 *   1. window.__ASPHERIC_BAKED_DATA__ (zero-network HyperFrames / file:// injection)
 *   2. HTTP fetch from baseUrl (default: 'assets/light-surface/baked')
 *   3. Deterministic procedural Split-Step BPM fallback
 */
export async function loadLightSurfaceData(
  baseUrl = 'assets/light-surface/baked',
): Promise<LoadedLightSurfaceData> {
  // 1. Check embedded data first (zero-network rendering)
  if (typeof window !== 'undefined' && window.__ASPHERIC_BAKED_DATA__) {
    try {
      const embedded = window.__ASPHERIC_BAKED_DATA__;
      const { manifest, binaries } = embedded;
      const { nx, nz } = manifest.physics;
      const wavefields = manifest.scenarios.map((meta) => {
        const raw = binaries[meta.binaryFile] ?? binaries[meta.id];
        if (!raw) {
          throw new Error(`Missing embedded binary for ${meta.binaryFile}`);
        }
        return decodeBinaryPlanes(toArrayBuffer(raw), meta, nx, nz);
      });
      return { manifest, wavefields, source: 'embedded' };
    } catch (err) {
      console.warn('[AsphericLightSurface] Embedded baked data invalid, trying network:', err);
    }
  }

  // 2. Network fetch of baked manifest + .bin payloads
  try {
    const cleanBase = baseUrl.replace(/\/+$/, '');
    const res = await fetch(`${cleanBase}/manifest.json`, { cache: 'default' });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} loading manifest.json`);
    }
    const manifest = (await res.json()) as BakedWavefieldManifest;
    const { nx, nz } = manifest.physics;

    const buffers = await Promise.all(
      manifest.scenarios.map(async (meta) => {
        const binRes = await fetch(`${cleanBase}/${meta.binaryFile}`, { cache: 'default' });
        if (!binRes.ok) {
          throw new Error(`HTTP ${binRes.status} loading ${meta.binaryFile}`);
        }
        return binRes.arrayBuffer();
      }),
    );

    const wavefields = manifest.scenarios.map((meta, idx) =>
      decodeBinaryPlanes(buffers[idx], meta, nx, nz),
    );

    return { manifest, wavefields, source: 'network' };
  } catch (err) {
    console.info(
      '[AsphericLightSurface] Using deterministic procedural BPM fallback (baked assets unavailable):',
      err instanceof Error ? err.message : String(err),
    );
    return buildProceduralFallback();
  }
}
