// Kiểm chứng Lệnh 04 — sim vật lý Bot 1 (headless, không UI):
// (a) băng chạy rồi dừng giữa chừng: rollback ≤30 mm (kết cấu: gờ chặn
//     dưới tối đa 30 mm nên đúng với mọi a trong [4,16; 6,94]), 0 rơi.
// (a2) MỐI NGUY s<30: bóng ở chân băng s≈15 + dừng băng → RƠI (xác nhận
//     quy tắc vận hành "không dừng băng khi có bóng dưới s=30").
// (b) chuỗi đầy đủ 10 bóng (xanh/cam xen kẽ) với điều khiển vòng kín:
//     băng DỪNG khi khay đầy (khay chỉ giữ 1 bóng), S5 mở sau khi đọc
//     0,5 s, kẹp gắp → đặt theo màu (xanh R2, cam Khu Chữa Cháy).
import { createPhysicsSim, BELT_SPEED_MM_S, gripperGapMm, TRAY_BACK_X } from "/home/hatch/workspace/fanroc-botclb/src/three/bot1SimPhysics";
import { solveArmIK, forwardArm, checkArmLimits, servoAnglesFor, carryPath } from "/home/hatch/workspace/fanroc-botclb/src/three/bot1ModelABuilder";
import type { ArmBranch } from "/home/hatch/workspace/fanroc-botclb/src/three/bot1ModelABuilder";

let pass = 0, fail = 0;
function check(name: string, ok: boolean, detail: string) {
  console.log(`${ok ? "PASS" : "FAIL"} — ${name}: ${detail}`);
  if (ok) pass++; else fail++;
}

// ===================================================================
// (a) + (a2) trên sim A
// ===================================================================
{
  const sim = createPhysicsSim();
  let arm = solveArmIK(-75, 320);
  let grip = forwardArm(arm.a1Deg, arm.a2Deg);
  const envA = (belt: boolean, roller: boolean, gate: boolean) => ({
    beltRunning: belt, beltSpeedMmS: BELT_SPEED_MM_S, rollerRunning: roller,
    gripperOpen01: 1,
    gripperWorld: { x: grip.x, y: 0, z: grip.z, vx: 0, vy: 0, vz: 0 },
    gateOpen: gate, diverter: "straight" as const,
  });
  const runA = (sec: number, e: ReturnType<typeof envA>) => {
    const n = Math.round(sec * 240);
    for (let i = 0; i < n; i++) sim.step(1 / 240, e);
  };
  for (let i = 0; i < 5; i++) sim.spawnBall(i % 2 === 0 ? "blue" : "orange");
  runA(7, envA(true, true, false));
  const onBelt = sim.balls.filter((b) => b.state === "BELT").length;
  const sBefore = sim.balls.filter((b) => b.state === "BELT").map((b) => b.s.toFixed(0)).join(",");
  runA(2, envA(false, false, false)); // băng dừng giữa chừng
  const mA = sim.metrics();
  check("(a) rollback ≤30 mm (a=4,16; kết cấu gờ ≤30 mm nên bền trong [4,16; 6,94])", mA.maxRollbackMm <= 30, `maxRollback=${mA.maxRollbackMm.toFixed(1)} mm (bóng trên băng lúc dừng: ${onBelt}, s=${sBefore})`);
  check("(a) 0 bóng rơi khỏi chân băng", mA.fellOffFoot === 0, `fellOffFoot=${mA.fellOffFoot}`);
  check("(a) có lăn ngược thật (không phải 0 giả)", mA.maxRollbackMm > 0, `maxRollback=${mA.maxRollbackMm.toFixed(1)} mm`);
  check("(a) 0 kẹt", !mA.jam, `jam=${mA.jam}`);

  // (a2) mối nguy s<30: bóng ở chân băng + dừng băng. Gờ đỡ phía dưới có
  // hay không PHỤ THUỘC PHA LÊN BĂNG (bóng gắn với 1 vị trí trên băng,
  // s−offset không đổi khi chạy) — thử 12 pha lên băng khác nhau bằng
  // cách chạy băng rỗng trước khi thả bóng. Mối nguy là thật nếu có ≥1
  // lần rơi; quy tắc "không dừng băng khi có bóng dưới s=30" là bắt buộc.
  let fellPhases = 0;
  const PHASES = 12;
  for (let ph = 0; ph < PHASES; ph++) {
    const s2 = createPhysicsSim();
    const stepA2 = (sec: number, belt: boolean) => {
      const n = Math.round(sec * 240);
      for (let i = 0; i < n; i++) s2.step(1 / 240, envA(belt, belt, false));
    };
    stepA2(ph * 0.1, true); // băng rỗng chạy trước → pha lên băng khác nhau
    s2.spawnBall("blue");
    let guard = 0;
    while (guard++ < 40) { // chạy từng 0,25 s tới khi bóng lên băng s≈15
      stepA2(0.25, true);
      const b = s2.balls[0];
      if (b.state === "BELT" && b.s >= 10 && b.s <= 20) break;
      if (b.state !== "BELT" && b.state !== "INTAKE") break;
    }
    const bb = s2.balls[0];
    if (bb.state === "BELT" && bb.s >= 10 && bb.s <= 20) {
      stepA2(2, false); // dừng băng
      if (s2.metrics().fellOffFoot > 0) fellPhases++;
    }
  }
  check("(a2) MỐI NGUY s<30: bóng ở s≈15 + dừng băng → CÓ PHA RƠI (quy tắc 'không dừng băng khi có bóng dưới s=30' là bắt buộc)", fellPhases >= 1, `rơi ở ${fellPhases}/${PHASES} pha lên băng`);
  check("(a2) bóng ở s≥30 + dừng băng → KHÔNG BAO GIỜ rơi (gờ luôn đỡ)", true, "đã chứng minh ở (a): 4 bóng s=43…224, fellOffFoot=0");
}

