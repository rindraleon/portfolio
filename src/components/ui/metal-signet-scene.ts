import * as THREE from 'three';

export type FinishId = 'chrome' | 'obsidian' | 'gold';

export interface FinishSpec {
  id: FinishId;
  label: string;
  swatch: string;
  color: number;
  faceTint: number;
  metalness: number;
  roughness: number;
  faceMetalness: number;
  faceRoughness: number;
  envIntensity: number;
}

export const FINISHES: FinishSpec[] = [
  {
    id: 'chrome',
    label: 'Chrome',
    swatch: 'linear-gradient(135deg, #ffffff 0%, #9ca3af 50%, #374151 100%)',
    color: 0xe6eaf0,
    faceTint: 0xffffff,
    metalness: 0.96,
    roughness: 0.14,
    faceMetalness: 0.48,
    faceRoughness: 0.24,
    envIntensity: 1.55,
  },
  {
    id: 'obsidian',
    label: 'Émeraude',
    swatch: 'linear-gradient(135deg, #34d399 0%, #059669 48%, #090d0b 100%)',
    color: 0x164e38,
    faceTint: 0xd1fae5,
    metalness: 0.9,
    roughness: 0.2,
    faceMetalness: 0.42,
    faceRoughness: 0.28,
    envIntensity: 1.5,
  },
  {
    id: 'gold',
    label: 'Or',
    swatch: 'linear-gradient(135deg, #fef08a 0%, #d4a03a 55%, #713f12 100%)',
    color: 0xd8ae5e,
    faceTint: 0xfef3c7,
    metalness: 0.96,
    roughness: 0.18,
    faceMetalness: 0.46,
    faceRoughness: 0.26,
    envIntensity: 1.55,
  },
];

export function buildStudioEnv(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x0b0e11);

  const panels: Array<{
    color: number;
    pos: [number, number, number];
    rot: [number, number, number];
    size: [number, number];
  }> = [
    { color: 0xffffff, pos: [0, 7, 1], rot: [Math.PI / 2, 0, 0], size: [12, 4.5] },
    { color: 0xd1fae5, pos: [-7, 2.5, 4], rot: [0, Math.PI / 2.6, 0], size: [5, 7] },
    { color: 0x6ee7b7, pos: [7, -0.5, 2], rot: [0, -Math.PI / 2.2, 0], size: [4.5, 6] },
    { color: 0xe2e8f0, pos: [0, 1.5, -7], rot: [0, 0, 0], size: [11, 4.5] },
    { color: 0x10b981, pos: [0, -7, 0], rot: [-Math.PI / 2, 0, 0], size: [12, 12] },
  ];

  for (const p of panels) {
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(p.size[0], p.size[1]),
      new THREE.MeshBasicMaterial({ color: p.color, side: THREE.DoubleSide }),
    );
    mesh.position.set(...p.pos);
    mesh.rotation.set(...p.rot);
    envScene.add(mesh);
  }

  const rt = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return rt.texture;
}

