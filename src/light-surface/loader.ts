/**
 * Aspheric AI — Light Surface v2 Binary Green's-Basis Loader & Exact Blank-Slab Basis
 *
 * Loads `manifest.json` (version 2) and lazily fetches & caches each scenario's:
 *   - `scenario-<i>.green.f16` (786,432 bytes IEEE 754 binary16, 4 RGBA layers -> 8 complex slits)
 *   - `scenario-<i>.dn.u16`    (49,152 bytes Uint16 refractive-index map Δn(x,z))
 *
 * Also computes the exact closed-form blank-slab (γ = 0) analytical basis G_m^0(x,z)
 * in < 2 ms once on startup.
 */

import type {
  BakedWavefieldManifest,
  LoadedScenarioBasis,
  PhysicsSpec,
  ScenarioMetadata,
} from './types';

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

/** Exact closed-form blank-slab (γ = 0, Δn ≡ 0) Green's basis for all 8 input slits */
export interface BlankSlabBasis {
  readonly nx: number;
  readonly nz: number;
  readonly greenRe: readonly Float32Array[];
  readonly greenIm: readonly Float32Array[];
}

const IS_LITTLE_ENDIAN = new Uint8Array(new Uint16Array([0x00ff]).buffer)[0] === 0xff;

/** Bump whenever assets/light-surface/baked/ is re-baked, so browsers never pair a new bundle with old data. */
const BAKED_DATA_VERSION = '20261211';

// ---------------------------------------------------------------------------
// 1. Exact IEEE 754 Binary16 (Half-Float) Codec with 65,536-entry LUT
// ---------------------------------------------------------------------------

let halfToFloatLut: Float32Array | null = null;

function buildHalfToFloatLut(): Float32Array {
  const lut = new Float32Array(65536);
  for (let h = 0; h < 65536; h++) {
    const sign = (h >>> 15) & 1;
    const exp = (h >>> 10) & 0x1f;
    const frac = h & 0x3ff;
    let val: number;
    if (exp === 0) {
      if (frac === 0) {
        val = sign ? -0 : 0;
      } else {
        // Subnormal: (-1)^s * 2^-14 * (frac / 1024) = (-1)^s * frac * 2^-24
        val = (sign ? -1 : 1) * frac * 5.960464477539063e-8;
      }
    } else if (exp === 31) {
      val = frac === 0 ? (sign ? -Infinity : Infinity) : Number.NaN;
    } else {
      val = (sign ? -1 : 1) * Math.pow(2, exp - 15) * (1 + frac * 0.0009765625);
    }
    lut[h] = val;
  }
  return lut;
}

function getHalfLut(): Float32Array {
  if (!halfToFloatLut) {
    halfToFloatLut = buildHalfToFloatLut();
  }
  return halfToFloatLut;
}

/**
 * Decodes a 16-bit IEEE 754 binary16 value into a JS number (Float32 exact).
 */
export function decodeHalf(u16: number): number {
  return getHalfLut()[u16 & 0xffff];
}

const F32_SCRATCH = new Float32Array(1);
const U32_SCRATCH = new Uint32Array(F32_SCRATCH.buffer);

/**
 * Encodes a JS number into IEEE 754 binary16 (round-to-nearest-even).
 * Used for WebGL HalfFloatType texture fallback when OES_texture_float_linear is absent.
 */
export function encodeHalf(value: number): number {
  F32_SCRATCH[0] = value;
  const bits = U32_SCRATCH[0];
  const sign = (bits >>> 16) & 0x8000;
  const absBits = bits & 0x7fffffff;

  // NaN or Inf
  if (absBits >= 0x7f800000) {
    if (absBits > 0x7f800000) {
      return sign | 0x7e00 | ((absBits >>> 13) & 0x03ff);
    }
    return sign | 0x7c00;
  }

  // Overflow to Inf (> 65504)
  if (absBits > 0x477fefff) {
    return sign | 0x7c00;
  }

  // Underflow / subnormal (< 2^-14 = 0x38800000)
  if (absBits < 0x38800000) {
    if (absBits < 0x33000000) {
      return sign;
    }
    const exp = absBits >>> 23;
    const mant = (absBits & 0x007fffff) | 0x00800000;
    const shift = 126 - exp; // in [14..24]
    const halfBit = 1 << (shift - 1);
    const lsb = (mant >>> shift) & 1;
    const rounded = (mant + halfBit - 1 + lsb) >>> shift;
    return sign | rounded;
  }

  // Normal binary16
  const exp16 = (absBits >>> 23) - 112;
  const mant = absBits & 0x007fffff;
  const lsb = (mant >>> 13) & 1;
  const rounded = mant + 0x00000fff + lsb;
  if (rounded >= 0x00800000) {
    return sign | ((exp16 + 1) << 10);
  }
  return sign | (exp16 << 10) | (rounded >>> 13);
}

