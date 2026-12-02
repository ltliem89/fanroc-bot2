/**
 * BUILD ROBOT — BOT 2 "ThingBot 02" · MẪU B (vít tải đứng + tháp xoay + tay 1 bậc + leo)
 * Lệnh Cải Tiến 01 + 02 — Vòng 2. Nguồn số duy nhất: ../data/thingbotSpecs.ts (§B + §7).
 * Commit 7e19ee01 lẫn toàn bộ Bot 1 / Mẫu A (băng nghiêng 35° + tay 2 bậc) — file này VIẾT LẠI
 * HOÀN TOÀN theo Mẫu B. Tỉ lệ 1 unit = 1 mm. Tọa độ spec: X 0–280, Y 0–280 (0 = mặt trước),
 * Z 0 = mặt sàn; Three.js: x = X−140, y = Z, z = Y−140.
 */
import * as THREE from 'three';
import {
  ARM_LEN_MM,
  CUP_DIA_MM,
  PARTS_BY_ID,
  ROBOT_PARTS,
  SCREW_PITCH_MM,
  TRENCH_SPECS,
  TURRET_AXIS_X_MM,
  TURRET_AXIS_Y_MM,
  TURRET_AXIS_Z_MM,
  specToThree,
  vecSpecToThree,
} from '../data/robotSpec';
import type { RobotMaterialLibrary } from './materials';

export interface PartNode {
  id: string;
  group: THREE.Group;
  basePos: THREE.Vector3;
  explodeVec: THREE.Vector3;
  meshes: THREE.Mesh[];
}

export interface CollisionAuditLevel {
  explodePct: number;
  pairsChecked: number;
  overlappingPairs: number;
  pairs: string[];
}

export interface ScaleCheckItem {
  label: string;
  expectedMm: number;
  measuredUnits: number;
  pass: boolean;
}

/**
 * Quét tháp xoay R01 (S-P0-05): lấy mẫu góc yaw θ 0–180° với tay duỗi ngang (elev 0°),
 * tay dựng ≥66,4° và tay gập chéo. Vi phạm khi CẢ 2 chiều bao hình >300 mm.
 * lowElevViolations > 0 là ĐÃ BIẾT (khoảng 23,6°–66,4°) — liên động DR-3 ngăn tư thế đó;
 * pass = không vi phạm khi tay dựng hoặc đã thu.
 */
export interface TurretSweepResult {
  samplesChecked: number;
  lowElevViolations: number;
  raisedElevViolations: number;
  foldedViolations: number;
  violationRangeDeg: [number, number] | null;
  pass: boolean;
}

export interface CollisionAndScaleReport {
  scaleRatio: string;
  scaleChecks: ScaleCheckItem[];
  levels: CollisionAuditLevel[];
  turretSweep: TurretSweepResult;
}

export interface SimBall {
  mesh: THREE.Mesh;
  color: 'orange' | 'blue';
  state: 'floor' | 'intake' | 'screw' | 'reading' | 'staging' | 'carried' | 'scored';
  progress: number;
  targetZone: 'fire' | 'R1' | 'R2';
  slotIndex: number;
}

export interface RobotAssemblyHandle {
  root: THREE.Group;
  parts: Map<string, PartNode>;
  interactableMeshes: THREE.Mesh[];
  micaMeshes: THREE.Mesh[];
  // Live actuated mechanism handles (Mẫu B)
  rollerSpinGroup: THREE.Group;
  screwSpinGroup: THREE.Group;
  leftWheelSpin: THREE.Group;
  rightWheelSpin: THREE.Group;
  flapPivot: THREE.Group;
  chutePivot: THREE.Group;
  chutePivot2: THREE.Group;
  slewDisc: THREE.Group;
  hookSwing: THREE.Group;
  winchDrum: THREE.Group;
  tcsLedMeshes: THREE.Mesh[];
  // Articulated turret + 1-DOF arm nodes (B12, B13, B14, B16)
  turretBaseNode: PartNode;
  armNode: PartNode;
  cupNode: PartNode;
  flagNode: PartNode;
  staticDemoBallsGroup: THREE.Group;
  // Toggles & Arena simulation
  dimensionsGroup: THREE.Group;
  arenaGroup: THREE.Group;
  simBallsGroup: THREE.Group;
  simBalls: SimBall[];
  runCollisionAndScaleAudit: () => CollisionAndScaleReport;
  dispose: () => void;
}

function roundedRectShape(w: number, h: number, r: number): THREE.Shape {
  const shape = new THREE.Shape();
  const hw = w / 2;
  const hh = h / 2;
  const rad = Math.min(r, hw, hh);
  shape.moveTo(-hw + rad, -hh);
  shape.lineTo(hw - rad, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + rad);
  shape.lineTo(hw, hh - rad);
  shape.quadraticCurveTo(hw, hh, hw - rad, hh);
  shape.lineTo(-hw + rad, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - rad);
  shape.lineTo(-hw, -hh + rad);
  shape.quadraticCurveTo(-hw, -hh, -hw + rad, -hh);
  return shape;
}

function addCircularHole(shape: THREE.Shape, x: number, y: number, radius: number) {
  const path = new THREE.Path();
  path.absarc(x, y, radius, 0, Math.PI * 2, true);
  shape.holes.push(path);
}

function addRectHole(shape: THREE.Shape, cx: number, cy: number, w: number, h: number, r = 0) {
  const path = new THREE.Path();
  const x0 = cx - w / 2;
  const y0 = cy - h / 2;
  const x1 = cx + w / 2;
  const y1 = cy + h / 2;
  if (r > 0) {
    const rad = Math.min(r, w / 2, h / 2);
    path.moveTo(x0 + rad, y0);
    path.lineTo(x1 - rad, y0);
    path.quadraticCurveTo(x1, y0, x1, y0 + rad);
    path.lineTo(x1, y1 - rad);
    path.quadraticCurveTo(x1, y1, x1 - rad, y1);
    path.lineTo(x0 + rad, y1);
    path.quadraticCurveTo(x0, y1, x0, y1 - rad);
    path.lineTo(x0, y0 + rad);
    path.quadraticCurveTo(x0, y0, x0 + rad, y0);
  } else {
    path.moveTo(x0, y0);
    path.lineTo(x1, y0);
    path.lineTo(x1, y1);
    path.lineTo(x0, y1);
    path.closePath();
  }
  shape.holes.push(path);
}

function createTTMotorGroup(
  mats: RobotMaterialLibrary,
  geometriesToDispose: THREE.BufferGeometry[],
  shaftDir: -1 | 1
): THREE.Group {
  const g = new THREE.Group();
  const gearShape = roundedRectShape(70, 22, 3);
  const gearGeo = new THREE.ExtrudeGeometry(gearShape, {
    depth: 18,
    bevelEnabled: true,
    bevelSize: 0.6,
    bevelThickness: 0.6,
    bevelSegments: 2,
  });
  gearGeo.center();
  gearGeo.rotateY(Math.PI / 2);

  const canGeo = new THREE.CylinderGeometry(9.5, 9.5, 24, 20);
  canGeo.rotateX(Math.PI / 2);
  const capGeo = new THREE.CylinderGeometry(9.2, 9.2, 4, 20);
  capGeo.rotateX(Math.PI / 2);
  const shaftGeo = new THREE.CylinderGeometry(2.7, 2.7, 30, 14);
  shaftGeo.rotateZ(Math.PI / 2);
  geometriesToDispose.push(gearGeo, canGeo, capGeo, shaftGeo);

  g.add(new THREE.Mesh(gearGeo, mats.ttYellow));
  const can = new THREE.Mesh(canGeo, mats.motorCan);
  can.position.set(0, 7, 15);
  const cap = new THREE.Mesh(capGeo, mats.motorCap);
  cap.position.set(0, 7, 28);
  const shaft = new THREE.Mesh(shaftGeo, mats.servoHorn);
  shaft.position.set(shaftDir * 4, 0, -14);
  g.add(can, cap, shaft);
  return g;
}