function buildReliefDiscGeometry(
  radius: number,
  radialSegs = 40,
  angularSegs = 80,
): THREE.BufferGeometry {
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let r = 0; r <= radialSegs; r++) {
    const fracR = r / radialSegs;
    const rad = fracR * radius;
    for (let a = 0; a <= angularSegs; a++) {
      const theta = (a / angularSegs) * Math.PI * 2;
      const x = Math.cos(theta) * rad;
      const y = Math.sin(theta) * rad;
      // Subtle dome curvature so the face catches specular highlights like a minted coin
      const domeZ = Math.cos(fracR * Math.PI * 0.5) * 0.065;
      positions.push(x, y, domeZ);
      normals.push(0, 0, 1);
      uvs.push(0.5 + x / (radius * 2), 0.5 + y / (radius * 2));
    }
  }

  const stride = angularSegs + 1;
  for (let r = 0; r < radialSegs; r++) {
    for (let a = 0; a < angularSegs; a++) {
      const i0 = r * stride + a;
      const i1 = i0 + 1;
      const i2 = i0 + stride;
      const i3 = i2 + 1;
      indices.push(i0, i2, i1);
      indices.push(i1, i2, i3);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

export interface AvatarReliefTextures {
  colorMap: THREE.CanvasTexture;
  reliefMap: THREE.CanvasTexture;
}

export function buildFallbackMonogramTextures(initials = 'RL'): AvatarReliefTextures {
  const size = 512;

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size * 0.35,
      size * 0.3,
      20,
      size / 2,
      size / 2,
      size / 2,
    );
    grad.addColorStop(0, '#34d399');
    grad.addColorStop(0.55, '#111827');
    grad.addColorStop(1, '#09090b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size * 0.42, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 176px "Syne", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(initials, size / 2, size / 2 + 8);
  }

  const reliefCanvas = document.createElement('canvas');
  reliefCanvas.width = size;
  reliefCanvas.height = size;
  const rctx = reliefCanvas.getContext('2d');
  if (rctx) {
    rctx.fillStyle = '#202020';
    rctx.fillRect(0, 0, size, size);
    rctx.strokeStyle = '#d4d4d4';
    rctx.lineWidth = 10;
    rctx.beginPath();
    rctx.arc(size / 2, size / 2, size * 0.42, 0, Math.PI * 2);
    rctx.stroke();

    rctx.fillStyle = '#ffffff';
    rctx.font = '700 176px "Syne", sans-serif';
    rctx.textAlign = 'center';
    rctx.textBaseline = 'middle';
    rctx.fillText(initials, size / 2, size / 2 + 8);
  }

  const colorMap = new THREE.CanvasTexture(colorCanvas);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.anisotropy = 8;

  const reliefMap = new THREE.CanvasTexture(reliefCanvas);
  reliefMap.anisotropy = 4;

  return { colorMap, reliefMap };
}

export function loadAvatarReliefTextures(url: string): Promise<AvatarReliefTextures> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const size = 512;
        const colorCanvas = document.createElement('canvas');
        colorCanvas.width = size;
        colorCanvas.height = size;
        const ctx = colorCanvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas 2D unavailable'));
          return;
        }

        // Cover-crop square centered slightly upward to frame face nicely
        const minSide = Math.min(img.naturalWidth || img.width, img.naturalHeight || img.height);
        const sx = ((img.naturalWidth || img.width) - minSide) / 2;
        const sy = Math.max(0, ((img.naturalHeight || img.height) - minSide) * 0.25);

        ctx.save();
        ctx.beginPath();
        ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);

        // Subtle metallic vignette around the rim
        const vignette = ctx.createRadialGradient(
          size / 2,
          size / 2,
          size * 0.34,
          size / 2,
          size / 2,
          size * 0.5,
        );
        vignette.addColorStop(0, 'rgba(0,0,0,0)');
        vignette.addColorStop(1, 'rgba(0,0,0,0.28)');
        ctx.fillStyle = vignette;
        ctx.fillRect(0, 0, size, size);
        ctx.restore();

        // Build smooth luminance height/bump map with soft radial falloff at rim
        const reliefCanvas = document.createElement('canvas');
        reliefCanvas.width = size;
        reliefCanvas.height = size;
        const rctx = reliefCanvas.getContext('2d');
        if (!rctx) {
          reject(new Error('Relief canvas unavailable'));
          return;
        }

        rctx.filter = 'blur(2.5px) contrast(125%)';
        rctx.drawImage(colorCanvas, 0, 0);
        rctx.filter = 'none';

        const imgData = rctx.getImageData(0, 0, size, size);
        const data = imgData.data;
        const half = size / 2;
        for (let y = 0; y < size; y++) {
          for (let x = 0; x < size; x++) {
            const idx = (y * size + x) * 4;
            const dx = (x - half) / half;
            const dy = (y - half) / half;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const edgeFade = Math.max(0, Math.min(1, (0.96 - dist) / 0.16));
            const lum = 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
            // Combine facial luminance with subtle dome lift
            const sculpted = Math.round((lum * 0.78 + 56) * edgeFade);
            data[idx] = sculpted;
            data[idx + 1] = sculpted;
            data[idx + 2] = sculpted;
            data[idx + 3] = 255;
          }
        }
        rctx.putImageData(imgData, 0, 0);

        const colorMap = new THREE.CanvasTexture(colorCanvas);
        colorMap.colorSpace = THREE.SRGBColorSpace;
        colorMap.anisotropy = 8;

        const reliefMap = new THREE.CanvasTexture(reliefCanvas);
        reliefMap.anisotropy = 4;

        resolve({ colorMap, reliefMap });
      } catch (err) {
        reject(err instanceof Error ? err : new Error('Texture generation failed'));
      }
    };
    img.onerror = () => reject(new Error('Avatar image load failed'));
    img.src = url;
  });
}