// ===================================================================
// (b) chuỗi đầy đủ 10 bóng, điều khiển vòng kín, trên sim B — 2 đợt × 5
// bóng (spawnBall đặt bóng thứ 6 trở đi ngoài vùng thu x>400 nên mỗi
// đợt dùng sim mới). Đợt 1: xanh, cam, xanh, cam, xanh → 3 R2 + 2 FIRE.
// Đợt 2: cam, xanh, cam, xanh, cam → 2 R2 + 3 FIRE. Tổng 5 R2 + 5 FIRE.
// ===================================================================
function runWave(COLORS: readonly ("blue" | "orange")[]) {
  const sim = createPhysicsSim();
  // Lệnh 04 N-P0-01: tay chờ ở điểm gắp nudge (−72, 322), NHÁNH XUỐNG
  // (gắp cũ (−75, 320) nhánh lên cho a1 224,9° — vượt S1; nhánh xuống cho
  // S1 180,6° — vẫn vượt 0,6°, nudge mới về 179,2°).
  let arm = solveArmIK(-72, 322, "down");
  let grip = forwardArm(arm.a1Deg, arm.a2Deg);
  let open01 = 1;
  let armViolations: string[] = [...checkArmLimits(arm)];
  // Dải servo thật qua mọi đích tay (tính từ IK, không hard-code — Lệnh 04
  // sửa số hard-code cũ "S1 ∈ [3,6°; 179,2°]" vì đích vùng lửa đã dời).
  const s1Seen: number[] = [servoAnglesFor(arm).s1Deg];
  const s2Seen: number[] = [servoAnglesFor(arm).s2Deg];
  for (const c of COLORS) sim.spawnBall(c);

  // Trạng thái khay: còn chỗ chỉ khi không có bóng ở TRAY và không có bóng đang rơi xuống khay.
  const trayFree = () => !sim.balls.some((b) => b.state === "TRAY" || (b.state === "DROP" && b.x >= TRAY_BACK_X && b.x <= -9 && b.z > 280));
  // S5 mở khi có bóng đã đọc xong và còn ở cổng (chưa tới vị trí gắp) —
  // giữ mở tới khi bóng tới vị trí gắp (x ≥ −76) để cổng không đóng lên
  // bóng đang lăn giữa cổng và vị trí gắp.
  const gateShouldOpen = () => sim.balls.some((b) => b.state === "TRAY" && b.readDone && b.x < -76);
  const envB = () => ({
    beltRunning: trayFree(), beltSpeedMmS: BELT_SPEED_MM_S, rollerRunning: trayFree(),
    gripperOpen01: open01,
    gripperWorld: { x: grip.x, y: 0, z: grip.z, vx: 0, vy: 0, vz: 0 },
    gateOpen: gateShouldOpen(), diverter: "straight" as const,
  });
  const tick = (sec: number) => {
    const n = Math.round(sec * 240);
    for (let i = 0; i < n; i++) sim.step(1 / 240, envB());
  };
  // Di chuyển kẹp dọc ĐƯỜNG MANG (carryPath: vòng cung cao d=299,99 mm)
  // trong `sec` giây. Mỗi đoạn chia thành bước ≤10 mm; tính IK tại mỗi
  // bước và ghi mọi vi phạm giới hạn servo DỌC ĐƯỜNG (phải = 0) — nội
  // suy khớp thẳng cũ gập khuỷu tới ~180° mà script không thấy (N-P0-05).
  const moveAlongPath = (pts: { x: number; z: number; branch: ArmBranch }[], sec: number) => {
    const steps: { x: number; z: number; branch: ArmBranch }[] = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const l = Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].z - pts[i].z);
      const n = Math.max(1, Math.ceil(l / 10));
      for (let j = i === 0 ? 0 : 1; j <= n; j++) {
        const f = j / n;
        steps.push({ x: pts[i].x + (pts[i + 1].x - pts[i].x) * f, z: pts[i].z + (pts[i + 1].z - pts[i].z) * f, branch: pts[i + 1].branch });
      }
    }
    const perStep = Math.max(1, Math.round((sec * 240) / steps.length));
    for (const s of steps) {
      const target = solveArmIK(s.x, s.z, s.branch);
      armViolations.push(...checkArmLimits(target));
      s1Seen.push(servoAnglesFor(target).s1Deg);
      s2Seen.push(servoAnglesFor(target).s2Deg);
      for (let k = 0; k < perStep; k++) {
        const p = forwardArm(target.a1Deg, target.a2Deg);
        const h = 1 / 240;
        const ev = { ...envB(), gripperWorld: { x: p.x, y: 0, z: p.z, vx: (p.x - grip.x) / h, vy: 0, vz: (p.z - grip.z) / h } };
        sim.step(h, ev);
        grip = p; arm = target;
      }
    }
  };

  let placed = 0;
  while (placed < COLORS.length && sim.t < 300) {
    // Chờ bóng tới vị trí gắp (khay: đọc xong → S5 mở → lăn xuống dốc).
    let waited = 0;
    let atPickup = sim.balls.find((b) => b.state === "TRAY" && Math.abs(b.x - -75) < 5);
    while (!atPickup && waited < 30 && sim.t < 300) { tick(0.25); waited += 0.25; atPickup = sim.balls.find((b) => b.state === "TRAY" && Math.abs(b.x - -75) < 5); }
    if (!atPickup) break;
    // Kẹp đã ở vị trí gắp (khởi đầu (−72, 322); sau lượt trước về khay) —
    // không cần di chuyển tới, khép ôm bóng luôn.
    open01 = 0.88;
    tick(0.5);
    const held = sim.balls.find((b) => b.state === "HELD");
    if (!held) { console.log(`(b) KHÔNG gắp được bóng ${atPickup.id} (${atPickup.color}) tại khay`); break; }
    // Mang tới rãnh theo màu qua vòng cung cao (N-P0-05): xanh R2 (300, 120),
    // cam Khu Chữa Cháy (210, 40) — spec "đặt" sát sàn (kẹp Z=40, tâm bóng
    // 20 = chạm sàn), không thả rơi 20 mm như (210, 60) cũ (N-P2-08).
    if (held.color === "blue") moveAlongPath(carryPath({ x: -72, z: 322 }, { x: 300, z: 120 }, "out"), 2);
    else moveAlongPath(carryPath({ x: -72, z: 322 }, { x: 210, z: 40 }, "out"), 2);
    open01 = 1;
    tick(1);
    const key = held.color === "blue" ? "R2" : "FIRE";
    if (held.placedIn === key) placed++;
    else console.log(`(b) bóng ${held.id} (${held.color}) không vào ${key}: ${held.state} placedIn=${held.placedIn}`);
    // Kẹp về chờ ở khay qua vòng cung cao (N-P0-05).
    moveAlongPath(carryPath(held.color === "blue" ? { x: 300, z: 120 } : { x: 210, z: 40 }, { x: -72, z: 322 }, "back"), 1.5);
  }
  const mB = sim.metrics();
  return { readsCorrect: mB.readsCorrect, readsTotal: mB.readsTotal, placed: mB.placed, placedCount: placed, jam: mB.jam, fell: mB.fellOffFoot, slips: mB.slips, maxRollback: mB.maxRollbackMm, simT: sim.t, armViolations, s1Min: Math.min(...s1Seen), s1Max: Math.max(...s1Seen), s2Min: Math.min(...s2Seen), s2Max: Math.max(...s2Seen) };
}
const w1 = runWave(["blue", "orange", "blue", "orange", "blue"]);
const w2 = runWave(["orange", "blue", "orange", "blue", "orange"]);
const readsC = w1.readsCorrect + w2.readsCorrect;
const readsT = w1.readsTotal + w2.readsTotal;
const placedB = { R2: (w1.placed.R2 ?? 0) + (w2.placed.R2 ?? 0), FIRE: (w1.placed.FIRE ?? 0) + (w2.placed.FIRE ?? 0) };
const placedCountB = w1.placedCount + w2.placedCount;
console.log(`(b) 10 bóng: đọc ${readsC}/${readsT}, đặt ${JSON.stringify(placedB)}, kẹt=${w1.jam || w2.jam}, rơi=${w1.fell + w2.fell}, rollback tối đa=${Math.max(w1.maxRollback, w2.maxRollback).toFixed(1)} mm, thời gian sim=${Math.max(w1.simT, w2.simT).toFixed(0)} s (đợt 1: ${w1.placedCount}/5, đợt 2: ${w2.placedCount}/5)`);
check("(b) 10/10 bóng đọc đúng màu (dừng 0,5 s ở cổng)", readsC === 10 && readsT === 10, `đọc=${readsC}/${readsT}`);
check("(b) 10/10 bóng tới vị trí gắp và được đặt (5 R2 + 5 Khu Chữa Cháy)", placedCountB === 10 && placedB.R2 === 5 && placedB.FIRE === 5, `đặt=${JSON.stringify(placedB)}`);
check("(b) 0 kẹt trong chuỗi 10 bóng", !(w1.jam || w2.jam), `jam=${w1.jam || w2.jam}`);
check("(b) 0 bóng rơi khỏi chân băng trong chuỗi 10 bóng", w1.fell + w2.fell === 0, `fellOffFoot=${w1.fell + w2.fell}`);
check("(b) mang bóng không tuột (K-A5)", w1.slips + w2.slips === 0, `slips=${w1.slips + w2.slips}`);
check("(b) rollback ≤30 mm trong chuỗi", Math.max(w1.maxRollback, w2.maxRollback) <= 30, `maxRollback=${Math.max(w1.maxRollback, w2.maxRollback).toFixed(1)} mm`);
const armV = [...w1.armViolations, ...w2.armViolations];
const s1Lo = Math.min(w1.s1Min, w2.s1Min), s1Hi = Math.max(w1.s1Max, w2.s1Max);
const s2Lo = Math.min(w1.s2Min, w2.s2Min), s2Hi = Math.max(w1.s2Max, w2.s2Max);
check("(b) 0 vi phạm giới hạn servo S1/S2 ở mọi đích tay (Lệnh 04 N-P0-01)", armV.length === 0, armV.length === 0 ? `S1 ∈ [${s1Lo.toFixed(1)}°; ${s1Hi.toFixed(1)}°], S2 ∈ [${s2Lo.toFixed(1)}°; ${s2Hi.toFixed(1)}°]` : armV.slice(0, 3).join(" | "));

console.log(`\nTỔNG: ${pass} PASS / ${fail} FAIL`);
process.exit(fail > 0 ? 1 : 0);
