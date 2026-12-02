// ============================================================================
// BOT 1 — MẪU A: builder Three.js (1 unit = 1 mm) + mô phỏng trận đấu 180 s.
// Hệ tọa độ robot: gốc tại tâm khung, mặt đất Z=0, +X hướng trước (về phía
// núi), +Y sang trái, +Z lên. Tay làm việc trong mặt phẳng X–Z (Y=0).
// ============================================================================
import * as THREE from "three";
import { STLExporter } from "three/addons/exporters/STLExporter.js";
import {
  BELT_FIT_CONFLICT,
  BOT1_CONSTANTS as C,
  BOT1_PARTS,
  BOT1_POSES,
  EXPECTED_CONTACT_PAIRS,
  MATCH_SCORE,
  MATCH_TIMELINE,
  R01_ROWS,
  SCALE_CHECKS,
  type PartId,
  type PoseId,
} from "../data/bot1ModelASpecs";
import type { CadMaterialLibrary } from "./materials";

// ---------------------------------------------------------------------------
// Động học tay 2 bậc (IK nhánh khuỷu lên) — góc hình học, độ, từ trục +X,
// dương về +Z. Vai tại (82, 0, 300); E01 = 160; E02 = 140.
// ---------------------------------------------------------------------------
export type ArmBranch = "up" | "down"; // khuỷu lên (tư thế làm việc xa) / khuỷu xuống (tư thế gần: cất, gắp khay)

export interface ArmSolution {
  a1Deg: number;
  a2Deg: number;
  reachable: boolean;
  dist: number;
  elbowBendDeg: number; // độ gập khuỷu khỏi tư thế thẳng (0–135°)
  branch: ArmBranch;
  elbowPos: { x: number; z: number };
}

// Lệnh 04 N-P0-01: 2 nhánh IK. Nhánh lên (a1 = base + off) đúng cho tư thế
// làm việc xa (cờ/R2/R3/vùng lửa); nhánh xuống (a1 = base − off) đúng cho
// tư thế gần (cất, gắp khay) — nhánh lên cho gắp khay a1 = 224,9° (vượt
// S1) và cho cất khuỷu 149,1° (vượt S2). Độ gập khuỷu chỉ phụ thuộc d nên
// giống nhau ở cả 2 nhánh; chỉ a1/a2 và vị trí khuỷu khác nhau.
export function solveArmIK(tx: number, tz: number, branch: ArmBranch = "up"): ArmSolution {
  const sx = C.shoulder.x;
  const sz = C.shoulder.z;
  const dx = tx - sx;
  const dz = tz - sz;
  const d = Math.hypot(dx, dz);
  const L1 = C.armL1Mm;
  const L2 = C.armL2Mm;
  const reachable = d <= L1 + L2 && d >= Math.abs(L1 - L2);
  const dc = Math.min(Math.max(d, Math.abs(L1 - L2) + 0.01), L1 + L2 - 0.01);
  const base = Math.atan2(dz, dx);
  const off = Math.acos((L1 * L1 + dc * dc - L2 * L2) / (2 * L1 * dc));
  const a1 = branch === "up" ? base + off : base - off; // khuỷu lên / xuống
  const ex = sx + L1 * Math.cos(a1);
  const ez = sz + L1 * Math.sin(a1);
  const a2 = Math.atan2(tz - ez, tx - ex);
  const interior = Math.acos(
    Math.min(1, Math.max(-1, (L1 * L1 + L2 * L2 - dc * dc) / (2 * L1 * L2)))
  );
  const elbowBendDeg = 180 - (interior * 180) / Math.PI;
  return {
    a1Deg: (a1 * 180) / Math.PI,
    a2Deg: (a2 * 180) / Math.PI,
    reachable,
    dist: d,
    elbowBendDeg,
    branch,
    elbowPos: { x: ex, z: ez },
  };
}

// Lệnh 04 N-P0-01: quy ước servo ↔ hình học (ĐỊNH NGHĨA, thay cho quy ước
// suy đoán cũ servo = a1 + 105° — quy ước đó đẩy cất tới 224° nên SAI).
// S1 (vai, MG996R): servo = a1 + 60° (gá còi: servo 60° ↔ tay vai nằm ngang
// hướng +X, a1 = 0°). Dải cần: a1 ∈ [−53,0°; 119,2°] → servo [7,0°; 179,2°]
// ⊂ [0°; 180°] — vừa (biên mỏng nhất 7,0° ở dây cung lật về vùng lửa,
// kẹp lật −52° — N-P1-08, quét mịn mỗi 0,05 mm; số cũ [2,2°; 179,9°]
// là SAI — biên 2,2° không tồn tại).
// S2 (khuỷu, MG996R): servo = độ gập khuỷu (truyền trực tiếp, 0° = tay
// thẳng). Dải cần: [8,5°; 117°] ⊂ [0°; 135°] (giới hạn thiết kế S2).
export const SERVO_S1_OFFSET_DEG = 60;
export const SERVO_S1_MIN_DEG = 0;
export const SERVO_S1_MAX_DEG = 180;
export const SERVO_S2_MIN_DEG = 0;
export const SERVO_S2_MAX_DEG = 135;
export function servoAnglesFor(sol: ArmSolution): { s1Deg: number; s2Deg: number } {
  return { s1Deg: sol.a1Deg + SERVO_S1_OFFSET_DEG, s2Deg: sol.elbowBendDeg };
}
// Vi phạm giới hạn servo do setArm kẹp (đọc từ bên ngoài để kiểm chứng).
export const armLimitViolations: string[] = [];
export function checkArmLimits(sol: ArmSolution): string[] {
  const { s1Deg, s2Deg } = servoAnglesFor(sol);
  const bad: string[] = [];
  if (s1Deg < SERVO_S1_MIN_DEG || s1Deg > SERVO_S1_MAX_DEG)
    bad.push(`S1 ${s1Deg.toFixed(1)}° ngoài [0°; 180°] (a1 ${sol.a1Deg.toFixed(1)}°)`);
  if (s2Deg < SERVO_S2_MIN_DEG || s2Deg > SERVO_S2_MAX_DEG)
    bad.push(`S2 ${s2Deg.toFixed(1)}° ngoài [0°; 135°] (gập khuỷu)`);
  if (!sol.reachable) bad.push(`đích cách vai ${sol.dist.toFixed(1)} mm ngoài tầm với 20–300 mm`);
  return bad;
}

