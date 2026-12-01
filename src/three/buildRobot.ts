import * as THREE from 'three';
import {
  MM_SCALE,
  PARTS_BY_ID,
  specToThree,
  vecSpecToThree,
} from '../data/robotSpec';
import type { RobotMaterialLibrary } from './materials';

const S = MM_SCALE;

export interface PartNode {
  id: string;
  group: THREE.Group;
  basePos: THREE.Vector3;
  explodeVec: THREE.Vector3;
  meshes: THREE.Mesh[];
}

export interface RobotAssemblyHandle {
  root: THREE.Group;
  parts: Map<string, PartNode>;
  interactableMeshes: THREE.Mesh[];
  micaMeshes: THREE.Mesh[];
  // Dynamic mechanism references for pose & animation
  rollerSpinGroup: THREE.Group;
  leftWheelSpin: THREE.Group;
  rightWheelSpin: THREE.Group;
  flapPivot: THREE.Group;
  gunCarriageOffsetParts: string[];
  barrelNode: PartNode;
  pistonNode: PartNode;
  springNode: PartNode;
  cradleNode: PartNode;
  carriageBlock: THREE.Mesh;
  flagSlideParts: string[];
  dimensionsGroup: THREE.Group;
  dispose: () => void;
}

/** Create a rounded rectangle THREE.Shape centered at (0,0) with width w, height h, radius r */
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

/** Build an L-bracket Q02 (25x10x25 mm) with gusset rib and 2 M3 socket screws */
function createCornerBracketQ02(
  mats: RobotMaterialLibrary,
  geometriesToDispose: THREE.BufferGeometry[]
): THREE.Group {
  const g = new THREE.Group();
  const baseGeo = new THREE.BoxGeometry(25 * S, 4 * S, 10 * S);
  const wallGeo = new THREE.BoxGeometry(4 * S, 25 * S, 10 * S);
  const ribGeo = new THREE.BoxGeometry(14 * S, 14 * S, 3 * S);
  const screwGeo = new THREE.CylinderGeometry(2.4 * S, 2.4 * S, 2 * S, 10);
  geometriesToDispose.push(baseGeo, wallGeo, ribGeo, screwGeo);

  const base = new THREE.Mesh(baseGeo, mats.petg);
  base.position.set(0, -10.5 * S, 0);
  const wall = new THREE.Mesh(wallGeo, mats.petg);
  wall.position.set(-10.5 * S, 0, 0);
  const rib = new THREE.Mesh(ribGeo, mats.petg);
  rib.position.set(-3 * S, -3 * S, 0);
  rib.rotation.z = Math.PI / 4;

  const s1 = new THREE.Mesh(screwGeo, mats.chromeSteel);
  s1.position.set(5 * S, -8 * S, 0);
  const s2 = new THREE.Mesh(screwGeo, mats.chromeSteel);
  s2.rotation.z = Math.PI / 2;
  s2.position.set(-8 * S, 5 * S, 0);

  g.add(base, wall, rib, s1, s2);
  return g;
}

/** Build a composite TT 1:48 geared motor (70x22x18 mm body + 130 cylindrical motor + shaft) */
function createTTMotorGroup(
  mats: RobotMaterialLibrary,
  geometriesToDispose: THREE.BufferGeometry[],
  shaftDirection: -1 | 1,
  alignAlongY = true
): THREE.Group {
  const g = new THREE.Group();

  // Gearbox body: length 70 along Z (spec Y), width 18 along X, height 22 along Y (spec Z)
  const gearShape = roundedRectShape(70 * S, 22 * S, 3 * S);
  const gearGeo = new THREE.ExtrudeGeometry(gearShape, {
    depth: 18 * S,
    bevelEnabled: true,
    bevelSize: 0.6 * S,
    bevelThickness: 0.6 * S,
    bevelSegments: 2,
  });
  gearGeo.center();
  // Rotate so length (70) is along Three Z (spec Y), thickness (18) along Three X
  gearGeo.rotateY(Math.PI / 2);

  // Cylindrical DC-130 motor can protruding from rear/top of gearbox (overall height 36.9mm)
  const canGeo = new THREE.CylinderGeometry(10 * S, 10 * S, 25 * S, 20);
  canGeo.rotateX(Math.PI / 2);
  const capGeo = new THREE.CylinderGeometry(9.6 * S, 9.6 * S, 4 * S, 20);
  capGeo.rotateX(Math.PI / 2);

  // White double-flat output shaft Ø5.4 protruding both sides of gearbox
  const shaftGeo = new THREE.CylinderGeometry(2.7 * S, 2.7 * S, 36 * S, 14);
  shaftGeo.rotateZ(Math.PI / 2);

  // Mounting strap ears
  const earGeo = new THREE.BoxGeometry(20 * S, 4 * S, 10 * S);
  // Copper solder terminals
  const tabGeo = new THREE.BoxGeometry(1.5 * S, 4 * S, 3 * S);

  geometriesToDispose.push(gearGeo, canGeo, capGeo, shaftGeo, earGeo, tabGeo);

  const gearbox = new THREE.Mesh(gearGeo, mats.ttYellow);
  const motorCan = new THREE.Mesh(canGeo, mats.motorCan);
  motorCan.position.set(0, 7.5 * S, 16 * S);

  const endCap = new THREE.Mesh(capGeo, mats.motorCap);
  endCap.position.set(0, 7.5 * S, 29.5 * S);

  const tab1 = new THREE.Mesh(tabGeo, mats.brass);
  tab1.position.set(-4 * S, 7.5 * S, 32 * S);
  const tab2 = new THREE.Mesh(tabGeo, mats.brass);
  tab2.position.set(4 * S, 7.5 * S, 32 * S);

  const shaft = new THREE.Mesh(shaftGeo, mats.servoHorn);
  // Output axle at front-ish end of gearbox (shifted toward -Z or centered depending on mount)
  shaft.position.set(shaftDirection * 3 * S, 0, alignAlongY ? 0 : -20 * S);

  const earTop = new THREE.Mesh(earGeo, mats.ttYellow);
  earTop.position.set(0, 12.5 * S, -14 * S);
  const earBot = new THREE.Mesh(earGeo, mats.ttYellow);
  earBot.position.set(0, -12.5 * S, -14 * S);

  g.add(gearbox, motorCan, endCap, tab1, tab2, shaft, earTop, earBot);
  return g;
}