// ---------------------------------------------------------------------------
// 2. Binary Buffer Decoding (`*.green.f16` & `*.dn.u16`)
// ---------------------------------------------------------------------------

function base64ToArrayBuffer(b64: string): ArrayBuffer {
  if (typeof atob === 'function') {
    const binary = atob(b64);
    const len = binary.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes.buffer;
  }
  // Node.js fallback for tests / SSR tooling
  const buf = Buffer.from(b64, 'base64');
  const out = new Uint8Array(buf.byteLength);
  out.set(buf);
  return out.buffer;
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

function readLittleEndianUint16Array(buffer: ArrayBuffer, count: number): Uint16Array {
  if (IS_LITTLE_ENDIAN) {
    // Copy into a cleanly owned Uint16Array of exact length
    const view = new Uint16Array(buffer, 0, count);
    const owned = new Uint16Array(count);
    owned.set(view);
    return owned;
  }
  const dv = new DataView(buffer);
  const out = new Uint16Array(count);
  for (let i = 0; i < count; i++) {
    out[i] = dv.getUint16(i * 2, true);
  }
  return out;
}

/**
 * Decodes `scenario-<i>.green.f16` (4 RGBA binary16 layers -> 8 complex slits G_0..G_7).
 *
 * Exact binary layout (from types.ts):
 *   layer l = m >> 1  (l in 0..3)
 *   channel c = 2 * (m & 1) + (0 for Re, 1 for Im)
 *   index = 4 * (nx * (nz * l + iz) + ix) + c
 */
export function decodeGreenHalfBuffer(
  buffer: ArrayBuffer,
  nx: number,
  nz: number,
  fileLabel = 'scenario.green.f16',
): {
  readonly greenRe: Float32Array[];
  readonly greenIm: Float32Array[];
  readonly greenHalfRaw: Uint16Array;
} {
  const planeLen = nx * nz;
  const totalU16 = 4 * planeLen * 4; // 4 layers * nz * nx * 4 channels
  const expectedBytes = totalU16 * 2;
  if (buffer.byteLength < expectedBytes) {
    throw new Error(
      `Green's basis binary ${fileLabel} truncated: got ${buffer.byteLength} bytes, expected ${expectedBytes}`,
    );
  }

  const greenHalfRaw = readLittleEndianUint16Array(buffer, totalU16);
  const lut = getHalfLut();

  const greenRe: Float32Array[] = new Array(8);
  const greenIm: Float32Array[] = new Array(8);
  for (let m = 0; m < 8; m++) {
    greenRe[m] = new Float32Array(planeLen);
    greenIm[m] = new Float32Array(planeLen);
  }

  for (let l = 0; l < 4; l++) {
    const mEven = l << 1;
    const mOdd = mEven + 1;
    const reEven = greenRe[mEven];
    const imEven = greenIm[mEven];
    const reOdd = greenRe[mOdd];
    const imOdd = greenIm[mOdd];

    const layerOffset = l * planeLen * 4;
    for (let p = 0; p < planeLen; p++) {
      const base = layerOffset + (p << 2);
      reEven[p] = lut[greenHalfRaw[base]];
      imEven[p] = lut[greenHalfRaw[base + 1]];
      reOdd[p] = lut[greenHalfRaw[base + 2]];
      imOdd[p] = lut[greenHalfRaw[base + 3]];
    }
  }

  return { greenRe, greenIm, greenHalfRaw };
}

/**
 * Decodes `scenario-<i>.dn.u16` (Uint16 row-major [iz * nx + ix]) into Δn_norm in [-1, +1].
 */
export function decodeDeltaNBuffer(
  buffer: ArrayBuffer,
  meta: ScenarioMetadata,
  nx: number,
  nz: number,
): Float32Array {
  const planeLen = nx * nz;
  const expectedBytes = planeLen * 2;
  if (buffer.byteLength < expectedBytes) {
    throw new Error(
      `Delta-n binary ${meta.deltaNFile} truncated: got ${buffer.byteLength} bytes, expected ${expectedBytes}`,
    );
  }

  const raw = readLittleEndianUint16Array(buffer, planeLen);
  const deltaNNorm = new Float32Array(planeLen);

  const inv65535 = 1 / 65535;
  const dnMin = meta.refs.dnMin;
  const dnSpan = meta.refs.dnMax - dnMin;
  const invDnAbsMax = 1 / Math.max(meta.refs.dnAbsMax, Math.abs(dnMin), Math.abs(meta.refs.dnMax), 1e-12);

  for (let i = 0; i < planeLen; i++) {
    const dnPhys = dnMin + raw[i] * inv65535 * dnSpan;
    const norm = dnPhys * invDnAbsMax;
    deltaNNorm[i] = norm < -1 ? -1 : norm > 1 ? 1 : norm;
  }

  return deltaNNorm;
}

// ---------------------------------------------------------------------------
// 3. Exact Closed-Form Blank-Slab Basis (γ = 0, Δn ≡ 0)
// ---------------------------------------------------------------------------

/**
 * Computes the exact closed-form paraxial Gaussian Green's basis in a uniform
 * (blank, γ = 0) LiNbO₃ slab solving ∂_z E = i kDiff ∂_x² E:
 *
 *   G_m^0(x, z) = N_m · sqrt(σ² / s(z)) · exp(-(x - x_m)² / (2 s(z)))
 *   where s(z) = σ² + 2i · kDiff · z
 *
 * Normalized identically to the baker so Δx · Σ_i |G_m^0(x_i, 0)|² = 1 for every slit m.
 * Executes in < 2 ms for NX = 192, NZ = 128, 8 slits.
 */
export function computeBlankSlabBasis(physics: PhysicsSpec): BlankSlabBasis {
  const { nx, nz, kDiff, modeSigma, channelX } = physics;
  const numSlits = channelX.length;
  const planeLen = nx * nz;
  const dx = 2.0 / nx;
  const invNzMinus1 = 1.0 / Math.max(1, nz - 1);
  const sigma2 = modeSigma * modeSigma;
  const invSigma2 = 1.0 / sigma2;

  const xGrid = new Float64Array(nx);
  for (let ix = 0; ix < nx; ix++) {
    xGrid[ix] = -1.0 + (ix + 0.5) * dx;
  }

  const greenRe: Float32Array[] = new Array(numSlits);
  const greenIm: Float32Array[] = new Array(numSlits);
  const slitNorms = new Float64Array(numSlits);

  for (let m = 0; m < numSlits; m++) {
    greenRe[m] = new Float32Array(planeLen);
    greenIm[m] = new Float32Array(planeLen);

    // Exact discrete normalization at z = 0: Δx · Σ |G_m^0(x_i, 0)|² = 1
    const xm = channelX[m];
    let sumSq = 0;
    for (let ix = 0; ix < nx; ix++) {
      const u = xGrid[ix] - xm;
      sumSq += Math.exp(-u * u * invSigma2);
    }
    slitNorms[m] = 1.0 / Math.sqrt(Math.max(dx * sumSq, 1e-18));
  }

  // Precompute per-z complex prefactor sqrt(σ² / s) and exponent coefficients
  for (let iz = 0; iz < nz; iz++) {
    const z = iz * invNzMinus1;
    const sr = sigma2;
    const si = 2.0 * kDiff * z;
    const sAbs2 = sr * sr + si * si;
    const sAbs = Math.sqrt(sAbs2);

    // Principal square root of σ² / (sr + i*si) = (σ² / |s|) * exp(-i * atan2(si, sr))
    const amp = Math.sqrt(sigma2 / sAbs);
    const halfTheta = 0.5 * Math.atan2(si, sr);
    const basePrefRe = amp * Math.cos(halfTheta);
    const basePrefIm = -amp * Math.sin(halfTheta);

    const inv2s2 = 0.5 / sAbs2;
    const decayCoeff = sr * inv2s2;
    const phaseCoeff = si * inv2s2;
    const supportRadius = Math.sqrt(24.0 / decayCoeff);
    const invDx = 1.0 / dx;
    const rowOff = iz * nx;

    for (let m = 0; m < numSlits; m++) {
      const xm = channelX[m];
      const norm = slitNorms[m];
      const prefRe = norm * basePrefRe;
      const prefIm = norm * basePrefIm;
      const reArr = greenRe[m];
      const imArr = greenIm[m];

      const ixLo = Math.max(0, Math.floor((xm - supportRadius + 1.0) * invDx));
      const ixHi = Math.min(nx - 1, Math.ceil((xm + supportRadius + 1.0) * invDx));

      for (let ix = ixLo; ix <= ixHi; ix++) {
        const u = xGrid[ix] - xm;
        const u2 = u * u;
        const decay = u2 * decayCoeff;
        if (decay > 24.0) continue;
        const env = Math.exp(-decay);
        const phi = u2 * phaseCoeff;
        const c = Math.cos(phi);
        const s = Math.sin(phi);
        reArr[rowOff + ix] = env * (prefRe * c - prefIm * s);
        imArr[rowOff + ix] = env * (prefRe * s + prefIm * c);
      }
    }
  }

  return { nx, nz, greenRe, greenIm };
}

// ---------------------------------------------------------------------------
// 4. Lazy Cached Manifest & Per-Scenario Basis Loader
// ---------------------------------------------------------------------------

function getEmbeddedData(): EmbeddedBakedData | null {
  if (typeof window !== 'undefined' && window.__ASPHERIC_BAKED_DATA__) {
    return window.__ASPHERIC_BAKED_DATA__;
  }
  return null;
}

function resolveEmbeddedBinary(
  embedded: EmbeddedBakedData,
  fileName: string,
): ArrayBuffer | null {
  const entry = embedded.binaries?.[fileName];
  if (!entry) return null;
  return toArrayBuffer(entry);
}

const scriptFallbackCache = new Map<string, Promise<void>>();
let preferJsFallback = false;

/**
 * Dynamically injects a lazy `.js` fallback payload (used automatically when raw
 * `.json` / `.f16` / `.u16` fetches are unavailable, e.g., preview proxies or `file://`).
 */
function loadScriptFallback(url: string): Promise<void> {
  if (typeof document === 'undefined') {
    return Promise.reject(new Error(`Cannot load script fallback ${url} without DOM`));
  }
  const existing = scriptFallbackCache.get(url);
  if (existing) return existing;

  const promise = new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = url;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      scriptFallbackCache.delete(url);
      reject(new Error(`Failed to load JS fallback payload: ${url}`));
    };
    document.head.appendChild(script);
  });

  scriptFallbackCache.set(url, promise);
  return promise;
}