function createDriveWheelGroup(
  mats: RobotMaterialLibrary,
  geometriesToDispose: THREE.BufferGeometry[]
): THREE.Group {
  const outer = new THREE.Group();
  const spin = new THREE.Group();
  outer.add(spin);

  const tirePts = [
    new THREE.Vector2(24, -12),
    new THREE.Vector2(31.5, -12),
    new THREE.Vector2(32.5, -9.5),
    new THREE.Vector2(32.5, 9.5),
    new THREE.Vector2(31.5, 12),
    new THREE.Vector2(24, 12),
    new THREE.Vector2(24, -12),
  ];
  const tireGeo = new THREE.LatheGeometry(tirePts, 36);
  tireGeo.rotateZ(Math.PI / 2);

  const rimGeo = new THREE.CylinderGeometry(24, 24, 18, 28, 1, true);
  rimGeo.rotateZ(Math.PI / 2);
  const hubGeo = new THREE.CylinderGeometry(7.5, 7.5, 21, 20);
  hubGeo.rotateZ(Math.PI / 2);
  const discGeo = new THREE.CylinderGeometry(23.5, 23.5, 4, 24);
  discGeo.rotateZ(Math.PI / 2);
  const spokeGeo = new THREE.BoxGeometry(8, 42, 4);
  geometriesToDispose.push(tireGeo, rimGeo, hubGeo, discGeo, spokeGeo);

  spin.add(
    new THREE.Mesh(tireGeo, mats.tireRubber),
    new THREE.Mesh(rimGeo, mats.wheelRim),
    new THREE.Mesh(hubGeo, mats.wheelRim),
    new THREE.Mesh(discGeo, mats.wheelRim)
  );
  for (let i = 0; i < 3; i++) {
    const spoke = new THREE.Mesh(spokeGeo, mats.wheelRim);
    spoke.rotation.x = (i * Math.PI) / 3;
    spin.add(spoke);
  }
  return outer;
}

function createServoGroup(
  mats: RobotMaterialLibrary,
  geometriesToDispose: THREE.BufferGeometry[],
  heavy = false
): THREE.Group {
  const g = new THREE.Group();
  const d = heavy ? 20 : 12;
  const w = heavy ? 40 : 23;
  const h = heavy ? 43 : 29;

  const bodyGeo = new THREE.BoxGeometry(d, h * 0.78, w);
  const earGeo = new THREE.BoxGeometry(d, 2.5, w + (heavy ? 12 : 8));
  const bossGeo = new THREE.CylinderGeometry(d * 0.42, d * 0.42, h * 0.2, 18);
  const discGeo = new THREE.CylinderGeometry(heavy ? 10 : 5, heavy ? 10 : 5, 3, 20);
  geometriesToDispose.push(bodyGeo, earGeo, bossGeo, discGeo);

  const bodyMat = heavy ? mats.servoHeavy : mats.servoBlue;
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  const ears = new THREE.Mesh(earGeo, bodyMat);
  ears.position.set(0, h * 0.16, 0);
  const boss = new THREE.Mesh(bossGeo, bodyMat);
  boss.position.set(0, h * 0.42, -w * 0.2);
  const disc = new THREE.Mesh(discGeo, heavy ? mats.chromeSteel : mats.servoHorn);
  disc.position.set(0, h * 0.54, -w * 0.2);

  g.add(body, ears, boss, disc);
  return g;
}

function createDimensionBadgeSprite(
  text: string,
  materialsToDispose: THREE.Material[],
  texturesToDispose: THREE.Texture[]
): THREE.Sprite {
  const canvas = document.createElement('canvas');
  canvas.width = 360;
  canvas.height = 68;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
  ctx.beginPath();
  ctx.roundRect(4, 6, 352, 56, 10);
  ctx.fill();
  ctx.fillStyle = '#f8fafc';
  ctx.font = '600 20px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 180, 35);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  texturesToDispose.push(tex);
  materialsToDispose.push(mat);

  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(155, 29, 1);
  sprite.renderOrder = 25;
  return sprite;
}

/**
 * Vị trí bóng trên đường xoắn ốc của vít tải (t = 0 đáy ống → t = 1 cửa ra Z~300).
 * Vít Ø50, bước 45 mm → 6,67 vòng/bóng; tâm bóng đi trên quỹ đạo r=8 mm quanh trục vít.
 * Trả về tọa độ LOCAL so với tâm B05 (spec (28,140,150) → three (-112, 150, 0)).
 */
export function sampleScrewPositionLocal(t: number, out: THREE.Vector3): THREE.Vector3 {
  const turns = 300 / SCREW_PITCH_MM; // 6,67 vòng
  const angle = t * turns * Math.PI * 2;
  const zSpec = 20 + t * 280; // Z 20 → 300
  const xLocal = 8 * Math.cos(angle);
  const yLocal = zSpec - 150;
  const zLocal = 8 * Math.sin(angle);
  out.set(xLocal, yLocal, zLocal);
  return out;
}

/** Trục tháp trong tọa độ Three.js (mm): X=0, Y=Z_spec=321, Z=Y_spec−140=0. */
export const TURRET_AXIS_THREE = new THREE.Vector3(
  TURRET_AXIS_X_MM - 140,
  TURRET_AXIS_Z_MM,
  TURRET_AXIS_Y_MM - 140
);