/** Build a composite Ø65×30 TT drive wheel with rubber tire, 6-spoke yellow rim, and hub */
function createDriveWheelGroup(
  mats: RobotMaterialLibrary,
  geometriesToDispose: THREE.BufferGeometry[]
): THREE.Group {
  const outer = new THREE.Group();
  const spin = new THREE.Group();
  outer.add(spin);

  // Rubber tire (hollow ring via LatheGeometry for chamfered sidewalls)
  const tirePts = [
    new THREE.Vector2(24 * S, -14 * S),
    new THREE.Vector2(31.5 * S, -14 * S),
    new THREE.Vector2(32.5 * S, -11.5 * S),
    new THREE.Vector2(32.5 * S, 11.5 * S),
    new THREE.Vector2(31.5 * S, 14 * S),
    new THREE.Vector2(24 * S, 14 * S),
    new THREE.Vector2(24 * S, -14 * S),
  ];
  const tireGeo = new THREE.LatheGeometry(tirePts, 36);
  tireGeo.rotateZ(Math.PI / 2);

  // Yellow inner rim ring
  const rimGeo = new THREE.CylinderGeometry(24.2 * S, 24.2 * S, 22 * S, 28, 1, true);
  rimGeo.rotateZ(Math.PI / 2);

  // Center hub
  const hubGeo = new THREE.CylinderGeometry(7.5 * S, 7.5 * S, 25 * S, 20);
  hubGeo.rotateZ(Math.PI / 2);

  // Wheel web disc
  const discGeo = new THREE.CylinderGeometry(23.5 * S, 23.5 * S, 4 * S, 24);
  discGeo.rotateZ(Math.PI / 2);

  // 6 molded spokes on both faces
  const spokeGeo = new THREE.BoxGeometry(10 * S, 42 * S, 4 * S);

  // Center steel bolt
  const boltGeo = new THREE.CylinderGeometry(2.6 * S, 2.6 * S, 27 * S, 12);
  boltGeo.rotateZ(Math.PI / 2);

  geometriesToDispose.push(tireGeo, rimGeo, hubGeo, discGeo, spokeGeo, boltGeo);

  const tire = new THREE.Mesh(tireGeo, mats.tireRubber);
  const rim = new THREE.Mesh(rimGeo, mats.wheelRim);
  const hub = new THREE.Mesh(hubGeo, mats.wheelRim);
  const disc = new THREE.Mesh(discGeo, mats.wheelRim);
  const bolt = new THREE.Mesh(boltGeo, mats.chromeSteel);

  spin.add(tire, rim, hub, disc, bolt);
  for (let i = 0; i < 3; i++) {
    const spoke = new THREE.Mesh(spokeGeo, mats.wheelRim);
    spoke.rotation.x = (i * Math.PI) / 3;
    spin.add(spoke);
  }

  return outer;
}

/** Build a composite SG90 (23x12x29 mm) or MG996R (40x20x43 mm) servo */
function createServoGroup(
  mats: RobotMaterialLibrary,
  geometriesToDispose: THREE.BufferGeometry[],
  heavy = false
): THREE.Group {
  const g = new THREE.Group();
  const w = (heavy ? 40 : 23) * S;
  const d = (heavy ? 20 : 12) * S;
  const h = (heavy ? 43 : 29) * S;

  const bodyGeo = new THREE.BoxGeometry(d, h * 0.78, w);
  const earGeo = new THREE.BoxGeometry(d, 2.5 * S, w + (heavy ? 14 : 9) * S);
  const bossGeo = new THREE.CylinderGeometry(d * 0.44, d * 0.44, h * 0.22, 18);
  const gearGeo = new THREE.CylinderGeometry(d * 0.22, d * 0.22, 4 * S, 14);
  const hornGeo = new THREE.BoxGeometry(d * 0.45, 2.5 * S, (heavy ? 28 : 18) * S);

  geometriesToDispose.push(bodyGeo, earGeo, bossGeo, gearGeo, hornGeo);

  const bodyMat = heavy ? mats.servoHeavy : mats.servoBlue;
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  const ears = new THREE.Mesh(earGeo, bodyMat);
  ears.position.set(0, h * 0.16, 0);

  const boss = new THREE.Mesh(bossGeo, bodyMat);
  boss.position.set(0, h * 0.44, -w * 0.22);

  const gear = new THREE.Mesh(gearGeo, heavy ? mats.brass : mats.servoHorn);
  gear.position.set(0, h * 0.56, -w * 0.22);

  const horn = new THREE.Mesh(hornGeo, mats.servoHorn);
  horn.position.set(0, h * 0.61, -w * 0.22 - (heavy ? 6 : 4) * S);

  g.add(body, ears, boss, gear, horn);
  return g;
}

/** Create a crisp canvas label sprite strictly for the toggleable Overall Dimensions overlay */
function createDimensionBadgeSprite(
  text: string,
  geometriesToDispose: THREE.BufferGeometry[],
  materialsToDispose: THREE.Material[],
  texturesToDispose: THREE.Texture[]
): THREE.Sprite {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
  ctx.beginPath();
  ctx.roundRect(6, 8, 244, 48, 10);
  ctx.fill();
  ctx.fillStyle = '#f8fafc';
  ctx.font = '600 24px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 128, 33);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  texturesToDispose.push(tex);
  materialsToDispose.push(mat);

  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(0.66, 0.165, 1);
  sprite.renderOrder = 20;
  // unused ref placeholder to keep signature consistent
  void geometriesToDispose;
  return sprite;
}