async function fetchManifestWithFallback(baseUrl: string): Promise<{
  manifest: BakedWavefieldManifest;
  source: 'embedded' | 'network';
}> {
  const embedded = getEmbeddedData();
  if (embedded && embedded.manifest && embedded.manifest.version === 2) {
    return { manifest: embedded.manifest, source: 'embedded' };
  }

  if (!preferJsFallback) {
    try {
      const res = await fetch(`${baseUrl}/manifest.json?v=${BAKED_DATA_VERSION}`, { cache: 'default' });
      if (res.ok) {
        const parsed = (await res.json()) as BakedWavefieldManifest;
        if (parsed.version !== 2) {
          throw new Error(
            `Expected Light Surface manifest version 2, got ${String((parsed as { version?: unknown }).version)}`,
          );
        }
        return { manifest: parsed, source: 'network' };
      }
      preferJsFallback = true;
    } catch {
      preferJsFallback = true;
    }
  }

  await loadScriptFallback(`${baseUrl}/manifest.js?v=${BAKED_DATA_VERSION}`);
  const loaded = getEmbeddedData();
  if (loaded && loaded.manifest && loaded.manifest.version === 2) {
    return { manifest: loaded.manifest, source: 'embedded' };
  }
  throw new Error(`Failed to load Light Surface v2 manifest from ${baseUrl}`);
}