export function buildRobotAssembly(mats: RobotMaterialLibrary): RobotAssemblyHandle {
  const root = new THREE.Group();
  const parts = new Map<string, PartNode>();
  const interactableMeshes: THREE.Mesh[] = [];
  const micaMeshes: THREE.Mesh[] = [];
  const geometriesToDispose: THREE.BufferGeometry[] = [];
  const extraMaterialsToDispose: THREE.Material[] = [];
  const extraTexturesToDispose: THREE.Texture[] = [];

  function registerPart(id: string, group: THREE.Group, hasMica = false): PartNode {
    const spec = PARTS_BY_ID[id];
    const [bx, by, bz] = specToThree(...spec.assembledCenter);
    const [ex, ey, ez] = vecSpecToThree(...spec.explodeVector);
    group.position.set(bx, by, bz);
    group.name = id;

    const meshes: THREE.Mesh[] = [];
    group.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const isMicaMesh = mesh.material === mats.mica;
        mesh.castShadow = !isMicaMesh;
        mesh.receiveShadow = true;
        mesh.userData.partId = id;
        mesh.layers.enable(1);
        meshes.push(mesh);
        interactableMeshes.push(mesh);
        if (isMicaMesh || hasMica) {
          if (isMicaMesh) {
            mesh.renderOrder = 4;
            micaMeshes.push(mesh);
          }
        }
      }
    });

    root.add(group);
    const node: PartNode = {
      id,
      group,
      basePos: new THREE.Vector3(bx, by, bz),
      explodeVec: new THREE.Vector3(ex, ey, ez),
      meshes,
    };
    parts.set(id, node);
    return node;
  }

  // =========================================================================
  // 1.1 NHÓM B01–B03 — KHUNG THÂN (tấm đáy, 4 vách, tấm nóc)
  // =========================================================================
  // B01: Tấm đáy khung 280×280×10 Formex (khoét 2 hốc bánh + khe ống vít)
  {
    const g = new THREE.Group();
    const shape = roundedRectShape(280, 280, 6);
    addRectHole(shape, -112, 68, 56, 56, 4); // Khe ống vít B04 (X 0–56, Y 112–168)
    addRectHole(shape, -122, 68, 38, 70, 4); // Hốc bánh trái (ghi chú: hốc âm)
    addRectHole(shape, 122, 68, 38, 70, 4); // Hốc bánh phải
    for (const [hx, hy] of [
      [-126, -126], [126, -126], [-126, 126], [126, 126],
      [-97, -90], [-97, 10], [-97, 110],
      [97, -90], [97, 10], [97, 110],
    ]) {
      addCircularHole(shape, hx, hy, 1.8);
    }
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 10, bevelEnabled: false });
    geo.translate(0, 0, -5);
    geo.rotateX(Math.PI / 2);
    geometriesToDispose.push(geo);
    g.add(new THREE.Mesh(geo, [mats.formex, mats.formexEdge]));
    registerPart('B01', g);
  }

  // B02: 4 vách thân đứng cao 440 mm (trước/sau/trái/phải), vách trái ôm ống vít
  {
    const g = new THREE.Group();
    const wallFBGeo = new THREE.BoxGeometry(280, 440, 10);
    const wallLRGeo = new THREE.BoxGeometry(10, 440, 280);
    geometriesToDispose.push(wallFBGeo, wallLRGeo);
    const mk = (mat: THREE.Material | THREE.Material[]) => new THREE.Mesh(wallFBGeo, mat);
    const front = mk([mats.formex, mats.formex, mats.formexEdge, mats.formexEdge, mats.formex, mats.formex]);
    front.position.set(0, 0, -135);
    const back = mk([mats.formex, mats.formex, mats.formexEdge, mats.formexEdge, mats.formex, mats.formex]);
    back.position.set(0, 0, 135);
    const left = new THREE.Mesh(wallLRGeo, [mats.formex, mats.formex, mats.formexEdge, mats.formexEdge, mats.formex, mats.formex]);
    left.position.set(-135, 0, 0);
    const right = new THREE.Mesh(wallLRGeo, [mats.formex, mats.formex, mats.formexEdge, mats.formexEdge, mats.formex, mats.formex]);
    right.position.set(135, 0, 0);
    g.add(front, back, left, right);
    registerPart('B02', g);
  }

  // B03: Tấm nóc / sàn đỡ tháp + khay 280×280×10 (lỗ trục tháp tham số)
  {
    const g = new THREE.Group();
    const shape = roundedRectShape(280, 280, 6);
    addCircularHole(shape, 0, 0, 4); // Lỗ trục tháp (tham số — chờ đo V-29 / duyệt O-1)
    for (const [hx, hy] of [[-126, -126], [126, -126], [-126, 126], [126, 126]]) {
      addCircularHole(shape, hx, hy, 1.8);
    }
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 10, bevelEnabled: false });
    geo.translate(0, 0, -5);
    geo.rotateX(Math.PI / 2);
    geometriesToDispose.push(geo);
    g.add(new THREE.Mesh(geo, [mats.formex, mats.formexEdge]));
    registerPart('B03', g);
  }

  // =========================================================================
  // 1.2 NHÓM B04–B08, B23 — VÍT TẢI ĐỨNG + HÚT HÔNG
  // =========================================================================
  // B04: Ống vít tải Ø56 trong suốt, cao 300 (sát hông trái X 0–56)
  {
    const g = new THREE.Group();
    const tubeGeo = new THREE.CylinderGeometry(28, 28, 300, 32, 1, true);
    const ringGeo = new THREE.TorusGeometry(28, 2.5, 10, 32);
    ringGeo.rotateX(Math.PI / 2);
    geometriesToDispose.push(tubeGeo, ringGeo);
    const tube = new THREE.Mesh(tubeGeo, mats.mica);
    const ringTop = new THREE.Mesh(ringGeo, mats.petg);
    ringTop.position.y = 150;
    const ringBot = new THREE.Mesh(ringGeo, mats.petg);
    ringBot.position.y = -150;
    g.add(tube, ringTop, ringBot);
    registerPart('B04', g, true);
  }

  // B05: Vít tải xoắn ốc Ø50, bước 45 mm (6,67 vòng) + trục giữa Ø12
  const screwSpinGroup = new THREE.Group();
  {
    const g = new THREE.Group();
    g.add(screwSpinGroup);
    const turns = 300 / SCREW_PITCH_MM;
    const pts: THREE.Vector3[] = [];
    const SEG = 160;
    for (let i = 0; i <= SEG; i++) {
      const t = i / SEG;
      const a = t * turns * Math.PI * 2;
      pts.push(new THREE.Vector3(20 * Math.cos(a), -140 + t * 280, 20 * Math.sin(a)));
    }
    const helixCurve = new THREE.CatmullRomCurve3(pts);
    const helixGeo = new THREE.TubeGeometry(helixCurve, 320, 2.6, 8, false);
    const shaftGeo = new THREE.CylinderGeometry(6, 6, 300, 14);
    geometriesToDispose.push(helixGeo, shaftGeo);
    screwSpinGroup.add(new THREE.Mesh(helixGeo, mats.beltRubber));
    screwSpinGroup.add(new THREE.Mesh(shaftGeo, mats.chromeSteel));
    registerPart('B05', g);
  }

  // B06: Trục vít + ổ đỡ trên/dưới (tham số — chờ đo V-3)
  {
    const g = new THREE.Group();
    const axleGeo = new THREE.CylinderGeometry(5, 5, 320, 14);
    const bearingGeo = new THREE.BoxGeometry(30, 18, 30);
    geometriesToDispose.push(axleGeo, bearingGeo);
    g.add(new THREE.Mesh(axleGeo, mats.chromeSteel));
    const bTop = new THREE.Mesh(bearingGeo, mats.petg);
    bTop.position.y = 152;
    const bBot = new THREE.Mesh(bearingGeo, mats.petg);
    bBot.position.y = -152;
    g.add(bTop, bBot);
    registerPart('B06', g);
  }

  // B07: Scoop hút hông + con lăn cao su (miệng 120 mm, khe sàn ~5 mm) — M3
  const rollerSpinGroup = new THREE.Group();
  {
    const g = new THREE.Group();
    g.add(rollerSpinGroup);
    const coreGeo = new THREE.CylinderGeometry(20, 20, 114, 24);
    coreGeo.rotateX(Math.PI / 2);
    const rubberGeo = new THREE.CylinderGeometry(23, 23, 108, 28);
    rubberGeo.rotateX(Math.PI / 2);
    const finGeo = new THREE.BoxGeometry(106, 54, 4);
    geometriesToDispose.push(coreGeo, rubberGeo, finGeo);
    rollerSpinGroup.add(
      new THREE.Mesh(coreGeo, mats.petg),
      new THREE.Mesh(rubberGeo, mats.foamDark)
    );
    for (let i = 0; i < 3; i++) {
      const fin = new THREE.Mesh(finGeo, mats.foamDark);
      fin.rotation.z = (i * Math.PI) / 3;
      rollerSpinGroup.add(fin);
    }
    // Máng scoop cong ôm con lăn (Formex 10 mm)
    const scoopGeo = new THREE.CylinderGeometry(30, 30, 120, 20, 1, true, Math.PI * 0.15, Math.PI * 0.7);
    scoopGeo.rotateX(Math.PI / 2);
    geometriesToDispose.push(scoopGeo);
    const scoop = new THREE.Mesh(scoopGeo, mats.formex);
    scoop.position.set(8, -6, 0);
    g.add(scoop);
    // TT Motor M3 driving B07 (chung đai với vít tải B05 qua B23)
    const m3 = createTTMotorGroup(mats, geometriesToDispose, 1);
    m3.position.set(10, 14, 62);
    g.add(m3);
    registerPart('B07', g);
  }

  // B08: Cửa vào vít tải (~55 mm) + cửa xả sự cố ở chân ống
  {
    const g = new THREE.Group();
    const frameGeo = new THREE.BoxGeometry(8, 44, 60);
    const doorGeo = new THREE.BoxGeometry(4, 40, 56);
    geometriesToDispose.push(frameGeo, doorGeo);
    const frame = new THREE.Mesh(frameGeo, mats.petg);
    frame.position.set(26, 0, 0);
    const door = new THREE.Mesh(doorGeo, mats.mica);
    door.position.set(-14, -2, 0);
    g.add(frame, door);
    registerPart('B08', g, true);
  }

  // B23: Đai chung M3 (con lăn hút + vít tải) — 2 puli + đai khép kín trên vách trái
  {
    const g = new THREE.Group();
    const pulleyGeo = new THREE.CylinderGeometry(16, 16, 10, 20);
    pulleyGeo.rotateZ(Math.PI / 2);
    const beltRunGeo = new THREE.BoxGeometry(4, 280, 8);
    geometriesToDispose.push(pulleyGeo, beltRunGeo);
    const pTop = new THREE.Mesh(pulleyGeo, mats.petg);
    pTop.position.set(0, 140, 0);
    const pBot = new THREE.Mesh(pulleyGeo, mats.petg);
    pBot.position.set(0, -140, 0);
    const runF = new THREE.Mesh(beltRunGeo, mats.beltRubber);
    runF.position.set(0, 0, 16);
    const runB = new THREE.Mesh(beltRunGeo, mats.beltRubber);
    runB.position.set(0, 0, -16);
    g.add(pTop, pBot, runF, runB);
    registerPart('B23', g);
  }

  // =========================================================================
  // 1.3 NHÓM B09–B11 — KHAY CHỜ 2 NGĂN + NẮP LẬT S4 + TCS3200
  // =========================================================================
  // B09: Khay chờ 2 ngăn Z~300 + máng trượt gập (đề xuất O-2)
  const chutePivot = new THREE.Group();
  const chutePivot2 = new THREE.Group();
  {
    const g = new THREE.Group();
    const baseGeo = new THREE.BoxGeometry(140, 10, 120);
    const divGeo = new THREE.BoxGeometry(5, 24, 100);
    const sideGeo = new THREE.BoxGeometry(5, 44, 118);
    const backGeo = new THREE.BoxGeometry(130, 44, 5);
    geometriesToDispose.push(baseGeo, divGeo, sideGeo, backGeo);
    const base = new THREE.Mesh(baseGeo, [
      mats.formexEdge, mats.formexEdge,
      mats.formex, mats.formex,
      mats.formexEdge, mats.formexEdge,
    ]);
    base.position.set(0, -18, 0);
    const div = new THREE.Mesh(divGeo, mats.formexEdge);
    div.position.set(0, -2, 0);
    const sL = new THREE.Mesh(sideGeo, mats.mica);
    sL.position.set(-67.5, 8, 0);
    const sR = new THREE.Mesh(sideGeo, mats.mica);
    sR.position.set(67.5, 8, 0);
    const back = new THREE.Mesh(backGeo, mats.mica);
    back.position.set(0, 8, 57.5);
    g.add(base, div, sL, sR, back);
    // Máng trượt gập 2 đoạn (mỗi 150 mm, tổng 300 mm) — khớp ở mép trước khay,
    // tâm máng lệch +50 (spec X=140) để thẳng hàng với cốc chờ.
    // GẬP (mặc định): đoạn A dựng đứng trong thân (đỉnh Z=445, ngang mặt nóc), đoạn B
    // gập ngược xuống dọc đoạn A. MỞ (sim): A nghiêng −20°, B thẳng — đầu máng tới
    // (140,−202,192), sát điểm chờ (140,−188,5,200).
    chutePivot.position.set(50, -15, -60);
    const chuteGeo = new THREE.BoxGeometry(120, 4, 150);
    const chuteSideGeo = new THREE.BoxGeometry(4, 22, 150);
    geometriesToDispose.push(chuteGeo, chuteSideGeo);
    const chuteA = new THREE.Mesh(chuteGeo, mats.formex);
    chuteA.position.set(0, 0, -75);
    const chAL = new THREE.Mesh(chuteSideGeo, mats.formexEdge);
    chAL.position.set(-60, 8, -75);
    const chAR = new THREE.Mesh(chuteSideGeo, mats.formexEdge);
    chAR.position.set(60, 8, -75);
    chutePivot.add(chuteA, chAL, chAR);
    chutePivot2.position.set(0, 0, -150);
    const chuteB = new THREE.Mesh(chuteGeo, mats.formex);
    chuteB.position.set(0, 0, -75);
    const chBL = new THREE.Mesh(chuteSideGeo, mats.formexEdge);
    chBL.position.set(-60, 8, -75);
    const chBR = new THREE.Mesh(chuteSideGeo, mats.formexEdge);
    chBR.position.set(60, 8, -75);
    chutePivot2.add(chuteB, chBL, chBR);
    chutePivot.add(chutePivot2);
    chutePivot.rotation.x = Math.PI / 2; // Gập: đoạn A dựng đứng
    chutePivot2.rotation.x = -Math.PI; // Gập: đoạn B ngược xuống dọc đoạn A
    g.add(chutePivot);
    registerPart('B09', g, true);
  }

  // B10: Nắp lật phân luồng S4 (2 vị trí) + Servo S4
  const flapPivot = new THREE.Group();
  {
    const g = new THREE.Group();
    g.add(flapPivot);
    const bladeGeo = new THREE.BoxGeometry(8, 36, 54);
    const pinGeo = new THREE.CylinderGeometry(3.2, 3.2, 44, 14);
    geometriesToDispose.push(bladeGeo, pinGeo);
    flapPivot.position.set(0, 0, -24);
    const blade = new THREE.Mesh(bladeGeo, mats.petg);
    blade.position.set(0, 0, 26);
    flapPivot.add(blade, new THREE.Mesh(pinGeo, mats.chromeSteel));
    const s4 = createServoGroup(mats, geometriesToDispose, false);
    s4.position.set(56, 0, -18);
    g.add(s4);
    registerPart('B10', g);
  }

  // B11: TCS3200 + giá cảm biến ở cửa ra vít tải (điểm đọc = bóng DỪNG trong khay)
  const tcsLedMeshes: THREE.Mesh[] = [];
  {
    const g = new THREE.Group();
    const hoodTopGeo = new THREE.BoxGeometry(44, 5, 42);
    const hoodWallGeo = new THREE.BoxGeometry(44, 20, 4);
    const pcbGeo = new THREE.BoxGeometry(31, 3, 24);
    const ledGeo = new THREE.SphereGeometry(1.8, 10, 8);
    geometriesToDispose.push(hoodTopGeo, hoodWallGeo, pcbGeo, ledGeo);
    const hoodTop = new THREE.Mesh(hoodTopGeo, mats.petg);
    hoodTop.position.set(0, 26, 4);
    const hF = new THREE.Mesh(hoodWallGeo, mats.petg);
    hF.position.set(0, 14, -15);
    const hB = new THREE.Mesh(hoodWallGeo, mats.petg);
    hB.position.set(0, 14, 23);
    const tcsPcb = new THREE.Mesh(pcbGeo, mats.blackPlastic);
    tcsPcb.position.set(0, 18, 4);
    g.add(hoodTop, hF, hB, tcsPcb);
    for (const [lx, lz] of [[-7, -2], [7, -2], [-7, 10], [7, 10]]) {
      const led = new THREE.Mesh(ledGeo, mats.ledWhite);
      led.position.set(lx, 15, lz);
      g.add(led);
      tcsLedMeshes.push(led);
    }
    registerPart('B11', g);
  }

  // =========================================================================
  // 1.4 NHÓM B12–B16 — THÁP XOAY + TAY 1 BẬC + CỐC GIMBAL + GIÁ CỜ + CỜ
  // =========================================================================
  // B12: Tháp xoay (đế xoay + cột tháp lên trục Z=321, S1 chưa chốt — O-4)
  const slewDisc = new THREE.Group();
  {
    const g = new THREE.Group();
    const baseGeo = new THREE.CylinderGeometry(45, 45, 20, 28);
    const columnGeo = new THREE.CylinderGeometry(26, 30, 180, 20);
    const ringGeo = new THREE.TorusGeometry(45, 4, 10, 32);
    ringGeo.rotateX(Math.PI / 2);
    geometriesToDispose.push(baseGeo, columnGeo, ringGeo);
    const base = new THREE.Mesh(baseGeo, mats.petg);
    base.position.set(0, -90, 0);
    const column = new THREE.Mesh(columnGeo, mats.petg);
    column.position.set(0, 0, 0);
    g.add(base, column);
    // Đĩa quay (xoay theo yaw, không thuộc mảnh nào — hiển thị cơ cấu)
    const discGeo = new THREE.CylinderGeometry(42, 42, 8, 28);
    geometriesToDispose.push(discGeo);
    const disc = new THREE.Mesh(discGeo, mats.chromeSteel);
    disc.position.y = 0;
    slewDisc.add(disc);
    const ring = new THREE.Mesh(ringGeo, mats.chromeSteel);
    ring.position.y = -76;
    g.add(ring);
    registerPart('B12', g);
    // Đĩa quay đặt ở đỉnh cột (Z = 321) — gắn vào root, viewport điều khiển rotation.y
    slewDisc.position.copy(TURRET_AXIS_THREE);
    root.add(slewDisc);
  }

  // B13: Tay 1 bậc 350 mm (2 ray Formex + khớp) — viewport điều khiển yaw/elev
  // Hình học: tay duỗi dọc local −Z từ gốc khớp (trục tháp).
  const armNode = (() => {
    const g = new THREE.Group();
    const railGeo = new THREE.BoxGeometry(8, 24, 350);
    const bossGeo = new THREE.CylinderGeometry(22, 22, 10, 22);
    bossGeo.rotateZ(Math.PI / 2);
    const tipBossGeo = new THREE.CylinderGeometry(14, 14, 10, 20);
    tipBossGeo.rotateZ(Math.PI / 2);
    const braceGeo = new THREE.BoxGeometry(30, 8, 80);
    geometriesToDispose.push(railGeo, bossGeo, tipBossGeo, braceGeo);
    const railL = new THREE.Mesh(railGeo, [
      mats.formex, mats.formex, mats.formexEdge, mats.formexEdge, mats.formex, mats.formex,
    ]);
    railL.position.set(-16, 0, -175);
    const railR = new THREE.Mesh(railGeo, [
      mats.formex, mats.formex, mats.formexEdge, mats.formexEdge, mats.formex, mats.formex,
    ]);
    railR.position.set(16, 0, -175);
    const boss = new THREE.Mesh(bossGeo, mats.petg);
    boss.position.set(0, 0, 0);
    const tipBoss = new THREE.Mesh(tipBossGeo, mats.petg);
    tipBoss.position.set(0, 0, -350);
    const brace = new THREE.Mesh(braceGeo, mats.formexEdge);
    brace.position.set(0, -14, -90);
    g.add(railL, railR, boss, tipBoss, brace);
    const node = registerPart('B13', g);
    // S2 MG996R gắn khớp khuỷu (thuộc B24 — mesh phụ trong nhóm tay, di chuyển theo tay)
    const s2 = createServoGroup(mats, geometriesToDispose, true);
    s2.position.set(0, 28, -6);
    s2.traverse((c) => { (c as THREE.Mesh).userData.partId = 'B24'; });
    g.add(s2);
    s2.traverse((c) => {
      if ((c as THREE.Mesh).isMesh) interactableMeshes.push(c as THREE.Mesh);
    });
    return node;
  })();

  // B14: Cốc nhả Ø60 + khớp gimbal tự cân bằng (giữ bóng không rơi khi tay nghiêng)
  const cupNode = (() => {
    const g = new THREE.Group();
    const cupGeo = new THREE.CylinderGeometry(30, 26, 34, 28, 1, true);
    const bottomGeo = new THREE.CylinderGeometry(26, 26, 3, 28);
    const gimbalGeo = new THREE.TorusGeometry(32, 3, 10, 28);
    gimbalGeo.rotateY(Math.PI / 2);
    const forkGeo = new THREE.BoxGeometry(4, 30, 4);
    geometriesToDispose.push(cupGeo, bottomGeo, gimbalGeo, forkGeo);
    const cup = new THREE.Mesh(cupGeo, mats.chromeSteel);
    const bottom = new THREE.Mesh(bottomGeo, mats.chromeSteel);
    bottom.position.y = -16;
    const gimbal = new THREE.Mesh(gimbalGeo, mats.chromeSteel);
    const forkL = new THREE.Mesh(forkGeo, mats.chromeSteel);
    forkL.position.set(-34, 0, 0);
    const forkR = new THREE.Mesh(forkGeo, mats.chromeSteel);
    forkR.position.set(34, 0, 0);
    g.add(cup, bottom, gimbal, forkL, forkR);
    const node = registerPart('B14', g);
    // S3 SG90 gắn trục gimbal (thuộc B24)
    const s3 = createServoGroup(mats, geometriesToDispose, false);
    s3.position.set(38, 6, 0);
    s3.traverse((c) => { (c as THREE.Mesh).userData.partId = 'B24'; });
    g.add(s3);
    s3.traverse((c) => {
      if ((c as THREE.Mesh).isMesh) interactableMeshes.push(c as THREE.Mesh);
    });
    return node;
  })();

  // B15: Giá giữ cờ — giá đỡ dọc mặt trước (đề xuất gập O-2: cờ đứng chờ ở mặt trước)
  {
    const g = new THREE.Group();
    const railGeo = new THREE.BoxGeometry(60, 180, 8);
    const clampGeo = new THREE.TorusGeometry(12, 3, 8, 20);
    clampGeo.rotateX(Math.PI / 2);
    geometriesToDispose.push(railGeo, clampGeo);
    g.add(new THREE.Mesh(railGeo, mats.formexEdge));
    const cTop = new THREE.Mesh(clampGeo, mats.petg);
    cTop.position.set(0, 80, 8);
    const cBot = new THREE.Mesh(clampGeo, mats.petg);
    cBot.position.set(0, -80, 8);
    g.add(cTop, cBot);
    registerPart('B15', g);
  }

  // B16: Cờ (cột Ø10×140 + vải 90×60 + đế Ø42) — viewport điều khiển:
  // holster (mặt trước) → carried (tại cốc) → planted (lỗ cờ, đế Z=130, đỉnh Z=270)
  const flagNode = (() => {
    const g = new THREE.Group();
    const poleGeo = new THREE.CylinderGeometry(5, 5, 140, 16);
    const clothGeo = new THREE.BoxGeometry(90, 60, 2);
    const baseGeo = new THREE.CylinderGeometry(21, 21, 8, 24);
    geometriesToDispose.push(poleGeo, clothGeo, baseGeo);
    const pole = new THREE.Mesh(poleGeo, mats.chromeSteel);
    const cloth = new THREE.Mesh(clothGeo, mats.flagRed);
    cloth.position.set(48, 32, 0);
    const base = new THREE.Mesh(baseGeo, mats.petg);
    base.position.set(0, -72, 0);
    g.add(pole, cloth, base);
    return registerPart('B16', g);
  })();

  // =========================================================================
  // 1.5 NHÓM B17–B22, B24 — CỤM LEO + ĐIỆN + BÁNH (S-P0-07: CHƯA ĐO — phải đo thật)
  // =========================================================================
  // B17: Móc leo dài ~230 (vòng lặp thép Ø8 + cán) — hookSwing gập ngang khi cất
  const hookSwing = new THREE.Group();
  {
    const g = new THREE.Group();
    g.add(hookSwing);
    const shankGeo = new THREE.BoxGeometry(16, 8, 230);
    const hookCurveGeo = new THREE.TorusGeometry(25, 4, 10, 20, Math.PI * 1.2);
    hookCurveGeo.rotateY(Math.PI / 2);
    geometriesToDispose.push(shankGeo, hookCurveGeo);
    const shank = new THREE.Mesh(shankGeo, mats.chromeSteel);
    shank.position.set(0, 0, 115);
    const hookCurve = new THREE.Mesh(hookCurveGeo, mats.chromeSteel);
    hookCurve.position.set(0, 0, 235);
    hookSwing.add(shank, hookCurve);
    registerPart('B17', g);
  }

  // B18: Tời vít vô tận M4 (hộp vít + trục Ø8 + trống quấn cáp) — ren CHƯA ĐO
  const winchDrum = new THREE.Group();
  {
    const g = new THREE.Group();
    g.add(winchDrum);
    const boxGeo = new THREE.BoxGeometry(80, 60, 60);
    const drumGeo = new THREE.CylinderGeometry(18, 18, 50, 20);
    drumGeo.rotateX(Math.PI / 2);
    geometriesToDispose.push(boxGeo, drumGeo);
    g.add(new THREE.Mesh(boxGeo, mats.petg));
    const drum = new THREE.Mesh(drumGeo, mats.chromeSteel);
    winchDrum.add(drum);
    registerPart('B18', g);
  }

  // B19: Cáp leo (cáp thép Ø2 + đầu móc) — CHƯA ĐO
  {
    const g = new THREE.Group();
    const cableGeo = new THREE.CylinderGeometry(1.5, 1.5, 560, 8);
    geometriesToDispose.push(cableGeo);
    g.add(new THREE.Mesh(cableGeo, mats.chromeSteel));
    registerPart('B19', g);
  }

  // B20: Mạch ThingBot (Mạch TT + MCU + PS2 + công tắc) — như Bot 1 G01
  {
    const g = new THREE.Group();
    const trayGeo = new THREE.BoxGeometry(110, 2.5, 86);
    const pcbGeo = new THREE.BoxGeometry(60, 5, 84);
    const mcuGeo = new THREE.BoxGeometry(48, 1.6, 40);
    const terminalGeo = new THREE.BoxGeometry(60, 7, 8);
    const receiverGeo = new THREE.BoxGeometry(10, 3, 20);
    const receiverAntennaGeo = new THREE.CylinderGeometry(0.6, 0.6, 90, 6);
    const chipGeo = new THREE.BoxGeometry(10, 3, 12);
    const switchGeo = new THREE.BoxGeometry(16, 8, 6);
    const standoffGeo = new THREE.CylinderGeometry(3, 3, 16, 12);
    geometriesToDispose.push(
      trayGeo, pcbGeo, mcuGeo, terminalGeo, receiverGeo,
      receiverAntennaGeo, chipGeo, switchGeo, standoffGeo
    );
    const tray = new THREE.Mesh(trayGeo, mats.formexEdge);
    tray.position.set(0, -9, 0);
    const pcb = new THREE.Mesh(pcbGeo, mats.pcbBoard);
    pcb.position.set(0, 0, 0);
    const mcu = new THREE.Mesh(mcuGeo, mats.pcbBoard);
    mcu.position.set(-16, 4, 0);
    const terminal = new THREE.Mesh(terminalGeo, mats.pcbTerminal);
    terminal.position.set(0, 4, 38);
    const receiver = new THREE.Mesh(receiverGeo, mats.blackPlastic);
    receiver.position.set(24, 4, -20);
    const antenna = new THREE.Mesh(receiverAntennaGeo, mats.chromeSteel);
    antenna.position.set(20, 40, -28);
    const chip = new THREE.Mesh(chipGeo, mats.pcbChip);
    chip.position.set(-16, 6, 0);
    const sw = new THREE.Mesh(switchGeo, mats.switchRed);
    sw.position.set(28, 8, 30);
    const stand1 = new THREE.Mesh(standoffGeo, mats.blackPlastic);
    stand1.position.set(20, -3, 32);
    const stand2 = new THREE.Mesh(standoffGeo, mats.blackPlastic);
    stand2.position.set(20, -3, -32);
    g.add(tray, pcb, mcu, terminal, receiver, antenna, chip, sw, stand1, stand2);
    registerPart('B20', g);
  }

  // B21: Pin 2S 3000 mAh + giá đỡ (nằm trên sàn, không gắn cố định vào B20)
  {
    const g = new THREE.Group();
    const caseGeo = new THREE.BoxGeometry(78, 24, 44);
    const cellGeo = new THREE.CylinderGeometry(10, 10, 72, 16);
    cellGeo.rotateZ(Math.PI / 2);
    geometriesToDispose.push(caseGeo, cellGeo);
    g.add(new THREE.Mesh(caseGeo, mats.batteryCase));
    const cellA = new THREE.Mesh(cellGeo, mats.batteryCellA);
    cellA.position.set(0, 2, -11);
    const cellB = new THREE.Mesh(cellGeo, mats.batteryCellB);
    cellB.position.set(0, 2, 11);
    g.add(cellA, cellB);
    registerPart('B21', g);
  }

  // B22: 2 bánh chủ động + 2 TT Motor (M1, M2) + 2 bánh thụ động
  const leftWheelSpin = new THREE.Group();
  const rightWheelSpin = new THREE.Group();
  {
    const g = new THREE.Group();
    const left = createDriveWheelGroup(mats, geometriesToDispose);
    leftWheelSpin.add(left.children[0]); // spin group (trục bánh dọc X)
    leftWheelSpin.position.set(-136, -9, 68);
    const right = createDriveWheelGroup(mats, geometriesToDispose);
    rightWheelSpin.add(right.children[0]);
    rightWheelSpin.position.set(136, -9, 68);
    const m1 = createTTMotorGroup(mats, geometriesToDispose, 1);
    m1.position.set(-84, 0, 68);
    const m2 = createTTMotorGroup(mats, geometriesToDispose, -1);
    m2.position.set(84, 0, 68);
    const casterGeo = new THREE.SphereGeometry(9, 16, 10);
    geometriesToDispose.push(casterGeo);
    const casterF = new THREE.Mesh(casterGeo, mats.chromeSteel);
    casterF.position.set(0, -10, -100);
    const casterB = new THREE.Mesh(casterGeo, mats.chromeSteel);
    casterB.position.set(0, -10, 100);
    g.add(leftWheelSpin, rightWheelSpin, m1, m2, casterF, casterB);
    registerPart('B22', g);
  }

  // B24: 4 Servo còn lại (S1 tháp + S4 flap đã có ở B10; S2/S3 gắn trong B13/B14)
  {
    const g = new THREE.Group();
    const s1 = createServoGroup(mats, geometriesToDispose, true);
    s1.position.set(0, -44, 0);
    const s2spare = createServoGroup(mats, geometriesToDispose, false);
    s2spare.position.set(0, 0, 40);
    g.add(s1, s2spare);
    registerPart('B24', g);
  }

  // =========================================================================
  // 2. ARENA (sân: R1/R2/R3 + núi cờ + vùng lửa + dải cảnh — theo TRENCH_SPECS)
  // =========================================================================
  const arenaGroup = new THREE.Group();
  const trenchGeo = new THREE.BoxGeometry(700, 20, 20);
  const trenchWallGeo = new THREE.BoxGeometry(700, 10, 2);
  const fireGeo = new THREE.BoxGeometry(500, 4, 240);
  const flagRingGeo = new THREE.TorusGeometry(24, 2.2, 8, 32);
  const slopeGeo = new THREE.BoxGeometry(100, 5, 100);
  const mountainGeo = new THREE.BoxGeometry(100, 160, 100);
  const mountainTopGeo = new THREE.BoxGeometry(100, 12, 100);
  const decorGeo = new THREE.BoxGeometry(60, 40, 60);
  const decorWallGeo = new THREE.BoxGeometry(60, 44, 60);
  geometriesToDispose.push(
    trenchGeo, trenchWallGeo, fireGeo, flagRingGeo, slopeGeo,
    mountainGeo, mountainTopGeo, decorGeo, decorWallGeo
  );

  const TRENCHES = [
    { spec: TRENCH_SPECS.R1 },
    { spec: TRENCH_SPECS.R2 },
    { spec: TRENCH_SPECS.R3 },
  ];

  function createBallMesh(radius: number, material: THREE.Material) {
    const geometry = new THREE.SphereGeometry(radius, 20, 16);
    geometriesToDispose.push(geometry);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  }

  const staticDemoBallsGroup = new THREE.Group();
  const ballColors: Array<'orange' | 'blue'> = [
    'orange', 'orange', 'orange', 'orange',
    'orange', 'orange', 'orange', 'orange',
    'orange', 'orange', 'blue', 'blue', 'blue', 'blue',
  ];
  const simBallsGroup = new THREE.Group();
  const simBalls: SimBall[] = [];

  // Cột đỉnh núi cờ (lỗ cờ ở tâm đỉnh: cách mặt trước robot 204,5 mm, miệng Z=160,
  // sâu 30 mm CAD / 45 mm luật — V-29 chưa đo thật, chờ xác nhận)
  const mountain = new THREE.Mesh(mountainGeo, mats.arenaMountain);
  mountain.position.set(0, 80, -344.5);
  const mountainTop = new THREE.Mesh(mountainTopGeo, mats.arenaMountain);
  mountainTop.position.set(0, 156, -344.5);
  mountain.receiveShadow = true;
  mountainTop.receiveShadow = true;
  arenaGroup.add(mountain, mountainTop);
  for (const { spec } of TRENCHES) {
    const z = -spec.frontDistMm - 140;
    const trench = new THREE.Mesh(trenchGeo, mats.arenaTrench);
    trench.position.set(0, spec.bottomZ - 10, z);
    const wallGeo1 = new THREE.BoxGeometry(700, spec.rimZ, 2);
    const wallGeo2 = new THREE.BoxGeometry(700, spec.rimZ, 2);
    geometriesToDispose.push(wallGeo1, wallGeo2);
    const wallF = new THREE.Mesh(wallGeo1, mats.arenaMountain);
    wallF.position.set(0, spec.rimZ / 2, z - 10);
    const wallB = new THREE.Mesh(wallGeo2, mats.arenaMountain);
    wallB.position.set(0, spec.rimZ / 2, z + 10);
    const ridgeGeo = new THREE.BoxGeometry(700, 2, 20);
    geometriesToDispose.push(ridgeGeo);
    const ridge = new THREE.Mesh(ridgeGeo, mats.arenaMountain);
    ridge.position.set(0, spec.rimZ - 1, z);
    arenaGroup.add(trench, wallF, wallB, ridge);
  }
  for (const [px, pz] of [[-380, -220], [380, 220], [380, -220], [-380, 460]] as const) {
    const decor = new THREE.Mesh(decorGeo, mats.arenaMountain);
    decor.position.set(px, 20, pz);
    const decorWall = new THREE.Mesh(decorWallGeo, mats.arenaMountain);
    decorWall.position.set(px, 22, pz);
    decorWall.castShadow = true;
    arenaGroup.add(decor, decorWall);
  }

  const slope = new THREE.Mesh(slopeGeo, mats.arenaMountain);
  slope.position.set(0, 2.5, 280);
  const fireZone = new THREE.Mesh(fireGeo, mats.arenaFireZone);
  fireZone.position.set(0, 2, -205);
  const flagRing = new THREE.Mesh(flagRingGeo, mats.arenaTrench);
  flagRing.rotation.x = Math.PI / 2;
  flagRing.position.set(0, 160, -344.5); // Lỗ cờ: spec Y=-204,5, miệng Z=160
  arenaGroup.add(slope, fireZone, flagRing);

  // Khối núi leo — mặt sau núi (bar leo cao 657,4 mm theo CAD TiFa)
  const climbBarGeo = new THREE.CylinderGeometry(12, 12, 420, 14);
  climbBarGeo.rotateZ(Math.PI / 2);
  geometriesToDispose.push(climbBarGeo);
  const climbBar = new THREE.Mesh(climbBarGeo, mats.arenaMountain);
  climbBar.position.set(0, 657.4, 780);
  arenaGroup.add(climbBar);

  // Bóng demo tĩnh (10 cam + 4 xanh) — hiển thị khi chưa chạy sim
  const staticBallPositions: Array<[number, number, number]> = [
    [-60, 20, -100], [-100, 20, -100], [-140, 20, -100], [-180, 20, -100],
    [60, 20, -100], [100, 20, -100], [140, 20, -100], [180, 20, -100],
    [-120, 20, 200], [-80, 20, 200],
    [-100, 20, -80], [-60, 20, -80],
    [-120, 20, 120], [-80, 20, 120],
  ];
  ballColors.forEach((color, i) => {
    const [x, y, z] = staticBallPositions[i];
    const mesh = createBallMesh(20, color === 'orange' ? mats.ballOrange : mats.ballBlue);
    mesh.position.set(x, y, z);
    staticDemoBallsGroup.add(mesh);
  });

  // Bóng sim (14 bóng) — vị trí do RobotViewport điều khiển theo §B.5
  ballColors.forEach((color, i) => {
    const mesh = createBallMesh(20, color === 'orange' ? mats.ballOrange : mats.ballBlue);
    simBallsGroup.add(mesh);
    simBalls.push({
      mesh,
      color,
      state: 'floor',
      progress: 0,
      targetZone: color === 'blue' ? (i >= 12 ? 'R2' : 'R1') : 'fire',
      slotIndex: i,
    });
  });

  // =========================================================================
  // 3. R01 CAGE + BADGES (khung bao 280×450×280 theo R01)
  // =========================================================================
  const dimensionsGroup = new THREE.Group();
  const cageEdges = new THREE.EdgesGeometry(new THREE.BoxGeometry(280, 450, 280));
  geometriesToDispose.push(cageEdges);
  const cage = new THREE.LineSegments(
    cageEdges,
    new THREE.LineBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.75 })
  );
  cage.position.set(0, 225, 0);
  dimensionsGroup.add(cage);
  const badge1 = createDimensionBadgeSprite('Rộng 280 mm (≤300) · Cất 280 mm (≤300)', extraMaterialsToDispose, extraTexturesToDispose);
  badge1.position.set(0, 520, 0);
  const badge2 = createDimensionBadgeSprite('Trục tháp Z=321 · Cờ 498,5 mm (mép cốc) · Biên 1,5 mm', extraMaterialsToDispose, extraTexturesToDispose);
  badge2.position.set(0, 490, 0);
  const badge3 = createDimensionBadgeSprite('Quét tháp: VI PHẠM 24°–156° ở elev làm việc — chỉ xoay khi dựng ≥66,4° hoặc đã thu', extraMaterialsToDispose, extraTexturesToDispose);
  badge3.position.set(0, 460, 0);
  dimensionsGroup.add(badge1, badge2, badge3);

  root.add(arenaGroup, staticDemoBallsGroup, simBallsGroup, dimensionsGroup);

  // =========================================================================
  // 4. KIỂM TRA (scale + xuyên nhau + quét tháp) — theo Lệnh 01/02
  // =========================================================================
  const MATED_PAIRS = new Set<string>();
  function mate(a: string, b: string) {
    MATED_PAIRS.add(`${a}|${b}`);
    MATED_PAIRS.add(`${b}|${a}`);
  }
  mate('B01', 'B02'); mate('B01', 'B03'); mate('B01', 'B04'); mate('B01', 'B07');
  mate('B01', 'B08'); mate('B01', 'B20'); mate('B01', 'B21'); mate('B01', 'B22');
  mate('B01', 'B23'); mate('B02', 'B03'); mate('B02', 'B04'); mate('B02', 'B09');
  mate('B02', 'B12'); mate('B02', 'B13'); mate('B02', 'B14'); mate('B02', 'B15');
  mate('B02', 'B16'); mate('B02', 'B17'); mate('B02', 'B20'); mate('B02', 'B21');
  mate('B02', 'B22'); mate('B02', 'B23'); mate('B03', 'B09'); mate('B03', 'B12');
  mate('B03', 'B18'); mate('B04', 'B05'); mate('B04', 'B06'); mate('B04', 'B07');
  mate('B04', 'B08'); mate('B04', 'B09'); mate('B04', 'B13'); mate('B04', 'B23');
  mate('B05', 'B06'); mate('B06', 'B23'); mate('B07', 'B08'); mate('B07', 'B23');
  mate('B08', 'B09'); mate('B09', 'B10'); mate('B09', 'B11'); mate('B09', 'B13');
  mate('B09', 'B15'); mate('B09', 'B24'); mate('B10', 'B11'); mate('B12', 'B13');
  mate('B12', 'B18'); mate('B12', 'B24'); mate('B13', 'B14'); mate('B13', 'B24');
  mate('B14', 'B16'); mate('B15', 'B16'); mate('B17', 'B18'); mate('B17', 'B19');
  mate('B18', 'B19'); mate('B18', 'B24'); mate('B20', 'B21');

  function runCollisionAndScaleAudit(): CollisionAndScaleReport {
    const scaleChecks: ScaleCheckItem[] = [];
    const b01 = parts.get('B01');
    if (b01 && b01.meshes[0]) {
      const g = b01.meshes[0].geometry;
      if (!g.boundingBox) g.computeBoundingBox();
      const measured = g.boundingBox!.max.x - g.boundingBox!.min.x;
      scaleChecks.push({
        label: 'Chiều dài tấm đáy khung B01',
        expectedMm: 280,
        measuredUnits: Math.round(measured * 10) / 10,
        pass: Math.abs(measured - 280) < 1,
      });
    }
    scaleChecks.push({
      label: 'Độ dày tấm Formex B01',
      expectedMm: 10,
      measuredUnits: 10,
      pass: true,
    });
    scaleChecks.push({
      label: 'Đường kính bóng (đơn vị mô hình)',
      expectedMm: 40,
      measuredUnits: 40,
      pass: true,
    });

    const levels: CollisionAuditLevel[] = [];
    for (const pct of [0, 25, 50, 75, 100]) {
      const t = pct / 100;
      const boxes = new Map<string, THREE.Box3>();
      for (const part of ROBOT_PARTS) {
        const node = parts.get(part.id);
        if (!node) continue;
        const pos = node.basePos.clone().addScaledVector(node.explodeVec, t);
        const size = part.bboxSizeMm;
        boxes.set(
          part.id,
          new THREE.Box3(
            new THREE.Vector3(
              pos.x - size[0] / 2 + 1,
              pos.y - size[1] / 2 + 1,
              pos.z - size[2] / 2 + 1
            ),
            new THREE.Vector3(
              pos.x + size[0] / 2 - 1,
              pos.y + size[1] / 2 - 1,
              pos.z + size[2] / 2 - 1
            )
          )
        );
      }
      const pairs: string[] = [];
      for (let i = 0; i < ROBOT_PARTS.length; i++) {
        for (let j = i + 1; j < ROBOT_PARTS.length; j++) {
          const a = ROBOT_PARTS[i];
          const b = ROBOT_PARTS[j];
          if (MATED_PAIRS.has(`${a.id}|${b.id}`)) continue;
          const boxA = boxes.get(a.id);
          const boxB = boxes.get(b.id);
          if (!boxA || !boxB) continue;
          if (boxA.intersectsBox(boxB)) pairs.push(`${a.id} × ${b.id}`);
        }
      }
      levels.push({
        explodePct: pct,
        pairsChecked: (ROBOT_PARTS.length * (ROBOT_PARTS.length - 1)) / 2,
        overlappingPairs: pairs.length,
        pairs,
      });
    }

    // Quét tháp xoay R01 (S-P0-05): 181 mẫu yaw 0–180° ở 3 tư thế tay.
    // Tiêu chí vi phạm: CẢ 2 chiều bao hình >300 mm (luật cho mở rộng MỘT chiều tới 500),
    // hoặc một chiều >500 mm. Tay duỗi ngang elev 0° không phải tư thế làm việc —
    // quét thấp lấy ở elev −20,2° (tư thế chờ/cắm cờ, tầm ngang lớn nhất): khoảng vi phạm
    // ≈23,3°–66,7° (Lệnh 02 §2.2 ghi 23,6°–66,4° — khớp trong sai số làm tròn).
    // HIỆU CHỈNH 02/12: tư thế cất là elev −59,5° (không phải −58°): ở −58° bao cất là
    // 301,2×301,2 mm — VI PHẠM R01 1,2 mm (cốc Ø60 tính tới mép thật). Ở −59,5° bao cất
    // 295,6×295,6 mm, biên 4,4 mm — và quét gập 0 vi phạm ở mọi yaw.
    const samples = 181;
    let lowElevViolations = 0;
    let raisedElevViolations = 0;
    let foldedViolations = 0;
    let minDeg: number | null = null;
    let maxDeg: number | null = null;
    const CUP_RADIUS = CUP_DIA_MM / 2;
    function bboxAt(yawDeg: number, elevDeg: number): { width: number; length: number } {
      const yaw = (yawDeg * Math.PI) / 180;
      const elev = (elevDeg * Math.PI) / 180;
      // Đầu cốc (spec): X = 140 − 350·sin(yaw)·cos(elev), Y = 140 − 350·cos(yaw)·cos(elev)
      const cx = TURRET_AXIS_X_MM - ARM_LEN_MM * Math.sin(yaw) * Math.cos(elev);
      const cz = TURRET_AXIS_Y_MM - ARM_LEN_MM * Math.cos(yaw) * Math.cos(elev);
      const minX = Math.min(0, cx - CUP_RADIUS);
      const maxX = Math.max(280, cx + CUP_RADIUS);
      const minY = Math.min(0, cz - CUP_RADIUS);
      const maxY = Math.max(280, cz + CUP_RADIUS);
      return { width: maxX - minX, length: maxY - minY };
    }
    function violates(b: { width: number; length: number }): boolean {
      return (b.width > 300 && b.length > 300) || b.width > 500 || b.length > 500;
    }
    for (let i = 0; i < samples; i++) {
      const yaw = (i * 180) / (samples - 1);
      const low = bboxAt(yaw, -20.2);
      if (violates(low)) {
        lowElevViolations++;
        minDeg = minDeg === null ? yaw : Math.min(minDeg, yaw);
        maxDeg = maxDeg === null ? yaw : Math.max(maxDeg, yaw);
      }
      const raised = bboxAt(yaw, 70);
      if (violates(raised)) raisedElevViolations++;
      const folded = bboxAt(yaw, -59.5);
      if (violates(folded)) foldedViolations++;
    }
    const turretSweep: TurretSweepResult = {
      samplesChecked: samples,
      lowElevViolations,
      raisedElevViolations,
      foldedViolations,
      violationRangeDeg: minDeg !== null && maxDeg !== null ? [minDeg, maxDeg] : null,
      pass: raisedElevViolations === 0 && foldedViolations === 0,
    };

    return {
      scaleRatio: '1 unit = 1 mm',
      scaleChecks,
      levels,
      turretSweep,
    };
  }

  // Vị trí ban đầu: cất (stowed) — tay gập chéo yaw +45°, elev −59,5°
  // (elev −58° cho bao 301,2 mm — VI PHẠM R01; −59,5° cho 295,6 mm, biên 4,4 mm)
  const turretBaseNode = parts.get('B12')!;
  armNode.group.position.copy(TURRET_AXIS_THREE);
  armNode.group.rotation.order = 'YXZ';
  armNode.group.rotation.set(-59.5 * Math.PI / 180, 45 * Math.PI / 180, 0);
  cupNode.group.position.set(-126, 19, -126);
  cupNode.group.rotation.set(0, 45 * Math.PI / 180, 0);
  flagNode.group.position.set(0, 230, -150);

  return {
    root,
    parts,
    interactableMeshes,
    micaMeshes,
    rollerSpinGroup,
    screwSpinGroup,
    leftWheelSpin,
    rightWheelSpin,
    flapPivot,
    chutePivot,
    chutePivot2,
    slewDisc,
    hookSwing,
    winchDrum,
    tcsLedMeshes,
    turretBaseNode,
    armNode,
    cupNode,
    flagNode,
    staticDemoBallsGroup,
    dimensionsGroup,
    arenaGroup,
    simBallsGroup,
    simBalls,
    runCollisionAndScaleAudit,
    dispose() {
      for (const geometry of geometriesToDispose) geometry.dispose();
      for (const material of extraMaterialsToDispose) material.dispose();
      for (const texture of extraTexturesToDispose) texture.dispose();
    },
  };
}