export function forwardArm(a1Deg: number, a2Deg: number): { x: number; z: number } {
  const a1 = (a1Deg * Math.PI) / 180;
  const a2 = (a2Deg * Math.PI) / 180;
  return {
    x: C.shoulder.x + C.armL1Mm * Math.cos(a1) + C.armL2Mm * Math.cos(a2),
    z: C.shoulder.z + C.armL1Mm * Math.sin(a1) + C.armL2Mm * Math.sin(a2),
  };
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (u: number) => {
  const t = clamp01(u);
  return t * t * (3 - 2 * t);
};
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;

// ---------------------------------------------------------------------------
// MÔ PHỎNG TRẬN ĐẤU 180 s — hàm thuần (không phụ thuộc Three.js).
// ---------------------------------------------------------------------------
export type BallColor = "blue" | "orange";
export type BallState =
  | "queue" | "intake" | "belt" | "read" | "lane" | "carried" | "placed";

export interface SimBall {
  id: number;
  color: BallColor;
  target: string;
  targetKey: "R1" | "R2" | "R3" | "FIRE";
  points: number;
  state: BallState;
  pos: { x: number; y: number; z: number }; // tọa độ THẾ GIỚI (sân)
  placedAt: number | null;
}

export interface SimState {
  t: number;
  phaseName: string;
  score: number;
  ballsPlaced: number;
  flagPlanted: boolean;
  flagState: "stored" | "carried" | "planted";
  arm: {
    a1Deg: number;
    a2Deg: number;
    gripperOpen01: number; // 1 = mở (khe 44 mm), 0 = khép (khe 10 mm), 0.88 ≈ ôm bóng Ø40
    wristDeg: number; // cổ tay thụ động: giữ kẹp thẳng đứng (= −a2)
    holding: "flag" | "ball-blue" | "ball-orange" | "none";
    gripperLocal: { x: number; z: number };
  };
  robotBase: { x: number; y: number; yawDeg: number };
  s5Deg: number; // cửa đọc: 0 mở / 90 đóng
  s4Deg: number; // cửa phân luồng: Lệnh 04 S4 ĐỖ = 0 luôn (vòng phụ đã bỏ; phân loại bằng tay gắp)
  beltOffsetMm: number;
  rollerDeg: number;
  balls: SimBall[];
  events: string[];
  hideUnlistedBalls?: boolean; // vật lý: chỉ hiện bóng đã spawn (ẩn bóng chưa thả)
}

interface BallLeg {
  ball: number;
  color: BallColor;
  targetKey: "R1" | "R2" | "R3" | "FIRE";
  target: string;
  points: number;
  t0: number;
  phase: string;
}

function buildLegs(): BallLeg[] {
  const legs: BallLeg[] = [];
  for (const phase of MATCH_TIMELINE) {
    phase.legs.forEach((leg, idx) => {
      // Leg ball: 0 của pha "Cắm cờ" là cờ, không phải bóng — cờ được xử lý
      // riêng trong simulateMatch, không đưa vào danh sách 12 bóng.
      if (leg.ball <= 0) return;
      const targetKey =
        leg.target === "Rãnh R1" ? "R1"
        : leg.target === "Rãnh R2" ? "R2"
        : leg.target === "Rãnh R3" ? "R3"
        : "FIRE";
      legs.push({
        ball: leg.ball,
        color: leg.color,
        targetKey,
        target: leg.target,
        points: leg.points,
        t0: phase.t0 + idx * 10,
        phase: phase.name,
      });
    });
  }
  return legs;
}

const LEGS = buildLegs();

const PLACE_TARGETS: Record<"R1" | "R2" | "R3" | "FIRE", { x: number; z: number }> = {
  R1: { x: C.ballCenterX.R1, z: C.ballCenterZ.R1 + 20 },
  R2: { x: C.ballCenterX.R2, z: C.ballCenterZ.R2 + 20 },
  R3: { x: C.ballCenterX.R3, z: C.ballCenterZ.R3 + 20 },
  FIRE: { x: 210, z: 40 }, // Lệnh 04: dời vào 20 mm (từ 230) để biên tầm với 0,8 → 10,2 mm (cách vai 289,8 mm) — vẫn trong ô 600×600 (cách mép gần 70 mm)
};

// Tầm với tới điểm đặt (tính 1 lần): R1 (270,45) cách vai 316,8 mm > tay
// 160+140 = 300 mm → KHÔNG TỚI (IK kẹp lại, kẹp dừng ngắn 16,8 mm).
// FIRE (210,40) cách 289,8 mm — biên 10,2 mm (Lệnh 04 dời vào 20 mm từ (230,40) biên 0,8 mm). R3 biên 10,2 mm.
const PLACE_REACHABLE: Record<"R1" | "R2" | "R3" | "FIRE", boolean> = {
  R1: solveArmIK(PLACE_TARGETS.R1.x, PLACE_TARGETS.R1.z).reachable,
  R2: solveArmIK(PLACE_TARGETS.R2.x, PLACE_TARGETS.R2.z).reachable,
  R3: solveArmIK(PLACE_TARGETS.R3.x, PLACE_TARGETS.R3.z).reachable,
  FIRE: solveArmIK(PLACE_TARGETS.FIRE.x, PLACE_TARGETS.FIRE.z).reachable,
};
const QUEUE_LOCAL: Array<{ x: number; y: number }> = [
  { x: 165, y: -50 },
  { x: 190, y: 50 },
  { x: 215, y: -50 },
];

const MOUNTAIN_BASE = { x: 0, y: 0, yawDeg: 0 };
const FIRE_BASE = { x: 90, y: 0, yawDeg: 90 };

function stationForLeg(leg: BallLeg | null): { x: number; y: number; yawDeg: number } {
  if (!leg) return MOUNTAIN_BASE;
  return leg.targetKey === "FIRE" ? FIRE_BASE : MOUNTAIN_BASE;
}

// Trạm robot tại thời điểm t (nội suy mượt trong cửa sổ lái 9,2–10,0 s của lượt).
function robotBaseAt(t: number): { x: number; y: number; yawDeg: number } {
  if (t < 30) return MOUNTAIN_BASE;
  if (t >= 150) return stationForLeg(LEGS[LEGS.length - 1]);
  // Tìm lượt đang chạy (mỗi lượt 10 s, bắt đầu tại LEGS[i].t0).
  let cur: BallLeg | null = null;
  let next: BallLeg | null = null;
  for (let i = 0; i < LEGS.length; i++) {
    if (t >= LEGS[i].t0 && t < LEGS[i].t0 + 10) {
      cur = LEGS[i];
      next = LEGS[i + 1] ?? null;
      const s = t - LEGS[i].t0;
      if (s >= 9.2 && next) {
        const u = smooth((s - 9.2) / 0.8);
        const a = stationForLeg(cur);
        const b = stationForLeg(next);
        return {
          x: lerp(a.x, b.x, u),
          y: lerp(a.y, b.y, u),
          yawDeg: lerp(a.yawDeg, b.yawDeg, u),
        };
      }
      return stationForLeg(cur);
    }
  }
  return MOUNTAIN_BASE;
}

// Chuyển tọa độ robot-local → thế giới theo trạm robot.
function toWorld(
  base: { x: number; y: number; yawDeg: number },
  lx: number, ly: number, lz: number
): { x: number; y: number; z: number } {
  const yaw = (base.yawDeg * Math.PI) / 180;
  const cos = Math.cos(yaw);
  const sin = Math.sin(yaw);
  return {
    x: base.x + lx * cos - ly * sin,
    y: base.y + lx * sin + ly * cos,
    z: lz,
  };
}

// Đường đi của bóng trên băng (tọa độ robot-local, tâm bóng).
function beltBallLocal(s: number): { x: number; z: number } {
  const fx = C.beltFoot.x;
  const fz = C.beltFoot.z;
  const tx = C.beltTop.x;
  const tz = C.beltTop.z;
  const px = fx + (tx - fx) * s;
  const pz = fz + (tz - fz) * s;
  // Pháp tuyến mặt băng (hướng lên-trước): (sin45°, cos45°) — Lệnh 03 Q1
  const nx = Math.sin((C.beltAngleDeg * Math.PI) / 180);
  const nz = Math.cos((C.beltAngleDeg * Math.PI) / 180);
  return { x: px + nx * 20, z: pz + nz * 20 };
}

const STOW_TARGET = { x: -120, z: 420 }; // thu gọn (Lệnh 04 N-P0-01): dời từ (125, 370) ra SAU khung — cất cũ cần khuỷu 149,1° > S2 135° (nhánh lên không có nghiệm vừa 300 mm trong giới hạn; quét 2 mm chứng minh 0 điểm nhánh lên). Cất mới nhánh XUỐNG: a1 113,8°, khuỷu 77,1°, S1 173,8°, S2 77,1° — 0 vi phạm; R01 = 281 mm (khung +140 / puli −141; đế cờ sau −134, khuỷu X 17,7) — biên 14 mm so với ≤295. Cờ dọc sau khung, đáy cờ Z 341..349 (trên đỉnh puli 295 đúng 46 mm), đầu cờ Z 495.

// Điểm gắp ở khay (kẹp, không phải tâm bóng): (−72, 322) — nudge từ (−75, 320)
// vì gắp cũ nhánh xuống cho S1 180,6° (vượt 0,6°); nudge xong S1 179,2°,
// khuỷu 118,0° — 0 vi phạm. Tâm bóng vẫn ở (−75, 300) (tựa tab X=−55).
const PICKUP_GRIP = { x: -72, z: 322 };

// Điểm thẳng (d = 299,99 mm, gần duỗi hết tay) hướng tới đích — lật nhánh
// khuỷu ở đây: 2 nhánh chỉ chênh a1 0,9° (d=299,99) nên không giật; lật ở
// đích gần (d~160) sẽ chênh >100°. Tính theo hướng từ vai tới đích.
function straightPoint(tx: number, tz: number): { x: number; z: number } {
  const dx = tx - C.shoulder.x;
  const dz = tz - C.shoulder.z;
  const d = Math.hypot(dx, dz);
  return {
    x: C.shoulder.x + (299.99 * dx) / d,
    z: C.shoulder.z + (299.99 * dz) / d,
  };
}

// --- Đường mang qua vòng cung cao (Lệnh 04 N-P0-05) ---
// Đường thẳng cũ (gắp → điểm thẳng → đặt) đi sát trục vai (d tới 41 mm)
// nên khuỷu tới 166° và S1 quét qua ±180°: 96 vi phạm giới hạn/trận
// (82 S1 + 14 S2), kẹp vẽ lệch khỏi đích tới ~320 mm. Đường mới đi qua
// VÒNG CUNG CAO d = 299,99 mm (tay gần duỗi hết, khuỷu ≈0,9°): ra hướng
// tâm từ điểm gắp (nhánh xuống) → quét cung (nhánh xuống) → lật nhánh
// TẠI điểm lật (chênh a1 ~0,9°) → hạ vào đích (nhánh lên). Đỉnh cung
// θ = 119,2° (hướng từ vai tới điểm gắp, gần thẳng đứng lên sau):
// P1 = (−64,3; 561,9), cao nhất Z ≈ 562 < 650. Góc lật = hướng tới đích,
// nhưng không dưới −52,0° (vùng lửa θ=−63,8° cho S1 −3,4°/−4,2° ở cả
// 2 nhánh — lật sớm ở −52,0° rồi hạ chéo vào đích: S1 lật 7,6°/8,4°,
// hạ [8,4°; 10,2°]; kẹp cũ −59,0° cho S1min đường về chỉ 0,017° —
// xem N-P1-08). Đã kiểm bằng Python: R2/R3/vùng lửa/cờ đều 0 vi phạm
// (S1 trong [7,0°; 179,2°], khuỷu ≤118°).
const ARC_TOP_THETA_DEG = 119.2;
const ARC_D_MM = 299.99;
function arcPoint(thetaDeg: number): { x: number; z: number } {
  const r = (thetaDeg * Math.PI) / 180;
  return { x: C.shoulder.x + ARC_D_MM * Math.cos(r), z: C.shoulder.z + ARC_D_MM * Math.sin(r) };
}
// Đỉnh cung TÍNH từ arcPoint (không hard-code tọa độ làm tròn: (−64,4;
// 561,9) làm tròn cho d=300,04 mm > tầm với 300 mm — IK báo không tới).
const ARC_TOP = arcPoint(ARC_TOP_THETA_DEG); // d=299,99, θ=119,2° → (−64,3; 561,9)
function arcFlipThetaDeg(tx: number, tz: number): number {
  const th = (Math.atan2(tz - C.shoulder.z, tx - C.shoulder.x) * 180) / Math.PI;
  // Kẹp dưới −52,0° (N-P1-08): kẹp cũ −59,0° cho S1 lật 0,56°/1,44° ở
  // ĐIỂM lật nhưng dây cung lật VỀ (nhánh xuống) dip xuống 0,017° giữa
  // dây (dây cắt vào trong cung, off phình 0,44°→2,36°); dài tay +0,5 mm
  // đã đẩy S1 xuống −2,1° (vi phạm). Kẹp −52°: BACK FIRE S1min 7,02°
  // danh nghĩa / 4,88° khi L1+0,5 mm (kiểm bằng Python + quét mịn).
  return Math.max(th, -52.0);
}
// Đường mang: from → to. "out": from (nhánh xuống) → đỉnh cung → cung
// (nhánh xuống) → lật → to (nhánh lên). "back": ngược lại (to là điểm
// gắp/cất, nhánh xuống; from là điểm đặt/cắm, nhánh lên). Góc lật tính
// theo đích ĐẶT (to khi "out", from khi "back").
export function carryPath(
  from: { x: number; z: number },
  to: { x: number; z: number },
  dir: "out" | "back",
): { x: number; z: number; branch: ArmBranch }[] {
  const placeTarget = dir === "out" ? to : from;
  const flipTh = arcFlipThetaDeg(placeTarget.x, placeTarget.z);
  const pts: { x: number; z: number; branch: ArmBranch }[] = [];
  if (dir === "out") {
    pts.push({ ...from, branch: "down" });
    pts.push({ ...ARC_TOP, branch: "down" });
    for (let th = ARC_TOP_THETA_DEG - 5; th >= flipTh; th -= 5)
      pts.push({ ...arcPoint(th), branch: "down" });
    pts.push({ ...arcPoint(flipTh), branch: "up" }); // lật nhánh (chênh a1 ~0,9°)
    pts.push({ ...to, branch: "up" });
  } else {
    pts.push({ ...from, branch: "up" });
    pts.push({ ...arcPoint(flipTh), branch: "up" });
    for (let th = flipTh + 5; th <= ARC_TOP_THETA_DEG; th += 5)
      pts.push({ ...arcPoint(th), branch: "down" });
    pts.push({ ...ARC_TOP, branch: "down" });
    pts.push({ ...to, branch: "down" });
  }
  return pts;
}
// Vị trí + nhánh trên đường mang tại u ∈ [0,1] (nội suy theo độ dài cung
// của đường gấp khúc — kẹp đi đều dọc đường). Nhánh = nhánh của điểm
// cuối đoạn đang đi (lật tại điểm lật; chênh a1 ≤0,9° nên không giật).
function pathPos(
  pts: { x: number; z: number; branch: ArmBranch }[],
  u: number,
): { x: number; z: number; branch: ArmBranch } {
  const lens: number[] = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const l = Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].z - pts[i].z);
    lens.push(l);
    total += l;
  }
  let d = Math.min(1, Math.max(0, u)) * total;
  for (let i = 0; i < lens.length; i++) {
    if (d <= lens[i] || i === lens.length - 1) {
      const f = lens[i] > 0 ? d / lens[i] : 0;
      return {
        x: lerp(pts[i].x, pts[i + 1].x, f),
        z: lerp(pts[i].z, pts[i + 1].z, f),
        branch: pts[i + 1].branch,
      };
    }
    d -= lens[i];
  }
  return { ...pts[pts.length - 1] };
}

