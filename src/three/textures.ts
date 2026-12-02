import * as THREE from "three";

export interface ProceduralTextures {
  pcbShieldMap: THREE.CanvasTexture;
  pcbCoreMap: THREE.CanvasTexture;
  brushedMetalRoughness: THREE.CanvasTexture;
  wormThreadMap: THREE.CanvasTexture;
  tireTreadBump: THREE.CanvasTexture;
  floorGridMap: THREE.CanvasTexture;
  contactShadowMap: THREE.CanvasTexture;
  dispose: () => void;
}

function createShieldPcbTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 768;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#102f47";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "#1a486b";
  ctx.lineWidth = 3;
  for (let i = 40; i < canvas.width; i += 36) {
    ctx.beginPath();
    ctx.moveTo(i, 30);
    ctx.lineTo(i, canvas.height - 30);
    ctx.stroke();
  }
  for (let j = 40; j < canvas.height; j += 36) {
    ctx.beginPath();
    ctx.moveTo(30, j);
    ctx.lineTo(canvas.width - 30, j);
    ctx.stroke();
  }

  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 5;
  ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);

  const holes: Array<[number, number]> = [
    [66, 66],
    [canvas.width - 66, 66],
    [66, canvas.height - 66],
    [canvas.width - 66, canvas.height - 66],
  ];
  for (const [hx, hy] of holes) {
    ctx.fillStyle = "#d9a94e";
    ctx.beginPath();
    ctx.arc(hx, hy, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#0b1926";
    ctx.beginPath();
    ctx.arc(hx, hy, 14, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "#f8fafc";
  ctx.font = "bold 28px monospace";
  ctx.textAlign = "center";
  ctx.fillText("THINGBOT SHIELD · BOT 2 MAU B", canvas.width / 2, 74);

  ctx.font = "bold 20px monospace";
  ctx.fillStyle = "#fde68a";
  ctx.textAlign = "right";
  ctx.fillText("M1:L-DRV", 965, 225);
  ctx.fillText("M2:R-DRV", 965, 510);
  ctx.textAlign = "left";
  ctx.fillText("M3:AUGER", 58, 225);
  ctx.fillText("M4:WINCH", 58, 510);

  ctx.textAlign = "center";
  ctx.fillStyle = "#cbd5e1";
  ctx.font = "bold 18px monospace";
  ctx.fillText("S1:SLEW  S2:ARM  S3:CUP  S4:FLAP  S5:FREE", 512, 720);
  ctx.fillStyle = "#93c5fd";
  ctx.fillText("PS2-6P  |  TCS3200  |  2S-7.4V", 512, 124);

  ctx.fillStyle = "#eab308";
  for (let i = 0; i < 15; i++) {
    ctx.beginPath();
    ctx.arc(316 + i * 28, 672, 6, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

function createCorePcbTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#0f5132";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "#198754";
  ctx.lineWidth = 3;
  for (let i = 32; i < 480; i += 28) {
    ctx.beginPath();
    ctx.moveTo(i, 24);
    ctx.lineTo(i, 488);
    ctx.stroke();
  }

  ctx.strokeStyle = "#f1f5f9";
  ctx.lineWidth = 4;
  ctx.strokeRect(18, 18, 476, 476);

  ctx.fillStyle = "#f8fafc";
  ctx.font = "bold 28px monospace";
  ctx.textAlign = "center";
  ctx.fillText("THINGBOT CORE", 256, 72);
  ctx.font = "600 21px monospace";
  ctx.fillStyle = "#bbf7d0";
  ctx.fillText("ESP32-C3 · FANROC V4", 256, 108);
  ctx.fillText("USB-C", 256, 466);

  ctx.fillStyle = "#facc15";
  for (let i = 0; i < 12; i++) {
    ctx.beginPath();
    ctx.arc(48, 124 + i * 26, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(464, 124 + i * 26, 6, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

function createBrushedMetalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y++) {
    const shade = 112 + Math.floor(Math.sin(y * 0.7) * 16 + ((y * 37) % 32));
    ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
    ctx.fillRect(0, y, 256, 1);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

function createWormThreadTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#cbd5e1";
  ctx.fillRect(0, 0, 256, 256);

  const pitchPx = 22;
  for (let y = -128; y < 384; y += pitchPx) {
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y + pitchPx);
    ctx.stroke();

    ctx.strokeStyle = "#f8fafc";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(0, y + 8);
    ctx.lineTo(256, y + pitchPx + 8);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 2);
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

function createTireTreadTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#262b33";
  ctx.fillRect(0, 0, 512, 128);
  ctx.fillStyle = "#d8d8d8";
  const cols = 24;
  const step = 512 / cols;
  for (let i = 0; i < cols; i++) {
    const x = i * step;
    ctx.beginPath();
    ctx.moveTo(x + 2, 10);
    ctx.lineTo(x + step * 0.65, 10);
    ctx.lineTo(x + step * 0.9, 58);
    ctx.lineTo(x + step * 0.35, 58);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x + step * 0.35, 70);
    ctx.lineTo(x + step * 0.9, 70);
    ctx.lineTo(x + step * 0.65, 118);
    ctx.lineTo(x + 2, 118);
    ctx.closePath();
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

/**
 * 1:1 mm Engineering Floor Grid (2400 mm × 2400 mm)
 * Highlights the 300×300 mm R01 start box and 100 mm / 50 mm CAD grid.
 */
function createFloorGridTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 2048;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#e8eef4";
  ctx.fillRect(0, 0, size, size);

  const mmTotal = 2400;
  const pxPerMm = size / mmTotal;

  // Minor 50 mm grid
  ctx.strokeStyle = "rgba(100, 116, 139, 0.14)";
  ctx.lineWidth = 1;
  for (let mm = 0; mm <= mmTotal; mm += 50) {
    const p = Math.round(mm * pxPerMm) + 0.5;
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
    ctx.stroke();
  }

  // Major 100 mm grid
  ctx.strokeStyle = "rgba(71, 85, 105, 0.24)";
  ctx.lineWidth = 1.8;
  for (let mm = 0; mm <= mmTotal; mm += 100) {
    const p = Math.round(mm * pxPerMm) + 0.5;
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
    ctx.stroke();
  }

  // Origin axes
  ctx.strokeStyle = "rgba(37, 99, 235, 0.35)";
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(size / 2, 0);
  ctx.lineTo(size / 2, size);
  ctx.moveTo(0, size / 2);
  ctx.lineTo(size, size / 2);
  ctx.stroke();

  // R01 300×300 mm start box centered at origin
  const r01Half = 150 * pxPerMm;
  ctx.strokeStyle = "rgba(14, 116, 144, 0.72)";
  ctx.lineWidth = 3.5;
  ctx.setLineDash([12, 8]);
  ctx.strokeRect(
    size / 2 - r01Half,
    size / 2 - r01Half,
    r01Half * 2,
    r01Half * 2
  );
  ctx.setLineDash([]);

  // R01 500 mm forward extension limit line (from rear -140 -> +360 mm)
  const frontLimitY = size / 2 + 360 * pxPerMm;
  ctx.strokeStyle = "rgba(217, 119, 6, 0.55)";
  ctx.lineWidth = 2.5;
  ctx.setLineDash([8, 8]);
  ctx.beginPath();
  ctx.moveTo(size / 2 - 220 * pxPerMm, frontLimitY);
  ctx.lineTo(size / 2 + 220 * pxPerMm, frontLimitY);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = "#0e7490";
  ctx.font = "bold 20px monospace";
  ctx.textAlign = "center";
  ctx.fillText(
    "R01 START BOX 300×300 mm · SCALE 1:1 mm",
    size / 2,
    size / 2 - r01Half - 14
  );

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.08,
    size / 2,
    size / 2,
    size * 0.5
  );
  grad.addColorStop(0, "rgba(15, 23, 42, 0.42)");
  grad.addColorStop(0.55, "rgba(15, 23, 42, 0.16)");
  grad.addColorStop(1, "rgba(15, 23, 42, 0.0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export function createProceduralTextures(
  renderer: THREE.WebGLRenderer
): ProceduralTextures {
  const maxAnisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
  const pcbShieldMap = createShieldPcbTexture(maxAnisotropy);
  const pcbCoreMap = createCorePcbTexture(maxAnisotropy);
  const brushedMetalRoughness = createBrushedMetalTexture();
  const wormThreadMap = createWormThreadTexture(maxAnisotropy);
  const tireTreadBump = createTireTreadTexture();
  const floorGridMap = createFloorGridTexture(maxAnisotropy);
  const contactShadowMap = createContactShadowTexture();

  return {
    pcbShieldMap,
    pcbCoreMap,
    brushedMetalRoughness,
    wormThreadMap,
    tireTreadBump,
    floorGridMap,
    contactShadowMap,
    dispose: () => {
      pcbShieldMap.dispose();
      pcbCoreMap.dispose();
      brushedMetalRoughness.dispose();
      wormThreadMap.dispose();
      tireTreadBump.dispose();
      floorGridMap.dispose();
      contactShadowMap.dispose();
    },
  };
}
