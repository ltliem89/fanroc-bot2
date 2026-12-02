// Đo R01 thật từ mô hình 3D (headless): cất / cắm cờ / R2 / R3 / vùng lửa,
// + R01 cắm cờ theo vị trí lỗ (195 / 204,5 / 214 mm) và giới hạn servo
// mọi tư thế (Lệnh 04 N-P0-01/N-P0-02). Chạy: npx tsx scripts/measure-r01.ts
import * as THREE from "three";
import { buildBot1ModelA, solveArmIK, servoAnglesFor, checkArmLimits } from "../src/three/bot1ModelABuilder";
import type { CadMaterialLibrary } from "../src/three/materials";
const mat = () => new THREE.MeshStandardMaterial({ color: 0x64748b });
const phys = () => new THREE.MeshPhysicalMaterial({ color: 0x94a3b8 });
const M = {
  formexDark: mat(), formexWhite: mat(), micaClear: phys(), augerTubeClear: phys(),
  petgSlate: mat(), petgDark: mat(), petgOrange: mat(), petgCyan: mat(),
  ttYellowAbs: mat(), ttWhiteShaft: mat(), motorSteel: phys(), wormGearBrass: phys(),
  wormShaftSteel: phys(), brassStandoff: phys(), steelFastener: phys(), rubberTire: mat(),
  wheelRimYellow: mat(), gt2BeltBlack: mat(), dyneemaCable: mat(), batteryCellBlue: mat(),
  pcbShield: mat(), pcbCore: mat(), tcsSensorBlue: mat(), connectorWhite: mat(),
  servoMg996Black: mat(), servoSg90Blue: mat(), ballOrange: mat(), ballBlue: mat(),
  flagRed: mat(), arenaMountain: mat(),
} as unknown as CadMaterialLibrary;
const a = buildBot1ModelA(M);
for (const p of ["stow", "flag", "placeR2", "placeR3", "fireZone"] as const) {
  const r = a.measureR01(p);
  console.log(`${p}: X=${r.xMm} (min ${r.minX} .. max ${r.maxX}) Y=${r.yMm} Z=${r.zMm}`);
}
// R01 cắm cờ theo lỗ: lỗ X = 140 + d_hole (mặt trước khung → lỗ); mép
// trước cột cờ Ø10 = lỗ X + 5 (cột Ø10 là phần chìa trước nhất — đế chữ D
// chỉ tới lỗ X + 2, lòng bàn tay E03 cũng tới lỗ X + 2); mép sau = puli −141.
for (const d of [195, 204.5, 214]) {
  const holeX = 140 + d;
  console.log(`lỗ ${d} mm: R01 cắm cờ = ${(holeX + 5 + 141).toFixed(1)} mm (mép cột ${holeX + 5})`);
}
// Lỗ xa nhất (214 mm) đo BẰNG MÔ HÌNH: applyPose("flag") để gập lá cờ +
// hiện cờ, rồi đặt lại tay ở cổ tay lỗ xa (X = 354 − 8 = 346) và đo bbox thật.
{
  const wristX = 140 + 214 - 8; // 346
  a.applyPose("flag");
  const s = solveArmIK(wristX, 209, "up");
  a.setArm(s.a1Deg, s.a2Deg, 0);
  const bb = new THREE.Box3().setFromObject(a.group);
  const xMm = Math.round(bb.max.x - bb.min.x);
  console.log(`lỗ xa nhất 214 mm (đo bằng mô hình): X=${xMm} (min ${Math.round(bb.min.x)} .. max ${Math.round(bb.max.x)}) — giới hạn 500`);
}
for (const [n, x, z, b] of [["cất", -120, 420, "down"], ["gắp", -72, 322, "down"], ["cờ", 336.5, 209, "up"], ["R2", 300, 120, "up"], ["R3", 330, 150, "up"], ["lửa", 210, 40, "up"]] as const) {
  const s = solveArmIK(x, z, b);
  const sv = servoAnglesFor(s);
  console.log(`${n}: S1=${sv.s1Deg.toFixed(1)} S2=${sv.s2Deg.toFixed(1)} vi phạm=[${checkArmLimits(s).join("; ") || "không"}]`);
}