export function simulateMatch(t: number): SimState {
  const time = Math.min(180, Math.max(0, t));
  const base = robotBaseAt(time);
  const events: string[] = [];

  // --- Pha trận ---
  let phaseName = "Setup";
  for (const p of MATCH_TIMELINE) {
    if (time >= p.t0 && time < p.t1) phaseName = p.name;
  }
  if (time >= 180) phaseName = "Hết giờ";

  // --- Tay + cờ ---
  let gripTarget = { ...STOW_TARGET };
  let armBranch: ArmBranch = "down"; // cất/gắp khay: nhánh xuống; đặt/cắm: nhánh lên
  let gripperOpen01 = 1;
  let holding: SimState["arm"]["holding"] = "none";
  let flagState: SimState["flagState"] = "stored";
  let flagPlanted = false;
  let score = 0;
  // Lệnh 04 N-P0-05: đường mang cờ qua vòng cung cao (carryPath) thay cho
  // 3 đoạn thẳng cũ (cất → cao (120, 430) → điểm thẳng → cắm). Chiều đi
  // cũ đã khả thi (khuỷu tối đa 133,2°) nhưng chiều về vi phạm (174°) —
  // nay đi/về cùng một đường cung (0 vi phạm, kiểm bằng Python).
  const flagOut = carryPath(STOW_TARGET, { x: 336.5, z: 209 }, "out");
  const flagBack = carryPath({ x: 336.5, z: 209 }, STOW_TARGET, "back");

  if (time < 10) {
    holding = "flag";
    gripperOpen01 = 0; // kẹp giữ cột cờ
  } else if (time < 24) {
    const p = pathPos(flagOut, smooth((time - 10) / 14));
    gripTarget = { x: p.x, z: p.z };
    armBranch = p.branch;
    holding = "flag";
    gripperOpen01 = 0;
  } else if (time < 26) {
    gripTarget = { x: 336.5, z: 209 }; // cổ tay dừng 8 mm trước lỗ (N-P0-02)
    armBranch = "up";
    holding = "flag";
    gripperOpen01 = 0;
  } else if (time < 28) {
    gripTarget = { x: 336.5, z: 209 };
    armBranch = "up";
    holding = "flag";
    gripperOpen01 = (time - 26) / 2; // nhả kẹp
    flagState = "carried";
  } else {
    flagPlanted = true;
    flagState = "planted";
    score += MATCH_SCORE.flag;
    if (time < 30) {
      const p = pathPos(flagBack, smooth((time - 28) / 2));
      gripTarget = { x: p.x, z: p.z };
      armBranch = p.branch;
    }
  }

  // --- Bóng theo lượt ---
  let s5Deg = 0;
  let s4Deg = 0;
  const balls: SimBall[] = [];
  let activeLeg: BallLeg | null = null;

  for (const leg of LEGS) {
    const s = time - leg.t0; // thời gian trong lượt (0–10)
    const legBase = stationForLeg(leg);
    const qLocal = QUEUE_LOCAL[(leg.ball - 1) % 3];
    const queueWorld = toWorld(legBase, qLocal.x, qLocal.y, 20);
    const placeTarget = PLACE_TARGETS[leg.targetKey];
    const placeWorld =
      leg.targetKey === "FIRE"
        ? toWorld(FIRE_BASE, placeTarget.x, 0, 20)
        : toWorld(MOUNTAIN_BASE, placeTarget.x, 0, C.ballCenterZ[leg.targetKey]);

    let state: BallState = "queue";
    let pos = { ...queueWorld };
    let placedAt: number | null = null;

    if (s >= 9) {
      if (PLACE_REACHABLE[leg.targetKey]) {
        state = "placed";
        placedAt = leg.t0 + 9;
        pos = { ...placeWorld };
        score += leg.points;
      } else if (s >= 10) {
        // Lượt đã xong mà tay không tới: bóng được trả lại khay (cửa đọc)
        // khi kẹp mở ở lượt sau — không cộng điểm.
        state = "lane";
        pos = toWorld(base, C.trayReadGateX, 0, 300);
      } else {
        // Tay không tới: bóng ở lại trong kẹp, theo kẹp về (vị trí tính sau
        // theo FK của kẹp — kẹp dừng ngắn 16,8 mm so với điểm đặt R1).
        state = "carried";
      }
    } else if (s >= 8.2) {
      state = "carried"; // vị trí tính sau theo kẹp (cần góc tay)
    } else if (s >= 7) {
      state = "lane";
      pos = toWorld(base, C.trayPickupX, 0, 300);
    } else if (s >= 6) {
      state = "lane";
      const u = smooth((s - 6) / 1);
      if (leg.color === "blue") {
        pos = toWorld(base, lerp(C.trayReadGateX, C.trayPickupX, u), 0, 300);
      } else {
        // Cam: Lệnh 04 — đi thẳng như xanh (vòng phụ đã bỏ, S4 đỗ).
        pos = toWorld(base, lerp(C.trayReadGateX, C.trayPickupX, u), 0, 300);
      }
    } else if (s >= 5) {
      state = "read";
      pos = toWorld(base, C.trayReadGateX, 0, 300);
    } else if (s >= 2) {
      state = "belt";
      const u = smooth((s - 2) / 3);
      const p = beltBallLocal(u);
      pos = toWorld(base, p.x, 0, p.z);
    } else if (s >= 0) {
      state = "intake";
      const u = smooth(s / 2);
      const lx = lerp(qLocal.x, 121, u);
      const ly = lerp(qLocal.y, 0, u);
      const lz = lerp(20, 60, u);
      pos = toWorld(base, lx, ly, lz);
    }

    balls.push({
      id: leg.ball,
      color: leg.color,
      target: leg.target,
      targetKey: leg.targetKey,
      points: leg.points,
      state,
      pos,
      placedAt,
    });

    if (s >= 0 && s < 10) activeLeg = leg;
  }

  // --- Góc tay theo lượt đang chạy ---
  if (activeLeg) {
    const s = time - activeLeg.t0;
    const placeTarget = PLACE_TARGETS[activeLeg.targetKey];
    const pickup = { ...PICKUP_GRIP }; // điểm gắp (kẹp) — nudge Lệnh 04, xem trên
    // Lệnh 04 N-P0-05: mang bóng qua vòng cung cao (carryPath) thay cho
    // đường thẳng qua điểm thẳng — đường thẳng đi sát trục vai (d tới
    // 41 mm, khuỷu tới 166°, S1 qua ±180°: 23 vi phạm/lượt bóng).
    const carryOut = carryPath(pickup, placeTarget, "out");
    const carryBack = carryPath(placeTarget, STOW_TARGET, "back");
    if (s < 7) {
      gripTarget = { ...STOW_TARGET };
      gripperOpen01 = 1;
      holding = "none";
    } else if (s < 8) {
      const u = smooth((s - 7) / 1);
      gripTarget = {
        x: lerp(STOW_TARGET.x, pickup.x, u),
        z: lerp(STOW_TARGET.z, pickup.z, u),
      };
      gripperOpen01 = 1;
      holding = "none";
    } else if (s < 8.2) {
      gripTarget = { ...pickup };
      gripperOpen01 = lerp(1, 0.88, (s - 8) / 0.2); // khép ôm bóng Ø40
      holding = "none";
    } else if (s < 9) {
      const p = pathPos(carryOut, smooth((s - 8.2) / 0.8));
      gripTarget = { x: p.x, z: p.z };
      armBranch = p.branch;
      gripperOpen01 = 0.88;
      holding = activeLeg.color === "blue" ? "ball-blue" : "ball-orange";
    } else if (s < 9.2) {
      gripTarget = { ...placeTarget };
      armBranch = "up";
      if (PLACE_REACHABLE[activeLeg.targetKey]) {
        gripperOpen01 = 1; // mở kẹp — bóng đã "đặt" xuống
        holding = "none";
      } else {
        gripperOpen01 = 0.88; // tay không tới — không mở kẹp, giữ bóng
        holding = activeLeg.color === "blue" ? "ball-blue" : "ball-orange";
      }
    } else {
      const p = pathPos(carryBack, smooth((s - 9.2) / 0.8));
      gripTarget = { x: p.x, z: p.z };
      armBranch = p.branch;
      // Bóng đặt không được vẫn nằm trong kẹp khi tay về cất.
      if (PLACE_REACHABLE[activeLeg.targetKey]) {
        gripperOpen01 = 1;
        holding = "none";
      } else {
        gripperOpen01 = 0.88;
        holding = activeLeg.color === "blue" ? "ball-blue" : "ball-orange";
      }
    }

    // Cửa đọc S5 + cửa phân luồng S4 trong lượt đang chạy.
    if (s >= 5 && s < 5.5) s5Deg = 90;
    else if (s >= 4.8 && s < 5) s5Deg = ((s - 4.8) / 0.2) * 90;
    else if (s >= 5.5 && s < 5.7) s5Deg = 90 * (1 - (s - 5.5) / 0.2);
    if (activeLeg.color === "orange" && s >= 5.5) s4Deg = 0; // Lệnh 04: S4 ĐỖ — không gạt (vòng phụ đã bỏ); phân loại bằng tay gắp theo màu đọc
    else if (activeLeg.color === "orange" && s >= 7) s4Deg = 0;
  }

  const ik = solveArmIK(gripTarget.x, gripTarget.z, armBranch);
  const gripperLocal = forwardArm(ik.a1Deg, ik.a2Deg);

  // Bóng đang mang theo kẹp: vị trí = kẹp (thế giới) − 20 mm theo Z.
  for (const b of balls) {
    if (b.state === "carried") {
      const g = toWorld(base, gripperLocal.x, 0, gripperLocal.z);
      b.pos = { x: g.x, y: g.y, z: g.z - 20 };
    }
  }

  const ballsPlaced = balls.filter((b) => b.state === "placed").length;
  const beltRunning = time >= 30 && time < 150;
  const beltOffsetMm = beltRunning ? (time - 30) * 40 : 0;
  const rollerDeg = beltRunning ? (time - 30) * 240 : 0;

  if (flagPlanted) events.push("Cờ đã cắm (20đ)");
  if (activeLeg) events.push(`${phaseName}: bóng ${activeLeg.ball} (${activeLeg.color === "blue" ? "xanh" : "cam"}) → ${activeLeg.target}`);

  return {
    t: time,
    phaseName,
    score,
    ballsPlaced,
    flagPlanted,
    flagState,
    arm: {
      a1Deg: ik.a1Deg,
      a2Deg: ik.a2Deg,
      gripperOpen01,
      wristDeg: -ik.a2Deg,
      holding,
      gripperLocal,
    },
    robotBase: base,
    s5Deg,
    s4Deg,
    beltOffsetMm,
    rollerDeg,
    balls,
    events,
  };
}

export const SIM_LEGS = LEGS;

// ---------------------------------------------------------------------------
// DỰNG HÌNH 3D — 1 unit = 1 mm. Robot-local: +X trước, +Y trái, +Z lên.
// ---------------------------------------------------------------------------
export interface ScaleCheckResult {
  label: string;
  expectedMm: number;
  measuredMm: number;
  pass: boolean;
  note: string;
}

export interface CollisionScanResult {
  level: number; // % phân rã
  pairsChecked: number;
  intersections: Array<{ a: string; b: string; overlapMm: number }>;
  unexpectedCount: number;
}