async function fetchScenarioBuffersWithFallback(
  baseUrl: string,
  normIdx: number,
  meta: ScenarioMetadata,
): Promise<{ greenBuf: ArrayBuffer; dnBuf: ArrayBuffer }> {
  const embedded = getEmbeddedData();
  let greenBuf = embedded ? resolveEmbeddedBinary(embedded, meta.greenFile) : null;
  let dnBuf = embedded ? resolveEmbeddedBinary(embedded, meta.deltaNFile) : null;

  if ((!greenBuf || !dnBuf) && !preferJsFallback) {
    try {
      const [greenRes, dnRes] = await Promise.all([
        greenBuf
          ? Promise.resolve(null)
          : fetch(`${baseUrl}/${meta.greenFile}?v=${BAKED_DATA_VERSION}`, { cache: 'default' }),
        dnBuf
          ? Promise.resolve(null)
          : fetch(`${baseUrl}/${meta.deltaNFile}?v=${BAKED_DATA_VERSION}`, { cache: 'default' }),
      ]);
      if (greenRes && greenRes.ok) {
        greenBuf = await greenRes.arrayBuffer();
      } else if (greenRes && !greenRes.ok) {
        preferJsFallback = true;
      }
      if (dnRes && dnRes.ok) {
        dnBuf = await dnRes.arrayBuffer();
      } else if (dnRes && !dnRes.ok) {
        preferJsFallback = true;
      }
    } catch {
      preferJsFallback = true;
    }
  }

  if (!greenBuf || !dnBuf) {
    await loadScriptFallback(`${baseUrl}/scenario-${normIdx}.js?v=${BAKED_DATA_VERSION}`);
    const loaded = getEmbeddedData();
    if (loaded) {
      if (!greenBuf) greenBuf = resolveEmbeddedBinary(loaded, meta.greenFile);
      if (!dnBuf) dnBuf = resolveEmbeddedBinary(loaded, meta.deltaNFile);
    }
  }

  if (!greenBuf || !dnBuf) {
    throw new Error(`Failed to resolve binary payloads for scenario ${meta.id}`);
  }
  return { greenBuf, dnBuf };
}

