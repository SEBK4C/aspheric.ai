import * as THREE from 'three';
import type { DecodedWavefield, RenderControlState } from './types';
import { clamp, computeTopologyWeights, sampleCameraPose } from './chapters';

export interface LightSurfaceRenderer {
  readonly kind: 'webgl' | 'canvas2d';
  resize(width: number, height: number, dpr: number): void;
  render(state: RenderControlState): void;
  dispose(): void;
}

const SLAB_W = 6.4;
const SLAB_L = 7.2;
const SLAB_H = 0.34;
const WAVE_MAX_Y = 1.18;
const POCKELS_MAX_Y = 1.52;

const FIELD_SAMPLE_GLSL = /* glsl */ `
  uniform sampler2D uFieldA;
  uniform sampler2D uFieldB;
  uniform float uScenarioBlend;

  vec4 sampleWavefield(vec2 uv) {
    vec4 a = texture2D(uFieldA, clamp(uv, 0.001, 0.999));
    vec4 b = texture2D(uFieldB, clamp(uv, 0.001, 0.999));
    return mix(a, b, uScenarioBlend);
  }

  float decodeIntensity(float r) {
    return pow(clamp(r, 0.0, 1.0), 1.32);
  }
`;

/**
 * Packs a DecodedWavefield into a universally supported RGBA UnsignedByte DataTexture.
 *   R: gamma-encoded intensity |E|²^(0.75) in [0, 255]
 *   G: normalized phase (arg(E) + pi) / 2pi in [0, 255]
 *   B: signed deltaN * 0.5 + 0.5 in [0, 255]
 *   A: signed interferenceSign * 0.5 + 0.5 in [0, 255]
 */