export interface R01Measured {
  pose: string;
  xMm: number;
  yMm: number;
  zMm: number;
  minX: number;
  maxX: number;
}

export interface Bot1Assembly {
  group: THREE.Group;
  arena: THREE.Group;
  partGroups: Map<PartId, THREE.Group>;
  applyPose: (poseId: PoseId) => ArmSolution;
  setArm: (a1Deg: number, a2Deg: number, gripperOpen01: number) => void;
  setExplode: (progress01: number) => void;
  setAssemblyStage: (stage: number) => void;
  setSimState: (sim: SimState) => void;
  measureGripperGap: () => number; // khe kẹp trong đo thật từ bbox ngón E03
  runScaleChecks: () => ScaleCheckResult[];
  runCollisionSuite: () => CollisionScanResult[];
  measureR01: (poseId: PoseId) => R01Measured;
  exportModuleStl: (id: PartId) => string;
  dispose: () => void;
}

function box(
  w: number, h: number, d: number,
  mat: THREE.Material,
  x = 0, y = 0, z = 0
): THREE.Mesh {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function cyl(
  rTop: number, rBottom: number, height: number,
  mat: THREE.Material,
  x = 0, y = 0, z = 0,
  axis: "x" | "y" | "z" = "z",
  segments = 24
): THREE.Mesh {
  const m = new THREE.Mesh(
    new THREE.CylinderGeometry(rTop, rBottom, height, segments), mat
  );
  // CylinderGeometry có trục dọc Y sẵn: "y" không xoay; "x" xoay quanh Z;
  // "z" xoay quanh X. (Bản cũ hoán đổi "y"↔"z" nên mọi hình trụ đều sai 90°.)
  if (axis === "x") m.rotation.z = Math.PI / 2;
  if (axis === "z") m.rotation.x = Math.PI / 2;
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

const BELT_ANGLE_RAD = (C.beltAngleDeg * Math.PI) / 180; // 45° — Lệnh 03 Q1
// Hướng dọc băng (chân → đỉnh), đơn vị.
const BELT_DIR = { x: -Math.cos(BELT_ANGLE_RAD), z: Math.sin(BELT_ANGLE_RAD) };
// Pháp tuyến mặt mang (hướng lên-trước).
const BELT_NORMAL = { x: Math.sin(BELT_ANGLE_RAD), z: Math.cos(BELT_ANGLE_RAD) };
// Góc quay quanh Y để một hộp dọc +X trùng hướng băng.
const BELT_ROT_Y = -Math.PI + BELT_ANGLE_RAD; // ≈ −135°

function beltPoint(s: number): { x: number; z: number } {
  return {
    x: C.beltFoot.x + (C.beltTop.x - C.beltFoot.x) * s,
    z: C.beltFoot.z + (C.beltTop.z - C.beltFoot.z) * s,
  };
}

// Tâm puli chân C03 (dùng chung cho C01 nhánh về, C03, C05).
// Lệnh 03 cụm con lăn–puli: puli chân KHÔNG còn ở chân băng mà trượt dọc
// băng 34 mm về phía đỉnh (tâm (70,4; 52,5)), offset tiếp tuyến r+2 giữ
// nguyên nên đai vẫn tiếp tuyến với puli; dài băng 335,2 mm (Lệnh 04
// N-P0-02: puli đỉnh trượt 4,2 mm về phía chân) và đỉnh băng (−127, 281). Đoạn đai 34 mm ở chân băng không có puli đỡ —
// chấp nhận ở mô hình, kiểm lại khi chạy thử K-A2 với đai thật.
const FOOT_PULLEY = {
  x: C.beltFoot.x - BELT_NORMAL.x * (C.footPulleyRadiusMm + 2) + BELT_DIR.x * C.footPulleySlideMm,
  z: C.beltFoot.z - BELT_NORMAL.z * (C.footPulleyRadiusMm + 2) + BELT_DIR.z * C.footPulleySlideMm,
};

export function buildBot1ModelA(materials: CadMaterialLibrary): Bot1Assembly {
  const group = new THREE.Group();
  group.name = "Bot1-ModelA";
  const partGroups = new Map<PartId, THREE.Group>();
  const disposables: Array<{ dispose: () => void }> = [];

  const mkPart = (id: PartId): THREE.Group => {
    const g = new THREE.Group();
    g.name = id;
    g.userData.partId = id;
    group.add(g);
    partGroups.set(id, g);
    return g;
  };

  const M = materials;

  // ---- A01: tấm đáy (3 mảnh như mô hình — Lệnh 04 lát 1, N-P0-03) ----
  {
    const g = mkPart("A01");
    // Lệnh 04 lát 1: giữ đúng 3 mảnh như mô hình (tấm chính + 2 miếng hông),
    // chỉ khoét thêm 2 giếng bánh/mô-tơ vào tấm chính: X −82..2, Y ±(97..140)
    // — lốp Ø80 (X −80..0, Y ±118..140) hở 2 mm, hộp TT 70×22 (X −75..−5,
    // Y ±99..121) hở 2 mm (Y) / 7 mm (X); trước đây cả hai xuyên tấm đáy
    // (SAT không allowlist đo A01↔H01 21,0 mm). KHÔNG kéo 2 miếng hông về
    // X=40: trục puli chân C03 (Ø10, X 65,4..75,4, Z 47,5..57,5, dài 280)
    // đi xuyên khe X 40..80 — kéo hông về sẽ chồng trục 1,5 mm (đã thử,
    // scanner báo A01↔C03). 1 tấm liền cũng vẫn tách thành 3 mảnh vì phải
    // xẻ rãnh trục, nên giữ 3 mảnh là rẻ nhất.
    g.add(box(58, 280, 10, M.formexDark, -111, 0, 45)); // tấm chính: X −140..−82, đủ Y
    g.add(box(84, 194, 10, M.formexDark, -40, 0, 45)); // tấm chính: X −82..2, Y −97..97
    g.add(box(38, 280, 10, M.formexDark, 21, 0, 45)); // tấm chính: X 2..40, đủ Y
    g.add(box(60, 69, 10, M.formexDark, 110, -105.5, 45)); // dải trái X 80..140, Y −140..−71
    g.add(box(60, 69, 10, M.formexDark, 110, 105.5, 45)); // dải phải X 80..140, Y 71..140
  }
  // ---- A02: tấm nắp ----
  {
    const g = mkPart("A02");
    // Lát 9: 6 hộp, cùng Z 270..280 — mép sau cắt về X −140 (hộp E/F);
    // rãnh băng X −140..−109, Y −71..71 mở ở mép sau; thêm 2 rãnh hẹp
    // X −109..−59, Y ±(59..71) cho 2 cánh C04 (cánh Y 60..70, chừa 1 mm
    // mỗi bên; cánh cắt tới X −59,4 nên rãnh tới −59 theo hộp A).
    g.add(box(199, 280, 10, M.formexDark, 40.5, 0, 275)); // hộp A: X −59..140, Y −140..140
    g.add(box(50, 69, 10, M.formexDark, -84, -105.5, 275)); // hộp B: X −109..−59, Y −140..−71
    g.add(box(50, 118, 10, M.formexDark, -84, 0, 275)); // hộp C: X −109..−59, Y −59..59
    g.add(box(50, 69, 10, M.formexDark, -84, 105.5, 275)); // hộp D: X −109..−59, Y 71..140
    g.add(box(31, 69, 10, M.formexDark, -124.5, -105.5, 275)); // hộp E: X −140..−109, Y −140..−71
    g.add(box(31, 69, 10, M.formexDark, -124.5, 105.5, 275)); // hộp F: X −140..−109, Y 71..140
  }
  // ---- A03: hông trái/phải (cao 240 — tham số CHƯA ĐO) ----
  {
    const g = mkPart("A03");
    g.add(box(280, 10, 240, M.formexWhite, 0, -135, 160));
    g.add(box(280, 10, 240, M.formexWhite, 0, 135, 160));
  }
  // ---- A04: giằng góc ×4 (tiết diện tham số) ----
  {
    const g = mkPart("A04");
    for (const sx of [-125, 125]) {
      for (const sy of [-125, 125]) {
        g.add(box(20, 20, 240, M.petgSlate, sx, sy, 160));
      }
    }
  }
  // ---- B01: con lăn hút Ø34 × 120 (Lệnh 03 cụm con lăn–puli) ----
  // Ø60 cũ KHÔNG tách được: X=110 kẹt giữa bay A01 (X≥80) và mặt trước
  // khung (X+30≤140); hạ Z thì đáy chìm dưới sàn (cần Z≤11 để thoát mặt
  // băng, đáy −19); lên trên thì khỏi cửa hút. Ø34, tâm (110, 22): đáy
  // Z=5 (khe hút 5 mm), mép trước X=127, cách mặt băng 3,0 mm.
  {
    const g = mkPart("B01");
    const rr = C.rollerDiameterMm / 2;
    g.add(cyl(rr, rr, 120, M.rubberTire, C.rollerCenter.x, 0, C.rollerCenter.z, "y", 32));
    g.add(cyl(12, 12, 120, M.petgDark, C.rollerCenter.x, 0, C.rollerCenter.z, "y", 16)); // lõi ngang bằng lốp (120) — dài 124 sẽ chọc 2 mm vào dải đáy A01
  }
  // ---- B02: trục + gá chữ L ----
  {
    const g = mkPart("B02");
    g.add(cyl(5, 5, 150, M.motorSteel, C.rollerCenter.x, 0, C.rollerCenter.z, "y", 12));
    for (const sy of [-65, 65]) {
      // Gá bám theo tâm con lăn (trước đây Z cố định 57/45 theo tâm cũ Z=45).
      g.add(box(10, 10, 35, M.formexWhite, C.rollerCenter.x, sy, C.rollerCenter.z + 12));
      g.add(box(30, 10, 10, M.formexWhite, C.rollerCenter.x - 10, sy, C.rollerCenter.z));
    }
  }
  // ---- C01: băng tải (2 nhánh + puli vẽ ở C03) ----
  const beltGroup = mkPart("C01");
  {
    const mid = beltPoint(0.5);
    const topRun = box(C.beltLengthMm, C.beltWidthMm, 4, M.gt2BeltBlack, mid.x, 0, mid.z);
    topRun.rotation.y = BELT_ROT_Y;
    beltGroup.add(topRun);
    // Nhánh về: tiếp tuyến ngoài của 2 puli (chân Ø40, đỉnh Ø28 — Lệnh 03).
    // 2 puli khác Ø nên nhánh về KHÔNG song song nhánh mang (góc ~49,8° thay
    // vì 45°). Bản cũ vẽ song song, lệch −40 theo pháp tuyến → đầu trên
    // nhánh về chìa tới X=−159,7, thành điểm sau nhất, phá R01 dù đã sửa
    // puli. Pháp tuyến n_r thỏa (C_đỉnh − C_chân)·n_r = (20+2) − (14+2) = 6.
    const footC = FOOT_PULLEY;
    const topC = { x: C.beltTop.x, z: C.beltTop.z };
    const dCx = topC.x - footC.x;
    const dCz = topC.z - footC.z;
    const distC = Math.hypot(dCx, dCz);
    const aN = 6 / distC;
    const ux = dCx / distC;
    const uz = dCz / distC;
    const sN = Math.sqrt(1 - aN * aN);
    const nR1 = { x: aN * ux - sN * uz, z: aN * uz + sN * ux };
    const nR2 = { x: aN * ux + sN * uz, z: aN * uz - sN * ux };
    const dot1 = nR1.x * -BELT_NORMAL.x + nR1.z * -BELT_NORMAL.z;
    const dot2 = nR2.x * -BELT_NORMAL.x + nR2.z * -BELT_NORMAL.z;
    const nR = dot1 > dot2 ? nR1 : nR2; // nghiệm gần −pháp tuyến (xuống-sau)
    const retA = { x: footC.x + nR.x * (C.footPulleyRadiusMm + 2), z: footC.z + nR.z * (C.footPulleyRadiusMm + 2) }; // tiếp điểm puli chân
    const retB = { x: topC.x + nR.x * 16, z: topC.z + nR.z * 16 }; // tiếp điểm puli đỉnh
    const retLen = Math.hypot(retB.x - retA.x, retB.z - retA.z);
    const retMid = { x: (retA.x + retB.x) / 2, z: (retA.z + retB.z) / 2 };
    const retRun = box(retLen, C.beltWidthMm, 4, M.gt2BeltBlack, retMid.x, 0, retMid.z);
    retRun.rotation.y = Math.atan2(-(retB.z - retA.z), retB.x - retA.x);
    beltGroup.add(retRun);
  }
  // ---- C02: gờ đẩy ×10 trên nhánh mang (di chuyển theo beltOffset) ----
  // Lát 8: bỏ 2 gờ 2 đầu (gờ trên cùng đè puli đỉnh + gờ dưới cùng đè cung
  // C05) — chỉ giữ gờ số 1..10 (s = 30..300 mm trên nhánh mang, 9 khoảng
  // liên tiếp 30 mm; khoảng vòng từ gờ cuối về gờ đầu qua nhánh về là
  // 335,2 − 270 = 65,2 mm, không có bóng trên đoạn đó).
  const cleatGroup = new THREE.Group();
  cleatGroup.name = "C02-cleats";
  cleatGroup.userData.partId = "C02";
  beltGroup.add(cleatGroup);
  const cleatMeshes: THREE.Mesh[] = [];
  for (let i = 0; i < C.beltCleatCount; i++) {
    const c = box(4, C.beltWidthMm, C.beltCleatHeightMm, M.petgOrange, 0, 0, 0);
    c.rotation.y = BELT_ROT_Y;
    cleatGroup.add(c);
    cleatMeshes.push(c);
  }
  partGroups.set("C02", cleatGroup);
  const updateCleats = (beltOffsetMm: number) => {
    for (let i = 0; i < cleatMeshes.length; i++) {
      const s = ((((i + 1) * C.beltCleatSpacingMm + beltOffsetMm) % C.beltLengthMm) + C.beltLengthMm) % C.beltLengthMm;
      const p = beltPoint(s / C.beltLengthMm);
      // Gờ đứng trên mặt băng: tâm gờ = mặt băng + pháp tuyến × (2 + 15/2).
      cleatMeshes[i].position.set(
        p.x + BELT_NORMAL.x * 9.5,
        0,
        p.z + BELT_NORMAL.z * 9.5
      );
    }
  };
  updateCleats(0);

  // ---- C03: puli ×2 + trục ----
  // Lệnh 03: puli ĐỈNH đặt tâm ĐÚNG đỉnh băng (beltTop, X=−130). Bản cũ trừ
  // tiếp 22 mm theo pháp tuyến (22·sin45° = 15,6 mm) nên tâm lùi tới −145,6,
  // mép sau tới −165,6 — đó KHÔNG phải lỗi đặt sai mà là offset tiếp tuyến
  // (22 = r puli 20 + nửa dày đai 2) để mặt đai tiếp tuyến với puli. Nhưng
  // với beltTop X=−130 thì tiếp tuyến + r=20 KHÔNG BAO GIỜ về được ≥−144
  // (tâm đã ở −145,6). Chọn phương án thu puli đỉnh còn Ø28 (r=14): tâm
  // (−130, 284), mép sau −144 đúng mục tiêu. Đầu băng chìm vào puli (như
  // đai quấn puli thật); gờ trên cùng cách puli ~8 mm. Puli CHÂN giữ
  // nguyên offset tiếp tuyến (r=20, trong khung, không ảnh hưởng R01) và
  // trượt dọc băng 34 mm về phía đỉnh (FOOT_PULLEY) để tách khỏi con lăn.
  // Lệnh 04 N-P0-02: puli đỉnh trượt thêm 4,2 mm DỌC BĂNG về phía chân
  // (tâm (−127, 281), mép sau −141) — đường băng 45° không đổi (chỉ ngắn
  // 4,2 mm: dài băng 335,2), R01 cắm cờ xấu nhất về đúng 500,0 mm. Đai cần
  // căng lại ~8,5 mm vòng (chỉnh bằng giá đỡ puli chân hoặc con lăn căng —
  // P1, xem lap-rap bước 3.3); khe giá đỡ trục puli đỉnh chỉ còn 1 mm
  // (tâm Z=281, mép trên A03 Z=280). Lưu ý: Ø28 là lựa chọn thiết kế
  // Lệnh 03 — kiểm lại V-3 (bán kính uốn tối thiểu của đai thật) trước khi mua đai.
  {
    const g = mkPart("C03");
    const footC = FOOT_PULLEY;
    const topC = { x: C.beltTop.x, z: C.beltTop.z };
    g.add(cyl(C.footPulleyRadiusMm, C.footPulleyRadiusMm, 120, M.petgSlate, footC.x, 0, footC.z, "y", 24)); // puli chân Ø40
    g.add(cyl(5, 5, 280, M.motorSteel, footC.x, 0, footC.z, "y", 10));
    g.add(cyl(14, 14, 120, M.petgSlate, topC.x, 0, topC.z, "y", 24)); // puli đỉnh Ø28 — dài 120 = rộng băng
    g.add(cyl(5, 5, 280, M.motorSteel, topC.x, 0, topC.z, "y", 10));
  }
  // ---- C04: thành dẫn 2 bên (cao 40, đáy ngang mặt băng) ----
  {
    const g = mkPart("C04");
    // Lát 8: cắt ngắn đầu trước — cánh chỉ chạy s 0,271..1 trên nhánh mang
    // (dài 247,3 thay vì 335,2): mặt đầu trước X≈59, mép trước X≈73,1
    // (qua điểm tiếp tuyến chân băng ~X 59, trước gá B02 X≥85). Đầu đỉnh giữ nguyên.
    const mid = beltPoint(0.6357);
    for (const sy of [-65, 65]) {
      // Tâm thành dẫn = mặt băng + pháp tuyến × 20 → thành dẫn cao 40, trải
      // 0..40 trên mặt băng (bản cũ cao 50, tâm +20 → chìm 5 mm dưới mặt băng,
      // chạm dải đáy A01 và mép nắp A02).
      const guide = box(247.3, 10, 40, M.formexWhite,
        mid.x + BELT_NORMAL.x * 20, sy, mid.z + BELT_NORMAL.z * 20);
      guide.rotation.y = BELT_ROT_Y;
      g.add(guide);
    }
  }
  // ---- C05: tấm chặn cong ở chân băng (3 đoạn phẳng tạo cung) ----
  // Lệnh 03 cụm con lăn–puli: cung R48 tâm puli chân mới (không còn R34
  // tâm puli cũ — cung cũ đi xuyên con lăn 31,7 mm). Đoạn thấp nhất cách
  // mặt con lăn ~3,9 mm: không chồng, khe ≤5 mm để chặn bóng.
  {
    const g = mkPart("C05");
    const pc = FOOT_PULLEY;
    for (const deg of [10, 50, 90]) {
      const a = (deg * Math.PI) / 180;
      const px = pc.x + Math.cos(a) * C.guardArcRadiusMm;
      const pz = pc.z + Math.sin(a) * C.guardArcRadiusMm;
      const seg = box(4, C.beltWidthMm, 40, M.formexWhite, px, 0, pz);
      seg.rotation.y = -a;
      g.add(seg);
    }
  }
  // ---- D01: khay chờ ----
  {
    const g = mkPart("D01");
    // Lệnh 03: khay dời +75 — mép sau X=−140 (sát mặt sau khung, không chìa
    // sau). Không còn phần vươn sau nên BỎ tấm đáy rời: đáy khay là mặt nắp
    // A02 (Z 280) trên suốt X −140..−9. Thành khay giữ dài 131.
    // Lát 8: vách ngắn lại X −105..−9 (tránh puli đỉnh X ≤−116 + biên 11).
    // Phần đọc X −140..−105 để trống, bóng do puli + cánh băng dẫn.
    // Lệnh 04 N-P0-04: + tấm dốc 8° (X −110…−75, mặt Z 284,9…280,0) trên
    // nắp A02 — bóng lăn bằng trọng lực tới cửa đọc rồi vị trí gắp.
    // Tấm dốc: hộp 35,4×44×2, tâm (−92,5, 0, 281,45), nghiêng 8° về +X.
    const ramp = box(35.4, 44, 2, M.formexWhite, -92.5, 0, 281.45);
    ramp.rotation.y = THREE.MathUtils.degToRad(8); // +8°: đầu +X thấp (mặt Z 280 tại −75), đầu −X cao (mặt Z 284,9 tại −110)
    g.add(ramp);
    // 2 tai chặn cuối: mặt chặn tại X=−55 → bóng dừng đúng tâm X=−75.
    g.add(box(4, 6, 6, M.formexWhite, -53, -19, 283));
    g.add(box(4, 6, 6, M.formexWhite, -53, 19, 283));
    // Thành khay: thành +Y giữ nguyên; thành −Y CHẺ 2 đoạn chừa rãnh
    // X −91…−30 cho tấm gạt S4 đỗ sát tường (Lệnh 04 N-P0-04).
    g.add(box(96, 10, 45, M.formexWhite, -57, 27, 302.5)); // thành phải (X −105..−9)
    g.add(box(14, 10, 45, M.formexWhite, -98, -27, 302.5)); // thành trái sau (X −105..−91)
    g.add(box(21, 10, 45, M.formexWhite, -19.5, -27, 302.5)); // thành trái trước (X −30..−9)
    // Lệnh 04 N-P0-04: BỎ vòng phụ cho bóng cam (3 vách bulge +Y) — rãnh
    // vòng chỉ rộng ~20 mm, bóng Ø40 không lọt được, và không có đường
    // trở lại vị trí gắp; phân loại bằng tay gắp theo màu đọc (S4 đỗ).
  }
  // ---- D02: cửa đọc S5 + gá TCS3200 ----
  // Lệnh 04 N-P0-04: cửa lật TRÊN CAO — tấm chặn treo trên trục ngang Y
  // tại (−98, Z=328), 2 trụ đứng Y=±24 (Z 280…328, mặt trong ±22 — khe
  // 2 mm với bóng Ø40, N-P2-09) bắt vào thành khay.
  // Đóng = thả xuống chặn bóng (Z 288…328); mở = lật lên nằm ngang trên
  // cao (X −98…−58, Z 326…330), bóng lăn qua phía dưới (khe hở 2,6 mm).
  // Tấm chặn cũ đứng giữa khay thì bóng dừng ở −98 nằm LỌT trong tấm.
  const gateS5 = new THREE.Group();
  gateS5.name = "D02-gate";
  {
    const g = mkPart("D02");
    gateS5.position.set(C.trayReadGateX, 0, 328);
    // Tấm chặn 4×44×40, tâm local (0, 0, −20) → đóng: Z 288…328.
    const plate = box(4, 44, 40, M.petgOrange, 0, 0, -20);
    gateS5.add(plate);
    // Trục bản lề ngang Y (r=2, dài 48) + 2 trụ đứng.
    const pin = cyl(2, 2, 48, M.servoSg90Blue, 0, 0, 0, "y", 10);
    gateS5.add(pin);
    g.add(gateS5);
    // Lệnh 04 N-P2-09: trụ dời ra Y=±24 (mặt trong Y=±22) — trụ cũ Y=±22
    // có mặt trong đúng Y=±20, chạm khít bóng Ø40 (tâm Y=0, mép ±20);
    // bóng lệch Y ±2 mm trong khay sẽ cọ/vấp góc trụ khi lăn qua cổng.
    g.add(box(4, 4, 48, M.formexWhite, C.trayReadGateX, -24, 304));
    g.add(box(4, 4, 48, M.formexWhite, C.trayReadGateX, 24, 304));
    // Gá TCS3200 dời lên Z=334 (đọc cách đỉnh bóng ~8 mm — kiểm tra thật K-A3).
    const sensor = box(14, 20, 6, M.tcsSensorBlue, C.trayReadGateX, 0, 334);
    g.add(sensor);
    // Servo S5 dời lên mép tường +Y (trên đỉnh trụ +Y).
    g.add(box(23, 12, 12, M.servoSg90Blue, C.trayReadGateX, 27, 331));
  }
  // ---- D03: cửa phân luồng S4 ----
  // Lệnh 04 N-P0-04: TRỤC XOAY DỜI sang tường −Y (−91, −26) — trụ cũ tại
  // Y=0 đứng GIỮA đường bóng (trụ r=4, Z 280…305, chắn bóng tâm Y=0).
  // Tấm gạt 61×4×33 đỗ sát tường −Y trong rãnh thành khay (Z 287…320 —
  // đáy tấm cao hơn mặt dốc 2,1 mm); S4 ĐỖ (không gạt) — phân loại bằng
  // tay gắp theo màu đọc, vòng phụ đã bỏ (xem D01).
  const flapS4 = new THREE.Group();
  flapS4.name = "D03-flap";
  {
    const g = mkPart("D03");
    flapS4.position.set(C.trayDiverterX, -26, 303.5);
    const flap = box(61, 4, 33, M.petgCyan, 30.5, 0, 0);
    flapS4.add(flap);
    g.add(flapS4);
    // Trụ xoay r=4 tại (−91, −26), Z 280…320 (gắn tường −Y).
    g.add(cyl(4, 4, 40, M.servoSg90Blue, C.trayDiverterX, -26, 300, "z", 10));
  }
  // ---- E04: đế vai + gá servo ----
  {
    const g = mkPart("E04");
    g.add(box(80, 80, 10, M.formexDark, C.shoulder.x, 0, 285));
    g.add(box(30, 30, 10, M.petgDark, C.shoulder.x, 0, 295));
    g.add(box(40, 20, 40, M.servoMg996Black, C.shoulder.x, 0, 300)); // ngồi trên nắp A02 (Z 280), không chìm vào nắp
  }
  // ---- Tay 2 bậc: shoulder → elbow → gripper (hệ phân cấp) ----
  const shoulderGroup = new THREE.Group();
  shoulderGroup.name = "E01";
  shoulderGroup.userData.partId = "E01";
  shoulderGroup.position.set(C.shoulder.x, 0, C.shoulder.z);
  group.add(shoulderGroup);
  partGroups.set("E01", shoulderGroup);
  shoulderGroup.add(box(C.armL1Mm, 30, 10, M.formexDark, C.armL1Mm / 2, 0, 0));
  shoulderGroup.add(cyl(16, 16, 34, M.servoMg996Black, 0, 0, 0, "y", 20));

  const elbowGroup = new THREE.Group();
  elbowGroup.name = "E02";
  elbowGroup.userData.partId = "E02";
  elbowGroup.position.set(C.armL1Mm, 0, 0);
  shoulderGroup.add(elbowGroup);
  partGroups.set("E02", elbowGroup);
  elbowGroup.add(box(C.armL2Mm, 30, 10, M.formexDark, C.armL2Mm / 2, 0, 0));
  elbowGroup.add(cyl(14, 14, 34, M.servoMg996Black, 0, 0, 0, "y", 20));

  const gripperGroup = new THREE.Group();
  gripperGroup.name = "E03";
  gripperGroup.userData.partId = "E03";
  gripperGroup.position.set(C.armL2Mm, 0, 0);
  elbowGroup.add(gripperGroup);
  partGroups.set("E03", gripperGroup);
  gripperGroup.add(box(20, 30, 12, M.petgDark, 0, 0, 0));
  gripperGroup.add(cyl(5, 5, 34, M.servoSg90Blue, 0, 0, 0, "y", 10));
  const fingerL = box(6, 6, 40, M.petgOrange, 0, -22, -20);
  const fingerR = box(6, 6, 40, M.petgOrange, 0, 22, -20);
  gripperGroup.add(fingerL, fingerR);

  // ---- F01: cờ (con của kẹp; cột dọc trục Z-local của kẹp) ----
  // Lệnh 04 N-P0-02: cột cờ đặt +8 mm trước tâm kẹp (trục X-local) — lòng
  // bàn tay E03 (rộng 20 mm) và mép trước đế chữ D cùng dừng tại tâm kẹp
  // +10 mm, thay vì bàn tay chìa tới +10 mm TRƯỚC cột. Kẹp ôm cột ở ngón
  // (ngón dài 40 mm, kẹp từ 2 bên Y), cổ tay vẫn giữ cột thẳng đứng.
  const flagGroup = new THREE.Group();
  flagGroup.name = "F01";
  flagGroup.userData.partId = "F01";
  flagGroup.position.set(C.flagPoleOffsetMm, 0, 0);
  gripperGroup.add(flagGroup);
  partGroups.set("F01", flagGroup);
  flagGroup.add(cyl(5, 5, C.flagPoleLengthMm, M.connectorWhite, 0, 0, 0, "z", 12));
  // Lá cờ: giữ tham chiếu để gập sát cột khi cất/cắm (Lệnh 03 §2.3).
  const flagCloth = box(90, 2, 60, M.flagRed, 45, 0, 45);
  flagGroup.add(flagCloth);
  // Lệnh 04 N-P0-02: đế cờ CHỮ D — đĩa Ø44 vát phẳng phía trước (sâu
  // flagBaseFlatMm = 20 mm): mép trước chỉ còn cách cột +2 mm (thay vì
  // +22) → R01 cắm cờ 510,5 → 490,5 mm. Đế vẫn rộng Ø44 theo Y (ôm lỗ
  // Ø45, định tâm bằng thành lỗ) và ngồi phẳng trên đáy lỗ (không nghiêng);
  // trọng tâm cờ lùi ~2 mm sau cột → biên lật trước ~4,1 mm / 1,3° (rủi ro
  // dư P1-02 — nếu V-29 đo lỗ thật ≤204,5 mm thì dùng vát nông 12 mm cho
  // biên lật lớn hơn). Hình D: cung tròn r=22 tâm (0,0) cắt bởi dây X=+2.
  {
    const flatX = C.flagBaseFrontOffsetMm; // +2
    const halfChord = Math.sqrt(22 * 22 - flatX * flatX);
    const ang = Math.atan2(halfChord, flatX);
    const dShape = new THREE.Shape();
    dShape.absarc(0, 0, 22, ang, Math.PI * 2 - ang, false);
    dShape.closePath();
    const dGeo = new THREE.ExtrudeGeometry(dShape, { depth: 8, bevelEnabled: false });
    const dBase = new THREE.Mesh(dGeo, M.petgDark);
    dBase.position.set(0, 0, -79); // dày 8, Z −79..−71 (như đĩa tròn cũ)
    dBase.castShadow = true;
    dBase.receiveShadow = true;
    flagGroup.add(dBase);
  }

  // ---- G01: mạch ThingBot + gá trượt (kích thước tham số V-1) ----
  // Lát 9: dời về góc sau-trái, tâm (−90, −79), KHÔNG xoay — nhánh về băng
  // 45° xuyên qua vị trí cũ (mạch X −20..80); vị trí mới ở vùng thấp phía
  // sau, nhánh về ở đó đã lên Z ≥185. Mạch X −140..−40, Y −114..−44,
  // Z 58–66; shield Z 66–68; 4 cọc đồng Z 50–58; gá trượt ±15 mm dời
  // theo toàn bộ nhóm G01.
  {
    const g = mkPart("G01");
    g.add(box(100, 70, 8, M.pcbCore, -90, -79, 62));
    g.add(box(96, 66, 2, M.pcbShield, -90, -79, 67));
    for (const sx of [-135, -45]) {
      for (const sy of [-109, -49]) {
        g.add(cyl(3, 3, 8, M.brassStandoff, sx, sy, 54, "z", 8));
      }
    }
  }
  // ---- G02: pin 2S + khay ----
  {
    const g = mkPart("G02");
    g.add(box(70, 60, 18, M.petgSlate, -60, 0, 59));
    g.add(cyl(9, 9, 65, M.batteryCellBlue, -60, -12, 62, "x", 16));
    g.add(cyl(9, 9, 65, M.batteryCellBlue, -60, 12, 62, "x", 16));
  }
  // ---- H01: bánh + TT ×2 (Ø bánh 80 tham số — V-3) ----
  {
    const g = mkPart("H01");
    for (const sy of [-129, 129]) {
      g.add(cyl(40, 40, 22, M.rubberTire, -40, sy, 40, "y", 28));
      g.add(cyl(18, 18, 24, M.wheelRimYellow, -40, sy, 40, "y", 20));
      g.add(box(70, 22, 18, M.ttYellowAbs, -40, sy > 0 ? 110 : -110, 40));
    }
  }
  // ---- H02: bánh phụ sau ----
  {
    const g = mkPart("H02");
    const ball = new THREE.Mesh(new THREE.SphereGeometry(15, 20, 14), M.rubberTire);
    ball.position.set(-120, 0, 15);
    ball.castShadow = true;
    g.add(ball);
    g.add(box(10, 20, 12, M.formexWhite, -120, 0, 36));
  }

  // Ghi vị trí gốc + hướng phân rã cho từng mảnh.
  const basePos = new Map<PartId, THREE.Vector3>();
  for (const p of BOT1_PARTS) {
    const g = partGroups.get(p.id);
    if (!g) continue;
    basePos.set(p.id, g.position.clone());
    g.userData.explodeDir = new THREE.Vector3(...p.explode);
  }

  // -------------------------------------------------------------------------
  // Sân minh họa (không phải chi tiết robot): núi bậc thang + Khu Chữa Cháy.
  // Rãnh theo số CAD TiFa: đáy 5/80/110, tâm bóng 25/100/130.
  // -------------------------------------------------------------------------
  const arena = new THREE.Group();
  arena.name = "Arena";
  {
    const floor = box(2400, 2400, 2, new THREE.MeshStandardMaterial({ color: 0xdde5ee, roughness: 0.95 }), 1200, 0, -1);
    floor.receiveShadow = true;
    arena.add(floor);
    // Núi bậc thang: base Z 0–5, bậc 2 Z 5–80, bậc 3 Z 80–110, đỉnh Z 110–160.
    const m = M.arenaMountain;
    arena.add(box(110, 280, 5, m, 305, 0, 2.5));
    arena.add(box(80, 280, 75, m, 320, 0, 42.5));
    arena.add(box(50, 280, 30, m, 335, 0, 95));
    arena.add(box(30, 280, 50, m, 345, 0, 135));
    // Gờ rãnh 2 bên mỗi vị trí đặt bóng.
    for (const [bx, bz] of [[270, 5], [300, 80], [330, 110]] as Array<[number, number]>) {
      arena.add(box(30, 4, 10, M.petgDark, bx, -25, bz + 5));
      arena.add(box(30, 4, 10, M.petgDark, bx, 25, bz + 5));
    }
    // Lỗ cờ Ø45 sâu 30 trên đỉnh núi.
    arena.add(cyl(22.5, 22.5, 30, new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 }), 344.5, 0, 145, "z", 24));
    // Khu Chữa Cháy (minh họa).
    arena.add(box(120, 120, 2, M.arenaFireZone, 90, 230, 1));
    const fireEdge = box(120, 120, 1, M.flagRed, 90, 230, 2.2);
    fireEdge.scale.set(1, 1, 1);
    arena.add(fireEdge);
  }

  // Bóng thi đấu Ø40 (12 quả theo timeline).
  const ballMeshes: THREE.Mesh[] = [];
  for (let i = 0; i < 12; i++) {
    const isBlue = [1, 3, 4, 6, 7, 9, 10, 12].includes(i + 1);
    const b = new THREE.Mesh(
      new THREE.SphereGeometry(20, 24, 18),
      isBlue ? M.ballBlue : M.ballOrange
    );
    b.castShadow = true;
    b.name = `Ball-${i + 1}`;
    b.userData.ballId = i + 1;
    arena.add(b);
    ballMeshes.push(b);
  }
  // Cờ đã cắm (ẩn cho tới khi cắm xong trong mô phỏng).
  const plantedFlag = new THREE.Group();
  plantedFlag.name = "PlantedFlag";
  plantedFlag.position.set(344.5, 0, 160);
  plantedFlag.add(cyl(5, 5, C.flagPoleLengthMm, M.connectorWhite, 0, 0, 75, "z", 12));
  plantedFlag.add(box(90, 2, 60, M.flagRed, 45, 0, 120));
  plantedFlag.visible = false;
  arena.add(plantedFlag);

  // -------------------------------------------------------------------------
  // Điều khiển tay / phân rã / lắp ráp.
  // -------------------------------------------------------------------------
  // Lệnh 04 N-P0-01: CHẶN giới hạn servo — không vẽ tư thế không đạt được.
  // a1 hình học ∈ [−60°; 120°] (servo S1 = a1 + 60° ∈ [0°; 180°]); độ gập
  // khuỷu ∈ [0°; 135°]. Vượt giới hạn → kẹp về giới hạn + ghi vi phạm
  // (kẹp sẽ không tới đích — vi phạm đọc được qua armLimitViolations).
  const setArm = (a1Deg: number, a2Deg: number, gripperOpen01: number) => {
    let a1c = Math.min(120, Math.max(-60, a1Deg));
    if (a1c !== a1Deg) armLimitViolations.push(`S1: a1 ${a1Deg.toFixed(1)}° → kẹp ${a1c.toFixed(1)}° (servo ${a1Deg + SERVO_S1_OFFSET_DEG}° ngoài [0°; 180°])`);
    const raw = ((a1c - a2Deg) % 360 + 360) % 360;
    const bend = raw > 180 ? 360 - raw : raw;
    let a2c = a2Deg;
    if (bend > SERVO_S2_MAX_DEG) {
      a2c = a1c - SERVO_S2_MAX_DEG;
      armLimitViolations.push(`S2: gập khuỷu ${bend.toFixed(1)}° → kẹp ${SERVO_S2_MAX_DEG}° (a1 ${a1c.toFixed(1)}°, a2 ${a2Deg.toFixed(1)}°)`);
    }
    const a1 = (a1c * Math.PI) / 180;
    const a2 = (a2c * Math.PI) / 180;
    shoulderGroup.rotation.y = -a1;
    elbowGroup.rotation.y = -(a2 - a1);
    gripperGroup.rotation.y = a2; // cổ tay thụ động: giữ kẹp thẳng đứng
    // Khe TRONG giữa 2 mặt trong của ngón = khe tâm − dày ngón (6 mm).
    // Lát 11: khe tâm 16..50 mm → khe trong 10..44 mm (spec gripperOpenMm
    // 44 / gripperCloseMm 10 là khe TRONG). Trước đây khe tâm 10..44 nên
    // khe trong chỉ 4..38 mm — kẹp mở 38 < bóng Ø40, ôm bóng 0.88 chỉ
    // 33,9 mm (bóp bóng). Đo thật bằng scripts/measure-gripper.ts.
    const gap = 16 + gripperOpen01 * 34; // khe tâm 16..50 mm
    fingerL.position.y = -gap / 2;
    fingerR.position.y = gap / 2;
  };

  const applyPose = (poseId: PoseId): ArmSolution => {
    const pose = BOT1_POSES.find((p) => p.id === poseId) ?? BOT1_POSES[0];
    // Lệnh 04 N-P0-01: cất dùng nhánh xuống, các tư thế làm việc dùng nhánh lên.
    const branch: ArmBranch = poseId === "stow" ? "down" : "up";
    const sol = solveArmIK(pose.gripperTarget.x, pose.gripperTarget.z, branch);
    setArm(sol.a1Deg, sol.a2Deg, pose.id === "stow" || pose.id === "flag" ? 0 : 0.88);
    flagGroup.visible = pose.id === "stow" || pose.id === "flag";
    // Lệnh 03 §2.3: gập lá cờ sát cột (lá xoay 90° về mặt phẳng Y–Z, ôm cột,
    // chỉ còn dày 2 mm theo X) ở cả 2 tư thế cầm cờ — cột đã thẳng đứng sẵn
    // nhờ cổ tay thụ động (world rotation kẹp = 0), lá mở là phần chìa
    // trước duy nhất (+90 mm). Tư thế đặt bóng: trả lá về dạng mở (cờ ẩn).
    const folded = pose.id === "stow" || pose.id === "flag";
    flagCloth.rotation.z = folded ? Math.PI / 2 : 0;
    flagCloth.position.set(folded ? 0 : 45, 0, 45);
    return sol;
  };

  const setExplode = (p: number) => {
    for (const part of BOT1_PARTS) {
      const g = partGroups.get(part.id);
      if (!g) continue;
      if (part.id === "E01" || part.id === "E02" || part.id === "E03" || part.id === "F01") continue;
      const base = basePos.get(part.id);
      const dir = g.userData.explodeDir as THREE.Vector3;
      if (base && dir) g.position.copy(base).addScaledVector(dir, p * 60);
    }
    shoulderGroup.position.set(C.shoulder.x, 0, C.shoulder.z + p * 60); // lát 10: vai dâng cùng tốc độ nắp A02 (+60p) để nắp không đuổi kịp cụm tay
    elbowGroup.position.set(C.armL1Mm + p * 40, 0, 0);
    gripperGroup.position.set(C.armL2Mm + p * 40, 0, 0);
    flagGroup.position.set(C.flagPoleOffsetMm, 0, p * 40); // giữ cột cờ +8 mm trước tâm kẹp (N-P0-02)
  };

  const setAssemblyStage = (stage: number) => {
    for (const part of BOT1_PARTS) {
      const g = partGroups.get(part.id);
      if (!g) continue;
      g.visible = part.assemblyGroup <= stage;
    }
    // Hệ phân cấp tay: ẩn cả cụm khi chưa tới nhóm 5.
    if (stage < 5) {
      shoulderGroup.visible = false;
    } else {
      shoulderGroup.visible = true;
      elbowGroup.visible = true;
      gripperGroup.visible = true;
    }
    if (stage < 6) flagGroup.visible = false;
  };

  const setSimState = (sim: SimState) => {
    group.position.set(sim.robotBase.x, sim.robotBase.y, 0);
    group.rotation.z = (sim.robotBase.yawDeg * Math.PI) / 180;
    setArm(sim.arm.a1Deg, sim.arm.a2Deg, sim.arm.gripperOpen01);
    flagGroup.visible = sim.flagState !== "planted";
    plantedFlag.visible = sim.flagState === "planted";
    gateS5.rotation.y = THREE.MathUtils.degToRad(sim.s5Deg - 90); // Lệnh 04: bản lề TRÊN CAO — đóng (s5=90) rotation 0, tấm thả xuống; mở (s5=0) rotation −90°, tấm lật lên nằm ngang về phía +X
    flapS4.rotation.z = THREE.MathUtils.degToRad(sim.s4Deg);
    updateCleats(sim.beltOffsetMm);
    const listed = new Set(sim.balls.map((b) => b.id));
    for (const b of sim.balls) {
      const mesh = ballMeshes[b.id - 1];
      if (!mesh) continue;
      mesh.visible = true;
      mesh.position.set(b.pos.x, b.pos.y, b.pos.z);
    }
    if (sim.hideUnlistedBalls) {
      ballMeshes.forEach((mesh, i) => {
        if (!listed.has(i + 1)) mesh.visible = false;
      });
    }
  };

  // Khe kẹp TRONG đo thật từ mô hình: khoảng cách giữa 2 mặt trong của
  // 2 ngón E03 (bbox world). Cổ tay thụ động giữ kẹp thẳng đứng nên trục
  // mở kẹp luôn là Y thế giới. Dùng cho hiển thị ở chế độ vật lý.
  const measureGripperGap = (): number => {
    const g = partGroups.get("E03");
    if (!g) return NaN;
    group.updateMatrixWorld(true);
    const fingers: THREE.Mesh[] = [];
    g.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh) return;
      const p = (m.geometry as THREE.BoxGeometry).parameters;
      if (p && p.width === 6 && p.height === 6 && p.depth === 40) fingers.push(m);
    });
    if (fingers.length !== 2) return NaN;
    const boxes = fingers.map((f) => new THREE.Box3().setFromObject(f));
    const left = boxes[0].min.y < boxes[1].min.y ? boxes[0] : boxes[1];
    const right = left === boxes[0] ? boxes[1] : boxes[0];
    return right.min.y - left.max.y;
  };

  // -------------------------------------------------------------------------
  // Chẩn đoán.
  // -------------------------------------------------------------------------
  // Các mesh thuộc RIÊNG mảnh id (nhóm mảnh gần nhất đi lên từ mesh là id).
  const ownMeshes = (id: PartId): THREE.Mesh[] => {
    const g = partGroups.get(id);
    if (!g) return [];
    const out: THREE.Mesh[] = [];
    const stack: THREE.Object3D[] = [g];
    while (stack.length > 0) {
      const o = stack.pop()!;
      if (!o.visible) continue;
      if ((o as THREE.Mesh).isMesh) {
        let n: THREE.Object3D | null = o;
        let owner: string | null = null;
        while (n) {
          if (n.userData && n.userData.partId) { owner = n.userData.partId as string; break; }
          n = n.parent;
        }
        if (owner === id) out.push(o as THREE.Mesh);
      }
      for (const c of o.children) stack.push(c);
    }
    return out;
  };

  // Hộp bao của RIÊNG mảnh id: chỉ tính các mesh mà nhóm mảnh gần nhất
  // (đi lên từ mesh) chính là id — không tính mảnh con lồng nhau (E02/E03/F01
  // nằm trong nhóm E01; gờ C02 nằm trong nhóm băng C01) — và bỏ qua nhánh ẩn
  // (cờ F01 ẩn ở các tư thế đặt bóng). Bản cũ dùng setFromObject(group) nên
  // hộp bao bị phồng (tay E01 nuốt cả E02/E03/F01; cờ ẩn vẫn tính).
  const partBox = (id: PartId, shrinkMm = 0.5): THREE.Box3 | null => {
    const g = partGroups.get(id);
    if (!g || !g.visible) return null;
    const b = new THREE.Box3();
    let found = false;
    for (const mesh of ownMeshes(id)) {
      const mb = new THREE.Box3().setFromObject(mesh);
      if (!mb.isEmpty()) { b.union(mb); found = true; }
    }
    if (!found || b.isEmpty()) return null;
    b.min.x += shrinkMm; b.min.y += shrinkMm; b.min.z += shrinkMm;
    b.max.x -= shrinkMm; b.max.y -= shrinkMm; b.max.z -= shrinkMm;
    return b;
  };

  // Hộp bao toàn robot, bỏ qua nhánh ẩn (cờ F01 ẩn ở tư thế đặt bóng).
  const groupBox = (): THREE.Box3 => {
    const b = new THREE.Box3();
    const stack: THREE.Object3D[] = [group];
    while (stack.length > 0) {
      const o = stack.pop()!;
      if (!o.visible) continue;
      if ((o as THREE.Mesh).isMesh) {
        const mb = new THREE.Box3().setFromObject(o);
        if (!mb.isEmpty()) b.union(mb);
      }
      for (const c of o.children) stack.push(c);
    }
    return b;
  };

  const runScaleChecks = (): ScaleCheckResult[] => {
    group.updateMatrixWorld(true);
    const results: ScaleCheckResult[] = [];
    const a01 = partBox("A01", 0);
    const a01Len = a01 ? a01.max.x - a01.min.x : 0;
    const a01Thick = a01 ? a01.max.z - a01.min.z : 0;
    const ball = ballMeshes[0];
    const ballBox = ball ? new THREE.Box3().setFromObject(ball) : null;
    const ballDia = ballBox ? ballBox.max.x - ballBox.min.x : 0;
    const measured: Array<[string, number, string]> = [
      [SCALE_CHECKS[0].label, a01Len, SCALE_CHECKS[0].note],
      [SCALE_CHECKS[1].label, ballDia, SCALE_CHECKS[1].note],
      [SCALE_CHECKS[2].label, a01Thick, SCALE_CHECKS[2].note],
    ];
    measured.forEach(([label, m, note], i) => {
      const expected = SCALE_CHECKS[i].expectedMm;
      results.push({
        label, expectedMm: expected, measuredMm: Math.round(m * 10) / 10,
        pass: Math.abs(m - expected) <= 0.5, note,
      });
    });
    return results;
  };

  // --- OBB + SAT: kiểm va chạm theo từng mesh thật (không dùng AABB hộp bao
  // hợp của cả mảnh — AABB của tấm hông 2 mảnh / giằng 4 góc / băng xoay 45°
  // phồng che cả khung, báo 88 "va chạm" giả). Mỗi mesh được xấp xỉ bằng hộp
  // có hướng (OBB) lấy từ boundingBox local + matrixWorld; co mỗi nửa cạnh
  // 0,5 mm (tương đương co AABB cũ). Trụ được xấp xỉ bằng hộp bao của nó
  // (hơi dè dặt ở góc vuông — chấp nhận được cho quét va chạm).
  const meshObb = (mesh: THREE.Mesh): { c: THREE.Vector3; axes: THREE.Vector3[]; half: number[] } | null => {
    const geo = mesh.geometry as THREE.BufferGeometry;
    if (!geo.boundingBox) geo.computeBoundingBox();
    const bb = geo.boundingBox;
    if (!bb || bb.isEmpty()) return null;
    const centerLocal = new THREE.Vector3().addVectors(bb.min, bb.max).multiplyScalar(0.5);
    const halfLocal = new THREE.Vector3().subVectors(bb.max, bb.min).multiplyScalar(0.5);
    const e = mesh.matrixWorld.elements;
    const ax = new THREE.Vector3(e[0], e[1], e[2]);
    const ay = new THREE.Vector3(e[4], e[5], e[6]);
    const az = new THREE.Vector3(e[8], e[9], e[10]);
    const lx = ax.length() || 1;
    const ly = ay.length() || 1;
    const lz = az.length() || 1;
    const axes = [ax.divideScalar(lx), ay.divideScalar(ly), az.divideScalar(lz)];
    const half = [
      Math.max(0, halfLocal.x * lx - 0.5),
      Math.max(0, halfLocal.y * ly - 0.5),
      Math.max(0, halfLocal.z * lz - 0.5),
    ];
    const c = centerLocal.applyMatrix4(mesh.matrixWorld);
    return { c, axes, half };
  };

  type Obb = NonNullable<ReturnType<typeof meshObb>>;

  // SAT cho 2 OBB: trả về độ xuyên nhỏ nhất (mm) nếu giao nhau, null nếu tách.
  const obbOverlap = (A: Obb, B: Obb): number | null => {
    const axes: THREE.Vector3[] = [...A.axes, ...B.axes];
    for (const a of A.axes) {
      for (const b of B.axes) {
        const cr = new THREE.Vector3().crossVectors(a, b);
        if (cr.lengthSq() > 1e-9) axes.push(cr.normalize());
      }
    }
    const d = new THREE.Vector3().subVectors(B.c, A.c);
    let minPen = Infinity;
    for (const ax of axes) {
      const rA =
        A.half[0] * Math.abs(ax.dot(A.axes[0])) +
        A.half[1] * Math.abs(ax.dot(A.axes[1])) +
        A.half[2] * Math.abs(ax.dot(A.axes[2]));
      const rB =
        B.half[0] * Math.abs(ax.dot(B.axes[0])) +
        B.half[1] * Math.abs(ax.dot(B.axes[1])) +
        B.half[2] * Math.abs(ax.dot(B.axes[2]));
      const pen = rA + rB - Math.abs(d.dot(ax));
      if (pen <= 0) return null;
      if (pen < minPen) minPen = pen;
    }
    return minPen;
  };

  const runCollisionSuite = (): CollisionScanResult[] => {
    const results: CollisionScanResult[] = [];
    const allowed = new Set(
      EXPECTED_CONTACT_PAIRS.map(([a, b]) => [a, b].sort().join("|"))
    );
    for (const level of [0, 25, 50, 75]) {
      setExplode(level / 100);
      applyPose("stow");
      group.updateMatrixWorld(true);
      const obbs = new Map<PartId, Obb[]>();
      for (const p of BOT1_PARTS) {
        const list = ownMeshes(p.id)
          .map(meshObb)
          .filter((o): o is Obb => o !== null);
        if (list.length > 0) obbs.set(p.id, list);
      }
      const ids = [...obbs.keys()];
      const intersections: CollisionScanResult["intersections"] = [];
      let pairsChecked = 0;
      for (let i = 0; i < ids.length; i++) {
        for (let j = i + 1; j < ids.length; j++) {
          const a = ids[i];
          const b = ids[j];
          pairsChecked++;
          const key = [a, b].sort().join("|");
          if (allowed.has(key)) continue;
          let worst: number | null = null;
          for (const oa of obbs.get(a)!) {
            for (const ob of obbs.get(b)!) {
              const pen = obbOverlap(oa, ob);
              if (pen !== null && (worst === null || pen > worst)) worst = pen;
            }
          }
          if (worst !== null) {
            intersections.push({ a, b, overlapMm: Math.round(worst * 10) / 10 });
          }
        }
      }
      // unexpectedCount chỉ đếm va chạm > 1 mm: các vết ≤ 1 mm là biên (góc vuông
      // của hộp bao hình trụ — puli Ø40 / servo Ø32 — hình trụ thật không chạm,
      // đã tính tay) hoặc trong dung sai cắt laser ±0,5 mm; chúng vẫn nằm trong
      // intersections để xem, không bị giấu.
      results.push({
        level,
        pairsChecked,
        intersections,
        unexpectedCount: intersections.filter((c) => c.overlapMm > 1).length,
      });
    }
    setExplode(0);
    return results;
  };

  const measureR01 = (poseId: PoseId): R01Measured => {
    applyPose(poseId);
    setExplode(0);
    group.updateMatrixWorld(true);
    const b = groupBox();
    const pose = BOT1_POSES.find((p) => p.id === poseId);
    return {
      pose: pose?.label ?? poseId,
      xMm: Math.round((b.max.x - b.min.x) * 10) / 10,
      yMm: Math.round((b.max.y - b.min.y) * 10) / 10,
      zMm: Math.round((b.max.z - b.min.z) * 10) / 10,
      minX: Math.round(b.min.x * 10) / 10,
      maxX: Math.round(b.max.x * 10) / 10,
    };
  };

  const exportModuleStl = (id: PartId): string => {
    const g = partGroups.get(id);
    if (!g) return "";
    // Chỉ xuất mesh của riêng mảnh id (nhóm E03 chứa cờ F01 lồng trong —
    // xuất cả nhóm sẽ lẫn cờ vào STL của kẹp).
    group.updateMatrixWorld(true);
    const temp = new THREE.Group();
    for (const mesh of ownMeshes(id)) {
      const clone = mesh.clone();
      // matrixWorld đã chứa toàn bộ transform (local × các nhóm cha).
      // Gán trực tiếp cho clone rồi decompose — KHÔNG premultiply:
      // applyMatrix4(mesh.matrixWorld) nhân thêm 1 lần lên transform
      // local đã có sẵn trong clone → transform bị nhân đôi (lát 12:
      // C03 dài 728 mm thay vì ~234, A04 520×520 thay vì 270×270).
      clone.matrix.copy(mesh.matrixWorld);
      clone.matrix.decompose(clone.position, clone.quaternion, clone.scale);
      clone.updateMatrix();
      temp.add(clone);
    }
    temp.updateMatrixWorld(true);
    const exporter = new STLExporter();
    return exporter.parse(temp, { binary: false }) as string;
  };

  const dispose = () => {
    disposables.forEach((d) => d.dispose());
  };

  // Tư thế mặc định: thu gọn.
  applyPose("stow");

  return {
    group,
    arena,
    partGroups,
    applyPose,
    setArm,
    setExplode,
    setAssemblyStage,
    setSimState,
    measureGripperGap,
    runScaleChecks,
    runCollisionSuite,
    measureR01,
    exportModuleStl,
    dispose,
  };
}

// Re-export để component dùng chung.
export { BELT_FIT_CONFLICT, R01_ROWS };