/**
 * Lazy-loading, caching asset manager for Light Surface v2.
 * Supports both zero-network `window.__ASPHERIC_BAKED_DATA__` (HyperFrames) and HTTP fetch.
 */
export class LightSurfaceLoader {
  private readonly baseUrl: string;
  private manifest: BakedWavefieldManifest | null = null;
  private manifestPromise: Promise<BakedWavefieldManifest> | null = null;
  private blankBasis: BlankSlabBasis | null = null;
  private source: 'embedded' | 'network' | null = null;
  private readonly scenarioCache = new Map<number, LoadedScenarioBasis>();
  private readonly inFlight = new Map<number, Promise<LoadedScenarioBasis>>();

  constructor(baseUrl = 'assets/light-surface/baked') {
    this.baseUrl = baseUrl.replace(/\/+$/, '');
  }

  public getSource(): 'embedded' | 'network' | null {
    return this.source;
  }

  public getManifest(): BakedWavefieldManifest | null {
    return this.manifest;
  }

  public async loadManifest(): Promise<BakedWavefieldManifest> {
    if (this.manifest) {
      return this.manifest;
    }
    if (this.manifestPromise) {
      return this.manifestPromise;
    }

    this.manifestPromise = (async () => {
      const { manifest, source } = await fetchManifestWithFallback(this.baseUrl);
      this.manifest = manifest;
      this.source = source;
      return manifest;
    })();

    try {
      return await this.manifestPromise;
    } catch (err) {
      this.manifestPromise = null;
      throw err;
    }
  }

