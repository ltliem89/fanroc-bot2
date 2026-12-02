// Quét vi phạm giới hạn servo dọc trận 180 s (Lệnh 04 N-P0-05 + N-P1-08):
// (1) chạy simulateMatch mỗi 0,05 s, tính S1 = a1+60°, S2 = độ gập khuỷu
// từ a1/a2, đếm vi phạm (S1 ngoài [0°; 180°], S2 > 135°). Đường mang cũ
// cho 96 vi phạm/180 s; đường cung cao mới phải cho 0.
// (2) QUÉT MỊN TRỰC TIẾP trên đường carryPath mỗi 0,05 mm (N-P1-08):
// quét thời gian 0,05 s BỎ SÓT dip S1 rộng ~3,4 mm (kẹp lật −59° cho
// S1min thật 0,017° trong khi sweep báo 3,1°) — phải quét đường trực
// tiếp, không chỉ lấy mẫu thời gian.
import { simulateMatch, SERVO_S1_OFFSET_DEG, carryPath, solveArmIK, servoAnglesFor } from "/home/hatch/workspace/fanroc-botclb/src/three/bot1ModelABuilder";

let viol = 0, violS1 = 0, violS2 = 0;
let worstBend = 0, worstBendT = 0;
let s1Min = 1e9, s1Max = -1e9;
const samples: string[] = [];
for (let t = 0; t <= 180.0001; t += 0.05) {
  const sim = simulateMatch(t);
  const a1 = sim.arm.a1Deg, a2 = sim.arm.a2Deg;
  const s1 = a1 + SERVO_S1_OFFSET_DEG;
  const raw = ((a1 - a2) % 360 + 360) % 360;
  const bend = raw > 180 ? 360 - raw : raw;
  s1Min = Math.min(s1Min, s1); s1Max = Math.max(s1Max, s1);
  if (bend > worstBend) { worstBend = bend; worstBendT = t; }
  let v = "";
  if (s1 < 0 || s1 > 180) { viol++; violS1++; v += ` S1=${s1.toFixed(1)}`; }
  if (bend > 135) { viol++; violS2++; v += ` bend=${bend.toFixed(1)}`; }
  if (v && samples.length < 12) samples.push(`t=${t.toFixed(2)}s a1=${a1.toFixed(1)} a2=${a2.toFixed(1)}${v}`);
}
const final = simulateMatch(180);
console.log(`sweep 180 s (bước 0,05 s, 3601 mẫu): vi phạm=${viol} (S1=${violS1}, S2=${violS2})`);
console.log(`S1 toàn trận [${s1Min.toFixed(1)}°; ${s1Max.toFixed(1)}°]; khuỷu tối đa ${worstBend.toFixed(1)}° tại t=${worstBendT.toFixed(2)} s`);
console.log(`điểm cuối trận: ${final.score}đ, bóng đặt ${final.ballsPlaced}/12, cờ ${final.flagPlanted ? "đã cắm" : "CHƯA cắm"}`);
if (samples.length) console.log("vi phạm đầu:\n" + samples.join("\n"));

// --- (2) Quét mịn đường carryPath mỗi 0,05 mm ---
const PICKUP = { x: -72, z: 322 };
const STOW = { x: -120, z: 420 };
const TARGETS = [
  ["R2", { x: 300, z: 120 }],
  ["R3", { x: 330, z: 150 }],
  ["FIRE", { x: 210, z: 40 }],
  ["FLAG", { x: 336.5, z: 209 }],
] as const;
let fineViol = 0;
let fineMin = 1e9;
for (const [name, target] of TARGETS) {
  const from = name === "FLAG" ? STOW : PICKUP;
  for (const dir of ["out", "back"] as const) {
    const pts = dir === "out" ? carryPath(from, target, "out") : carryPath(target, STOW, "back");
    let mn = 1e9, mnAt = "";
    for (let i = 0; i < pts.length - 1; i++) {
      const l = Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].z - pts[i].z);
      const n = Math.max(1, Math.ceil(l / 0.05));
      for (let j = 0; j <= n; j++) {
        const f = j / n;
        const x = pts[i].x + (pts[i + 1].x - pts[i].x) * f;
        const z = pts[i].z + (pts[i + 1].z - pts[i].z) * f;
        const sol = solveArmIK(x, z, pts[i + 1].branch);
        const { s1Deg, s2Deg } = servoAnglesFor(sol);
        if (s1Deg < mn) { mn = s1Deg; mnAt = `(${x.toFixed(1)}, ${z.toFixed(1)})`; }
        if (s1Deg < 0 || s1Deg > 180 || s2Deg > 135) fineViol++;
      }
    }
    fineMin = Math.min(fineMin, mn);
    console.log(`quét mịn ${dir.toUpperCase()} ${name}: S1min=${mn.toFixed(3)}° tại ${mnAt}`);
  }
}
// Đoạn cất→gắp (lerp thẳng s∈[7,8), nhánh xuống) — không qua carryPath.
{
  let mn = 1e9;
  for (let j = 0; j <= 2000; j++) {
    const f = j / 2000;
    const x = STOW.x + (PICKUP.x - STOW.x) * f;
    const z = STOW.z + (PICKUP.z - STOW.z) * f;
    const { s1Deg } = servoAnglesFor(solveArmIK(x, z, "down"));
    mn = Math.min(mn, s1Deg);
  }
  fineMin = Math.min(fineMin, mn);
  console.log(`quét mịn cất→gắp: S1min=${mn.toFixed(2)}°`);
}
console.log(`quét mịn đường mang: S1min toàn bộ=${fineMin.toFixed(3)}°, vi phạm=${fineViol}`);
console.log(viol === 0 && fineViol === 0 ? "PASS — 0 vi phạm giới hạn dọc trận + dọc đường mang" : "FAIL — còn vi phạm giới hạn dọc trận/đường mang");
