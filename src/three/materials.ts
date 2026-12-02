import * as THREE from 'three';

export interface RobotMaterialLibrary {
  formex: THREE.MeshStandardMaterial;
  formexEdge: THREE.MeshStandardMaterial;
  mica: THREE.MeshPhysicalMaterial;
  micaWire: THREE.MeshBasicMaterial;
  petg: THREE.MeshStandardMaterial;
  foamDark: THREE.MeshStandardMaterial;
  beltRubber: THREE.MeshStandardMaterial;
  pvcWhite: THREE.MeshStandardMaterial;
  chromeSteel: THREE.MeshStandardMaterial;
  brass: THREE.MeshStandardMaterial;
  ttYellow: THREE.MeshStandardMaterial;
  motorCan: THREE.MeshStandardMaterial;
  motorCap: THREE.MeshStandardMaterial;
  tireRubber: THREE.MeshStandardMaterial;
  wheelRim: THREE.MeshStandardMaterial;
  servoBlue: THREE.MeshStandardMaterial;
  servoHorn: THREE.MeshStandardMaterial;
  servoHeavy: THREE.MeshStandardMaterial;
  pcbBoard: THREE.MeshStandardMaterial;
  pcbChip: THREE.MeshStandardMaterial;
  pcbTerminal: THREE.MeshStandardMaterial;
  blackPlastic: THREE.MeshStandardMaterial;
  batteryCase: THREE.MeshStandardMaterial;
  batteryCellA: THREE.MeshStandardMaterial;
  batteryCellB: THREE.MeshStandardMaterial;
  switchRed: THREE.MeshStandardMaterial;
  flagRed: THREE.MeshStandardMaterial;
  ballOrange: THREE.MeshStandardMaterial;
  ballBlue: THREE.MeshStandardMaterial;
  ledWhite: THREE.MeshStandardMaterial;
  ledActive: THREE.MeshStandardMaterial;
  arenaMountain: THREE.MeshStandardMaterial;
  arenaTrench: THREE.MeshStandardMaterial;
  arenaFireZone: THREE.MeshStandardMaterial;
  contactShadow: THREE.MeshBasicMaterial;
  dispose: () => void;
}

function createFormexBumpTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(size, size);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 120 + Math.floor(Math.random() * 24);
    img.data[i] = v;
    img.data[i + 1] = v;
    img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createFdmLayerBumpTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const w = 128;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  for (let y = 0; y < h; y++) {
    const wave = Math.sin((y / 3.0) * Math.PI * 2) * 28 + 128;
    const v = Math.max(0, Math.min(255, Math.round(wave)));
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(0, y, w, 1);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 6);
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createBeltTreadTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const w = 256;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#2a3340';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#475569';
  for (let y = 0; y < h; y += 24) {
    ctx.fillRect(10, y, w - 20, 6);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 4);
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createTireTreadBumpTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const w = 256;
  const h = 128;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#404040';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#e5e5e5';
  const step = 16;
  for (let x = 0; x < w; x += step) {
    ctx.beginPath();
    ctx.moveTo(x + 2, 10);
    ctx.lineTo(x + 11, 10);
    ctx.lineTo(x + 14, h / 2 - 4);
    ctx.lineTo(x + 5, h / 2 - 4);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(x + 6, h / 2 + 4);
    ctx.lineTo(x + 15, h / 2 + 4);
    ctx.lineTo(x + 10, h - 10);
    ctx.lineTo(x + 1, h - 10);
    ctx.closePath();
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createThingBotPcbTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const w = 512;
  const h = 410;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#157a3c';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = '#1f9d50';
  ctx.lineWidth = 3;
  for (let i = 0; i < 14; i++) {
    ctx.beginPath();
    ctx.moveTo(45 + i * 30, 35);
    ctx.lineTo(45 + i * 30, 140 + (i % 3) * 28);
    ctx.lineTo(95 + i * 24, 210 + (i % 4) * 25);
    ctx.stroke();
  }

  ctx.strokeStyle = 'rgba(255,255,255,0.85)';
  ctx.lineWidth = 4;
  ctx.strokeRect(14, 14, w - 28, h - 28);

  const pads: [number, number][] = [
    [36, 36],
    [w - 36, 36],
    [36, h - 36],
    [w - 36, h - 36],
  ];
  for (const [px, py] of pads) {
    ctx.fillStyle = '#d4af37';
    ctx.beginPath();
    ctx.arc(px, py, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(px, py, 7, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = '#f8fafc';
  ctx.font = '700 28px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('THINGBOT 02', 150, 74);
  ctx.font = '600 15px "JetBrains Mono", monospace';
  ctx.fillStyle = '#dcfce7';
  ctx.fillText('FANROC MAU B · 4 TT + 4 SERVO · S5 DU PHONG', 112, 98);

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 16px "JetBrains Mono", monospace';
  ctx.fillText('M1   M2   M3   M4', 52, 365);
  ctx.fillText('S1  S2  S3  S4  S5', 286, 365);
  ctx.fillText('TCS3200', 220, 305);
  ctx.fillText('2x18650', 44, 150);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createFlagTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const w = 360;
  const h = 240;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#dc2626';
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  const cx = w * 0.5;
  const cy = h * 0.5;
  const outerR = 46;
  const innerR = 18.5;
  for (let i = 0; i < 10; i++) {
    const angle = (i * Math.PI) / 5 - Math.PI / 2;
    const r = i % 2 === 0 ? outerR : innerR;
    const px = cx + Math.cos(angle) * r;
    const py = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.08,
    size / 2,
    size / 2,
    size * 0.48
  );
  grad.addColorStop(0, 'rgba(15, 23, 42, 0.30)');
  grad.addColorStop(0.55, 'rgba(15, 23, 42, 0.12)');
  grad.addColorStop(1, 'rgba(15, 23, 42, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

export function createRobotMaterials(
  maxAnisotropy: number,
  isSoftwareGl: boolean
): RobotMaterialLibrary {
  const textures: THREE.Texture[] = [];

  const formexBump = createFormexBumpTexture(maxAnisotropy);
  const fdmBump = createFdmLayerBumpTexture(maxAnisotropy);
  const beltMap = createBeltTreadTexture(maxAnisotropy);
  const tireBump = createTireTreadBumpTexture(maxAnisotropy);
  const pcbMap = createThingBotPcbTexture(maxAnisotropy);
  const flagMap = createFlagTexture(maxAnisotropy);
  const shadowMap = createContactShadowTexture();
  textures.push(formexBump, fdmBump, beltMap, tireBump, pcbMap, flagMap, shadowMap);

  const formex = new THREE.MeshStandardMaterial({
    color: 0x8fd1a6,
    roughness: 0.78,
    metalness: 0.02,
    bumpMap: formexBump,
    bumpScale: 0.35,
  });

  const formexEdge = new THREE.MeshStandardMaterial({
    color: 0x76bc90,
    roughness: 0.86,
    metalness: 0.02,
  });

  const mica = new THREE.MeshPhysicalMaterial({
    color: 0x7dd3fc,
    roughness: 0.08,
    metalness: 0.0,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    transparent: true,
    opacity: isSoftwareGl ? 0.32 : 0.28,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const micaWire = new THREE.MeshBasicMaterial({
    color: 0x0284c7,
    wireframe: true,
    transparent: true,
    opacity: 0.65,
  });

  const petg = new THREE.MeshStandardMaterial({
    color: 0xea6c1e,
    roughness: 0.42,
    metalness: 0.05,
    bumpMap: fdmBump,
    bumpScale: 0.25,
  });

  const foamDark = new THREE.MeshStandardMaterial({
    color: 0x262c35,
    roughness: 0.92,
    metalness: 0.0,
    bumpMap: formexBump,
    bumpScale: 0.7,
  });

  const beltRubber = new THREE.MeshStandardMaterial({
    map: beltMap,
    roughness: 0.85,
    metalness: 0.04,
  });

  const pvcWhite = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    roughness: 0.34,
    metalness: 0.03,
    side: THREE.DoubleSide,
  });

  const chromeSteel = new THREE.MeshStandardMaterial({
    color: 0xdbe2ea,
    roughness: 0.18,
    metalness: 0.92,
  });

  const brass = new THREE.MeshStandardMaterial({
    color: 0xd4a63a,
    roughness: 0.28,
    metalness: 0.86,
  });

  const ttYellow = new THREE.MeshStandardMaterial({
    color: 0xf2c51d,
    roughness: 0.38,
    metalness: 0.04,
  });

  const motorCan = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    roughness: 0.26,
    metalness: 0.86,
  });

  const motorCap = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.65,
    metalness: 0.08,
  });

  const tireRubber = new THREE.MeshStandardMaterial({
    color: 0x1e242b,
    roughness: 0.88,
    metalness: 0.02,
    bumpMap: tireBump,
    bumpScale: 1.0,
  });

  const wheelRim = new THREE.MeshStandardMaterial({
    color: 0xeab308,
    roughness: 0.35,
    metalness: 0.06,
  });

  const servoBlue = new THREE.MeshStandardMaterial({
    color: 0x2563eb,
    roughness: 0.34,
    metalness: 0.06,
  });

  const servoHorn = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.45,
    metalness: 0.02,
  });

  const servoHeavy = new THREE.MeshStandardMaterial({
    color: 0x1e3a8a,
    roughness: 0.4,
    metalness: 0.12,
  });

  const pcbBoard = new THREE.MeshStandardMaterial({
    map: pcbMap,
    roughness: 0.36,
    metalness: 0.14,
  });

  const pcbChip = new THREE.MeshStandardMaterial({
    color: 0x111827,
    roughness: 0.48,
    metalness: 0.1,
  });

  const pcbTerminal = new THREE.MeshStandardMaterial({
    color: 0x0284c7,
    roughness: 0.42,
    metalness: 0.05,
  });

  const blackPlastic = new THREE.MeshStandardMaterial({
    color: 0x1e242b,
    roughness: 0.55,
    metalness: 0.08,
  });

  const batteryCase = new THREE.MeshStandardMaterial({
    color: 0x166534,
    roughness: 0.56,
    metalness: 0.06,
  });

  const batteryCellA = new THREE.MeshStandardMaterial({
    color: 0x0284c7,
    roughness: 0.3,
    metalness: 0.25,
  });

  const batteryCellB = new THREE.MeshStandardMaterial({
    color: 0x0ea5e9,
    roughness: 0.3,
    metalness: 0.25,
  });

  const switchRed = new THREE.MeshStandardMaterial({
    color: 0xdc2626,
    roughness: 0.32,
    metalness: 0.05,
  });

  const flagRed = new THREE.MeshStandardMaterial({
    map: flagMap,
    roughness: 0.78,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });

  const ballOrange = new THREE.MeshStandardMaterial({
    color: 0xf97316,
    roughness: 0.5,
    metalness: 0.0,
  });

  const ballBlue = new THREE.MeshStandardMaterial({
    color: 0x0ea5e9,
    roughness: 0.5,
    metalness: 0.0,
  });

  const ledWhite = new THREE.MeshStandardMaterial({
    color: 0xfef9c3,
    emissive: 0xfef08a,
    emissiveIntensity: 0.25,
    roughness: 0.2,
    metalness: 0.0,
  });

  const ledActive = new THREE.MeshStandardMaterial({
    color: 0x22d3ee,
    emissive: 0x06b6d4,
    emissiveIntensity: 1.4,
    roughness: 0.2,
    metalness: 0.0,
  });

  const arenaMountain = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    roughness: 0.85,
    metalness: 0.04,
  });

  const arenaTrench = new THREE.MeshStandardMaterial({
    color: 0x0284c7,
    roughness: 0.65,
    metalness: 0.05,
  });

  const arenaFireZone = new THREE.MeshStandardMaterial({
    color: 0xf97316,
    roughness: 0.8,
    metalness: 0.02,
    transparent: true,
    opacity: 0.32,
  });

  const contactShadow = new THREE.MeshBasicMaterial({
    map: shadowMap,
    transparent: true,
    depthWrite: false,
    opacity: 0.72,
  });

  const allMaterials = [
    formex,
    formexEdge,
    mica,
    micaWire,
    petg,
    foamDark,
    beltRubber,
    pvcWhite,
    chromeSteel,
    brass,
    ttYellow,
    motorCan,
    motorCap,
    tireRubber,
    wheelRim,
    servoBlue,
    servoHorn,
    servoHeavy,
    pcbBoard,
    pcbChip,
    pcbTerminal,
    blackPlastic,
    batteryCase,
    batteryCellA,
    batteryCellB,
    switchRed,
    flagRed,
    ballOrange,
    ballBlue,
    ledWhite,
    ledActive,
    arenaMountain,
    arenaTrench,
    arenaFireZone,
    contactShadow,
  ];

  return {
    formex,
    formexEdge,
    mica,
    micaWire,
    petg,
    foamDark,
    beltRubber,
    pvcWhite,
    chromeSteel,
    brass,
    ttYellow,
    motorCan,
    motorCap,
    tireRubber,
    wheelRim,
    servoBlue,
    servoHorn,
    servoHeavy,
    pcbBoard,
    pcbChip,
    pcbTerminal,
    blackPlastic,
    batteryCase,
    batteryCellA,
    batteryCellB,
    switchRed,
    flagRed,
    ballOrange,
    ballBlue,
    ledWhite,
    ledActive,
    arenaMountain,
    arenaTrench,
    arenaFireZone,
    contactShadow,
    dispose: () => {
      for (const m of allMaterials) m.dispose();
      for (const t of textures) t.dispose();
    },
  };
}
