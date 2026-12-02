import fs from "fs";
import path from "path";
import * as THREE from "three";
import {
  BELT_FIT_CONFLICT,
  BOT1_PARTS,
  LASER_PLATES,
  MEASUREMENTS,
  PETG_STL_PARTS,
  PORT_BUDGET,
  R01_ROWS,
  computeBomPricedTotalVnd,
  computeBomPricedRangeVnd,
} from "../src/data/bot1ModelASpecs";
import { buildBot1ModelA, simulateMatch } from "../src/three/bot1ModelABuilder";
import type { CadMaterialLibrary } from "../src/three/materials";
import {
  generateFullBlueprintJson,
  generatePlateDxf,
  generatePlateSvg,
  generatePricedBomCsv,
} from "../src/utils/cadExporters";

/**
 * Headless Node material stub (no DOM/Canvas needed) so Three.js builds the exact 1:1 mm
 * geometry tree in Node to export valid ASCII .STL files & run AABB collision + scale scans!
 */
function createHeadlessMaterials(): CadMaterialLibrary {
  const mat = () => new THREE.MeshStandardMaterial({ color: 0x64748b });
  const phys = () => new THREE.MeshPhysicalMaterial({ color: 0x94a3b8 });
  return {
    formexDark: mat(),
    formexWhite: mat(),
    micaClear: phys(),
    augerTubeClear: phys(),
    petgSlate: mat(),
    petgDark: mat(),
    petgOrange: mat(),
    petgCyan: mat(),
    ttYellowAbs: mat(),
    ttWhiteShaft: mat(),
    motorSteel: phys(),
    wormGearBrass: phys(),
    wormShaftSteel: phys(),
    brassStandoff: phys(),
    steelFastener: phys(),
    rubberTire: mat(),
    wheelRimYellow: mat(),
    gt2BeltBlack: mat(),
    dyneemaCable: mat(),
    batteryCellBlue: mat(),
    pcbShield: mat(),
    pcbCore: mat(),
    tcsSensorBlue: mat(),
    connectorWhite: mat(),
    servoMg996Black: mat(),
    servoSg90Blue: mat(),
    ballOrange: mat(),
    ballBlue: mat(),
    flagRed: mat(),
    arenaMountain: mat(),
    arenaFireZone: mat(),
    arenaLadderSteel: mat(),
    setXRayMode: () => {},
    dispose: () => {},
  };
}