export function buildRobotAssembly(mats: RobotMaterialLibrary): RobotAssemblyHandle {
  const root = new THREE.Group();
  const parts = new Map<string, PartNode>();
  const interactableMeshes: THREE.Mesh[] = [];
  const micaMeshes: THREE.Mesh[] = [];
  const geometriesToDispose: THREE.BufferGeometry[] = [];
  const extraMaterialsToDispose: THREE.Material[] = [];
  const extraTexturesToDispose: THREE.Texture[] = [];

  function registerPart(id: string, group: THREE.Group, isMica = false): PartNode {
    const spec = PARTS_BY_ID[id];
    const [bx, by, bz] = specToThree(...spec.assembledCenter);
    const [ex, ey, ez] = vecSpecToThree(...spec.explodeVector);
    group.position.set(bx, by, bz);
    group.name = id;

    const meshes: THREE.Mesh[] = [];
    group.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = !isMica;
        mesh.receiveShadow = true;
        mesh.userData.partId = id;
        mesh.layers.enable(1); // Raycast layer
        meshes.push(mesh);
        interactableMeshes.push(mesh);
        if (isMica) {
          mesh.renderOrder = 4;
          micaMeshes.push(mesh);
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
  // 1. P01 — ĐẾ GẦM (Formex 10mm, 240×300, real U wheel slots + M3 holes + 6 Q02 brackets)
  // =========================================================================
  {
    const g = new THREE.Group();
    // Shape in XY where shape.x = spec X - 120 (-120..+120), shape.y = -(spec Y - 150) so after rotateX(-PI/2), local Z = spec Y - 150
    // Let's trace carefully: rotateX(Math.PI/2) maps (x, y, z) -> (x, -z, y).
    // That means shape.x -> +X (spec X - 120), shape.y -> +Z (spec Y - 150), extrude depth z -> -Y (spec -Z).
    // Even simpler: shape.x = sx - 120, shape.y = sy - 150, extrude depth = 10*S centered, then rotateX(Math.PI/2)!
    const shape = new THREE.Shape();
    const hw = 120 * S;
    const hl = 150 * S;
    const r = 5 * S;
    // Wheel slots: X 0..35 (-120..-85) & X 205..240 (+85..+120), Y 195..265 (+45..+115)
    shape.moveTo(-hw + r, -hl);
    shape.lineTo(hw - r, -hl);
    shape.quadraticCurveTo(hw, -hl, hw, -hl + r);
    // Right edge up to wheel slot start (Y=195 -> +45)
    shape.lineTo(hw, 45 * S);
    shape.lineTo(85 * S, 45 * S);
    shape.lineTo(85 * S, 115 * S);
    shape.lineTo(hw, 115 * S);
    shape.lineTo(hw, hl - r);
    shape.quadraticCurveTo(hw, hl, hw - r, hl);
    shape.lineTo(-hw + r, hl);
    shape.quadraticCurveTo(-hw, hl, -hw, hl - r);
    // Left edge wheel slot
    shape.lineTo(-hw, 115 * S);
    shape.lineTo(-85 * S, 115 * S);
    shape.lineTo(-85 * S, 45 * S);
    shape.lineTo(-hw, 45 * S);
    shape.lineTo(-hw, -hl + r);
    shape.quadraticCurveTo(-hw, -hl, -hw + r, -hl);

    // M3 mounting holes (spec coords -> centered)
    const m3Holes: [number, number][] = [
      [10, 30], [20, 30], [10, 150], [20, 150], [10, 270], [20, 270],
      [220, 30], [230, 30], [220, 150], [230, 150], [220, 270], [230, 270],
      [100, 265], [140, 265], [100, 285], [140, 285],
      [110, 25], [130, 25],
    ];
    for (const [hx, hy] of m3Holes) {
      addCircularHole(shape, (hx - 120) * S, (hy - 150) * S, 1.7 * S);
    }

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 10 * S,
      bevelEnabled: true,
      bevelSize: 0.4 * S,
      bevelThickness: 0.4 * S,
      bevelSegments: 2,
    });
    geo.translate(0, 0, -5 * S);
    geo.rotateX(Math.PI / 2);
    geometriesToDispose.push(geo);

    const mesh = new THREE.Mesh(geo, [mats.formex, mats.formexEdge]);
    g.add(mesh);

    // Attach 6 lower Q02 corner L-brackets (travel with P01 per §5)
    const bracketYs = [30, 150, 270];
    for (const by of bracketYs) {
      const bL = createCornerBracketQ02(mats, geometriesToDispose);
      bL.position.set((-120 + 22) * S, 17 * S, (by - 150) * S);
      g.add(bL);

      const bR = createCornerBracketQ02(mats, geometriesToDispose);
      bR.rotation.y = Math.PI;
      bR.position.set((120 - 22) * S, 17 * S, (by - 150) * S);
      g.add(bR);
    }

    registerPart('P01', g);
  }

  // =========================================================================
  // 2. P02 & P03 — VÁCH HÔNG TRÁI & PHẢI (10×300×125, real R10 wheel arch & shaft holes)
  // =========================================================================
  function buildSideWall(id: 'P02' | 'P03', hasRollerHole: boolean) {
    const g = new THREE.Group();
    // Side wall spans Y=0..300 (local X: -150..+150 before rotateY), Z=20..145 (center Z=82.5, halfH=62.5)
    // Wait: let's check Z range! Center Cz = 82.5, height = 125 -> bottom Z = 20, top Z = 145!
    // Wheel arch: Y 195..265 (+45..+115), Z 20..65 (local y: -62.5 .. -17.5, height 45mm, R10 top corners!)
    const hl = 150 * S;
    const hh = 62.5 * S;
    const r = 5 * S;
    const archR = 10 * S;
    const archY0 = 45 * S; // spec Y=195
    const archY1 = 115 * S; // spec Y=265
    const archTop = -17.5 * S; // spec Z=65 (65 - 82.5 = -17.5)

    // In shape coords: u = spec Y - 150 (-150..+150), v = spec Z - 82.5 (-62.5..+62.5)
    // When we rotateY(-Math.PI/2): local (u, v, z) -> (-z, v, u) so u maps to +ThreeZ (spec Y)!
    const shape = new THREE.Shape();
    shape.moveTo(-hl + r, -hh);
    shape.lineTo(archY0, -hh);
    // Wheel arch cutout
    shape.lineTo(archY0, archTop - archR);
    shape.quadraticCurveTo(archY0, archTop, archY0 + archR, archTop);
    shape.lineTo(archY1 - archR, archTop);
    shape.quadraticCurveTo(archY1, archTop, archY1, archTop - archR);
    shape.lineTo(archY1, -hh);
    // Continue bottom to rear corner
    shape.lineTo(hl - r, -hh);
    shape.quadraticCurveTo(hl, -hh, hl, -hh + r);
    shape.lineTo(hl, hh - r);
    shape.quadraticCurveTo(hl, hh, hl - r, hh);
    shape.lineTo(-hl + r, hh);
    shape.quadraticCurveTo(-hl, hh, -hl, hh - r);
    shape.lineTo(-hl, -hh + r);
    shape.quadraticCurveTo(-hl, -hh, -hl + r, -hh);

    // Roller shaft Ø8 at (Y=15 -> u=-135, Z=55 -> v=-27.5) on left wall P02
    if (hasRollerHole) {
      addCircularHole(shape, -135 * S, -27.5 * S, 4 * S);
    }
    // Q02 bracket M3 holes at Y=30, 150, 270; Z=40 (-42.5) & Z=130 (+47.5)
    for (const by of [30, 150, 270]) {
      addCircularHole(shape, (by - 150) * S, -42.5 * S, 1.7 * S);
      addCircularHole(shape, (by - 150) * S, 47.5 * S, 1.7 * S);
    }

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 10 * S,
      bevelEnabled: true,
      bevelSize: 0.4 * S,
      bevelThickness: 0.4 * S,
      bevelSegments: 2,
    });
    geo.translate(0, 0, -5 * S);
    geo.rotateY(-Math.PI / 2);
    geometriesToDispose.push(geo);

    const mesh = new THREE.Mesh(geo, [mats.formex, mats.formexEdge]);
    g.add(mesh);
    registerPart(id, g);
  }
  buildSideWall('P02', true);
  buildSideWall('P03', false);

  // =========================================================================
  // 3. P04 — TẤM TRƯỚC (220×10×120, center Z=85 -> Z=25..145, cutout 200×50 intake gate)
  // =========================================================================
  {
    const g = new THREE.Group();
    const shape = roundedRectShape(220 * S, 120 * S, 4 * S);
    // Intake opening 200×50 at bottom center: plate local (10..210, 10..60) -> centered (0, -25)
    addRectHole(shape, 0, -25 * S, 200 * S, 50 * S, 4 * S);
    // Corner M3 holes
    for (const [hx, hy] of [[-100, 50], [100, 50], [-100, 10], [100, 10]]) {
      addCircularHole(shape, hx * S, hy * S, 1.7 * S);
    }

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 10 * S,
      bevelEnabled: true,
      bevelSize: 0.4 * S,
      bevelThickness: 0.4 * S,
      bevelSegments: 2,
    });
    geo.translate(0, 0, -5 * S);
    geometriesToDispose.push(geo);

    g.add(new THREE.Mesh(geo, [mats.formex, mats.formexEdge]));
    registerPart('P04', g);
  }

  // =========================================================================
  // 4. P05 — TẤM SAU (220×10×120, Ø12 power switch hole + twin Ø8 wire holes)
  // =========================================================================
  {
    const g = new THREE.Group();
    const shape = roundedRectShape(220 * S, 120 * S, 4 * S);
    // Power switch Ø12 at (110, 90) -> centered (0, +30) — wait: spec §3.5 says switch center (120, 295, 85), plate center Z=85 -> (0, 0)
    addCircularHole(shape, 0, 0, 6 * S);
    addCircularHole(shape, -80 * S, 25 * S, 4 * S);
    addCircularHole(shape, 80 * S, 25 * S, 4 * S);
    for (const [hx, hy] of [[-100, 50], [100, 50], [-100, 10], [100, 10]]) {
      addCircularHole(shape, hx * S, hy * S, 1.7 * S);
    }

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 10 * S,
      bevelEnabled: true,
      bevelSize: 0.4 * S,
      bevelThickness: 0.4 * S,
      bevelSegments: 2,
    });
    geo.translate(0, 0, -5 * S);
    geometriesToDispose.push(geo);

    g.add(new THREE.Mesh(geo, [mats.formex, mats.formexEdge]));
    registerPart('P05', g);
  }

  // =========================================================================
  // 5. P06 — SÀN KHAY CHỨA BÓNG (Mica trong 5mm, 220×180, Ø42 feed hole at (120,240))
  // =========================================================================
  {
    const g = new THREE.Group();
    // Center is (120, 170, 52.5), spans X 10..230, Y 80..260
    const shape = roundedRectShape(220 * S, 180 * S, 4 * S);
    // Ø42 ball feed hole at robot (120, 240) -> local (0, +70)
    addCircularHole(shape, 0, 70 * S, 21 * S);
    // Corner M3 holes
    for (const [hx, hy] of [[-100, -80], [100, -80], [-100, 80], [100, 80]]) {
      addCircularHole(shape, hx * S, hy * S, 1.7 * S);
    }

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 5 * S,
      bevelEnabled: true,
      bevelSize: 0.25 * S,
      bevelThickness: 0.25 * S,
      bevelSegments: 1,
    });
    geo.translate(0, 0, -2.5 * S);
    geo.rotateX(Math.PI / 2);
    geometriesToDispose.push(geo);

    const mesh = new THREE.Mesh(geo, mats.mica);
    g.add(mesh);

    // Subtle mica lane divider rail between left (X=80) and right (X=160) ball lanes
    const ribGeo = new THREE.BoxGeometry(4 * S, 18 * S, 130 * S);
    geometriesToDispose.push(ribGeo);
    const rib = new THREE.Mesh(ribGeo, mats.mica);
    rib.position.set(0, 11.5 * S, -15 * S);
    g.add(rib);

    registerPart('P06', g, true);
  }

  // =========================================================================
  // 6. P07 — NẮP TRÊN (Mica trong 5mm, 240×300, Ø52 barrel hole + ThingBot slots + 6 Q02)
  // =========================================================================
  {
    const g = new THREE.Group();
    const shape = roundedRectShape(240 * S, 300 * S, 5 * S);
    // Ø52 barrel clearance hole at (120, 210) -> local (0, +60)
    addCircularHole(shape, 0, 60 * S, 26 * S);
    // Adjustable slots for ThingBot PCB (pending V2)
    for (const [sx, sy] of [[-50, -40], [50, -40], [-50, 40], [50, 40]]) {
      addRectHole(shape, sx * S, sy * S, 14 * S, 3.6 * S, 1.5 * S);
    }
    for (const [hx, hy] of [[-105, -135], [105, -135], [-105, 135], [105, 135]]) {
      addCircularHole(shape, hx * S, hy * S, 1.7 * S);
    }

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 5 * S,
      bevelEnabled: true,
      bevelSize: 0.25 * S,
      bevelThickness: 0.25 * S,
      bevelSegments: 1,
    });
    geo.translate(0, 0, -2.5 * S);
    geo.rotateX(Math.PI / 2);
    geometriesToDispose.push(geo);

    const plate = new THREE.Mesh(geo, mats.mica);
    g.add(plate);

    // Attach 6 upper Q02 orange brackets underneath P07 (travel with P07 per §5)
    for (const by of [30, 150, 270]) {
      const bL = createCornerBracketQ02(mats, geometriesToDispose);
      bL.rotation.x = Math.PI;
      bL.position.set((-120 + 22) * S, -15 * S, (by - 150) * S);
      g.add(bL);

      const bR = createCornerBracketQ02(mats, geometriesToDispose);
      bR.rotation.x = Math.PI;
      bR.rotation.y = Math.PI;
      bR.position.set((120 - 22) * S, -15 * S, (by - 150) * S);
      g.add(bR);
    }

    // Mark plate mesh as mica, keep Q02 solid PETG
    const node = registerPart('P07', g, false);
    plate.castShadow = false;
    plate.renderOrder = 4;
    micaMeshes.push(plate);
    void node;
  }

  // =========================================================================
  // 7. P08 — CỘT CỜ / GIÁ SÚNG (Formex 10mm, 60×10×200, vertical 16mm guide slot)
  // =========================================================================
  {
    const g = new THREE.Group();
    const shape = roundedRectShape(60 * S, 200 * S, 5 * S);
    // Vertical guide slot 16×174 for flag tube carriage (P0-06 fix!)
    addRectHole(shape, 0, 4 * S, 16 * S, 174 * S, 6 * S);
    // Base mounting holes
    addCircularHole(shape, -20 * S, -92 * S, 1.7 * S);
    addCircularHole(shape, 20 * S, -92 * S, 1.7 * S);

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 10 * S,
      bevelEnabled: true,
      bevelSize: 0.4 * S,
      bevelThickness: 0.4 * S,
      bevelSegments: 2,
    });
    geo.translate(0, 0, -5 * S);
    geometriesToDispose.push(geo);

    g.add(new THREE.Mesh(geo, [mats.formex, mats.formexEdge]));
    registerPart('P08', g);
  }

  // =========================================================================
  // 8. P09-L/R (Gá động cơ TT) & P10-L/R (Gá trục con lăn)
  // =========================================================================
  function buildMotorMount(id: 'P09-L' | 'P09-R') {
    const g = new THREE.Group();
    const shape = roundedRectShape(70 * S, 40 * S, 4 * S);
    addCircularHole(shape, 0, 0, 6 * S); // Ø12 shaft clearance
    for (const [hx, hy] of [[-25, -10], [25, -10], [-25, 10], [25, 10]]) {
      addCircularHole(shape, hx * S, hy * S, 1.7 * S);
    }
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 10 * S,
      bevelEnabled: true,
      bevelSize: 0.3 * S,
      bevelThickness: 0.3 * S,
      bevelSegments: 1,
    });
    geo.translate(0, 0, -5 * S);
    geo.rotateY(Math.PI / 2);
    geometriesToDispose.push(geo);

    g.add(new THREE.Mesh(geo, [mats.formex, mats.formexEdge]));
    registerPart(id, g);
  }
  buildMotorMount('P09-L');
  buildMotorMount('P09-R');

  function buildRollerMount(id: 'P10-L' | 'P10-R') {
    const g = new THREE.Group();
    const shape = roundedRectShape(40 * S, 60 * S, 4 * S);
    addCircularHole(shape, 0, 15 * S, 4 * S); // Ø8 axle
    addCircularHole(shape, -10 * S, -20 * S, 1.7 * S);
    addCircularHole(shape, 10 * S, -20 * S, 1.7 * S);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 10 * S,
      bevelEnabled: true,
      bevelSize: 0.3 * S,
      bevelThickness: 0.3 * S,
      bevelSegments: 1,
    });
    geo.translate(0, 0, -5 * S);
    geo.rotateY(Math.PI / 2);
    geometriesToDispose.push(geo);

    g.add(new THREE.Mesh(geo, [mats.formex, mats.formexEdge]));
    registerPart(id, g);
  }
  buildRollerMount('P10-L');
  buildRollerMount('P10-R');

  // =========================================================================
  // 9. Q01 — CON LĂN HÚT BÓNG (PETG Ø40 core + 3mm dark foam sleeve Ø46 + Ø8 steel shaft)
  // =========================================================================
  const rollerSpinGroup = new THREE.Group();
  {
    const g = new THREE.Group();
    g.add(rollerSpinGroup);

    const coreGeo = new THREE.CylinderGeometry(20 * S, 20 * S, 200 * S, 28);
    coreGeo.rotateZ(Math.PI / 2);
    const foamGeo = new THREE.CylinderGeometry(23 * S, 23 * S, 184 * S, 32);
    foamGeo.rotateZ(Math.PI / 2);
    const shaftGeo = new THREE.CylinderGeometry(4 * S, 4 * S, 224 * S, 16);
    shaftGeo.rotateZ(Math.PI / 2);
    const finGeo = new THREE.BoxGeometry(182 * S, 48 * S, 3.5 * S);
    geometriesToDispose.push(coreGeo, foamGeo, shaftGeo, finGeo);

    rollerSpinGroup.add(new THREE.Mesh(coreGeo, mats.petg));
    rollerSpinGroup.add(new THREE.Mesh(foamGeo, mats.foamDark));
    rollerSpinGroup.add(new THREE.Mesh(shaftGeo, mats.chromeSteel));

    // 4 soft rubber paddle ribs for high grip on ping-pong balls
    for (let i = 0; i < 2; i++) {
      const fin = new THREE.Mesh(finGeo, mats.foamDark);
      fin.rotation.x = (i * Math.PI) / 2;
      rollerSpinGroup.add(fin);
    }

    registerPart('Q01', g);
  }

  // =========================================================================
  // 10. Q03..Q11 — 3D PRINTED PETG MECHANISMS
  // =========================================================================
  // Q03 Piston Ø43×30 (with dark foam gasket ring & spring seat)
  let pistonNode: PartNode;
  {
    const g = new THREE.Group();
    const bodyGeo = new THREE.CylinderGeometry(21.5 * S, 21.5 * S, 30 * S, 28);
    bodyGeo.rotateX(Math.PI / 2);
    const gasketGeo = new THREE.TorusGeometry(21.8 * S, 1.8 * S, 10, 28);
    const rodGeo = new THREE.CylinderGeometry(6 * S, 6 * S, 18 * S, 16);
    rodGeo.rotateX(Math.PI / 2);
    geometriesToDispose.push(bodyGeo, gasketGeo, rodGeo);

    g.add(new THREE.Mesh(bodyGeo, mats.petg));
    const gasket = new THREE.Mesh(gasketGeo, mats.foamDark);
    gasket.position.z = -9 * S;
    g.add(gasket);
    const rod = new THREE.Mesh(rodGeo, mats.petg);
    rod.position.z = 18 * S;
    g.add(rod);

    pistonNode = registerPart('Q03', g);
  }

  // Q04 Cò nhả (sear) + pivot pin
  {
    const g = new THREE.Group();
    const armGeo = new THREE.BoxGeometry(12 * S, 10 * S, 40 * S);
    const hookGeo = new THREE.BoxGeometry(12 * S, 16 * S, 8 * S);
    const pinGeo = new THREE.CylinderGeometry(2.5 * S, 2.5 * S, 22 * S, 12);
    pinGeo.rotateZ(Math.PI / 2);
    geometriesToDispose.push(armGeo, hookGeo, pinGeo);

    g.add(new THREE.Mesh(armGeo, mats.petg));
    const hook = new THREE.Mesh(hookGeo, mats.petg);
    hook.position.set(0, 6 * S, -16 * S);
    const pin = new THREE.Mesh(pinGeo, mats.chromeSteel);
    pin.position.set(0, 0, 8 * S);
    g.add(hook, pin);

    registerPart('Q04', g);
  }

  // Q05 Tang tời nạp lò xo (flanged spool + nylon cord wrap)
  {
    const g = new THREE.Group();
    const drumGeo = new THREE.CylinderGeometry(8.5 * S, 8.5 * S, 22 * S, 20);
    drumGeo.rotateZ(Math.PI / 2);
    const flangeGeo = new THREE.CylinderGeometry(11.5 * S, 11.5 * S, 2.5 * S, 24);
    flangeGeo.rotateZ(Math.PI / 2);
    const cordGeo = new THREE.CylinderGeometry(9.6 * S, 9.6 * S, 15 * S, 20);
    cordGeo.rotateZ(Math.PI / 2);
    geometriesToDispose.push(drumGeo, flangeGeo, cordGeo);

    g.add(new THREE.Mesh(drumGeo, mats.petg));
    const f1 = new THREE.Mesh(flangeGeo, mats.petg);
    f1.position.x = -11 * S;
    const f2 = new THREE.Mesh(flangeGeo, mats.petg);
    f2.position.x = 11 * S;
    const cord = new THREE.Mesh(cordGeo, mats.nylonCord);
    g.add(f1, f2, cord);

    registerPart('Q05', g);
  }

  // Q06 Ống giữ cờ (hollow Ø16×100 with top & bottom collar flanges)
  {
    const g = new THREE.Group();
    const tubePts = [
      new THREE.Vector2(6.2 * S, -50 * S),
      new THREE.Vector2(10.5 * S, -50 * S),
      new THREE.Vector2(10.5 * S, -43 * S),
      new THREE.Vector2(8 * S, -43 * S),
      new THREE.Vector2(8 * S, 43 * S),
      new THREE.Vector2(10.5 * S, 43 * S),
      new THREE.Vector2(10.5 * S, 50 * S),
      new THREE.Vector2(6.2 * S, 50 * S),
      new THREE.Vector2(6.2 * S, -50 * S),
    ];
    const tubeGeo = new THREE.LatheGeometry(tubePts, 24);
    geometriesToDispose.push(tubeGeo);
    g.add(new THREE.Mesh(tubeGeo, mats.petg));
    registerPart('Q06', g);
  }

  // Q07 Gá cảm biến màu (housing with Ø10 viewing window on side of chute)
  {
    const g = new THREE.Group();
    const shape = roundedRectShape(20 * S, 15 * S, 2 * S);
    addCircularHole(shape, 0, 0, 5 * S); // Ø10 window
    const faceGeo = new THREE.ExtrudeGeometry(shape, { depth: 4 * S, bevelEnabled: false });
    faceGeo.center();
    faceGeo.rotateY(Math.PI / 2);
    const backGeo = new THREE.BoxGeometry(26 * S, 15 * S, 18 * S);
    geometriesToDispose.push(faceGeo, backGeo);

    const face = new THREE.Mesh(faceGeo, mats.petg);
    face.position.x = -13 * S;
    const body = new THREE.Mesh(backGeo, mats.petg);
    body.position.x = 2 * S;
    g.add(face, body);
    registerPart('Q07', g);
  }

  // Q08 Gá đỡ nòng súng (cradle saddle + trunnion axle)
  let cradleNode: PartNode;
  {
    const g = new THREE.Group();
    const baseGeo = new THREE.BoxGeometry(60 * S, 14 * S, 40 * S);
    const cheekGeo = new THREE.BoxGeometry(8 * S, 28 * S, 36 * S);
    const trunnionGeo = new THREE.CylinderGeometry(3.2 * S, 3.2 * S, 68 * S, 14);
    trunnionGeo.rotateZ(Math.PI / 2);
    geometriesToDispose.push(baseGeo, cheekGeo, trunnionGeo);

    const base = new THREE.Mesh(baseGeo, mats.petg);
    base.position.y = -4 * S;
    const cL = new THREE.Mesh(cheekGeo, mats.petg);
    cL.position.set(-26 * S, 10 * S, 0);
    const cR = new THREE.Mesh(cheekGeo, mats.petg);
    cR.position.set(26 * S, 10 * S, 0);
    const axle = new THREE.Mesh(trunnionGeo, mats.chromeSteel);
    axle.position.set(0, 15 * S, 0);
    g.add(base, cL, cR, axle);
    cradleNode = registerPart('Q08', g);
  }

  // Q09 Ray trượt đứng cụm súng (twin vertical linear rails + sliding carriage block)
  let carriageBlock: THREE.Mesh;
  {
    const g = new THREE.Group();
    const railGeo = new THREE.BoxGeometry(8 * S, 150 * S, 10 * S);
    const rodGeo = new THREE.CylinderGeometry(3 * S, 3 * S, 148 * S, 12);
    const blockGeo = new THREE.BoxGeometry(60 * S, 24 * S, 26 * S);
    geometriesToDispose.push(railGeo, rodGeo, blockGeo);

    const railL = new THREE.Mesh(railGeo, mats.petg);
    railL.position.set(-15 * S, 0, 0);
    const railR = new THREE.Mesh(railGeo, mats.petg);
    railR.position.set(15 * S, 0, 0);

    const rodL = new THREE.Mesh(rodGeo, mats.chromeSteel);
    rodL.position.set(-15 * S, 0, -5 * S);
    const rodR = new THREE.Mesh(rodGeo, mats.chromeSteel);
    rodR.position.set(15 * S, 0, -5 * S);

    carriageBlock = new THREE.Mesh(blockGeo, mats.petg);
    carriageBlock.position.set(0, 55 * S, -8 * S);

    g.add(railL, railR, rodL, rodR, carriageBlock);
    registerPart('Q09', g);
  }

  // Q10 Cửa phân loại (hinged flap at Ø42 feed hole)
  const flapPivot = new THREE.Group();
  {
    const g = new THREE.Group();
    g.add(flapPivot);
    const flapGeo = new THREE.BoxGeometry(45 * S, 5 * S, 32 * S);
    const hingeGeo = new THREE.CylinderGeometry(3 * S, 3 * S, 48 * S, 14);
    hingeGeo.rotateZ(Math.PI / 2);
    geometriesToDispose.push(flapGeo, hingeGeo);

    const hinge = new THREE.Mesh(hingeGeo, mats.chromeSteel);
    const leaf = new THREE.Mesh(flapGeo, mats.petg);
    leaf.position.set(0, 0, 14 * S);
    flapPivot.position.set(0, 0, -14 * S);
    flapPivot.add(hinge, leaf);

    registerPart('Q10', g);
  }

  // Q11 Xe trượt tay cờ (rear carriage + telescoping rails)
  {
    const g = new THREE.Group();
    const blockGeo = new THREE.BoxGeometry(40 * S, 60 * S, 20 * S);
    const guideGeo = new THREE.CylinderGeometry(3.2 * S, 3.2 * S, 90 * S, 12);
    guideGeo.rotateX(Math.PI / 2);
    geometriesToDispose.push(blockGeo, guideGeo);

    g.add(new THREE.Mesh(blockGeo, mats.petg));
    const g1 = new THREE.Mesh(guideGeo, mats.chromeSteel);
    g1.position.set(-12 * S, 18 * S, -35 * S);
    const g2 = new THREE.Mesh(guideGeo, mats.chromeSteel);
    g2.position.set(12 * S, -18 * S, -35 * S);
    g.add(g1, g2);

    registerPart('Q11', g);
  }

  // =========================================================================
  // 11. SÚNG BẮN BÓNG — BARREL (Hollow PVC Ø50/Ø46 × 160) & SPRING (Helical R10)
  // =========================================================================
  let barrelNode: PartNode;
  {
    const g = new THREE.Group();
    // Hollow thick-walled PVC cylinder along local Z (-80..+80 mm)
    const pts = [
      new THREE.Vector2(23 * S, -80 * S),
      new THREE.Vector2(25 * S, -80 * S),
      new THREE.Vector2(25 * S, 80 * S),
      new THREE.Vector2(23 * S, 80 * S),
      new THREE.Vector2(23 * S, -80 * S),
    ];
    const pipeGeo = new THREE.LatheGeometry(pts, 36);
    pipeGeo.rotateX(Math.PI / 2);

    // Reinforcement orange clamp ring around barrel midpoint
    const collarGeo = new THREE.TorusGeometry(25.6 * S, 2.2 * S, 12, 32);
    // Rear breech endcap collar
    const breechGeo = new THREE.TorusGeometry(25.5 * S, 2.0 * S, 10, 32);
    geometriesToDispose.push(pipeGeo, collarGeo, breechGeo);

    g.add(new THREE.Mesh(pipeGeo, mats.pvcWhite));
    const collar = new THREE.Mesh(collarGeo, mats.petg);
    collar.position.z = 0;
    const breech = new THREE.Mesh(breechGeo, mats.petg);
    breech.position.z = 76 * S;
    g.add(collar, breech);

    barrelNode = registerPart('BARREL', g);
  }

  let springNode: PartNode;
  {
    const g = new THREE.Group();
    const turns = 8;
    const samples = 140;
    const springLen = 96 * S;
    const springRad = 18.5 * S;
    const curvePts: THREE.Vector3[] = [];
    for (let i = 0; i <= samples; i++) {
      const t = i / samples;
      const angle = t * turns * Math.PI * 2;
      curvePts.push(
        new THREE.Vector3(
          Math.cos(angle) * springRad,
          Math.sin(angle) * springRad,
          (t - 0.5) * springLen
        )
      );
    }
    const curve = new THREE.CatmullRomCurve3(curvePts);
    const springGeo = new THREE.TubeGeometry(curve, 120, 1.5 * S, 8, false);
    geometriesToDispose.push(springGeo);
    g.add(new THREE.Mesh(springGeo, mats.springSteel));
    springNode = registerPart('SPRING', g);
  }

  // =========================================================================
  // 12. CỤM CỜ — FLAG_POLE (Ø10×140) & FLAG_CLOTH (90×60×1)
  // =========================================================================
  {
    const g = new THREE.Group();
    const poleGeo = new THREE.CylinderGeometry(5 * S, 5 * S, 140 * S, 18);
    const finialGeo = new THREE.SphereGeometry(6.5 * S, 16, 12);
    geometriesToDispose.push(poleGeo, finialGeo);

    g.add(new THREE.Mesh(poleGeo, mats.pvcWhite));
    const finial = new THREE.Mesh(finialGeo, mats.brass);
    finial.position.y = 71 * S;
    g.add(finial);
    registerPart('FLAG_POLE', g);
  }

  {
    const g = new THREE.Group();
    // Flag plane extending rearward (+Z in Three.js = +Y in spec) 90mm × 60mm
    const clothGeo = new THREE.BoxGeometry(1.5 * S, 60 * S, 90 * S);
    geometriesToDispose.push(clothGeo);
    g.add(new THREE.Mesh(clothGeo, mats.flagRed));
    registerPart('FLAG_CLOTH', g);
  }

  // =========================================================================
  // 13. ĐỘNG CƠ, BÁNH XE, SERVO & ĐIỆN TỬ
  // =========================================================================
  registerPart('M1', createTTMotorGroup(mats, geometriesToDispose, -1, true));
  registerPart('M2', createTTMotorGroup(mats, geometriesToDispose, 1, true));
  {
    const m3 = createTTMotorGroup(mats, geometriesToDispose, -1, false);
    registerPart('M3', m3);
  }

  const leftWheelOuter = createDriveWheelGroup(mats, geometriesToDispose);
  const leftWheelSpin = leftWheelOuter.children[0] as THREE.Group;
  registerPart('R01-L', leftWheelOuter);

  const rightWheelOuter = createDriveWheelGroup(mats, geometriesToDispose);
  const rightWheelSpin = rightWheelOuter.children[0] as THREE.Group;
  registerPart('R01-R', rightWheelOuter);

  // R02 Bánh đa hướng trước Ø30 (touching Z=0!)
  {
    const g = new THREE.Group();
    const wheelGeo = new THREE.CylinderGeometry(15 * S, 15 * S, 12 * S, 24);
    wheelGeo.rotateZ(Math.PI / 2);
    const forkGeo = new THREE.BoxGeometry(20 * S, 14 * S, 16 * S);
    const plateGeo = new THREE.BoxGeometry(34 * S, 3 * S, 28 * S);
    const axleGeo = new THREE.CylinderGeometry(2.2 * S, 2.2 * S, 22 * S, 10);
    axleGeo.rotateZ(Math.PI / 2);
    geometriesToDispose.push(wheelGeo, forkGeo, plateGeo, axleGeo);

    g.add(new THREE.Mesh(wheelGeo, mats.blackPlastic));
    const fork = new THREE.Mesh(forkGeo, mats.chromeSteel);
    fork.position.set(0, 12 * S, 0);
    const plate = new THREE.Mesh(plateGeo, mats.chromeSteel);
    plate.position.set(0, 19 * S, 0);
    const axle = new THREE.Mesh(axleGeo, mats.chromeSteel);
    g.add(fork, plate, axle);
    registerPart('R02', g);
  }

  // Servos S1..S5
  registerPart('S1', createServoGroup(mats, geometriesToDispose, false));
  {
    const s2 = createServoGroup(mats, geometriesToDispose, false);
    s2.rotation.y = Math.PI / 2;
    registerPart('S2', s2);
  }
  registerPart('S3', createServoGroup(mats, geometriesToDispose, false));
  registerPart('S4', createServoGroup(mats, geometriesToDispose, true));
  registerPart('S5', createServoGroup(mats, geometriesToDispose, false));

  // THINGBOT PCB (100×80×15 composite electronics board)
  {
    const g = new THREE.Group();
    const boardGeo = new THREE.BoxGeometry(100 * S, 2.2 * S, 80 * S);
    const mcuGeo = new THREE.BoxGeometry(18 * S, 3 * S, 24 * S);
    const termGeo = new THREE.BoxGeometry(10 * S, 9 * S, 8 * S);
    const headerGeo = new THREE.BoxGeometry(40 * S, 8 * S, 7 * S);
    const jackGeo = new THREE.BoxGeometry(11 * S, 10 * S, 14 * S);
    const standoffGeo = new THREE.CylinderGeometry(2.6 * S, 2.6 * S, 8 * S, 10);
    geometriesToDispose.push(boardGeo, mcuGeo, termGeo, headerGeo, jackGeo, standoffGeo);

    const board = new THREE.Mesh(boardGeo, mats.pcbBoard);
    g.add(board);

    const mcu = new THREE.Mesh(mcuGeo, mats.pcbChip);
    mcu.position.set(0, 2.6 * S, -4 * S);
    g.add(mcu);

    // 4 blue motor screw terminals M1..M4
    for (let i = 0; i < 4; i++) {
      const term = new THREE.Mesh(termGeo, mats.pcbTerminal);
      term.position.set((-34 + i * 13) * S, 5.5 * S, 32 * S);
      g.add(term);
    }

    // Servo header bank S1..S5
    const hdr = new THREE.Mesh(headerGeo, mats.blackPlastic);
    hdr.position.set(24 * S, 5 * S, 32 * S);
    g.add(hdr);

    // Barrel power jack 5-9V
    const jack = new THREE.Mesh(jackGeo, mats.blackPlastic);
    jack.position.set(-40 * S, 6 * S, -14 * S);
    g.add(jack);

    // 4 brass standoffs beneath board
    for (const [sx, sz] of [[-42, -32], [42, -32], [-42, 32], [42, 32]]) {
      const st = new THREE.Mesh(standoffGeo, mats.brass);
      st.position.set(sx * S, -5 * S, sz * S);
      g.add(st);
    }

    registerPart('THINGBOT', g);
  }

  // PS2 Receiver (30×20×10)
  {
    const g = new THREE.Group();
    const boxGeo = new THREE.BoxGeometry(30 * S, 10 * S, 20 * S);
    const pinsGeo = new THREE.BoxGeometry(22 * S, 4 * S, 4 * S);
    const ledGeo = new THREE.BoxGeometry(3 * S, 2 * S, 3 * S);
    geometriesToDispose.push(boxGeo, pinsGeo, ledGeo);

    g.add(new THREE.Mesh(boxGeo, mats.blackPlastic));
    const pins = new THREE.Mesh(pinsGeo, mats.brass);
    pins.position.set(0, -6 * S, 0);
    const led = new THREE.Mesh(ledGeo, mats.ledWhite);
    led.position.set(8 * S, 5.2 * S, -5 * S);
    g.add(pins, led);
    registerPart('PS2', g);
  }

  // BATTERY Pack 2×18650 (75×40×20)
  {
    const g = new THREE.Group();
    const cradleGeo = new THREE.BoxGeometry(75 * S, 12 * S, 40 * S);
    const cellGeo = new THREE.CylinderGeometry(9 * S, 9 * S, 65 * S, 22);
    cellGeo.rotateZ(Math.PI / 2);
    const capGeo = new THREE.CylinderGeometry(4 * S, 4 * S, 67 * S, 12);
    capGeo.rotateZ(Math.PI / 2);
    geometriesToDispose.push(cradleGeo, cellGeo, capGeo);

    const cradle = new THREE.Mesh(cradleGeo, mats.batteryCase);
    cradle.position.y = -4 * S;
    const cell1 = new THREE.Mesh(cellGeo, mats.batteryCellA);
    cell1.position.set(0, 1.5 * S, -9.8 * S);
    const cell2 = new THREE.Mesh(cellGeo, mats.batteryCellB);
    cell2.position.set(0, 1.5 * S, 9.8 * S);
    const cap1 = new THREE.Mesh(capGeo, mats.chromeSteel);
    cap1.position.set(0, 1.5 * S, -9.8 * S);
    const cap2 = new THREE.Mesh(capGeo, mats.chromeSteel);
    cap2.position.set(0, 1.5 * S, 9.8 * S);
    g.add(cradle, cell1, cell2, cap1, cap2);
    registerPart('BATTERY', g);
  }

  // SWITCH Power Switch (Ø12×15)
  {
    const g = new THREE.Group();
    const bezelGeo = new THREE.CylinderGeometry(7.5 * S, 7.5 * S, 4 * S, 18);
    bezelGeo.rotateX(Math.PI / 2);
    const bodyGeo = new THREE.CylinderGeometry(6 * S, 6 * S, 14 * S, 18);
    bodyGeo.rotateX(Math.PI / 2);
    const btnGeo = new THREE.CylinderGeometry(5 * S, 5.4 * S, 6 * S, 16);
    btnGeo.rotateX(Math.PI / 2);
    geometriesToDispose.push(bezelGeo, bodyGeo, btnGeo);

    const body = new THREE.Mesh(bodyGeo, mats.blackPlastic);
    const bezel = new THREE.Mesh(bezelGeo, mats.chromeSteel);
    bezel.position.z = 5 * S;
    const btn = new THREE.Mesh(btnGeo, mats.switchRed);
    btn.position.z = 7.5 * S;
    g.add(body, bezel, btn);
    registerPart('SWITCH', g);
  }

  // COLOR_SENSOR (20×15×10 with 4 white LEDs facing -X)
  {
    const g = new THREE.Group();
    const pcbGeo = new THREE.BoxGeometry(6 * S, 15 * S, 20 * S);
    const lensGeo = new THREE.CylinderGeometry(3.2 * S, 3.2 * S, 3 * S, 14);
    lensGeo.rotateZ(Math.PI / 2);
    const ledGeo = new THREE.SphereGeometry(1.4 * S, 10, 8);
    geometriesToDispose.push(pcbGeo, lensGeo, ledGeo);

    g.add(new THREE.Mesh(pcbGeo, mats.blackPlastic));
    const lens = new THREE.Mesh(lensGeo, mats.pcbChip);
    lens.position.x = -3.8 * S;
    g.add(lens);
    for (const [ly, lz] of [[-4.5, -5.5], [4.5, -5.5], [-4.5, 5.5], [4.5, 5.5]]) {
      const led = new THREE.Mesh(ledGeo, mats.ledWhite);
      led.position.set(-3.5 * S, ly * S, lz * S);
      g.add(led);
    }
    registerPart('COLOR_SENSOR', g);
  }

  // =========================================================================
  // 14. BALLS — 8 PING-PONG BALLS (Ø40mm, 4 orange + 4 blue in 2 lanes)
  // =========================================================================
  {
    const g = new THREE.Group();
    const ballGeo = new THREE.SphereGeometry(20 * S, 24, 20);
    geometriesToDispose.push(ballGeo);
    const lanes = [
      { x: 80, mat: mats.ballOrange },
      { x: 160, mat: mats.ballBlue },
    ];
    const ys = [110, 150, 190, 230];
    // Part center is (120, 170, 75)
    for (const lane of lanes) {
      for (let i = 0; i < ys.length; i++) {
        // Alternate slight realistic mix or 4 orange left + 4 blue right
        const mesh = new THREE.Mesh(ballGeo, lane.mat);
        mesh.position.set((lane.x - 120) * S, 0, (ys[i] - 170) * S);
        g.add(mesh);
      }
    }
    registerPart('BALLS', g);
  }

  // =========================================================================
  // 15. OVERALL DIMENSIONS BOUNDING OVERLAY (Hidden by default per §6!)
  //     Shows W=240 (270 w/ wheels) × L=300 × H=352 mm cleanly when toggled ON
  // =========================================================================
  const dimensionsGroup = new THREE.Group();
  dimensionsGroup.visible = false;
  {
    const boxGeo = new THREE.BoxGeometry(270 * S, 352 * S, 300 * S);
    const edgesGeo = new THREE.EdgesGeometry(boxGeo);
    const lineMat = new THREE.LineDashedMaterial({
      color: 0x0f172a,
      dashSize: 0.08,
      gapSize: 0.05,
      transparent: true,
      opacity: 0.55,
    });
    geometriesToDispose.push(boxGeo, edgesGeo);
    extraMaterialsToDispose.push(lineMat);

    const cage = new THREE.LineSegments(edgesGeo, lineMat);
    cage.computeLineDistances();
    cage.position.set(0, 176 * S, 0);
    dimensionsGroup.add(cage);

    // 3 Crisp measurement sprites on edges (X width, Y length, Z height)
    const wSprite = createDimensionBadgeSprite(
      'Rộng 270 mm (thân 240)',
      geometriesToDispose,
      extraMaterialsToDispose,
      extraTexturesToDispose
    );
    wSprite.scale.set(0.95, 0.17, 1);
    wSprite.position.set(0, 0.14, -1.78);

    const lSprite = createDimensionBadgeSprite(
      'Dài 300 mm (R01)',
      geometriesToDispose,
      extraMaterialsToDispose,
      extraTexturesToDispose
    );
    lSprite.scale.set(0.76, 0.17, 1);
    lSprite.position.set(1.68, 0.14, 0);

    const hSprite = createDimensionBadgeSprite(
      'Cao 352 mm',
      geometriesToDispose,
      extraMaterialsToDispose,
      extraTexturesToDispose
    );
    hSprite.scale.set(0.62, 0.17, 1);
    hSprite.position.set(-1.62, 1.85, 1.52);

    dimensionsGroup.add(wSprite, lSprite, hSprite);
    root.add(dimensionsGroup);
  }

  return {
    root,
    parts,
    interactableMeshes,
    micaMeshes,
    rollerSpinGroup,
    leftWheelSpin,
    rightWheelSpin,
    flapPivot,
    gunCarriageOffsetParts: ['BARREL', 'Q03', 'SPRING', 'Q08', 'Q04', 'S1', 'S3'],
    barrelNode,
    pistonNode,
    springNode,
    cradleNode,
    carriageBlock,
    flagSlideParts: ['Q11', 'Q06', 'S5', 'FLAG_POLE', 'FLAG_CLOTH'],
    dimensionsGroup,
    dispose: () => {
      for (const g of geometriesToDispose) g.dispose();
      for (const m of extraMaterialsToDispose) m.dispose();
      for (const t of extraTexturesToDispose) t.dispose();
    },
  };
}