  /**
   * Computes (once) and caches the exact closed-form blank-slab (γ = 0) basis.
   * Requires `loadManifest()` to have resolved first (or pass an explicit PhysicsSpec).
   */
  public getBlankBasis(physicsOverride?: PhysicsSpec): BlankSlabBasis {
    if (this.blankBasis) {
      return this.blankBasis;
    }
    const physics = physicsOverride ?? this.manifest?.physics;
    if (!physics) {
      throw new Error('Cannot compute blank-slab basis before manifest is loaded');
    }
    this.blankBasis = computeBlankSlabBasis(physics);
    return this.blankBasis;
  }

  public getCachedScenario(index: number): LoadedScenarioBasis | undefined {
    const manifest = this.manifest;
    if (!manifest || manifest.scenarios.length === 0) return undefined;
    const count = manifest.scenarios.length;
    const normIdx = ((index % count) + count) % count;
    return this.scenarioCache.get(normIdx);
  }

  /**
   * Lazily fetches (or reads from embedded data) and caches a single scenario's
   * `*.green.f16` + `*.dn.u16` binaries. Concurrent requests for the same scenario share one promise.
   */
  public async loadScenario(index: number): Promise<LoadedScenarioBasis> {
    const manifest = await this.loadManifest();
    const count = manifest.scenarios.length;
    if (count === 0) {
      throw new Error('Light Surface manifest contains no scenarios');
    }
    const normIdx = ((index % count) + count) % count;

    const cached = this.scenarioCache.get(normIdx);
    if (cached) {
      return cached;
    }

    const pending = this.inFlight.get(normIdx);
    if (pending) {
      return pending;
    }

    const meta = manifest.scenarios[normIdx];
    const { nx, nz } = manifest.physics;

    const task = (async (): Promise<LoadedScenarioBasis> => {
      const { greenBuf, dnBuf } = await fetchScenarioBuffersWithFallback(
        this.baseUrl,
        normIdx,
        meta,
      );

      const { greenRe, greenIm, greenHalfRaw } = decodeGreenHalfBuffer(
        greenBuf,
        nx,
        nz,
        meta.greenFile,
      );
      const deltaNNorm = decodeDeltaNBuffer(dnBuf, meta, nx, nz);

      const basis: LoadedScenarioBasis = {
        meta,
        nx,
        nz,
        greenRe,
        greenIm,
        greenHalfRaw,
        deltaNNorm,
      };
      this.scenarioCache.set(normIdx, basis);
      return basis;
    })();

    this.inFlight.set(normIdx, task);
    try {
      return await task;
    } finally {
      this.inFlight.delete(normIdx);
    }
  }

  public async preloadAll(): Promise<LoadedScenarioBasis[]> {
    const manifest = await this.loadManifest();
    return Promise.all(manifest.scenarios.map((_, i) => this.loadScenario(i)));
  }
}

/**
 * Convenience functional API: loads manifest.json (v2) from embedded data or network.
 */
export async function loadLightSurfaceManifest(
  baseUrl = 'assets/light-surface/baked',
): Promise<BakedWavefieldManifest> {
  const loader = new LightSurfaceLoader(baseUrl);
  return loader.loadManifest();
}

/**
 * Convenience functional API: loads one scenario's Green's basis + Δn plane.
 */
export async function loadScenarioBasis(
  manifest: BakedWavefieldManifest,
  scenarioIndex: number,
  baseUrl = 'assets/light-surface/baked',
): Promise<LoadedScenarioBasis> {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const count = manifest.scenarios.length;
  const normIdx = ((scenarioIndex % count) + count) % count;
  const meta = manifest.scenarios[normIdx];
  const { nx, nz } = manifest.physics;

  const { greenBuf, dnBuf } = await fetchScenarioBuffersWithFallback(
    cleanBase,
    normIdx,
    meta,
  );

  const { greenRe, greenIm, greenHalfRaw } = decodeGreenHalfBuffer(
    greenBuf,
    nx,
    nz,
    meta.greenFile,
  );
  const deltaNNorm = decodeDeltaNBuffer(dnBuf, meta, nx, nz);

  return {
    meta,
    nx,
    nz,
    greenRe,
    greenIm,
    greenHalfRaw,
    deltaNNorm,
  };
}