function main() {
  const outRoot = path.resolve(process.cwd(), "public/deliverables");
  const laserDir = path.join(outRoot, "laser");
  const stlDir = path.join(outRoot, "stl");
  fs.mkdirSync(laserDir, { recursive: true });
  fs.mkdirSync(stlDir, { recursive: true });

  // 1. Bản vẽ laser DXF + SVG cho mọi mảnh phẳng.
  for (const plate of LASER_PLATES) {
    fs.writeFileSync(path.join(laserDir, `${plate.plateCode}.dxf`), generatePlateDxf(plate), "utf-8");
    fs.writeFileSync(path.join(laserDir, `${plate.plateCode}.svg`), generatePlateSvg(plate), "utf-8");
  }

  // 2. Build headless 1:1 mm Three.js assembly.
  const materials = createHeadlessMaterials();
  const assembly = buildBot1ModelA(materials);

  // 3. STL cho mọi chi tiết PETG.
  const stlSummary: string[] = [];
  for (const part of PETG_STL_PARTS) {
    const stlText = assembly.exportModuleStl(part.id);
    const filename = `B1_${part.id}.stl`;
    fs.writeFileSync(path.join(stlDir, filename), stlText, "utf-8");
    const facets = (stlText.match(/facet normal/g) || []).length;
    stlSummary.push(`- \`stl/${filename}\` — ${part.name} (SL ${part.qty}, ${facets} tam giác)`);
  }

  // 4. BOM CSV + Blueprint JSON.
  fs.writeFileSync(path.join(outRoot, "BOM_BOT1_MAU_A.csv"), generatePricedBomCsv(), "utf-8");
  fs.writeFileSync(path.join(outRoot, "BOT1_MAU_A_BLUEPRINT.json"), generateFullBlueprintJson(), "utf-8");

  // 5. Kiểm chứng tỉ lệ + quét va chạm + đo R01 mọi tư thế + mô phỏng 180 s.
  const scaleChecks = assembly.runScaleChecks();
  const collisionScans = assembly.runCollisionSuite();
  const r01Measured = (["stow", "flag", "placeR1", "placeR2", "placeR3"] as const).map((p) =>
    assembly.measureR01(p)
  );
  const simEnd = simulateMatch(180);

  const reportLines: string[] = [
    `# Báo Cáo Kiểm Định Bot 1 — Mẫu A (FANROC 2026–2027 · CYAN FLAMES · Luật V4)`,
    ``,
    `- **Tỷ lệ 3D chuẩn**: 1 Three.js unit = 1.0 mm`,
    `- **Tổng số mảnh ghép**: ${BOT1_PARTS.length} mảnh (${BOT1_PARTS.filter((p) => p.status === "CHỐT").length} CHỐT + ${BOT1_PARTS.filter((p) => p.status === "CHƯA ĐO").length} CHƯA ĐO)`,
    `- **Tổng các món BOM đã có giá thật**: ${(() => { const [lo, hi] = computeBomPricedRangeVnd(); return lo === hi ? `${lo.toLocaleString("vi-VN")} ₫` : `${lo.toLocaleString("vi-VN")} – ${hi.toLocaleString("vi-VN")} ₫ (khoảng — MG996R/TCS3200 theo giá thị trường, khớp BOM giấy)`; })()} (CHƯA CHỐT tổng tuyệt đối — còn món chưa có giá; KIT TT 2.999M chỉ tham khảo, không cộng vào tổng)`,
    `- **Mô phỏng 180 s (timeline kịch bản)**: điểm robot ${simEnd.score}đ, ${simEnd.ballsPlaced}/12 bóng đã đặt, cờ ${simEnd.flagPlanted ? "đã cắm" : "CHƯA cắm"} (timeline mới Lệnh 03: 0 bóng R1 — bóng xanh vào R2/R3; R1 không đặt vì tay không tới 316,8 mm > 300 mm). Sim vật lý mới (bot1SimPhysics.ts, bóng tích phân 1/240 s, headless — scripts/verify-physics.ts): 13 PASS/0 FAIL — rollback tối đa 29,9 mm trong chuỗi (4,0 mm khi dừng băng), đọc màu 10/10, đặt 5 R2 + 5 Khu Chữa Cháy, 0 vi phạm giới hạn servo dọc đường mang (S1 [7,0°; 179,2°] sau kẹp lật −52° — N-P1-08).`,
    ``,
    `## 0. MÂU THUẪN CẦN QUYẾT — ${BELT_FIT_CONFLICT.title}`,
    `- Bao nhỏ nhất khi đặt băng chéo 45° ≈${BELT_FIT_CONFLICT.diagonalMinBboxMm} mm < hộp cất 300 mm ✓ VỪA (Lệnh 03 Q1 — mâu thuẫn cũ đã giải quyết bằng băng 45°; số đo cất đo lại bằng code: 281 mm, xem §3).`,
    ...BELT_FIT_CONFLICT.options.map((o) => `- ${o}`),
    ``,
    `## 1. Kiểm định tỷ lệ 1:1 mm (3 phép đo trực tiếp trên Box3 Three.js)`,
    ...scaleChecks.map(
      (s) => `- **${s.label}**: kỳ vọng \`${s.expectedMm}\` · đo thực tế \`${s.measuredMm}\` → **${s.pass ? "ĐẠT" : "LỖI"}**`
    ),
    ``,
    `## 2. Kết quả quét va chạm OBB–SAT theo từng mesh (lắp ráp + phân rã 25/50/75%)`,
    ...collisionScans.map((c) => {
      const details =
        c.intersections.length === 0
          ? "0 va chạm ngoài ý muốn"
          : c.intersections.map((p) => `${p.a} ↔ ${p.b} (${p.overlapMm} mm)`).join("; ");
      return `- **Phân rã ${c.level}%**: kiểm ${c.pairsChecked} cặp mảnh → **${c.unexpectedCount === 0 ? "ĐẠT" : "CẦN SỬA"}** (${details})`;
    }),
    ``,
    `## 3. Đo bao hình R01 trên mô hình 3D (mọi tư thế)`,
    ...r01Measured.map(
      (r) => `- **${r.pose}**: X ${r.xMm} × Y ${r.yMm} × Z ${r.zMm} mm (X ${r.minX}…${r.maxX})`
    ),
    ``,
    `## 4. Bảng kiểm R01 (số brief + số đo trên mô hình + verdict)`,
    ...R01_ROWS.map((r) => `- **${r.pose} — ${r.measure}**: brief \`${r.briefMm} mm\`, mô hình đo \`${r.modelMm !== null ? `${r.modelMm} mm` : "—"}\`, giới hạn ${r.limitMm} mm → **${r.verdict}** (${r.datum})`),
    ``,
    `## 5. Ngân sách cổng ThingBot (4/4 TT · 5/5 servo — dùng hết)`,
    ...PORT_BUDGET.map((p) => `- **${p.port}**: ${p.device} — ${p.task} (${p.detail})`),
    ``,
    `## 6. Danh sách file STL PETG đã xuất (${PETG_STL_PARTS.length} file)`,
    ...stlSummary,
    ``,
    `## 7. Phép đo / phép thử phải làm trước khi cắt (CG-2)`,
    ...MEASUREMENTS.map((m) => `- **${m.code} — ${m.name}**: ${m.status} (chặn: ${m.blocks})`),
  ];

  fs.writeFileSync(path.join(outRoot, "R01_PORT_COLLISION_REPORT.md"), reportLines.join("\n"), "utf-8");

  console.log("=== DELIVERABLES GENERATED (BOT 1 — MAU A) ===");
  console.log(`Laser plates: ${LASER_PLATES.length * 2} files (DXF + SVG)`);
  console.log(`PETG STL files: ${PETG_STL_PARTS.length} files`);
  console.log("Scale checks:");
  for (const s of scaleChecks) {
    console.log(`  [${s.pass ? "PASS" : "FAIL"}] ${s.label}: ${s.measuredMm}`);
  }
  console.log("AABB Collision scans:");
  for (const c of collisionScans) {
    console.log(`  [${c.unexpectedCount === 0 ? "PASS" : "FAIL"}] ${c.level}% (${c.pairsChecked} pairs): ${c.intersections.length} collisions`);
    for (const col of c.intersections) {
      console.log(`     CLASH: ${col.a} <-> ${col.b} overlap=${col.overlapMm}mm`);
    }
  }
  console.log("R01 measured:");
  for (const r of r01Measured) {
    console.log(`  ${r.pose}: X ${r.xMm} Y ${r.yMm} Z ${r.zMm}`);
  }
  console.log(`Sim 180s: score ${simEnd.score} (timeline mới Lệnh 03, tổng 140), balls ${simEnd.ballsPlaced}/12, flag ${simEnd.flagPlanted}`);

  assembly.dispose();
}

main();