function buildWavefieldTexture(wf: DecodedWavefield): THREE.DataTexture {
  const { nx, nz, intensity, phase, deltaN, interferenceSign } = wf;
  const data = new Uint8Array(nx * nz * 4);
  const invTwoPi = 1 / (Math.PI * 2);

  for (let i = 0; i < nx * nz; i++) {
    const o = i * 4;
    const inten = clamp(intensity[i], 0, 1);
    const gammaInten = Math.pow(inten, 1 / 1.32);
    const ph = clamp((phase[i] + Math.PI) * invTwoPi, 0, 1);
    const dn = clamp(deltaN[i] * 0.5 + 0.5, 0, 1);
    const sg = clamp(interferenceSign[i] * 0.5 + 0.5, 0, 1);

    data[o] = Math.round(gammaInten * 255);
    data[o + 1] = Math.round(ph * 255);
    data[o + 2] = Math.round(dn * 255);
    data[o + 3] = Math.round(sg * 255);
  }

  const tex = new THREE.DataTexture(data, nx, nz, THREE.RGBAFormat, THREE.UnsignedByteType);
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

function createChamferedSlabGeometry(): THREE.BufferGeometry {
  const hw = SLAB_W * 0.5;
  const hl = SLAB_L * 0.5;
  const ch = 0.22;

  const shape = new THREE.Shape();
  shape.moveTo(-hw + ch, -hl);
  shape.lineTo(hw - ch, -hl);
  shape.lineTo(hw, -hl + ch);
  shape.lineTo(hw, hl - ch);
  shape.lineTo(hw - ch, hl);
  shape.lineTo(-hw + ch, hl);
  shape.lineTo(-hw, hl - ch);
  shape.lineTo(-hw, -hl + ch);
  shape.closePath();

  const extrude = new THREE.ExtrudeGeometry(shape, {
    depth: SLAB_H - 0.08,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.04,
    bevelSegments: 2,
    curveSegments: 1,
  });

  // Rotate from XY extrusion to XZ slab seated at Y in [-SLAB_H, 0]
  extrude.rotateX(Math.PI * 0.5);
  extrude.translate(0, -0.04, 0);
  extrude.computeVertexNormals();
  return extrude;
}

export class WebGLLightSurfaceEngine implements LightSurfaceRenderer {
  public readonly kind = 'webgl' as const;

  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly wavefields: readonly DecodedWavefield[];
  private readonly textures: readonly THREE.DataTexture[];
  private readonly disposables: Array<{ dispose(): void }> = [];

  // Shared GPU shader uniforms updated every frame
  private readonly sharedUniforms: {
    uFieldA: { value: THREE.DataTexture };
    uFieldB: { value: THREE.DataTexture };
    uScenarioBlend: { value: number };
    uW0: { value: number };
    uW1: { value: number };
    uW2: { value: number };
    uW3: { value: number };
    uW4: { value: number };
    uScanZ: { value: number };
    uOpticalPhase: { value: number };
    uPockelsY: { value: number };
  };

  // Dynamic 3D scene handles
  private readonly pockelsGroup: THREE.Group;
  private readonly pockelsPlaneMesh: THREE.Mesh;
  private readonly pockelsBorder: THREE.LineLoop;
  private readonly pockelsBeams: THREE.LineSegments;
  private readonly pockelsBeamsMaterial: THREE.ShaderMaterial;
  private readonly crossSectionGroup: THREE.Group;
  private readonly ridgelineGroup: THREE.Group;
  private readonly scanPlaneGroup: THREE.Group;
  private readonly scanUpperLine: THREE.Line;
  private readonly inputCores: THREE.Mesh[] = [];
  private readonly inputStreaks: THREE.Mesh[] = [];
  private readonly detectorPillars: THREE.Mesh[] = [];
  private readonly detectorCaps: THREE.Mesh[] = [];
  private readonly detectorHalos: THREE.Mesh[] = [];

  constructor(canvas: HTMLCanvasElement, wavefields: readonly DecodedWavefield[]) {
    if (wavefields.length === 0) {
      throw new Error('WebGLLightSurfaceEngine requires at least one DecodedWavefield');
    }

    this.wavefields = wavefields;
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true,
    });
    this.renderer.setClearColor(0x070b14, 1);
    this.renderer.toneMapping = THREE.NoToneMapping;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x070b14);
    this.scene.fog = new THREE.FogExp2(0x070b14, 0.036);

    this.camera = new THREE.PerspectiveCamera(38, 16 / 10, 0.1, 60);

    // Build GPU textures for all baked scenarios
    this.textures = wavefields.map((wf) => buildWavefieldTexture(wf));
    for (const tex of this.textures) {
      this.disposables.push(tex);
    }

    this.sharedUniforms = {
      uFieldA: { value: this.textures[0] },
      uFieldB: { value: this.textures[0] },
      uScenarioBlend: { value: 0 },
      uW0: { value: 1 },
      uW1: { value: 0 },
      uW2: { value: 0 },
      uW3: { value: 0 },
      uW4: { value: 0 },
      uScanZ: { value: 0.35 },
      uOpticalPhase: { value: 0 },
      uPockelsY: { value: 0.04 },
    };

    // Build all 3D layers
    this.buildFloorGrid();
    this.buildDielectricCrystalSlab();
    this.buildInputFiberCouplers();
    this.buildOutputPhotodiodeArray();
    this.buildPrimaryWavefieldSurface();

    const pockels = this.buildPockelsExplodedLayer();
    this.pockelsGroup = pockels.group;
    this.pockelsPlaneMesh = pockels.plane;
    this.pockelsBorder = pockels.border;
    this.pockelsBeams = pockels.beams;
    this.pockelsBeamsMaterial = pockels.beamsMat;

    this.crossSectionGroup = this.buildMetrologyCrossSections();
    this.ridgelineGroup = this.buildRidgelineSlices();

    const scan = this.buildLaserScanPlane();
    this.scanPlaneGroup = scan.group;
    this.scanUpperLine = scan.upperLine;
  }

  private buildFloorGrid(): void {
    const geom = new THREE.PlaneGeometry(24, 24, 1, 1);
    geom.rotateX(-Math.PI * 0.5);
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uScanZ: this.sharedUniforms.uScanZ,
      },
      vertexShader: /* glsl */ `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uScanZ;
        varying vec3 vWorldPos;
        void main() {
          vec2 p = vWorldPos.xz;
          float dist = length(p);
          float radialFade = exp(-dist * dist * 0.017);

          vec2 gridMajor = abs(fract(p * 0.5 - 0.5) - 0.5) / max(fwidth(p * 0.5), vec2(0.001));
          float majorLine = 1.0 - min(min(gridMajor.x, gridMajor.y), 1.0);

          vec2 gridMinor = abs(fract(p * 2.0 - 0.5) - 0.5) / max(fwidth(p * 2.0), vec2(0.001));
          float minorLine = 1.0 - min(min(gridMinor.x, gridMinor.y), 1.0);

          float scanWorldZ = mix(${(-SLAB_L * 0.5).toFixed(2)}, ${(SLAB_L * 0.5).toFixed(2)}, uScanZ);
          float scanHalo = exp(-pow((p.y - scanWorldZ) * 2.2, 2.0)) * smoothstep(5.4, 2.6, abs(p.x));

          vec3 col = vec3(0.24, 0.45, 0.72) * (majorLine * 0.24 + minorLine * 0.07);
          col += vec3(0.22, 0.74, 0.97) * scanHalo * 0.12;

          float alpha = (majorLine * 0.28 + minorLine * 0.09 + scanHalo * 0.14) * radialFade;
          if (alpha < 0.004) discard;
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
    const mesh = new THREE.Mesh(geom, mat);
    mesh.position.y = -SLAB_H - 0.025;
    this.scene.add(mesh);
    this.disposables.push(geom, mat);
  }

  private buildDielectricCrystalSlab(): void {
    const slabGeom = createChamferedSlabGeometry();
    const slabMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: true,
      uniforms: {
        uFieldA: this.sharedUniforms.uFieldA,
        uFieldB: this.sharedUniforms.uFieldB,
        uScenarioBlend: this.sharedUniforms.uScenarioBlend,
        uW0: this.sharedUniforms.uW0,
        uW1: this.sharedUniforms.uW1,
        uW4: this.sharedUniforms.uW4,
        uScanZ: this.sharedUniforms.uScanZ,
        uOpticalPhase: this.sharedUniforms.uOpticalPhase,
      },
      vertexShader: /* glsl */ `
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: /* glsl */ `
        ${FIELD_SAMPLE_GLSL}
        uniform float uW0;
        uniform float uW1;
        uniform float uW4;
        uniform float uScanZ;
        uniform float uOpticalPhase;
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;

        void main() {
          vec3 N = normalize(vWorldNormal);
          vec3 V = normalize(cameraPosition - vWorldPos);
          float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.1);

          vec2 slabUv = vec2(
            (vWorldPos.x / ${SLAB_W.toFixed(2)}) + 0.5,
            (vWorldPos.z / ${SLAB_L.toFixed(2)}) + 0.5
          );
          vec4 f = sampleWavefield(slabUv);
          float inten = decodeIntensity(f.r);
          float dn = f.b * 2.0 - 1.0;

          // Deep sapphire-obsidian LiNbO3 dielectric body (never gold/red!)
          vec3 baseCol = mix(vec3(0.032, 0.055, 0.105), vec3(0.055, 0.11, 0.21), clamp(N.y * 0.5 + 0.5, 0.0, 1.0));

          // Internal caustic refraction glow inside the crystal (strongest in V06 Ch 1)
          float shimmer = 0.5 + 0.5 * sin(slabUv.y * 34.0 - uOpticalPhase * 1.4 + slabUv.x * 10.0);
          float internalCaustic = pow(inten, 1.55) * (0.45 + 0.55 * uW0) * (0.82 + 0.18 * shimmer);
          vec3 causticCol = mix(vec3(0.18, 0.46, 0.78), vec3(0.32, 0.82, 0.99), inten);
          baseCol += causticCol * internalCaustic * 0.62;

          // Subtle emerald/coral Δn substrate tint when in Pockels cutaway (Ch 2) or Ridgeline (Ch 5)
          float dnVis = (uW1 * 0.35 + uW4 * 0.62) * smoothstep(0.15, 0.85, N.y);
          vec3 dnCol = dn >= 0.0 ? vec3(0.16, 0.82, 0.58) : vec3(0.92, 0.36, 0.48);
          baseCol += dnCol * abs(dn) * dnVis * 0.42;

          // Precision Fresnel crystal rim lighting
          vec3 rimCol = mix(vec3(0.29, 0.58, 0.84), vec3(0.73, 0.90, 0.99), uW0 * 0.6 + 0.25);
          baseCol += rimCol * fresnel * (0.58 + 0.32 * uW0);

          // Specular directional highlight
          vec3 L = normalize(vec3(0.55, 0.92, 0.45));
          vec3 H = normalize(L + V);
          float spec = pow(max(dot(N, H), 0.0), 48.0);
          baseCol += vec3(0.76, 0.92, 1.0) * spec * 0.34;

          // Laser scanline refraction glow inside crystal edge
          float scanBand = exp(-pow((slabUv.y - uScanZ) * 42.0, 2.0));
          baseCol += vec3(0.22, 0.78, 0.98) * scanBand * 0.26;

          float alpha = mix(0.88, 0.76, uW0 * (1.0 - fresnel));
          gl_FragColor = vec4(baseCol, alpha);
        }
      `,
    });

    const slabMesh = new THREE.Mesh(slabGeom, slabMat);
    slabMesh.renderOrder = 1;
    this.scene.add(slabMesh);

    // Crisp illuminated chamfered rim wireframe
    const edgesGeom = new THREE.EdgesGeometry(slabGeom, 24);
    const edgesMat = new THREE.LineBasicMaterial({
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.46,
    });
    const edges = new THREE.LineSegments(edgesGeom, edgesMat);
    edges.renderOrder = 2;
    this.scene.add(edges);

    this.disposables.push(slabGeom, slabMat, edgesGeom, edgesMat);
  }

  private buildInputFiberCouplers(): void {
    const group = new THREE.Group();
    const housingGeom = new THREE.CylinderGeometry(0.085, 0.095, 0.42, 12);
    housingGeom.rotateX(Math.PI * 0.5);
    const housingMat = new THREE.MeshBasicMaterial({ color: 0x162238 });

    const collarGeom = new THREE.CylinderGeometry(0.11, 0.11, 0.06, 12);
    collarGeom.rotateX(Math.PI * 0.5);
    const collarMat = new THREE.MeshBasicMaterial({ color: 0x2e75b6 });

    const coreGeom = new THREE.SphereGeometry(0.058, 10, 10);
    const streakGeom = new THREE.PlaneGeometry(0.065, 0.78);
    streakGeom.rotateX(-Math.PI * 0.5);

    for (let i = 0; i < 8; i++) {
      const u = (i + 0.5) / 8;
      const x = (u - 0.5) * (SLAB_W * 0.86);
      const zBase = -SLAB_L * 0.5;

      const housing = new THREE.Mesh(housingGeom, housingMat);
      housing.position.set(x, -0.14, zBase - 0.24);
      group.add(housing);

      const collar = new THREE.Mesh(collarGeom, collarMat);
      collar.position.set(x, -0.14, zBase - 0.04);
      group.add(collar);

      const coreMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.9,
      });
      const core = new THREE.Mesh(coreGeom, coreMat);
      core.position.set(x, -0.06, zBase + 0.02);
      group.add(core);
      this.inputCores.push(core);
      this.disposables.push(coreMat);

      const streakMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.35,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const streak = new THREE.Mesh(streakGeom, streakMat);
      streak.position.set(x, 0.015, zBase - 0.42);
      group.add(streak);
      this.inputStreaks.push(streak);
      this.disposables.push(streakMat);
    }

    this.scene.add(group);
    this.disposables.push(housingGeom, housingMat, collarGeom, collarMat, coreGeom, streakGeom);
  }

  private buildOutputPhotodiodeArray(): void {
    const group = new THREE.Group();
    const zOut = SLAB_L * 0.5 + 0.24;

    // Silicon detector substrate rail
    const railGeom = new THREE.BoxGeometry(SLAB_W * 0.94, 0.14, 0.44);
    const railMat = new THREE.MeshBasicMaterial({ color: 0x0d1628 });
    const rail = new THREE.Mesh(railGeom, railMat);
    rail.position.set(0, -SLAB_H + 0.07, zOut);
    group.add(rail);

    const railEdgeGeom = new THREE.EdgesGeometry(railGeom);
    const railEdgeMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.3,
    });
    const railEdge = new THREE.LineSegments(railEdgeGeom, railEdgeMat);
    railEdge.position.copy(rail.position);
    group.add(railEdge);

    const padGeom = new THREE.BoxGeometry(0.46, 0.06, 0.32);
    const padMat = new THREE.MeshBasicMaterial({ color: 0x1a2c4a });

    const pillarGeom = new THREE.BoxGeometry(0.36, 1.0, 0.22);
    pillarGeom.translate(0, 0.5, 0);

    const capGeom = new THREE.BoxGeometry(0.4, 0.045, 0.26);
    const haloGeom = new THREE.BoxGeometry(0.46, 1.0, 0.32);
    haloGeom.translate(0, 0.5, 0);

    for (let k = 0; k < 8; k++) {
      const u = (k + 0.5) / 8;
      const x = (u - 0.5) * (SLAB_W * 0.86);

      const pad = new THREE.Mesh(padGeom, padMat);
      pad.position.set(x, -SLAB_H + 0.16, zOut);
      group.add(pad);

      const pillarMat = new THREE.MeshBasicMaterial({
        color: 0x2e75b6,
        transparent: true,
        opacity: 0.82,
      });
      const pillar = new THREE.Mesh(pillarGeom, pillarMat);
      pillar.position.set(x, -SLAB_H + 0.19, zOut);
      group.add(pillar);
      this.detectorPillars.push(pillar);
      this.disposables.push(pillarMat);

      const capMat = new THREE.MeshBasicMaterial({
        color: 0xe0f2fe,
        transparent: true,
        opacity: 0.9,
      });
      const cap = new THREE.Mesh(capGeom, capMat);
      cap.position.set(x, -SLAB_H + 0.25, zOut);
      group.add(cap);
      this.detectorCaps.push(cap);
      this.disposables.push(capMat);

      const haloMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.15,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const halo = new THREE.Mesh(haloGeom, haloMat);
      halo.position.set(x, -SLAB_H + 0.19, zOut);
      group.add(halo);
      this.detectorHalos.push(halo);
      this.disposables.push(haloMat);
    }

    this.scene.add(group);
    this.disposables.push(
      railGeom,
      railMat,
      railEdgeGeom,
      railEdgeMat,
      padGeom,
      padMat,
      pillarGeom,
      capGeom,
      haloGeom,
    );
  }

  private buildPrimaryWavefieldSurface(): void {
    // High-resolution 192 x 128 subdivided wavefield plane
    const geom = new THREE.PlaneGeometry(SLAB_W * 0.97, SLAB_L * 0.97, 192, 128);
    geom.rotateX(-Math.PI * 0.5);

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: true,
      side: THREE.DoubleSide,
      uniforms: {
        uFieldA: this.sharedUniforms.uFieldA,
        uFieldB: this.sharedUniforms.uFieldB,
        uScenarioBlend: this.sharedUniforms.uScenarioBlend,
        uW0: this.sharedUniforms.uW0,
        uW1: this.sharedUniforms.uW1,
        uW2: this.sharedUniforms.uW2,
        uW3: this.sharedUniforms.uW3,
        uW4: this.sharedUniforms.uW4,
        uScanZ: this.sharedUniforms.uScanZ,
        uOpticalPhase: this.sharedUniforms.uOpticalPhase,
      },
      vertexShader: /* glsl */ `
        ${FIELD_SAMPLE_GLSL}
        uniform float uW0;
        uniform float uW1;
        uniform float uW2;
        uniform float uW3;
        uniform float uW4;
        uniform float uOpticalPhase;

        varying vec2 vFieldUv;
        varying float vIntensity;
        varying float vPhase;
        varying float vDeltaN;
        varying float vInterfSign;
        varying vec3 vNormalW;
        varying vec3 vWorldPos;

        float evalHeight(vec2 uv, float heightScale) {
          vec4 s = sampleWavefield(uv);
          float inten = decodeIntensity(s.r);
          float ripple = sin(uv.y * 44.0 - uOpticalPhase) * 0.016 * inten;
          return (inten + ripple) * heightScale;
        }

        void main() {
          // PlaneGeometry rotated -PI/2 around X maps position.z from +L/2 (uv.y=0) to -L/2 (uv.y=1).
          // Map directly from object position so uv.y=0 is z=-L/2 (input) and uv.y=1 is z=+L/2 (output).
          vec2 fieldUv = vec2(
            clamp((position.x / ${(SLAB_W * 0.97).toFixed(4)}) + 0.5, 0.0, 1.0),
            clamp((position.z / ${(SLAB_L * 0.97).toFixed(4)}) + 0.5, 0.0, 1.0)
          );
          vFieldUv = fieldUv;

          vec4 s = sampleWavefield(fieldUv);
          float inten = decodeIntensity(s.r);
          vIntensity = inten;
          vPhase = s.g * 6.28318530718 - 3.14159265359;
          vDeltaN = s.b * 2.0 - 1.0;
          vInterfSign = s.a * 2.0 - 1.0;

          // Topology-specific vertical height scale:
          // Ch1 (V06): sleek crystalline relief inside/above slab
          // Ch2 (V03): compact lower wavefield beneath exploded Pockels plane
          // Ch3 (V07): dramatic full-amplitude complex wavefield
          // Ch4 (V10): crisp precision metrology topography
          // Ch5 (V04): flattens smoothly into glowing Δn substrate under 64 ridgelines
          float hScale =
            uW0 * 0.72 +
            uW1 * 0.62 +
            uW2 * ${WAVE_MAX_Y.toFixed(2)} +
            uW3 * 1.04 +
            uW4 * 0.05;

          float h = evalHeight(fieldUv, hScale);
          vec3 displaced = vec3(position.x, position.y + h + 0.018, position.z);

          // Finite-difference surface normal for crisp specular highlights
          float epsX = 1.0 / 160.0;
          float epsZ = 1.0 / 120.0;
          float hx = evalHeight(fieldUv + vec2(epsX, 0.0), hScale) - evalHeight(fieldUv - vec2(epsX, 0.0), hScale);
          float hz = evalHeight(fieldUv + vec2(0.0, epsZ), hScale) - evalHeight(fieldUv - vec2(0.0, epsZ), hScale);
          vec3 nObj = normalize(vec3(-hx / (2.0 * epsX * ${SLAB_W.toFixed(2)}), 1.0, -hz / (2.0 * epsZ * ${SLAB_L.toFixed(2)})));

          vec4 wp = modelMatrix * vec4(displaced, 1.0);
          vWorldPos = wp.xyz;
          vNormalW = normalize(mat3(modelMatrix) * nObj);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uW0;
        uniform float uW1;
        uniform float uW2;
        uniform float uW3;
        uniform float uW4;
        uniform float uScanZ;
        uniform float uOpticalPhase;

        varying vec2 vFieldUv;
        varying float vIntensity;
        varying float vPhase;
        varying float vDeltaN;
        varying float vInterfSign;
        varying vec3 vNormalW;
        varying vec3 vWorldPos;

        void main() {
          vec3 N = normalize(vNormalW);
          vec3 V = normalize(cameraPosition - vWorldPos);
          vec3 L1 = normalize(vec3(0.48, 0.9, 0.42));
          vec3 L2 = normalize(vec3(-0.62, 0.55, -0.35));
          float diff1 = max(dot(N, L1), 0.0);
          float diff2 = max(dot(N, L2), 0.0);
          float spec = pow(max(dot(N, normalize(L1 + V)), 0.0), 42.0);
          float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.6);

          float inten = clamp(vIntensity, 0.0, 1.0);
          float edgeMask = smoothstep(0.0, 0.04, vFieldUv.x) * smoothstep(1.0, 0.96, vFieldUv.x)
                         * smoothstep(0.0, 0.03, vFieldUv.y) * smoothstep(1.0, 0.97, vFieldUv.y);

          // ------------------------------------------------------------------
          // MODE 0 (V06): Dielectric Glass + Volumetric Optical Caustics
          // ------------------------------------------------------------------
          float filament = 0.55 + 0.45 * sin(vFieldUv.x * 78.0 + vPhase * 1.4 - uOpticalPhase * 0.4);
          float causticCore = pow(inten, 1.45) * (0.68 + 0.45 * filament);
          vec3 col0 = mix(vec3(0.03, 0.06, 0.12), vec3(0.16, 0.44, 0.78), inten);
          col0 += vec3(0.22, 0.78, 0.99) * causticCore * 0.92;
          col0 += vec3(0.84, 0.96, 1.0) * pow(inten, 3.0) * 0.68;
          // Subtle chromatic dispersion sheen along steep caustic crests
          col0 += vec3(0.20, 0.83, 0.60) * fresnel * inten * 0.35;
          col0 += vec3(0.75, 0.92, 1.0) * spec * (0.28 + 0.5 * inten);

          // ------------------------------------------------------------------
          // MODE 1 (V03): Lower LiNbO3 Waveguide beneath Exploded Pockels Plane
          // ------------------------------------------------------------------
          vec3 col1 = mix(vec3(0.035, 0.06, 0.115), vec3(0.18, 0.46, 0.74), inten * 0.92);
          col1 += vec3(0.32, 0.76, 0.98) * pow(inten, 1.8) * 0.78;
          // Subtle projected Δn imprint on lower waveguide
          vec3 dnTint1 = vDeltaN >= 0.0 ? vec3(0.20, 0.83, 0.60) : vec3(0.98, 0.44, 0.52);
          col1 += dnTint1 * abs(vDeltaN) * 0.24;
          col1 *= (0.72 + 0.38 * diff1 + 0.18 * diff2);
          col1 += vec3(0.7, 0.9, 1.0) * spec * 0.24;

          // ------------------------------------------------------------------
          // MODE 2 (V07): Complex Phase Wavefield (Height = |E|², Hue = arg E)
          // ------------------------------------------------------------------
          float pCos = cos(vPhase);
          float pSin = sin(vPhase);
          // Constructive (+) electric cyan/blue/emerald vs destructive (-) indigo/coral-rose
          vec3 phaseCyan = vec3(0.22, 0.76, 0.98);
          vec3 phaseBlue = vec3(0.18, 0.46, 0.78);
          vec3 phaseEmerald = vec3(0.20, 0.83, 0.60);
          vec3 phaseViolet = vec3(0.42, 0.36, 0.86);
          vec3 phaseCoral = vec3(0.96, 0.42, 0.54);

          vec3 posPhaseCol = mix(phaseBlue, mix(phaseCyan, phaseEmerald, clamp(pSin * 0.5 + 0.5, 0.0, 1.0)), clamp(pCos * 0.5 + 0.5, 0.0, 1.0));
          vec3 negPhaseCol = mix(phaseViolet, phaseCoral, clamp(-pSin * 0.5 + 0.5, 0.0, 1.0));
          float constructiveMix = smoothstep(-0.55, 0.55, vInterfSign);
          vec3 phaseHue = mix(negPhaseCol, posPhaseCol, constructiveMix);

          // Traveling coherent phase wavefront contours
          float phaseRip = smoothstep(0.84, 0.98, abs(cos(vPhase * 2.0 - uOpticalPhase * 0.35)));
          vec3 col2 = mix(vec3(0.035, 0.05, 0.105), phaseHue, 0.25 + 0.75 * pow(inten, 0.75));
          col2 *= (0.68 + 0.42 * diff1 + 0.16 * diff2);
          col2 += phaseHue * phaseRip * inten * 0.32;
          col2 += vec3(0.92, 0.97, 1.0) * (spec * 0.36 + pow(inten, 3.2) * 0.38);

          // ------------------------------------------------------------------
          // MODE 3 (V10): ASML / Zeiss Precision 3D Iso-Contours
          // ------------------------------------------------------------------
          float levelScaled = inten * 11.0;
          float fw = max(fwidth(levelScaled), 0.015);
          float contourDist = abs(fract(levelScaled - 0.5) - 0.5) / fw;
          float contourLine = 1.0 - smoothstep(0.0, 1.35, contourDist);

          float majorScaled = inten * 5.5;
          float fwMaj = max(fwidth(majorScaled), 0.015);
          float majorDist = abs(fract(majorScaled - 0.5) - 0.5) / fwMaj;
          float majorLine = 1.0 - smoothstep(0.0, 1.45, majorDist);

          // Subtle metric coordinate grid
          vec2 mGrid = abs(fract(vFieldUv * vec2(8.0, 12.0) - 0.5) - 0.5) / max(fwidth(vFieldUv * vec2(8.0, 12.0)), vec2(0.002));
          float mLine = (1.0 - min(min(mGrid.x, mGrid.y), 1.0)) * 0.18;

          vec3 col3 = mix(vec3(0.028, 0.046, 0.088), vec3(0.075, 0.145, 0.26), inten) * (0.78 + 0.32 * diff1);
          col3 += vec3(0.22, 0.42, 0.68) * mLine;
          col3 += vec3(0.29, 0.58, 0.84) * contourLine * (0.45 + 0.45 * inten);
          col3 += vec3(0.84, 0.95, 1.0) * majorLine * (0.52 + 0.48 * inten);

          // ------------------------------------------------------------------
          // MODE 4 (V04): Glowing Emerald/Coral Δn Floor under 64 Ridgelines
          // ------------------------------------------------------------------
          vec3 dnCol4 = vDeltaN >= 0.0 ? vec3(0.18, 0.82, 0.58) : vec3(0.95, 0.38, 0.50);
          vec3 col4 = vec3(0.032, 0.052, 0.098) + dnCol4 * pow(abs(vDeltaN), 0.85) * 0.42;
          col4 += vec3(0.18, 0.46, 0.76) * inten * 0.16;

          // Smooth continuous blend across all 5 topologies
          vec3 finalCol =
            col0 * uW0 +
            col1 * uW1 +
            col2 * uW2 +
            col3 * uW3 +
            col4 * uW4;

          // Live laser metrology scanline highlight across the wavefield surface
          float scanDist = abs(vFieldUv.y - uScanZ);
          float scanCore = exp(-pow(scanDist * 135.0, 2.0));
          float scanGlow = exp(-pow(scanDist * 26.0, 2.0));
          finalCol += vec3(0.85, 0.97, 1.0) * scanCore * (0.75 + 0.4 * inten);
          finalCol += vec3(0.22, 0.74, 0.97) * scanGlow * 0.24;

          // Clean perimeter hairline glow
          float alpha = mix(0.92, 0.97, uW2 + uW3) * (0.35 + 0.65 * edgeMask);
          alpha = mix(alpha, 0.86, uW0 * (1.0 - inten * 0.6));
          gl_FragColor = vec4(finalCol, alpha);
        }
      `,
    });

    const mesh = new THREE.Mesh(geom, mat);
    mesh.renderOrder = 3;
    this.scene.add(mesh);
    this.disposables.push(geom, mat);
  }

  private buildPockelsExplodedLayer(): {
    group: THREE.Group;
    plane: THREE.Mesh;
    border: THREE.LineLoop;
    beams: THREE.LineSegments;
    beamsMat: THREE.ShaderMaterial;
  } {
    const group = new THREE.Group();

    // Upper Δn(x,z) weight projection plane
    const planeGeom = new THREE.PlaneGeometry(SLAB_W * 0.96, SLAB_L * 0.96, 1, 1);
    planeGeom.rotateX(-Math.PI * 0.5);

    const planeMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: {
        uFieldA: this.sharedUniforms.uFieldA,
        uFieldB: this.sharedUniforms.uFieldB,
        uScenarioBlend: this.sharedUniforms.uScenarioBlend,
        uW1: this.sharedUniforms.uW1,
        uScanZ: this.sharedUniforms.uScanZ,
        uOpticalPhase: this.sharedUniforms.uOpticalPhase,
      },
      vertexShader: /* glsl */ `
        varying vec2 vFieldUv;
        void main() {
          vFieldUv = vec2(
            clamp((position.x / ${(SLAB_W * 0.96).toFixed(4)}) + 0.5, 0.0, 1.0),
            clamp((position.z / ${(SLAB_L * 0.96).toFixed(4)}) + 0.5, 0.0, 1.0)
          );
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        ${FIELD_SAMPLE_GLSL}
        uniform float uW1;
        uniform float uScanZ;
        uniform float uOpticalPhase;
        varying vec2 vFieldUv;

        void main() {
          if (uW1 < 0.01) discard;
          vec4 f = sampleWavefield(vFieldUv);
          float dn = f.b * 2.0 - 1.0;

          // 8x8 compiled neural weight grid lines
          vec2 cell = abs(fract(vFieldUv * 8.0 - 0.5) - 0.5) / max(fwidth(vFieldUv * 8.0), vec2(0.002));
          float gridLine = 1.0 - min(min(cell.x, cell.y), 1.0);

          vec3 posCol = vec3(0.20, 0.83, 0.60); // Emerald +Δn (addition)
          vec3 negCol = vec3(0.98, 0.44, 0.52); // Coral -Δn (subtraction)
          vec3 baseGlass = vec3(0.04, 0.09, 0.13);

          float mag = pow(abs(dn), 0.78);
          vec3 col = mix(baseGlass, dn >= 0.0 ? posCol : negCol, mag * 0.82);
          col += vec3(0.65, 0.96, 0.82) * gridLine * 0.24;

          // Synced scanline highlight on the upper weight projection plane
          float scanBand = exp(-pow((vFieldUv.y - uScanZ) * 65.0, 2.0));
          col += vec3(0.82, 0.98, 1.0) * scanBand * 0.68;

          float alpha = (0.34 + 0.46 * mag + gridLine * 0.14 + scanBand * 0.3) * uW1;
          gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.88));
        }
      `,
    });

    const plane = new THREE.Mesh(planeGeom, planeMat);
    plane.renderOrder = 6;
    group.add(plane);

    // Crisp glowing emerald perimeter frame around the lifted Δn(x,z) plane
    const hw = SLAB_W * 0.48;
    const hl = SLAB_L * 0.48;
    const borderGeom = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-hw, 0.005, -hl),
      new THREE.Vector3(hw, 0.005, -hl),
      new THREE.Vector3(hw, 0.005, hl),
      new THREE.Vector3(-hw, 0.005, hl),
    ]);
    const borderMat = new THREE.LineBasicMaterial({
      color: 0x34d399,
      transparent: true,
      opacity: 0,
    });
    const border = new THREE.LineLoop(borderGeom, borderMat);
    border.renderOrder = 7;
    group.add(border);

    // Vertical Pockels E-field coupling beams (6 x 8 = 48 vertical columns connecting upper plane to crystal slab)
    const colsX = 6;
    const colsZ = 8;
    const segCount = colsX * colsZ;
    const beamPositions = new Float32Array(segCount * 2 * 3);
    const beamUvs = new Float32Array(segCount * 2 * 2);
    const beamEnds = new Float32Array(segCount * 2);

    let pIdx = 0;
    let uIdx = 0;
    let eIdx = 0;
    for (let iz = 0; iz < colsZ; iz++) {
      const vz = (iz + 0.5) / colsZ;
      const z = (vz - 0.5) * (SLAB_L * 0.88);
      for (let ix = 0; ix < colsX; ix++) {
        const vx = (ix + 0.5) / colsX;
        const x = (vx - 0.5) * (SLAB_W * 0.86);

        // Top vertex (y=1 normalized, scaled by uPockelsY in shader)
        beamPositions[pIdx++] = x;
        beamPositions[pIdx++] = 1.0;
        beamPositions[pIdx++] = z;
        beamUvs[uIdx++] = vx;
        beamUvs[uIdx++] = vz;
        beamEnds[eIdx++] = 1.0;

        // Bottom vertex (y=0 on crystal top)
        beamPositions[pIdx++] = x;
        beamPositions[pIdx++] = 0.0;
        beamPositions[pIdx++] = z;
        beamUvs[uIdx++] = vx;
        beamUvs[uIdx++] = vz;
        beamEnds[eIdx++] = 0.0;
      }
    }

    const beamsGeom = new THREE.BufferGeometry();
    beamsGeom.setAttribute('position', new THREE.BufferAttribute(beamPositions, 3));
    beamsGeom.setAttribute('aFieldUv', new THREE.BufferAttribute(beamUvs, 2));
    beamsGeom.setAttribute('aEnd', new THREE.BufferAttribute(beamEnds, 1));

    const beamsMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uFieldA: this.sharedUniforms.uFieldA,
        uFieldB: this.sharedUniforms.uFieldB,
        uScenarioBlend: this.sharedUniforms.uScenarioBlend,
        uW1: this.sharedUniforms.uW1,
        uPockelsY: this.sharedUniforms.uPockelsY,
        uScanZ: this.sharedUniforms.uScanZ,
        uOpticalPhase: this.sharedUniforms.uOpticalPhase,
      },
      vertexShader: /* glsl */ `
        ${FIELD_SAMPLE_GLSL}
        attribute vec2 aFieldUv;
        attribute float aEnd;
        uniform float uPockelsY;
        varying float vDeltaN;
        varying float vEnd;
        varying float vFieldZ;

        void main() {
          vec4 f = sampleWavefield(aFieldUv);
          vDeltaN = f.b * 2.0 - 1.0;
          vEnd = aEnd;
          vFieldZ = aFieldUv.y;
          vec3 pos = vec3(position.x, position.y * uPockelsY, position.z);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uW1;
        uniform float uScanZ;
        uniform float uOpticalPhase;
        varying float vDeltaN;
        varying float vEnd;
        varying float vFieldZ;

        void main() {
          if (uW1 < 0.02) discard;
          // Downward electric-field pulse waves
          float pulse = 0.48 + 0.52 * sin(vEnd * 14.0 + uOpticalPhase * 2.4);
          float scanBoost = 1.0 + 1.35 * exp(-pow((vFieldZ - uScanZ) * 14.0, 2.0));
          vec3 col = vDeltaN >= 0.0 ? vec3(0.20, 0.85, 0.62) : vec3(0.98, 0.44, 0.52);
          float mag = 0.35 + 0.65 * abs(vDeltaN);
          float alpha = uW1 * mag * pulse * 0.46 * scanBoost;
          gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.85));
        }
      `,
    });

    const beams = new THREE.LineSegments(beamsGeom, beamsMat);
    beams.renderOrder = 5;
    group.add(beams);

    this.scene.add(group);
    this.disposables.push(planeGeom, planeMat, borderGeom, borderMat, beamsGeom, beamsMat);

    return { group, plane, border, beams, beamsMat };
  }

  private buildMetrologyCrossSections(): THREE.Group {
    const group = new THREE.Group();
    const slices: Array<{ zNorm: number; color: THREE.Color }> = [
      { zNorm: 0.015, color: new THREE.Color(0xfb7185) }, // z = 0 Coral Input
      { zNorm: 0.5, color: new THREE.Color(0x34d399) },   // z = L/2 Emerald Interference
      { zNorm: 0.985, color: new THREE.Color(0x38bdf8) }, // z = L Cyan Output
    ];

    const segsX = 160;
    const width = SLAB_W * 0.97;

    for (const slice of slices) {
      const zPos = (slice.zNorm - 0.5) * (SLAB_L * 0.97);

      // Vertical translucent curtain ribbon
      const ribbonGeom = new THREE.PlaneGeometry(width, 1.0, segsX, 1);
      // Shift Y so bottom is 0 and top is 1
      ribbonGeom.translate(0, 0.5, zPos);

      const ribbonMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uFieldA: this.sharedUniforms.uFieldA,
          uFieldB: this.sharedUniforms.uFieldB,
          uScenarioBlend: this.sharedUniforms.uScenarioBlend,
          uW3: this.sharedUniforms.uW3,
          uZNorm: { value: slice.zNorm },
          uColor: { value: slice.color },
        },
        vertexShader: /* glsl */ `
          ${FIELD_SAMPLE_GLSL}
          uniform float uZNorm;
          varying float vTopFrac;
          varying float vIntensity;

          void main() {
            float u = clamp((position.x / ${width.toFixed(4)}) + 0.5, 0.0, 1.0);
            vec4 f = sampleWavefield(vec2(u, uZNorm));
            float inten = decodeIntensity(f.r);
            vIntensity = inten;
            vTopFrac = position.y;
            float h = (inten * 1.08 + 0.04) * position.y;
            vec3 pos = vec3(position.x, h + 0.025, position.z);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform float uW3;
          uniform vec3 uColor;
          varying float vTopFrac;
          varying float vIntensity;

          void main() {
            if (uW3 < 0.01) discard;
            float rim = smoothstep(0.86, 1.0, vTopFrac);
            float body = mix(0.08, 0.34, vTopFrac) * (0.4 + 0.6 * vIntensity);
            vec3 col = mix(uColor, vec3(0.95, 0.99, 1.0), rim * 0.65);
            float alpha = (body + rim * 0.72) * uW3;
            gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.95));
          }
        `,
      });

      const ribbon = new THREE.Mesh(ribbonGeom, ribbonMat);
      ribbon.renderOrder = 8;
      group.add(ribbon);

      // Razor-crisp top metrology profile curve
      const linePos = new Float32Array((segsX + 1) * 3);
      for (let i = 0; i <= segsX; i++) {
        const u = i / segsX;
        linePos[i * 3] = (u - 0.5) * width;
        linePos[i * 3 + 1] = 0;
        linePos[i * 3 + 2] = zPos;
      }
      const lineGeom = new THREE.BufferGeometry();
      lineGeom.setAttribute('position', new THREE.BufferAttribute(linePos, 3));
      const lineMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: {
          uFieldA: this.sharedUniforms.uFieldA,
          uFieldB: this.sharedUniforms.uFieldB,
          uScenarioBlend: this.sharedUniforms.uScenarioBlend,
          uW3: this.sharedUniforms.uW3,
          uZNorm: { value: slice.zNorm },
          uColor: { value: slice.color },
        },
        vertexShader: /* glsl */ `
          ${FIELD_SAMPLE_GLSL}
          uniform float uZNorm;
          void main() {
            float u = clamp((position.x / ${width.toFixed(4)}) + 0.5, 0.0, 1.0);
            vec4 f = sampleWavefield(vec2(u, uZNorm));
            float inten = decodeIntensity(f.r);
            vec3 pos = vec3(position.x, inten * 1.08 + 0.072, position.z);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform float uW3;
          uniform vec3 uColor;
          void main() {
            if (uW3 < 0.01) discard;
            gl_FragColor = vec4(mix(uColor, vec3(1.0), 0.25), uW3);
          }
        `,
      });
      const line = new THREE.Line(lineGeom, lineMat);
      line.renderOrder = 9;
      group.add(line);

      this.disposables.push(ribbonGeom, ribbonMat, lineGeom, lineMat);
    }

    this.scene.add(group);
    return group;
  }

  private buildRidgelineSlices(): THREE.Group {
    const group = new THREE.Group();
    const numSlices = 64;
    const segsX = 120;
    const width = SLAB_W * 0.96;
    const length = SLAB_L * 0.96;

    // 1. Batched occluding skirts for all 64 slices (single draw call!)
    const vertsPerSlice = (segsX + 1) * 2;
    const skirtPositions = new Float32Array(numSlices * vertsPerSlice * 3);
    const skirtUvs = new Float32Array(numSlices * vertsPerSlice * 2);
    const skirtTopFlag = new Float32Array(numSlices * vertsPerSlice);
    const skirtIndices: number[] = [];

    for (let s = 0; s < numSlices; s++) {
      const vz = s / (numSlices - 1);
      const z = (vz - 0.5) * length;
      const baseV = s * vertsPerSlice;

      for (let i = 0; i <= segsX; i++) {
        const vx = i / segsX;
        const x = (vx - 0.5) * width;

        const vBot = baseV + i * 2;
        skirtPositions[vBot * 3] = x;
        skirtPositions[vBot * 3 + 1] = 0;
        skirtPositions[vBot * 3 + 2] = z;
        skirtUvs[vBot * 2] = vx;
        skirtUvs[vBot * 2 + 1] = vz;
        skirtTopFlag[vBot] = 0;

        const vTop = vBot + 1;
        skirtPositions[vTop * 3] = x;
        skirtPositions[vTop * 3 + 1] = 1;
        skirtPositions[vTop * 3 + 2] = z;
        skirtUvs[vTop * 2] = vx;
        skirtUvs[vTop * 2 + 1] = vz;
        skirtTopFlag[vTop] = 1;

        if (i < segsX) {
          const nBot = baseV + (i + 1) * 2;
          const nTop = nBot + 1;
          skirtIndices.push(vBot, nBot, nTop, vBot, nTop, vTop);
        }
      }
    }

    const skirtGeom = new THREE.BufferGeometry();
    skirtGeom.setAttribute('position', new THREE.BufferAttribute(skirtPositions, 3));
    skirtGeom.setAttribute('aFieldUv', new THREE.BufferAttribute(skirtUvs, 2));
    skirtGeom.setAttribute('aTop', new THREE.BufferAttribute(skirtTopFlag, 1));
    skirtGeom.setIndex(skirtIndices);

    const skirtMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: true,
      side: THREE.DoubleSide,
      uniforms: {
        uFieldA: this.sharedUniforms.uFieldA,
        uFieldB: this.sharedUniforms.uFieldB,
        uScenarioBlend: this.sharedUniforms.uScenarioBlend,
        uW4: this.sharedUniforms.uW4,
        uOpticalPhase: this.sharedUniforms.uOpticalPhase,
      },
      vertexShader: /* glsl */ `
        ${FIELD_SAMPLE_GLSL}
        attribute vec2 aFieldUv;
        attribute float aTop;
        uniform float uW4;
        uniform float uOpticalPhase;
        varying float vTop;
        varying float vZ;
        varying float vInten;

        void main() {
          vec4 f = sampleWavefield(aFieldUv);
          float inten = decodeIntensity(f.r);
          float ripple = sin(aFieldUv.y * 40.0 - uOpticalPhase) * 0.012 * inten;
          float y = aTop * (inten + ripple) * 1.12 * (0.2 + 0.8 * uW4) + 0.02;
          vTop = aTop;
          vZ = aFieldUv.y;
          vInten = inten;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x, y, position.z, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uW4;
        varying float vTop;
        varying float vZ;
        varying float vInten;

        void main() {
          if (uW4 < 0.02) discard;
          vec3 darkBase = vec3(0.032, 0.052, 0.102);
          vec3 ridgeBlue = mix(vec3(0.18, 0.46, 0.72), vec3(0.22, 0.74, 0.97), vZ);
          vec3 col = mix(darkBase, ridgeBlue, pow(vTop, 1.55) * (0.35 + 0.65 * vInten));
          float alpha = mix(0.92, 0.76, vTop) * uW4;
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });

    const skirtMesh = new THREE.Mesh(skirtGeom, skirtMat);
    skirtMesh.renderOrder = 4;
    group.add(skirtMesh);

    // 2. Batched crisp glowing ridge top lines (single draw call!)
    const lineVertCount = numSlices * segsX * 2;
    const linePos = new Float32Array(lineVertCount * 3);
    const lineUvs = new Float32Array(lineVertCount * 2);
    let lp = 0;
    let lu = 0;
    for (let s = 0; s < numSlices; s++) {
      const vz = s / (numSlices - 1);
      const z = (vz - 0.5) * length;
      for (let i = 0; i < segsX; i++) {
        const vx0 = i / segsX;
        const vx1 = (i + 1) / segsX;

        linePos[lp++] = (vx0 - 0.5) * width;
        linePos[lp++] = 0;
        linePos[lp++] = z;
        lineUvs[lu++] = vx0;
        lineUvs[lu++] = vz;

        linePos[lp++] = (vx1 - 0.5) * width;
        linePos[lp++] = 0;
        linePos[lp++] = z;
        lineUvs[lu++] = vx1;
        lineUvs[lu++] = vz;
      }
    }

    const lineGeom = new THREE.BufferGeometry();
    lineGeom.setAttribute('position', new THREE.BufferAttribute(linePos, 3));
    lineGeom.setAttribute('aFieldUv', new THREE.BufferAttribute(lineUvs, 2));

    const lineMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uFieldA: this.sharedUniforms.uFieldA,
        uFieldB: this.sharedUniforms.uFieldB,
        uScenarioBlend: this.sharedUniforms.uScenarioBlend,
        uW4: this.sharedUniforms.uW4,
        uScanZ: this.sharedUniforms.uScanZ,
        uOpticalPhase: this.sharedUniforms.uOpticalPhase,
      },
      vertexShader: /* glsl */ `
        ${FIELD_SAMPLE_GLSL}
        attribute vec2 aFieldUv;
        uniform float uW4;
        uniform float uOpticalPhase;
        varying float vZ;
        varying float vInten;

        void main() {
          vec4 f = sampleWavefield(aFieldUv);
          float inten = decodeIntensity(f.r);
          float ripple = sin(aFieldUv.y * 40.0 - uOpticalPhase) * 0.012 * inten;
          float y = (inten + ripple) * 1.12 * (0.2 + 0.8 * uW4) + 0.028;
          vZ = aFieldUv.y;
          vInten = inten;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x, y, position.z, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uW4;
        uniform float uScanZ;
        varying float vZ;
        varying float vInten;

        void main() {
          if (uW4 < 0.02) discard;
          float isEnd = step(0.98, vZ) + step(vZ, 0.02);
          float scanBoost = exp(-pow((vZ - uScanZ) * 28.0, 2.0));
          vec3 col = mix(vec3(0.29, 0.58, 0.84), vec3(0.56, 0.86, 0.99), vZ * 0.7 + vInten * 0.3);
          col = mix(col, vec3(0.92, 0.98, 1.0), clamp(isEnd * 0.85 + scanBoost * 0.75, 0.0, 1.0));
          float alpha = (0.34 + 0.62 * vZ + 0.25 * vInten + isEnd * 0.35 + scanBoost * 0.4) * uW4;
          gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
        }
      `,
    });

    const lines = new THREE.LineSegments(lineGeom, lineMat);
    lines.renderOrder = 5;
    group.add(lines);

    this.scene.add(group);
    this.disposables.push(skirtGeom, skirtMat, lineGeom, lineMat);
    return group;
  }

  private buildLaserScanPlane(): { group: THREE.Group; upperLine: THREE.Line } {
    const group = new THREE.Group();
    const width = SLAB_W * 1.01;
    const height = 1.18;

    // Translucent volumetric laser sheet
    const sheetGeom = new THREE.PlaneGeometry(width, height, 1, 1);
    sheetGeom.translate(0, height * 0.5 - 0.12, 0);

    const sheetMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uW1: this.sharedUniforms.uW1,
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uW1;
        varying vec2 vUv;
        void main() {
          float edgeX = smoothstep(0.0, 0.08, vUv.x) * smoothstep(1.0, 0.92, vUv.x);
          float sideBorder = (1.0 - smoothstep(0.0, 0.008, vUv.x)) + (1.0 - smoothstep(0.0, 0.008, 1.0 - vUv.x));
          float vertFade = smoothstep(1.0, 0.12, vUv.y) * smoothstep(0.0, 0.14, vUv.y);
          vec3 col = mix(vec3(0.22, 0.74, 0.97), vec3(0.86, 0.97, 1.0), clamp(sideBorder * 0.65, 0.0, 1.0));
          float alpha = (vertFade * 0.11 * edgeX + sideBorder * vertFade * 0.22) * (0.85 + 0.2 * uW1);
          gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.42));
        }
      `,
    });

    const sheet = new THREE.Mesh(sheetGeom, sheetMat);
    sheet.renderOrder = 10;
    group.add(sheet);

    // Glowing 3D laser contour hugging the exact wavefield |E(x, scanZ)|² profile
    const segs = 192;
    const contourPos = new Float32Array((segs + 1) * 3);
    for (let i = 0; i <= segs; i++) {
      contourPos[i * 3] = (i / segs - 0.5) * (SLAB_W * 0.97);
      contourPos[i * 3 + 1] = 0;
      contourPos[i * 3 + 2] = 0;
    }
    const contourGeom = new THREE.BufferGeometry();
    contourGeom.setAttribute('position', new THREE.BufferAttribute(contourPos, 3));

    const contourMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uFieldA: this.sharedUniforms.uFieldA,
        uFieldB: this.sharedUniforms.uFieldB,
        uScenarioBlend: this.sharedUniforms.uScenarioBlend,
        uW0: this.sharedUniforms.uW0,
        uW1: this.sharedUniforms.uW1,
        uW2: this.sharedUniforms.uW2,
        uW3: this.sharedUniforms.uW3,
        uW4: this.sharedUniforms.uW4,
        uScanZ: this.sharedUniforms.uScanZ,
        uOpticalPhase: this.sharedUniforms.uOpticalPhase,
      },
      vertexShader: /* glsl */ `
        ${FIELD_SAMPLE_GLSL}
        uniform float uW0;
        uniform float uW1;
        uniform float uW2;
        uniform float uW3;
        uniform float uW4;
        uniform float uScanZ;
        uniform float uOpticalPhase;
        varying float vInten;

        void main() {
          float u = clamp((position.x / ${(SLAB_W * 0.97).toFixed(4)}) + 0.5, 0.0, 1.0);
          vec4 f = sampleWavefield(vec2(u, uScanZ));
          float inten = decodeIntensity(f.r);
          vInten = inten;
          float ripple = sin(uScanZ * 44.0 - uOpticalPhase) * 0.016 * inten;
          float hScale =
            uW0 * 0.72 +
            uW1 * 0.62 +
            uW2 * ${WAVE_MAX_Y.toFixed(2)} +
            uW3 * 1.04 +
            uW4 * 1.12;
          float y = (inten + ripple) * hScale + 0.045;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x, y, 0.0, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        varying float vInten;
        void main() {
          vec3 col = mix(vec3(0.22, 0.74, 0.97), vec3(0.95, 0.99, 1.0), 0.45 + 0.55 * vInten);
          gl_FragColor = vec4(col, 0.96);
        }
      `,
    });

    const contourLine = new THREE.Line(contourGeom, contourMat);
    contourLine.renderOrder = 11;
    group.add(contourLine);

    // Secondary scan bar tracing across the lifted Pockels plane during Chapter 2
    const upperGeom = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-SLAB_W * 0.48, 0, 0),
      new THREE.Vector3(SLAB_W * 0.48, 0, 0),
    ]);
    const upperMat = new THREE.LineBasicMaterial({
      color: 0x6ee7b7,
      transparent: true,
      opacity: 0,
    });
    const upperLine = new THREE.Line(upperGeom, upperMat);
    upperLine.renderOrder = 11;
    group.add(upperLine);

    this.scene.add(group);
    this.disposables.push(sheetGeom, sheetMat, contourGeom, contourMat, upperGeom, upperMat);
    return { group, upperLine };
  }

  public resize(width: number, height: number, dpr: number): void {
    const w = Math.max(1, Math.round(width));
    const h = Math.max(1, Math.round(height));
    this.renderer.setPixelRatio(Math.min(dpr, 2));
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  public render(state: RenderControlState): void {
    const count = this.wavefields.length;
    const idxA = ((state.scenarioIndex % count) + count) % count;
    const idxB =
      state.targetScenarioIndex !== undefined
        ? ((state.targetScenarioIndex % count) + count) % count
        : idxA;
    const blend = clamp(state.scenarioBlend ?? 0, 0, 1);

    const [w0, w1, w2, w3, w4] = computeTopologyWeights(state.chapterProgress);
    const scanZ = clamp(state.scanZ, 0, 1);

    // Update GPU shared uniforms
    this.sharedUniforms.uFieldA.value = this.textures[idxA];
    this.sharedUniforms.uFieldB.value = this.textures[idxB];
    this.sharedUniforms.uScenarioBlend.value = blend;
    this.sharedUniforms.uW0.value = w0;
    this.sharedUniforms.uW1.value = w1;
    this.sharedUniforms.uW2.value = w2;
    this.sharedUniforms.uW3.value = w3;
    this.sharedUniforms.uW4.value = w4;
    this.sharedUniforms.uScanZ.value = scanZ;
    this.sharedUniforms.uOpticalPhase.value = state.opticalPhase;

    // Animate exploded Pockels layer lift
    const pockelsY = 0.04 + (POCKELS_MAX_Y - 0.04) * w1;
    this.sharedUniforms.uPockelsY.value = pockelsY;
    this.pockelsGroup.visible = w1 > 0.008;
    this.pockelsPlaneMesh.position.y = pockelsY;
    this.pockelsBorder.position.y = pockelsY;
    (this.pockelsBorder.material as THREE.LineBasicMaterial).opacity = w1 * 0.72;
    this.pockelsBeams.visible = w1 > 0.015;
    this.pockelsBeamsMaterial.uniforms.uPockelsY.value = pockelsY;

    // Cross-sections visible when Ch 4 (V10) active
    this.crossSectionGroup.visible = w3 > 0.01;

    // Ridgelines visible when Ch 5 (V04) active
    this.ridgelineGroup.visible = w4 > 0.01;

    // Update laser scan plane world Z position
    const scanWorldZ = (scanZ - 0.5) * (SLAB_L * 0.97);
    this.scanPlaneGroup.position.z = scanWorldZ;
    this.scanUpperLine.position.y = pockelsY + 0.02;
    (this.scanUpperLine.material as THREE.LineBasicMaterial).opacity = w1 * 0.92;

    // Update input laser core brightness & output photodiode logit pillars
    const metaA = this.wavefields[idxA].meta;
    const metaB = this.wavefields[idxB].meta;
    const topIdx = blend > 0.5 ? metaB.topOutputIndex : metaA.topOutputIndex;

    for (let i = 0; i < 8; i++) {
      const inVal =
        (metaA.inputVector[i] ?? 0.5) * (1 - blend) + (metaB.inputVector[i] ?? 0.5) * blend;
      const coreScale = 0.65 + inVal * 0.75;
      this.inputCores[i].scale.setScalar(coreScale);
      const coreMat = this.inputCores[i].material as THREE.MeshBasicMaterial;
      coreMat.opacity = 0.35 + inVal * 0.65;
      const streakMat = this.inputStreaks[i].material as THREE.MeshBasicMaterial;
      streakMat.opacity = (0.14 + inVal * 0.38) * (0.7 + 0.3 * w0);

      const outVal =
        (metaA.opticalLogits[i] ?? 0.2) * (1 - blend) + (metaB.opticalLogits[i] ?? 0.2) * blend;
      // Subtle low readout bars in Ch 1-4, full heroic 3D logit pillars in Ch 5 (V04)
      const pillarScaleMax = 0.24 + w4 * 1.38 + w3 * 0.28;
      const pulse =
        i === topIdx ? 1.0 + 0.045 * Math.sin(state.opticalPhase * 2.2) : 1.0;
      const h = Math.max(0.05, outVal * pillarScaleMax * pulse);

      this.detectorPillars[i].scale.set(1, h, 1);
      this.detectorCaps[i].position.y = -SLAB_H + 0.19 + h + 0.022;
      this.detectorHalos[i].scale.set(1, h, 1);

      const isWinner = i === topIdx;
      const pMat = this.detectorPillars[i].material as THREE.MeshBasicMaterial;
      pMat.color.setHex(isWinner ? 0x38bdf8 : 0x2e75b6);
      pMat.opacity = isWinner ? 0.92 : 0.42 + w4 * 0.32;

      const cMat = this.detectorCaps[i].material as THREE.MeshBasicMaterial;
      cMat.color.setHex(isWinner ? 0xe0f2fe : 0x7dd3fc);
      cMat.opacity = isWinner ? 0.98 : 0.45 + w4 * 0.35;

      const hMat = this.detectorHalos[i].material as THREE.MeshBasicMaterial;
      hMat.opacity = isWinner ? 0.26 + w4 * 0.22 : 0.05 + w4 * 0.06;
    }

    // Update smooth cinematic camera choreography with aspect-aware FOV framing
    const pose = sampleCameraPose(
      state.chapterProgress,
      state.orbitYawOffset ?? 0,
      state.orbitPitchOffset ?? 0,
    );
    const aspectComp = clamp(1.42 / Math.max(0.82, this.camera.aspect), 1.0, 1.24);
    const effectiveFov = pose.fov * aspectComp;
    if (Math.abs(this.camera.fov - effectiveFov) > 0.02) {
      this.camera.fov = effectiveFov;
      this.camera.updateProjectionMatrix();
    }
    this.camera.position.set(pose.eye[0], pose.eye[1], pose.eye[2]);
    this.camera.lookAt(pose.target[0], pose.target[1], pose.target[2]);

    this.renderer.render(this.scene, this.camera);
  }

  public dispose(): void {
    for (const item of this.disposables) {
      item.dispose();
    }
    this.disposables.length = 0;
    this.renderer.dispose();
  }
}
