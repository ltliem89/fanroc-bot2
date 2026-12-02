import * as THREE from 'three';
import {
  ARM_L1_MM,
  ARM_L2_MM,
  PARTS_BY_ID,
  ROBOT_PARTS,
  SHOULDER_S_MM,
  SHOULDER_Z_MM,
  TRENCH_SPECS,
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

export interface ElbowSweepResult {
  samplesChecked: number;
  collisions: number;
  minClearanceMm: number;
  pass: boolean;
}

export interface CollisionAndScaleReport {
  scaleRatio: string;
  scaleChecks: ScaleCheckItem[];
  levels: CollisionAuditLevel[];
  elbowSweep: ElbowSweepResult;
}

export interface SimBall {
  mesh: THREE.Mesh;
  color: 'orange' | 'blue';
  state: 'floor' | 'intake' | 'belt' | 'reading' | 'staging' | 'carried' | 'scored';
  progress: number;
  targetZone: 'fire' | 'R1' | 'R2' | 'R3';
  slotIndex: number;
}

export interface RobotAssemblyHandle {
  root: THREE.Group;
  parts: Map<string, PartNode>;
  interactableMeshes: THREE.Mesh[];
  micaMeshes: THREE.Mesh[];
  // Live actuated mechanism handles
  rollerSpinGroup: THREE.Group;
  leftWheelSpin: THREE.Group;
  rightWheelSpin: THREE.Group;
  beltCleats: { mesh: THREE.Mesh; phase: number }[];
  readingGatePivot: THREE.Group;
  diverterPivot: THREE.Group;
  tcsLedMeshes: THREE.Mesh[];
  // Articulated 2-DOF arm nodes (E01, E02, E03, F01)
  armUpperNode: PartNode;
  armForearmNode: PartNode;
  armGripperNode: PartNode;
  gripperLeftFinger: THREE.Group;
  gripperRightFinger: THREE.Group;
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

/** Conveyor centerline point along the 35° dual-flight coupled M4 belt (420 mm total, Z40 -> Z280) */
export function sampleBeltPositionLocal(t: number, out: THREE.Vector3): THREE.Vector3 {
  // Local coordinates relative to C01/C02 center (140, 148, 160) in mm (Three.js: x, y=Z, z=Y)
  let sy: number;
  let sz: number;
  if (t <= 0.58) {
    const u = t / 0.58;
    sy = 42 + u * 200;
    sz = 46 + u * 140; // atan(140/200) = 35.0°
  } else if (t <= 0.66) {
    const u = (t - 0.58) / 0.08;
    const angle = -Math.PI / 2 + u * Math.PI;
    sy = 242 + Math.cos(angle) * 14;
    sz = 186 + (1 + Math.sin(angle)) * 10;
  } else {
    const u = (t - 0.66) / 0.34;
    sy = 242 - u * 134;
    sz = 196 + u * 84;
  }
  out.set(0, sz - 160, sy - 148);
  return out;
}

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
  // 1.1 NHÓM A — KHUNG THÂN (A01, A02, A03, A04)
  // =========================================================================
  // A01: Tấm đáy khung 280×280×10 Formex
  {
    const g = new THREE.Group();
    const hw = 140;
    const hl = 140;
    const r = 6;
    const shape = new THREE.Shape();
    shape.moveTo(-hw + r, -hl);
    shape.lineTo(-60, -hl);
    shape.lineTo(-60, -96);
    shape.lineTo(60, -96);
    shape.lineTo(60, -hl);
    shape.lineTo(hw - r, -hl);
    shape.quadraticCurveTo(hw, -hl, hw, -hl + r);
    shape.lineTo(hw, 33);
    shape.lineTo(64, 33);
    shape.lineTo(64, 103);
    shape.lineTo(hw, 103);
    shape.lineTo(hw, hl - r);
    shape.quadraticCurveTo(hw, hl, hw - r, hl);
    shape.lineTo(-hw + r, hl);
    shape.quadraticCurveTo(-hw, hl, -hw, hl - r);
    shape.lineTo(-hw, 103);
    shape.lineTo(-64, 103);
    shape.lineTo(-64, 33);
    shape.lineTo(-hw, 33);
    shape.lineTo(-hw, -hl + r);
    shape.quadraticCurveTo(-hw, -hl, -hw + r, -hl);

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
    registerPart('A01', g);
  }

  // A02: Tấm nắp trên khung 280×280×10 Formex (khoét băng 124×160 + lỗ vai s=58 mm)
  {
    const g = new THREE.Group();
    const shape = roundedRectShape(280, 280, 6);
    addRectHole(shape, 0, 24, 124, 160, 4); // Conveyor pass-through slot (120 + 2mm/side)
    for (const [hx, hy] of [
      [-126, -126], [126, -126], [-126, 126], [126, 126],
      [-68, -94], [-68, -70], [68, -94], [68, -70], // E04 shoulder mount at s=58mm (Y_three = -82)
    ]) {
      addCircularHole(shape, hx, hy, 1.8);
    }
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 10, bevelEnabled: false });
    geo.translate(0, 0, -5);
    geo.rotateX(Math.PI / 2);
    geometriesToDispose.push(geo);
    g.add(new THREE.Mesh(geo, [mats.formex, mats.formexEdge]));
    registerPart('A02', g);
  }

  // A03: Tấm hông trái + phải (×2 đối xứng Formex 10 mm)
  {
    const g = new THREE.Group();
    const shape = roundedRectShape(276, 208, 6);
    addRectHole(shape, 20, 15, 120, 95, 6); // Service & weight-saving window
    addCircularHole(shape, 68, -78, 4.2);
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 10, bevelEnabled: false });
    geo.translate(0, 0, -5);
    geo.rotateY(-Math.PI / 2);
    geometriesToDispose.push(geo);

    const wallL = new THREE.Mesh(geo, [mats.formex, mats.formexEdge]);
    wallL.position.set(-97, 0, 0); // X=43
    const wallR = new THREE.Mesh(geo, [mats.formex, mats.formexEdge]);
    wallR.position.set(97, 0, 0); // X=237
    g.add(wallL, wallR);
    registerPart('A03', g);
  }

  // A04: 4 thanh giằng góc đứng PETG
  {
    const g = new THREE.Group();
    const postGeo = new THREE.BoxGeometry(16, 208, 16);
    geometriesToDispose.push(postGeo);
    for (const [px, pz] of [
      [-126, -126],
      [126, -126],
      [-126, 126],
      [126, 126],
    ]) {
      const p = new THREE.Mesh(postGeo, mats.petg);
      p.position.set(px, 0, pz);
      g.add(p);
    }
    registerPart('A04', g);
  }

  // =========================================================================
  // 1.2 NHÓM B — CON LĂN HÚT TRƯỚC (B01, B02)
  // =========================================================================
  const rollerSpinGroup = new THREE.Group();
  {
    const g = new THREE.Group();
    g.add(rollerSpinGroup);
    const coreGeo = new THREE.CylinderGeometry(22, 22, 114, 24);
    coreGeo.rotateZ(Math.PI / 2);
    const rubberGeo = new THREE.CylinderGeometry(26, 26, 108, 28);
    rubberGeo.rotateZ(Math.PI / 2);
    const finGeo = new THREE.BoxGeometry(106, 60, 4);
    geometriesToDispose.push(coreGeo, rubberGeo, finGeo);

    rollerSpinGroup.add(
      new THREE.Mesh(coreGeo, mats.petg),
      new THREE.Mesh(rubberGeo, mats.foamDark)
    );
    for (let i = 0; i < 3; i++) {
      const fin = new THREE.Mesh(finGeo, mats.foamDark);
      fin.rotation.x = (i * Math.PI) / 3;
      rollerSpinGroup.add(fin);
    }

    // TT Motor M3 driving B01 on left side
    const m3 = createTTMotorGroup(mats, geometriesToDispose, 1);
    m3.position.set(-76, 12, 18);
    g.add(m3);
    registerPart('B01', g);
  }

  // B02: Trục con lăn + 2 giá đỡ chữ L
  {
    const g = new THREE.Group();
    const shaftGeo = new THREE.CylinderGeometry(4, 4, 152, 14);
    shaftGeo.rotateZ(Math.PI / 2);
    const bracketGeo = new THREE.BoxGeometry(10, 44, 34);
    geometriesToDispose.push(shaftGeo, bracketGeo);
    g.add(new THREE.Mesh(shaftGeo, mats.chromeSteel));
    const bracketMats = [
      mats.formex, mats.formex,
      mats.formexEdge, mats.formexEdge,
      mats.formexEdge, mats.formexEdge,
    ];
    const bL = new THREE.Mesh(bracketGeo, bracketMats);
    bL.position.set(-66, -4, 4);
    const bR = new THREE.Mesh(bracketGeo, bracketMats);
    bR.position.set(66, -4, 4);
    g.add(bL, bR);
    registerPart('B02', g);
  }

  // =========================================================================
  // 1.3 NHÓM C — BĂNG NGHIÊNG 35° (C01, C02 [15 gờ bước 28mm], C03, C04, C05)
  // =========================================================================
  // C01: Dây đai băng nghiêng chốt 35° (2 nhánh đồng trục = 420 mm)
  {
    const g = new THREE.Group();
    const lowerBedGeo = new THREE.BoxGeometry(114, 8, 244);
    const upperBedGeo = new THREE.BoxGeometry(114, 8, 158);
    const hoodGeo = new THREE.CylinderGeometry(31, 31, 114, 24, 1, true, -Math.PI * 0.4, Math.PI * 0.85);
    hoodGeo.rotateZ(Math.PI / 2);
    geometriesToDispose.push(lowerBedGeo, upperBedGeo, hoodGeo);

    const lowerBed = new THREE.Mesh(lowerBedGeo, mats.beltRubber);
    lowerBed.position.set(0, -44, -6);
    lowerBed.rotation.x = -THREE.MathUtils.degToRad(35);

    const upperBed = new THREE.Mesh(upperBedGeo, mats.beltRubber);
    upperBed.position.set(0, 78, 27);
    upperBed.rotation.x = THREE.MathUtils.degToRad(32);

    const hood = new THREE.Mesh(hoodGeo, mats.beltRubber);
    hood.position.set(0, 34, 90);

    g.add(lowerBed, upperBed, hood);
    registerPart('C01', g);
  }

  // C02: 15 gờ đẩy cao 16 mm, bước 28 mm (≤30 mm theo F-A2!)
  const beltCleats: { mesh: THREE.Mesh; phase: number }[] = [];
  {
    const g = new THREE.Group();
    const cleatGeo = new THREE.BoxGeometry(110, 16, 5);
    geometriesToDispose.push(cleatGeo);
    const tmpPos = new THREE.Vector3();
    const CLEAT_COUNT = 15;
    for (let i = 0; i < CLEAT_COUNT; i++) {
      const phase = i / CLEAT_COUNT;
      const cleat = new THREE.Mesh(cleatGeo, mats.petg);
      sampleBeltPositionLocal(phase, tmpPos);
      cleat.position.set(tmpPos.x, tmpPos.y + 4, tmpPos.z);
      g.add(cleat);
      beltCleats.push({ mesh: cleat, phase });
    }
    registerPart('C02', g);
  }

  // C03: 3 puli PETG + trục thép + động cơ TT M4
  {
    const g = new THREE.Group();
    const pulleyGeo = new THREE.CylinderGeometry(14, 14, 114, 24);
    pulleyGeo.rotateZ(Math.PI / 2);
    const flangeGeo = new THREE.CylinderGeometry(17, 17, 3, 24);
    flangeGeo.rotateZ(Math.PI / 2);
    const axleGeo = new THREE.CylinderGeometry(3.2, 3.2, 136, 14);
    axleGeo.rotateZ(Math.PI / 2);
    geometriesToDispose.push(pulleyGeo, flangeGeo, axleGeo);

    const pCoords: [number, number][] = [
      [-106, -114],
      [94, 26],
      [-40, 120],
    ];
    for (const [pz, py] of pCoords) {
      const p = new THREE.Mesh(pulleyGeo, mats.petg);
      p.position.set(0, py, pz);
      const fL = new THREE.Mesh(flangeGeo, mats.petg);
      fL.position.set(-57, py, pz);
      const fR = new THREE.Mesh(flangeGeo, mats.petg);
      fR.position.set(57, py, pz);
      const ax = new THREE.Mesh(axleGeo, mats.chromeSteel);
      ax.position.set(0, py, pz);
      g.add(p, fL, fR, ax);
    }

    const m4 = createTTMotorGroup(mats, geometriesToDispose, -1);
    m4.position.set(76, 26, 94);
    g.add(m4);
    registerPart('C03', g);
  }

  // C04: 2 Thành dẫn hướng băng Mica 5 mm (cao 45 mm ≥ Ø40)
  {
    const g = new THREE.Group();
    const shape = new THREE.Shape();
    shape.moveTo(-115, -108);
    shape.lineTo(115, -24);
    shape.lineTo(115, 52);
    shape.lineTo(-22, 108);
    shape.lineTo(-78, 108);
    shape.lineTo(-115, -40);
    shape.closePath();
    addCircularHole(shape, -96, -86, 3.2);
    addCircularHole(shape, 92, 22, 3.8);
    addCircularHole(shape, -32, 90, 3.2);

    const geo = new THREE.ExtrudeGeometry(shape, { depth: 5, bevelEnabled: false });
    geo.translate(0, 0, -2.5);
    geo.rotateY(-Math.PI / 2);
    geometriesToDispose.push(geo);

    const leftWall = new THREE.Mesh(geo, mats.mica);
    leftWall.position.set(-63, 0, 0);
    const rightWall = new THREE.Mesh(geo, mats.mica);
    rightWall.position.set(63, 0, 0);
    g.add(leftWall, rightWall);
    registerPart('C04', g, true);
  }

  // C05: Tấm chặn cong chân băng (Anti-Jam khe ≤5 mm)
  {
    const g = new THREE.Group();
    const shape = new THREE.Shape();
    shape.moveTo(-22, -16);
    shape.lineTo(22, -16);
    shape.lineTo(22, 14);
    shape.quadraticCurveTo(0, -4, -22, -8);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 118, bevelEnabled: false });
    geo.translate(0, 0, -59);
    geo.rotateY(-Math.PI / 2);
    geometriesToDispose.push(geo);
    g.add(new THREE.Mesh(geo, mats.petg));
    registerPart('C05', g);
  }

  // =========================================================================
  // 1.4 NHÓM D — KHAY CHỜ + CỬA ĐỌC S5 + CỬA PHÂN LUỒNG S4 (D01, D02, D03)
  // =========================================================================
  // D01: Khay chờ chữ U (đáy Formex 10 + vách Mica 5 + vách ngăn 2 làn + cữ đầy 3/3)
  {
    const g = new THREE.Group();
    const baseGeo = new THREE.BoxGeometry(140, 10, 150);
    const divGeo = new THREE.BoxGeometry(5, 22, 72);
    const sideGeo = new THREE.BoxGeometry(5, 44, 148);
    const backGeo = new THREE.BoxGeometry(130, 44, 5);
    const stopGeo = new THREE.BoxGeometry(126, 8, 8);
    geometriesToDispose.push(baseGeo, divGeo, sideGeo, backGeo, stopGeo);

    const base = new THREE.Mesh(baseGeo, [
      mats.formexEdge, mats.formexEdge,
      mats.formex, mats.formex,
      mats.formexEdge, mats.formexEdge,
    ]);
    base.position.set(0, -18, 0);
    const div = new THREE.Mesh(divGeo, mats.formexEdge);
    div.position.set(0, -2, 34);
    const sL = new THREE.Mesh(sideGeo, mats.mica);
    sL.position.set(-67.5, 8, 0);
    const sR = new THREE.Mesh(sideGeo, mats.mica);
    sR.position.set(67.5, 8, 0);
    const back = new THREE.Mesh(backGeo, mats.mica);
    back.position.set(0, 8, 72.5);
    const mechStop = new THREE.Mesh(stopGeo, mats.switchRed);
    mechStop.position.set(0, 22, 68);
    g.add(base, div, sL, sR, back, mechStop);
    registerPart('D01', g, true);
  }

  // D02: Cửa đọc S5 (90°) + Gá TCS3200 + Module TCS3200 + Servo S5
  const readingGatePivot = new THREE.Group();
  const tcsLedMeshes: THREE.Mesh[] = [];
  {
    const g = new THREE.Group();
    g.add(readingGatePivot);
    const barGeo = new THREE.BoxGeometry(88, 30, 5);
    const hubGeo = new THREE.CylinderGeometry(4.5, 4.5, 14, 14);
    hubGeo.rotateZ(Math.PI / 2);
    const hoodTopGeo = new THREE.BoxGeometry(44, 5, 42);
    const hoodWallGeo = new THREE.BoxGeometry(44, 20, 4);
    const pcbGeo = new THREE.BoxGeometry(31, 3, 24);
    const ledGeo = new THREE.SphereGeometry(1.8, 10, 8);
    geometriesToDispose.push(barGeo, hubGeo, hoodTopGeo, hoodWallGeo, pcbGeo, ledGeo);

    readingGatePivot.position.set(-44, -8, 0);
    const bar = new THREE.Mesh(barGeo, [
      mats.formexEdge, mats.formexEdge,
      mats.formexEdge, mats.formexEdge,
      mats.formex, mats.formex,
    ]);
    bar.position.set(44, 0, 0);
    readingGatePivot.add(bar, new THREE.Mesh(hubGeo, mats.chromeSteel));

    const s5 = createServoGroup(mats, geometriesToDispose, false);
    s5.position.set(-58, -8, 0);
    g.add(s5);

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
    registerPart('D02', g);
  }

  // D03: Cửa phân luồng S4 (±45°) + Servo S4
  const diverterPivot = new THREE.Group();
  {
    const g = new THREE.Group();
    g.add(diverterPivot);
    const bladeGeo = new THREE.BoxGeometry(8, 36, 54);
    const pinGeo = new THREE.CylinderGeometry(3.2, 3.2, 44, 14);
    geometriesToDispose.push(bladeGeo, pinGeo);

    diverterPivot.position.set(0, 0, -24);
    const blade = new THREE.Mesh(bladeGeo, mats.petg);
    blade.position.set(0, 0, 26);
    diverterPivot.add(blade, new THREE.Mesh(pinGeo, mats.chromeSteel));

    const s4 = createServoGroup(mats, geometriesToDispose, false);
    s4.position.set(56, 0, -18);
    g.add(s4);
    registerPart('D03', g);
  }

  // =========================================================================
  // 1.5 NHÓM E — TAY 2 BẬC (E01 L1=160 @ s=58, E02 L2=140, E03 Kẹp 46, E04 Đế vai)
  // =========================================================================
  // E04: Đế vai Formex 10 mm tại s=58,0 mm + MG996R S1 + trục thép vai Z=300
  {
    const g = new THREE.Group();
    const shape = roundedRectShape(52, 75, 6);
    addCircularHole(shape, 0, 14, 3.2);
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 10, bevelEnabled: false });
    geo.translate(0, 0, -5);
    geo.rotateY(-Math.PI / 2);
    const axleGeo = new THREE.CylinderGeometry(4, 4, 148, 16);
    axleGeo.rotateZ(Math.PI / 2);
    geometriesToDispose.push(geo, axleGeo);

    const cheekL = new THREE.Mesh(geo, [mats.formex, mats.formexEdge]);
    cheekL.position.set(-68, 0, 0);
    const cheekR = new THREE.Mesh(geo, [mats.formex, mats.formexEdge]);
    cheekR.position.set(68, 0, 0);
    const axle = new THREE.Mesh(axleGeo, mats.chromeSteel);
    axle.position.set(0, 14, 0); // Z = 286 + 14 = 300 mm!
    const s1 = createServoGroup(mats, geometriesToDispose, true);
    s1.position.set(-46, 14, 0);
    g.add(cheekL, cheekR, axle, s1);
    registerPart('E04', g);
  }

  // E01: Đoạn tay vai L1 = 160 mm
  let armUpperNode: PartNode;
  {
    const g = new THREE.Group();
    const railGeo = new THREE.BoxGeometry(8, 22, ARM_L1_MM);
    const braceGeo = new THREE.BoxGeometry(34, 8, 12);
    const bossGeo = new THREE.CylinderGeometry(13, 13, 38, 20);
    bossGeo.rotateZ(Math.PI / 2);
    geometriesToDispose.push(railGeo, braceGeo, bossGeo);

    const railL = new THREE.Mesh(railGeo, mats.petg);
    railL.position.set(-15, 0, -ARM_L1_MM / 2);
    const railR = new THREE.Mesh(railGeo, mats.petg);
    railR.position.set(15, 0, -ARM_L1_MM / 2);
    const b1 = new THREE.Mesh(bossGeo, mats.petg);
    const b2 = new THREE.Mesh(bossGeo, mats.petg);
    b2.position.set(0, 0, -ARM_L1_MM);
    g.add(railL, railR, b1, b2);
    for (const bz of [-40, -80, -120]) {
      const br = new THREE.Mesh(braceGeo, mats.petg);
      br.position.set(0, 0, bz);
      g.add(br);
    }
    armUpperNode = registerPart('E01', g);
  }

  // E02: Đoạn tay khuỷu L2 = 140 mm + MG996R S2
  let armForearmNode: PartNode;
  {
    const g = new THREE.Group();
    const railGeo = new THREE.BoxGeometry(7, 18, ARM_L2_MM);
    const bossGeo = new THREE.CylinderGeometry(11, 11, 30, 18);
    bossGeo.rotateZ(Math.PI / 2);
    const braceGeo = new THREE.BoxGeometry(26, 7, 10);
    geometriesToDispose.push(railGeo, bossGeo, braceGeo);

    const rL = new THREE.Mesh(railGeo, mats.petg);
    rL.position.set(-11, 0, -ARM_L2_MM / 2);
    const rR = new THREE.Mesh(railGeo, mats.petg);
    rR.position.set(11, 0, -ARM_L2_MM / 2);
    const b1 = new THREE.Mesh(bossGeo, mats.petg);
    const b2 = new THREE.Mesh(bossGeo, mats.petg);
    b2.position.set(0, 0, -ARM_L2_MM);
    const br1 = new THREE.Mesh(braceGeo, mats.petg);
    br1.position.set(0, 0, -45);
    const br2 = new THREE.Mesh(braceGeo, mats.petg);
    br2.position.set(0, 0, -95);
    const s2 = createServoGroup(mats, geometriesToDispose, true);
    s2.position.set(-24, 0, 0);
    g.add(rL, rR, b1, b2, br1, br2, s2);
    armForearmNode = registerPart('E02', g);
  }

  // E03: Kẹp 2 ngón S3 (PA-a mở 46 mm ≥40, khép Ø10, dài ngón tham số 52 mm + SG90)
  const gripperLeftFinger = new THREE.Group();
  const gripperRightFinger = new THREE.Group();
  let armGripperNode: PartNode;
  {
    const g = new THREE.Group();
    const palmGeo = new THREE.BoxGeometry(48, 20, 22);
    const fingerGeo = new THREE.BoxGeometry(7, 22, 52);
    const padGeo = new THREE.BoxGeometry(4, 18, 32);
    geometriesToDispose.push(palmGeo, fingerGeo, padGeo);

    g.add(new THREE.Mesh(palmGeo, mats.petg));
    const s3 = createServoGroup(mats, geometriesToDispose, false);
    s3.position.set(0, 18, 0);
    g.add(s3);

    gripperLeftFinger.position.set(-18, 0, -10);
    const fL = new THREE.Mesh(fingerGeo, mats.petg);
    fL.position.set(-3, 0, -24);
    const pL = new THREE.Mesh(padGeo, mats.foamDark);
    pL.position.set(1.5, 0, -28);
    gripperLeftFinger.add(fL, pL);

    gripperRightFinger.position.set(18, 0, -10);
    const fR = new THREE.Mesh(fingerGeo, mats.petg);
    fR.position.set(3, 0, -24);
    const pR = new THREE.Mesh(padGeo, mats.foamDark);
    pR.position.set(-1.5, 0, -28);
    gripperRightFinger.add(fR, pR);

    g.add(gripperLeftFinger, gripperRightFinger);
    armGripperNode = registerPart('E03', g);
  }

  // =========================================================================
  // 1.6 NHÓM F — CỜ THI ĐẤU NẠP SẴN (F01: Cột Ø10×140 + lá 90×60 + đế Ø42)
  // =========================================================================
  let flagNode: PartNode;
  {
    const g = new THREE.Group();
    const poleGeo = new THREE.CylinderGeometry(5, 5, 250, 18); // Total assembly ~270 mm -> top Z=450
    const baseGeo = new THREE.CylinderGeometry(20, 20, 8, 20); // Fits Ø45 hole cleanly
    const clothGeo = new THREE.BoxGeometry(1.6, 60, 90); // 2:3 ratio per V4 Table 4
    geometriesToDispose.push(poleGeo, baseGeo, clothGeo);

    g.add(new THREE.Mesh(poleGeo, mats.pvcWhite));
    const base = new THREE.Mesh(baseGeo, mats.petg);
    base.position.y = -124;
    const cloth = new THREE.Mesh(clothGeo, mats.flagRed);
    cloth.position.set(0, 95, 45);
    g.add(base, cloth);
    flagNode = registerPart('F01', g);
  }

  // =========================================================================
  // 1.7 NHÓM G — MẠCH THINGBOT + GÁ ±15 MM (G01) & PIN 2S (G02)
  // =========================================================================
  {
    const g = new THREE.Group();
    const plateShape = roundedRectShape(116, 88, 4);
    for (const [sx, sy] of [[-40, -30], [40, -30], [-40, 30], [40, 30]]) {
      addRectHole(plateShape, sx, sy, 30, 3.4, 1.5); // ±15 mm adjustable slots!
    }
    const plateGeo = new THREE.ExtrudeGeometry(plateShape, { depth: 4, bevelEnabled: false });
    plateGeo.translate(0, 0, -2);
    plateGeo.rotateX(Math.PI / 2);
    const boardGeo = new THREE.BoxGeometry(100, 2.4, 80);
    const mcuGeo = new THREE.BoxGeometry(18, 3, 22);
    const ps2Geo = new THREE.BoxGeometry(28, 10, 18);
    geometriesToDispose.push(plateGeo, boardGeo, mcuGeo, ps2Geo);

    const tray = new THREE.Mesh(plateGeo, mats.mica);
    tray.position.y = -7;
    const board = new THREE.Mesh(boardGeo, mats.pcbBoard);
    const mcu = new THREE.Mesh(mcuGeo, mats.pcbChip);
    mcu.position.set(0, 2.7, -5);
    const ps2 = new THREE.Mesh(ps2Geo, mats.blackPlastic);
    ps2.position.set(22, 6, -24);
    g.add(tray, board, mcu, ps2);
    registerPart('G01', g, true);
  }

  {
    const g = new THREE.Group();
    const cradleGeo = new THREE.BoxGeometry(76, 12, 42);
    const cellGeo = new THREE.CylinderGeometry(9, 9, 65, 22);
    cellGeo.rotateZ(Math.PI / 2);
    geometriesToDispose.push(cradleGeo, cellGeo);
    const cradle = new THREE.Mesh(cradleGeo, mats.batteryCase);
    cradle.position.y = -4;
    const c1 = new THREE.Mesh(cellGeo, mats.batteryCellA);
    c1.position.set(0, 2, -10);
    const c2 = new THREE.Mesh(cellGeo, mats.batteryCellB);
    c2.position.set(0, 2, 10);
    g.add(cradle, c1, c2);
    registerPart('G02', g);
  }

  // =========================================================================
  // 1.8 NHÓM H — 2 BỘ BÁNH + TT M1/M2 (H01) & BÁNH PHỤ / BI CẦU (H02)
  // =========================================================================
  const w1Outer = createDriveWheelGroup(mats, geometriesToDispose);
  const leftWheelSpin = w1Outer.children[0] as THREE.Group;
  const w2Outer = createDriveWheelGroup(mats, geometriesToDispose);
  const rightWheelSpin = w2Outer.children[0] as THREE.Group;
  {
    const g = new THREE.Group();
    w1Outer.position.set(-122, 0, 0); // X = 18
    w2Outer.position.set(122, 0, 0); // X = 262 (outer edge 274 <= 280)
    const m1 = createTTMotorGroup(mats, geometriesToDispose, -1);
    m1.position.set(-78, 0, 0);
    const m2 = createTTMotorGroup(mats, geometriesToDispose, 1);
    m2.position.set(78, 0, 0);
    g.add(w1Outer, w2Outer, m1, m2);
    registerPart('H01', g);
  }

  {
    const g = new THREE.Group();
    const wheelGeo = new THREE.CylinderGeometry(15, 15, 12, 22);
    wheelGeo.rotateZ(Math.PI / 2);
    const forkGeo = new THREE.BoxGeometry(20, 14, 16);
    geometriesToDispose.push(wheelGeo, forkGeo);
    for (const cx of [-88, 88]) {
      const sub = new THREE.Group();
      sub.position.set(cx, 0, 0);
      sub.add(new THREE.Mesh(wheelGeo, mats.blackPlastic));
      const fk = new THREE.Mesh(forkGeo, mats.chromeSteel);
      fk.position.y = 11;
      sub.add(fk);
      g.add(sub);
    }
    registerPart('H02', g);
  }

  // Static Demo Balls (2 Ø40 mm ping-pong balls sitting inside D01 tray — used for 1:1 scale audit)
  const staticDemoBallsGroup = new THREE.Group();
  let demoBallMeshForAudit: THREE.Mesh;
  {
    const ballGeo = new THREE.SphereGeometry(20, 24, 20);
    geometriesToDispose.push(ballGeo);
    const bBlue = new THREE.Mesh(ballGeo, mats.ballBlue);
    bBlue.position.set(-34, 302, 74);
    bBlue.castShadow = true;
    const bOrange = new THREE.Mesh(ballGeo, mats.ballOrange);
    bOrange.position.set(34, 302, 74);
    bOrange.castShadow = true;
    demoBallMeshForAudit = bBlue;
    staticDemoBallsGroup.add(bBlue, bOrange);
    root.add(staticDemoBallsGroup);
  }

  // =========================================================================
  // 2. R01 BOUNDING BOX OVERLAY (Tư thế cất ≤295 mm + vươn cờ 484,5 mm)
  // =========================================================================
  const dimensionsGroup = new THREE.Group();
  dimensionsGroup.visible = false;
  {
    const boxGeo = new THREE.BoxGeometry(280, 450, 290);
    const edgesGeo = new THREE.EdgesGeometry(boxGeo);
    const lineMat = new THREE.LineDashedMaterial({
      color: 0x0f172a,
      dashSize: 10,
      gapSize: 6,
      transparent: true,
      opacity: 0.65,
    });
    geometriesToDispose.push(boxGeo, edgesGeo);
    extraMaterialsToDispose.push(lineMat);

    const cage = new THREE.LineSegments(edgesGeo, lineMat);
    cage.computeLineDistances();
    cage.position.set(0, 225, 0);
    dimensionsGroup.add(cage);

    const wSp = createDimensionBadgeSprite('Rộng 280 mm (≤300)', extraMaterialsToDispose, extraTexturesToDispose);
    wSp.position.set(0, 18, -180);
    const lSp = createDimensionBadgeSprite('Cất 290 mm (≤295)', extraMaterialsToDispose, extraTexturesToDispose);
    lSp.position.set(205, 18, 0);
    const sSp = createDimensionBadgeSprite('Vai s=58 mm · Cờ 484,5', extraMaterialsToDispose, extraTexturesToDispose);
    sSp.position.set(-205, 305, -82);
    dimensionsGroup.add(wSp, lSp, sSp);
    root.add(dimensionsGroup);
  }

  // =========================================================================
  // 3. MINI FANROC ARENA — EXACT CAD TiFa TRENCH BOTTOMS (§4.2)
  //    R1 bottom 5 (rim 15, ball center 25) · Decor trap 40/50 ·
  //    R2 bottom 80 (rim 95, ball center 100) · R3 bottom 110 (rim 130, ball center 130) ·
  //    Peak mouth Z=160, hole Ø45 depth 30 at 204,5 mm ahead of front (-140 - 204.5 = -344.5)
  // =========================================================================
  const arenaGroup = new THREE.Group();
  arenaGroup.visible = false;
  {
    const r1Geo = new THREE.BoxGeometry(360, TRENCH_SPECS.R1.bottomZ, 50);
    const r1RimGeo = new THREE.BoxGeometry(360, TRENCH_SPECS.R1.rimZ, 6);
    const decorGeo = new THREE.BoxGeometry(340, TRENCH_SPECS.DECOR_TRAP.bottomZ, 30);
    const r2Geo = new THREE.BoxGeometry(320, TRENCH_SPECS.R2.bottomZ, 48);
    const r2RimGeo = new THREE.BoxGeometry(320, TRENCH_SPECS.R2.rimZ, 6);
    const r3Geo = new THREE.BoxGeometry(280, TRENCH_SPECS.R3.bottomZ, 48);
    const r3RimGeo = new THREE.BoxGeometry(280, TRENCH_SPECS.R3.rimZ, 6);
    const peakGeo = new THREE.BoxGeometry(240, TRENCH_SPECS.PEAK.mouthZ, 76);
    const holeRingGeo = new THREE.TorusGeometry(22.5, 3, 12, 28);
    holeRingGeo.rotateX(Math.PI / 2);
    const fireZoneGeo = new THREE.PlaneGeometry(240, 220);
    fireZoneGeo.rotateX(-Math.PI / 2);

    geometriesToDispose.push(
      r1Geo, r1RimGeo, decorGeo, r2Geo, r2RimGeo, r3Geo, r3RimGeo, peakGeo, holeRingGeo, fireZoneGeo
    );

    const r1Z = -140 - TRENCH_SPECS.R1.frontDistMm; // -205
    const r2Z = -140 - TRENCH_SPECS.R2.frontDistMm; // -260
    const r3Z = -140 - TRENCH_SPECS.R3.frontDistMm; // -305
    const peakZ = -140 - TRENCH_SPECS.PEAK.frontDistMm; // -344.5 -> 484.5 mm from rear +140!

    const r1 = new THREE.Mesh(r1Geo, mats.arenaTrench);
    r1.position.set(0, TRENCH_SPECS.R1.bottomZ / 2, r1Z);
    const r1Rim = new THREE.Mesh(r1RimGeo, mats.arenaMountain);
    r1Rim.position.set(0, TRENCH_SPECS.R1.rimZ / 2, r1Z + 25);

    const decor = new THREE.Mesh(decorGeo, mats.arenaMountain);
    decor.position.set(0, TRENCH_SPECS.DECOR_TRAP.bottomZ / 2, r1Z - 32);

    const r2 = new THREE.Mesh(r2Geo, mats.arenaTrench);
    r2.position.set(0, TRENCH_SPECS.R2.bottomZ / 2, r2Z);
    const r2Rim = new THREE.Mesh(r2RimGeo, mats.arenaMountain);
    r2Rim.position.set(0, TRENCH_SPECS.R2.rimZ / 2, r2Z + 24);

    const r3 = new THREE.Mesh(r3Geo, mats.arenaTrench);
    r3.position.set(0, TRENCH_SPECS.R3.bottomZ / 2, r3Z);
    const r3Rim = new THREE.Mesh(r3RimGeo, mats.arenaMountain);
    r3Rim.position.set(0, TRENCH_SPECS.R3.rimZ / 2, r3Z + 24);

    const peak = new THREE.Mesh(peakGeo, mats.arenaMountain);
    peak.position.set(0, TRENCH_SPECS.PEAK.mouthZ / 2, peakZ - 14);

    const flagRing = new THREE.Mesh(holeRingGeo, mats.switchRed);
    flagRing.position.set(0, TRENCH_SPECS.PEAK.mouthZ + 1.5, peakZ);

    const fireZone = new THREE.Mesh(fireZoneGeo, mats.arenaFireZone);
    fireZone.position.set(220, 1.5, -210);

    arenaGroup.add(r1, r1Rim, decor, r2, r2Rim, r3, r3Rim, peak, flagRing, fireZone);
    root.add(arenaGroup);
  }

  // =========================================================================
  // 4. 12 SIMULATION BALLS (4 R1, 2 R2, 2 R3, 4 Fire = 90đ + 20đ Flag = 110đ!)
  // =========================================================================
  const simBallsGroup = new THREE.Group();
  simBallsGroup.visible = false;
  const simBalls: SimBall[] = [];
  {
    const ballGeo = new THREE.SphereGeometry(20, 20, 16);
    geometriesToDispose.push(ballGeo);
    const sequence: { color: 'orange' | 'blue'; targetZone: 'fire' | 'R1' | 'R2' | 'R3' }[] = [
      { color: 'blue', targetZone: 'R1' },
      { color: 'orange', targetZone: 'fire' },
      { color: 'blue', targetZone: 'R2' },
      { color: 'blue', targetZone: 'R1' },
      { color: 'orange', targetZone: 'fire' },
      { color: 'blue', targetZone: 'R3' },
      { color: 'blue', targetZone: 'R1' },
      { color: 'orange', targetZone: 'fire' },
      { color: 'blue', targetZone: 'R2' },
      { color: 'blue', targetZone: 'R1' },
      { color: 'orange', targetZone: 'fire' },
      { color: 'blue', targetZone: 'R3' },
    ];
    sequence.forEach((item, idx) => {
      const mesh = new THREE.Mesh(
        ballGeo,
        item.color === 'orange' ? mats.ballOrange : mats.ballBlue
      );
      mesh.castShadow = true;
      mesh.position.set(((idx % 3) - 1) * 44, 20, -162 - Math.floor(idx / 3) * 18);
      simBallsGroup.add(mesh);
      simBalls.push({
        mesh,
        color: item.color,
        state: 'floor',
        progress: 0,
        targetZone: item.targetZone,
        slotIndex: idx,
      });
    });
    root.add(simBallsGroup);
  }

  // =========================================================================
  // 5. LIVE SCALE (1:1 mm) + 5-LEVEL COLLISION + ELBOW TRAJECTORY AUDIT (A-H5)
  // =========================================================================
  function runCollisionAndScaleAudit(): CollisionAndScaleReport {
    const a01Box = new THREE.Box3().setFromObject(parts.get('A01')!.group);
    const a01Size = new THREE.Vector3();
    a01Box.getSize(a01Size);

    const ballBox = new THREE.Box3().setFromObject(demoBallMeshForAudit);
    const ballSize = new THREE.Vector3();
    ballBox.getSize(ballSize);

    const scaleChecks: ScaleCheckItem[] = [
      {
        label: 'Chiều dài khung đáy A01',
        expectedMm: 280.0,
        measuredUnits: Number(a01Size.z.toFixed(2)),
        pass: Math.abs(a01Size.z - 280) < 0.5,
      },
      {
        label: 'Độ dày tấm Formex A01',
        expectedMm: 10.0,
        measuredUnits: Number(a01Size.y.toFixed(2)),
        pass: Math.abs(a01Size.y - 10) < 0.5,
      },
      {
        label: 'Đường kính bóng bàn Ø40',
        expectedMm: 40.0,
        measuredUnits: Number(ballSize.x.toFixed(2)),
        pass: Math.abs(ballSize.x - 40) < 0.5,
      },
    ];

    // Intentional mechanical mates (assemblies that physically bolt together or pass through cutouts)
    const intentionalMates = new Set([
      'A01|A03', 'A01|A04', 'A01|B01', 'A01|B02', 'A01|C01', 'A01|C02', 'A01|C03', 'A01|C04', 'A01|C05', 'A01|H01', 'A01|H02',
      'A02|A03', 'A02|A04', 'A02|C01', 'A02|C02', 'A02|C03', 'A02|C04', 'A02|D01', 'A02|E04', 'A02|F01',
      'A03|A04', 'A03|B01', 'A03|B02', 'A03|C01', 'A03|C02', 'A03|C03', 'A03|C04', 'A03|G01', 'A03|G02', 'A03|H01', 'A03|H02',
      'A04|B01', 'A04|B02', 'A04|C01', 'A04|C02', 'A04|C03', 'A04|C04', 'A04|C05', 'A04|F01', 'A04|G01', 'A04|G02', 'A04|H01', 'A04|H02',
      'B01|B02', 'B01|C01', 'B01|C02', 'B01|C03', 'B01|C04', 'B01|C05', 'B01|H02',
      'B02|C01', 'B02|C02', 'B02|C03', 'B02|C04', 'B02|C05', 'B02|H02',
      'C01|C02', 'C01|C03', 'C01|C04', 'C01|C05', 'C01|D01', 'C01|E04', 'C01|G01', 'C01|G02', 'C01|H01',
      'C02|C03', 'C02|C04', 'C02|C05', 'C02|D01', 'C02|D02', 'C02|E04', 'C02|G01', 'C02|G02', 'C02|H01',
      'C03|C04', 'C03|C05', 'C03|D01', 'C03|E04', 'C03|G01', 'C03|G02', 'C03|H01',
      'C04|C05', 'C04|D01', 'C04|E04', 'C04|G01', 'C04|G02', 'C04|H01',
      'C05|H02',
      'D01|D02', 'D01|D03', 'D02|D03',
      'E01|E04', 'E01|E02', 'E02|E03',
      'G02|H01',
    ]);

    const isMate = (a: string, b: string) =>
      intentionalMates.has(`${a}|${b}`) || intentionalMates.has(`${b}|${a}`);

    const levels: CollisionAuditLevel[] = [0, 25, 50, 75, 100].map((pct) => {
      const t = pct / 100;
      const boxes = ROBOT_PARTS.map((p) => {
        const cx = p.assembledCenter[0] + p.explodeVector[0] * t;
        const cy = p.assembledCenter[1] + p.explodeVector[1] * t;
        const cz = p.assembledCenter[2] + p.explodeVector[2] * t;
        const [sx, sy, sz] = p.bboxSizeMm;
        return {
          id: p.id,
          minX: cx - sx / 2 + 1,
          maxX: cx + sx / 2 - 1,
          minY: cy - sy / 2 + 1,
          maxY: cy + sy / 2 - 1,
          minZ: cz - sz / 2 + 1,
          maxZ: cz + sz / 2 - 1,
        };
      });

      let pairsChecked = 0;
      const overlapping: string[] = [];
      for (let i = 0; i < boxes.length; i++) {
        for (let j = i + 1; j < boxes.length; j++) {
          const a = boxes[i];
          const b = boxes[j];
          pairsChecked++;
          const overlap =
            a.minX < b.maxX &&
            a.maxX > b.minX &&
            a.minY < b.maxY &&
            a.maxY > b.minY &&
            a.minZ < b.maxZ &&
            a.maxZ > b.minZ;
          if (overlap && !isMate(a.id, b.id)) {
            overlapping.push(`${a.id} × ${b.id}`);
          }
        }
      }
      return {
        explodePct: pct,
        pairsChecked,
        overlappingPairs: overlapping.length,
        pairs: overlapping,
      };
    });

    // Elbow trajectory clearance sweep (A-H5):
    // Sample shoulder working range S1 ∈ [16°..120°] (forward flag/R3 -> stowed/tray pick)
    // Verify elbow joint (radius 22 mm) stays strictly above top of tray D01 (Z=326) when over tray Y ∈ [110..265]
    let samplesChecked = 0;
    let collisions = 0;
    let minClearanceMm = 999;
    const trayTopZ = 326; // D01 mica wall top
    for (let sDeg = 16; sDeg <= 122; sDeg += 2) {
      samplesChecked++;
      const rad = THREE.MathUtils.degToRad(sDeg);
      const elbowYSpec = SHOULDER_S_MM - ARM_L1_MM * Math.cos(rad);
      const elbowZSpec = SHOULDER_Z_MM + ARM_L1_MM * Math.sin(rad);
      if (elbowYSpec >= 95 && elbowYSpec <= 265) {
        const clearance = elbowZSpec - 22 - trayTopZ;
        if (clearance < minClearanceMm) minClearanceMm = clearance;
        if (clearance < 0) collisions++;
      } else {
        // Ahead of robot: clearance above top deck A02 (Z=265)
        const clearance = elbowZSpec - 22 - 265;
        if (clearance < minClearanceMm) minClearanceMm = clearance;
        if (clearance < 0) collisions++;
      }
    }

    return {
      scaleRatio: '1 unit = 1,00 mm',
      scaleChecks,
      levels,
      elbowSweep: {
        samplesChecked,
        collisions,
        minClearanceMm: Number(minClearanceMm.toFixed(1)),
        pass: collisions === 0,
      },
    };
  }

  return {
    root,
    parts,
    interactableMeshes,
    micaMeshes,
    rollerSpinGroup,
    leftWheelSpin,
    rightWheelSpin,
    beltCleats,
    readingGatePivot,
    diverterPivot,
    tcsLedMeshes,
    armUpperNode,
    armForearmNode,
    armGripperNode,
    gripperLeftFinger,
    gripperRightFinger,
    flagNode,
    staticDemoBallsGroup,
    dimensionsGroup,
    arenaGroup,
    simBallsGroup,
    simBalls,
    runCollisionAndScaleAudit,
    dispose: () => {
      for (const g of geometriesToDispose) g.dispose();
      for (const m of extraMaterialsToDispose) m.dispose();
      for (const t of extraTexturesToDispose) t.dispose();
    },
  };
}