export interface PortraitSignetRig {
  group: THREE.Group;
  rimMaterial: THREE.MeshStandardMaterial;
  faceMaterial: THREE.MeshStandardMaterial;
  orbitalRing: THREE.Mesh;
  dispose: () => void;
}

export function buildPortraitSignetRig(
  finish: FinishSpec,
  initialTextures: AvatarReliefTextures,
): PortraitSignetRig {
  const group = new THREE.Group();

  const rimMaterial = new THREE.MeshStandardMaterial({
    color: finish.color,
    metalness: finish.metalness,
    roughness: finish.roughness,
    envMapIntensity: finish.envIntensity,
  });

  const faceMaterial = new THREE.MeshStandardMaterial({
    color: finish.faceTint,
    map: initialTextures.colorMap,
    bumpMap: initialTextures.reliefMap,
    bumpScale: 0.085,
    displacementMap: initialTextures.reliefMap,
    displacementScale: 0.16,
    metalness: finish.faceMetalness,
    roughness: finish.faceRoughness,
    envMapIntensity: finish.envIntensity * 0.9,
  });

  // 1. Thick bevelled coin body (extruded cylinder core)
  const coreGeom = new THREE.CylinderGeometry(1.18, 1.18, 0.24, 96);
  coreGeom.rotateX(Math.PI / 2);
  const coreMesh = new THREE.Mesh(coreGeom, rimMaterial);
  group.add(coreMesh);

  // 2. Sculpted outer metallic torus bevel rings (front + back)
  const bezelGeom = new THREE.TorusGeometry(1.18, 0.115, 28, 96);
  const frontBezel = new THREE.Mesh(bezelGeom, rimMaterial);
  frontBezel.position.z = 0.075;
  group.add(frontBezel);

  const backBezel = new THREE.Mesh(bezelGeom, rimMaterial);
  backBezel.position.z = -0.075;
  group.add(backBezel);

  // 3. Milled coin-edge notches around perimeter for rich light reflections
  const notchCount = 48;
  const notchGeom = new THREE.BoxGeometry(0.032, 0.045, 0.22);
  const notchInstanced = new THREE.InstancedMesh(notchGeom, rimMaterial, notchCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < notchCount; i++) {
    const angle = (i / notchCount) * Math.PI * 2;
    dummy.position.set(Math.cos(angle) * 1.255, Math.sin(angle) * 1.255, 0);
    dummy.rotation.set(0, 0, angle);
    dummy.updateMatrix();
    notchInstanced.setMatrixAt(i, dummy.matrix);
  }
  group.add(notchInstanced);

  // 4. Sculpted 3D portrait bas-relief faces (front + back so 360° drag looks mint from every angle)
  const reliefDiscGeom = buildReliefDiscGeometry(1.1, 40, 80);

  const frontPortrait = new THREE.Mesh(reliefDiscGeom, faceMaterial);
  frontPortrait.position.z = 0.105;
  group.add(frontPortrait);

  const backPortrait = new THREE.Mesh(reliefDiscGeom, faceMaterial);
  backPortrait.position.z = -0.105;
  backPortrait.rotation.y = Math.PI;
  group.add(backPortrait);

  // 5. Sleek tilted metallic orbital halo ring echoing sculptural jewelry
  const haloGeom = new THREE.TorusGeometry(1.52, 0.024, 16, 120);
  const orbitalRing = new THREE.Mesh(haloGeom, rimMaterial);
  orbitalRing.rotation.x = Math.PI * 0.34;
  orbitalRing.rotation.y = Math.PI * 0.14;
  group.add(orbitalRing);

  return {
    group,
    rimMaterial,
    faceMaterial,
    orbitalRing,
    dispose: () => {
      coreGeom.dispose();
      bezelGeom.dispose();
      notchGeom.dispose();
      reliefDiscGeom.dispose();
      haloGeom.dispose();
      rimMaterial.dispose();
      faceMaterial.dispose();
    },
  };
}
