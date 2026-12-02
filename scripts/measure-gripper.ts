import * as THREE from "three";
import { buildBot1ModelA } from "/home/hatch/workspace/fanroc-botclb/src/three/bot1ModelABuilder";
import type { CadMaterialLibrary } from "/home/hatch/workspace/fanroc-botclb/src/three/materials";

const mat = () => new THREE.MeshStandardMaterial({ color: 0x64748b });
const phys = () => new THREE.MeshPhysicalMaterial({ color: 0x94a3b8 });
const materials = {
  formexDark: mat(), formexWhite: mat(), micaClear: phys(), augerTubeClear: phys(),
  petgSlate: mat(), petgDark: mat(), petgOrange: mat(), petgCyan: mat(),
  ttYellowAbs: mat(), ttWhiteShaft: mat(), motorSteel: phys(), wormGearBrass: phys(),
  wormShaftSteel: phys(), brassStandoff: phys(), steelFastener: phys(), rubberTire: mat(),
  wheelRimYellow: mat(), gt2BeltBlack: mat(), dyneemaCable: mat(), batteryCellBlue: mat(),
  pcbShield: mat(), pcbCore: mat(), tcsSensorBlue: mat(), connectorWhite: mat(),
  servoMg996Black: mat(), servoSg90Blue: mat(), ballOrange: mat(), ballBlue: mat(),
  flagRed: mat(), arenaMountain: mat(), arenaFireZone: mat(), arenaLadderSteel: mat(),
  setXRayMode: () => {}, dispose: () => {},
} as unknown as CadMaterialLibrary;

const a = buildBot1ModelA(materials);

// Ngón kẹp E03: 2 mesh BoxGeometry 6×6×40 (dày 6 mm theo Y, dài 40 mm theo Z).
function fingerMeshes(): THREE.Mesh[] {
  const g = a.partGroups.get("E03")!;
  const out: THREE.Mesh[] = [];
  g.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!m.isMesh) return;
    const p = (m.geometry as THREE.BoxGeometry).parameters;
    if (p && p.width === 6 && p.height === 6 && p.depth === 40) out.push(m);
  });
  return out;
}

function measure(open01: number) {
  a.setArm(90, 60, open01);
  a.group.updateMatrixWorld(true);
  const fs = fingerMeshes();
  if (fs.length !== 2) { console.log(`open01=${open01}: tìm thấy ${fs.length} ngón (cần 2)`); return null; }
  const boxes = fs.map((f) => new THREE.Box3().setFromObject(f));
  // Mặt trong: ngón trái (y âm) lấy max.y, ngón phải (y dương) lấy min.y.
  const left = boxes[0].min.y < boxes[1].min.y ? boxes[0] : boxes[1];
  const right = left === boxes[0] ? boxes[1] : boxes[0];
  const innerGap = right.min.y - left.max.y;
  const centreGap = (right.min.y + right.max.y) / 2 - (left.min.y + left.max.y) / 2;
  const leftY = (left.min.y + left.max.y) / 2;
  const rightY = (right.min.y + right.max.y) / 2;
  console.log(`open01=${open01}: khe TRONG=${innerGap.toFixed(2)} mm, khe tâm=${centreGap.toFixed(2)} mm, tâm ngón L=${leftY.toFixed(2)} R=${rightY.toFixed(2)}`);
  return { innerGap, centreGap, leftY, rightY };
}

const open = measure(1);
const closed = measure(0);
const hold = measure(0.88);
if (open && closed) {
  console.log(`MỞ ${open.innerGap.toFixed(1)} mm (cần ≥40): ${open.innerGap >= 40 ? "ĐẠT" : "CHƯA ĐẠT"}`);
  console.log(`KHÉP ${closed.innerGap.toFixed(1)} mm (cần ≈10): ${Math.abs(closed.innerGap - 10) <= 0.5 ? "ĐẠT" : "CHƯA ĐẠT"}`);
  console.log(`Ngón di chuyển thật: ${Math.abs(open.leftY - closed.leftY).toFixed(1)} mm mỗi bên: ${Math.abs(open.leftY - closed.leftY) > 1 ? "CÓ" : "KHÔNG"}`);
}
if (hold) console.log(`ÔM BÓNG 0.88: khe trong=${hold.innerGap.toFixed(1)} mm (bóng Ø40 cần ≈40)`);
