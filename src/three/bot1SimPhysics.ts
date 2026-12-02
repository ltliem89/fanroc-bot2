// ============================================================================
// BOT 1 — MẪU A: mô phỏng vật lý bóng (lát 11) — BƯỚC CỐ ĐỊNH 1/240 s,
// KHÔNG dùng timeline. Vị trí bóng CHỈ từ tích phân (trọng lực, băng,
// gờ, khay, kẹp); màu đọc lấy từ CHÍNH màu của bóng đang dừng ở cổng.
// Hệ tọa độ robot-local: gốc tâm khung, mặt đất Z=0, +X về phía núi,
// tay làm việc trong mặt phẳng X–Z (Y=0; rãnh khay rộng 44 mm ôm bóng
// Ø40 nên Y coi như bị kẹp, không mô phỏng).
// ============================================================================
import { BOT1_CONSTANTS as C } from "../data/bot1ModelASpecs";
import type { BallColor } from "./bot1ModelABuilder";

export const G_MM_S2 = 9810; // g = 9,81 m/s²
export const BALL_R_MM = 20; // bóng Ø40
export const BALL_M_G = 2.7;
export const RESTITUTION = 0.3; // với sàn/khay
export const BELT_SPEED_MM_S = 40; // từ simulateMatch: beltOffset=(t−30)*40 mm/s
export const ROLLER_DEG_S = 240; // từ simulateMatch: rollerDeg=(t−30)*240 °/s
export const INTAKE_FEED_MM_S = 40; // con lăn cuốn bóng vào chân băng (lấy = tốc độ băng)
// Gia tốc lăn ngược khi băng dừng — Lệnh 04 N-P2-08: CHỐT 4,16 m/s²
// (bóng bàn rỗng lăn không trượt, a = ⅗·g·sin45°). Trượt thuần g·sin45° =
// 6,94; bóng đặc lăn = 4,95; số cũ 6,31 = g·sin40° không có nguồn gốc,
// ĐÃ BỎ. Số 4,16 vẫn CHƯA HIỆU CHUẨN — chờ K-A2 đo thật; kết luận sim
// (rollback ≤30 mm, 0 rơi) phải bền trong toàn dải [4,16; 6,94].
export const ROLLBACK_A_MM_S2 = 4160;
// Lệnh 04 N-P0-04: XÓA FEED_SPEED_MM_S = 60 bịa — bóng trong khay chạy
// bằng TRỌNG LỰC trên dốc 8° (xem TRAY_ROLL_A_MM_S2), không còn tốc độ
// đẩy bịa. Cơ chế đẩy = tấm dốc D01 (góc 8°, chưa hiệu chuẩn — chờ K-A2).
export const READ_DWELL_S = 0.5; // K-A3: dừng tối thiểu ~0,5 s mới đọc
export const READ_GATE_X = C.trayReadGateX; // −98 (tâm cổng X −105..−91)
export const TRAY_PICKUP_X = C.trayPickupX; // −75
export const TRAY_FLOOR_Z = C.trayZMm; // 280
export const TRAY_BACK_X = C.beltTop.x; // −127 (Lệnh 04 N-P0-02: sàn khay kéo tới chân puli đỉnh; puli trượt về −127)
export const TRAY_CAPACITY = 1; // Lệnh 04: khay chỉ giữ 1 bóng/lần (trạm đọc+gắp đơn) — bóng tiếp theo chờ ở đỉnh băng
// --- Dốc khay 8° (Lệnh 04 N-P0-04) ---
const RAMP_DEG = C.trayRampDeg; // 8
const RAMP_TAN = Math.tan((RAMP_DEG * Math.PI) / 180);
const RAMP_X0 = C.trayRampX.from; // −110 (mép trên dốc, cách puli đỉnh 6 mm)
const RAMP_X1 = C.trayRampX.to; // −75 (mép dưới = vị trí gắp)
const RAMP_COS = Math.cos((RAMP_DEG * Math.PI) / 180);
// Mặt dốc Z tại X (chỉ trong X0..X1); ngoài đoạn đó là nắp phẳng Z=280.
function rampSurfaceZ(x: number): number {
  if (x >= RAMP_X0 && x <= RAMP_X1) return C.trayZMm + (RAMP_X1 - x) * RAMP_TAN;
  return C.trayZMm;
}
// Cao độ tâm bóng khi đứng yên trên sàn khay tại X.
function trayRestZ(x: number): number {
  if (x >= RAMP_X0 && x <= RAMP_X1) return rampSurfaceZ(x) + BALL_R_MM / RAMP_COS;
  return TRAY_FLOOR_Z + BALL_R_MM;
}
// Gia tốc lăn xuống dốc của bóng rỗng (không trượt): a = ⅗·g·sin8° ≈ 819 mm/s².
const TRAY_ROLL_A_MM_S2 = 0.6 * G_MM_S2 * Math.sin((RAMP_DEG * Math.PI) / 180);
// Puli đỉnh là vật cản tròn (tâm + bán kính loại trừ = puli r14 + bóng r20).
const TOP_PULLEY = { x: C.beltTop.x, z: C.beltTop.z };
const TOP_PULLEY_EXCL_MM = 14 + BALL_R_MM; // 34
export const BELT_QUEUE_GAP_MM = 60; // khe tối thiểu giữa 2 bóng trên băng
export const GRIPPER_HOLD_DZ = 20; // tâm bóng nằm 20 mm dưới gốc kẹp khi được ôm
export const CATCH_DIST_MM = 35; // tâm bóng trong vùng bắt quanh gốc kẹp
export const STEP_H = 1 / 240;

// Khe kẹp TRONG (mm) theo gripperOpen01 — lát 11: khe trong 10..44 mm
// (khe tâm 16..50 trừ dày ngón 6 mm); ôm bóng Ø40 ≈ 0.88 → 39,9 mm.
export const gripperGapMm = (open01: number) => 10 + Math.min(1, Math.max(0, open01)) * 34;

const BELT_ANGLE = (C.beltAngleDeg * Math.PI) / 180;
const BELT_DIR = { x: -Math.cos(BELT_ANGLE), z: Math.sin(BELT_ANGLE) };
const BELT_NORMAL = { x: Math.sin(BELT_ANGLE), z: Math.cos(BELT_ANGLE) };
const BELT_LEN: number = C.beltLengthMm; // 335,2 (Lệnh 04 N-P0-02)
const CLEAT_SPACING = C.beltCleatSpacingMm; // 30

export function beltBallPos(s: number): { x: number; z: number } {
  const px = C.beltFoot.x + (C.beltTop.x - C.beltFoot.x) * (s / BELT_LEN);
  const pz = C.beltFoot.z + (C.beltTop.z - C.beltFoot.z) * (s / BELT_LEN);
  return { x: px + BELT_NORMAL.x * BALL_R_MM, z: pz + BELT_NORMAL.z * BALL_R_MM };
}

export type PhysBallState =
  | "FLOOR" | "INTAKE" | "BELT" | "DROP" | "TRAY" | "HELD" | "PLACED";

export interface PhysBall {
  id: number;
  color: BallColor;
  state: PhysBallState;
  x: number; y: number; z: number;
  vx: number; vy: number; vz: number;
  s: number; // tọa độ dọc băng (chỉ dùng ở BELT)
  vS: number; // vận tốc dọc băng
  sCleat: number; // gờ ngay dưới bóng (chặn lăn ngược)
  stopS: number; // s lúc băng vừa dừng
  minS: number; // s thấp nhất kể từ lúc dừng
  dwell: number; // thời gian dừng ở cổng đọc
  readDone: boolean;
  placedIn: "R1" | "R2" | "R3" | "FIRE" | null;
  heldDx: number; heldDz: number; // offset so với gốc kẹp khi được gắp
  releasedFromHeld: boolean;
  progT: number; // thời điểm kiểm tiến độ gần nhất (chống kẹt)
  progVal: number; // s (BELT) hoặc x (INTAKE/TRAY) tại progT
  jamFlag: boolean; // đã báo kẹt cho đợt đứng yên này
  restingCleat: boolean; // đang tựa gờ sau khi lăn ngược (băng dừng)
  waiting: boolean; // đang chờ (khay đầy / bóng trước) — không tính là kẹt
  trayTargetX: number; // đích lăn trong khay (cửa đọc / vị trí gắp) — phục vụ kiểm kẹt
}

export interface PhysEvent {
  t: number;
  type: "intake" | "belt" | "drop" | "read" | "pick" | "release" | "placed" | "slip" | "jam" | "fell-off" | "rollback";
  ballId: number;
  text: string;
}

export interface PhysMetrics {
  t: number;
  onTray: number; // số bóng đã lên khay (từng tới TRAY)
  inTrayNow: number;
  maxRollbackMm: number;
  readsCorrect: number;
  readsTotal: number;
  placed: Record<"R1" | "R2" | "R3" | "FIRE", number>;
  slips: number; // K-A5: tuột khi mang
  fellOffFoot: number; // bóng rơi khỏi chân băng khi lăn ngược
  jam: boolean;
  ballsTotal: number;
}

export interface PhysEnv {
  beltRunning: boolean;
  beltSpeedMmS: number; // thường BELT_SPEED_MM_S
  rollerRunning: boolean;
  gripperOpen01: number;
  gripperWorld: { x: number; y: number; z: number; vx: number; vy: number; vz: number };
  gateOpen: boolean; // S5 mở
  diverter: "straight" | "loop"; // S4: xanh thẳng / cam vòng phụ (chỉ ghi nhận)
}

export interface PhysicsSim {
  t: number;
  balls: PhysBall[];
  events: PhysEvent[];
  beltOffsetMm: number;
  rollerDeg: number;
  maxRollbackMm: number;
  onTrayCount: number;
  readsCorrect: number;
  readsTotal: number;
  slips: number;
  fellOffFoot: number;
  spawnBall: (color: BallColor) => PhysBall | null;
  step: (dt: number, env: PhysEnv) => void;
  metrics: () => PhysMetrics;
  reset: () => void;
}

const GROOVES: Array<{ key: "R1" | "R2" | "R3"; x: number; bottomZ: number }> = [
  { key: "R1", x: C.ballCenterX.R1, bottomZ: C.grooveBottomZ.R1 },
  { key: "R2", x: C.ballCenterX.R2, bottomZ: C.grooveBottomZ.R2 },
  { key: "R3", x: C.ballCenterX.R3, bottomZ: C.grooveBottomZ.R3 },
];
const FIRE_X_MIN = 190;
const FIRE_X_MAX = 270;
const SPAWN = { x: 170, y: 0, z: BALL_R_MM };
const INTAKE_TARGET = beltBallPos(0); // tâm bóng tại chân băng (≈124, 58)

export function createPhysicsSim(): PhysicsSim {
  let nextId = 1;
  const sim: PhysicsSim = {
    t: 0,
    balls: [],
    events: [],
    beltOffsetMm: 0,
    rollerDeg: 0,
    maxRollbackMm: 0,
    onTrayCount: 0,
    readsCorrect: 0,
    readsTotal: 0,
    slips: 0,
    fellOffFoot: 0,

    spawnBall(color: BallColor): PhysBall | null {
      if (sim.balls.length >= 12) return null; // viewport chỉ có 12 mesh bóng
      const n = sim.balls.length;
      const b: PhysBall = {
        id: nextId++, color, state: "FLOOR",
        x: SPAWN.x + n * 45, y: 0, z: BALL_R_MM,
        vx: 0, vy: 0, vz: 0,
        s: 0, vS: 0, sCleat: 0, stopS: 0, minS: 0,
        dwell: 0, readDone: false, placedIn: null,
        heldDx: 0, heldDz: -GRIPPER_HOLD_DZ, releasedFromHeld: false,
        progT: 0, progVal: 0, jamFlag: false, restingCleat: false, waiting: false,
        trayTargetX: 0,
      };
      sim.balls.push(b);
      return b;
    },

    reset() {
      sim.t = 0; sim.balls = []; sim.events = [];
      sim.beltOffsetMm = 0; sim.rollerDeg = 0; sim.maxRollbackMm = 0;
      sim.onTrayCount = 0; sim.readsCorrect = 0; sim.readsTotal = 0;
      sim.slips = 0; sim.fellOffFoot = 0; nextId = 1;
    },

    metrics(): PhysMetrics {
      const placed: Record<"R1" | "R2" | "R3" | "FIRE", number> = { R1: 0, R2: 0, R3: 0, FIRE: 0 };
      for (const b of sim.balls) if (b.placedIn) placed[b.placedIn]++;
      return {
        t: sim.t,
        onTray: sim.onTrayCount,
        inTrayNow: sim.balls.filter((b) => b.state === "TRAY").length,
        maxRollbackMm: sim.maxRollbackMm,
        readsCorrect: sim.readsCorrect,
        readsTotal: sim.readsTotal,
        placed,
        slips: sim.slips,
        fellOffFoot: sim.fellOffFoot,
        jam: sim.events.some((e) => e.type === "jam" && sim.t - e.t < 2),
        ballsTotal: sim.balls.length,
      };
    },

    step(dt: number, env: PhysEnv) {
      const n = Math.max(1, Math.ceil(dt / STEP_H));
      const h = dt / n;
      for (let i = 0; i < n; i++) substep(h, env);
    },
  };

  function emit(type: PhysEvent["type"], b: PhysBall, text: string) {
    sim.events.push({ t: sim.t, type, ballId: b.id, text });
    if (sim.events.length > 200) sim.events.splice(0, sim.events.length - 200);
  }

  // Puli đỉnh là vật cản tròn: tâm bóng không được vào trong 34 mm
  // (puli r14 + bóng r20). Đẩy bóng ra theo pháp tuyến + phản xạ thành
  // phần pháp tuyến của vận tốc (restitution 0,3), giữ 70% tiếp tuyến.
  // Lệnh 04 N-P0-04: bóng rời băng tại (−115,9; 298,1) chỉ cách tâm puli
  // 20 mm — không có tiếp xúc này thì sim cho bóng xuyên puli 14 mm.
  function resolvePulleyContact(b: PhysBall): boolean {
    const dx = b.x - TOP_PULLEY.x;
    const dz = b.z - TOP_PULLEY.z;
    const d = Math.hypot(dx, dz);
    if (d >= TOP_PULLEY_EXCL_MM || d < 1e-6) return false;
    const nx = dx / d, nz = dz / d;
    b.x = TOP_PULLEY.x + nx * TOP_PULLEY_EXCL_MM;
    b.z = TOP_PULLEY.z + nz * TOP_PULLEY_EXCL_MM;
    const vn = b.vx * nx + b.vz * nz;
    if (vn < 0) {
      const tx = -nz, tz = nx;
      const vt = b.vx * tx + b.vz * tz;
      const vn2 = -RESTITUTION * vn;
      b.vx = tx * vt * 0.7 + nx * vn2;
      b.vz = tz * vt * 0.7 + nz * vn2;
    }
    return true;
  }

  // Bóng khác có chắn phía trước (hướng −X, tức gần chân băng/khay hơn) không?
  function blockedAhead(b: PhysBall, gapMm: number): boolean {
    for (const o of sim.balls) {
      if (o === b || o.state === "HELD" || o.state === "PLACED") continue;
      if (o.x < b.x && b.x - o.x < gapMm && Math.abs(o.z - b.z) < 45) return true;
    }
    return false;
  }

  // Khay còn chỗ không (tính cả bóng đang rơi xuống khay)?
  function trayHasRoom(): boolean {
    let n = 0;
    for (const o of sim.balls) {
      if (o.state === "TRAY") n++;
      else if (o.state === "DROP" && o.x >= TRAY_BACK_X && o.x <= -9 && o.z > TRAY_FLOOR_Z) n++;
    }
    return n < TRAY_CAPACITY;
  }

  function substep(h: number, env: PhysEnv) {
    sim.t += h;
    if (env.rollerRunning) sim.rollerDeg += ROLLER_DEG_S * h;
    // Băng chạy: đai tiến — cộng 1 lần/substep (không phải mỗi bóng).
    if (env.beltRunning) sim.beltOffsetMm += env.beltSpeedMmS * h;
    const gap = gripperGapMm(env.gripperOpen01);
    const gw = env.gripperWorld;

    for (const b of sim.balls) {
      switch (b.state) {
        case "FLOOR": {
          b.z = BALL_R_MM; b.vx = 0; b.vz = 0;
          if (env.rollerRunning && b.x > 90 && b.x < 400 && !blockedAhead(b, 45)) {
            b.state = "INTAKE";
            emit("intake", b, `Bóng ${b.id} (${b.color}) vào cửa hút`);
          }
          break;
        }
        case "INTAKE": {
          if (!env.rollerRunning) break;
          if (blockedAhead(b, 45)) break; // chờ bóng trước lên băng
          const dx = INTAKE_TARGET.x - b.x;
          const dz = INTAKE_TARGET.z - b.z;
          const d = Math.hypot(dx, dz);
          if (d < 4) {
            // Chỉ lên băng khi chân băng trống (bóng trước đã đi ≥60 mm).
            const footBlocked = sim.balls.some((o) => o !== b && o.state === "BELT" && o.s < BELT_QUEUE_GAP_MM);
            if (footBlocked) break;
            b.state = "BELT"; b.s = 0; b.vS = 0; b.sCleat = 0; b.stopS = 0; b.minS = 0;
            emit("belt", b, `Bóng ${b.id} lên băng s=0`);
          } else {
            const v = INTAKE_FEED_MM_S;
            b.x += (dx / d) * v * h;
            b.z += (dz / d) * v * h;
          }
          break;
        }
        case "BELT": {
          // Gờ ngay dưới bóng (cập nhật cả khi bóng đang chờ ở đỉnh — gờ
          // gắn với băng nên vị trí gờ theo beltOffset, không để số cũ).
          b.sCleat = Math.floor((b.s - sim.beltOffsetMm) / CLEAT_SPACING) * CLEAT_SPACING + sim.beltOffsetMm;
          if (env.beltRunning) {
            b.restingCleat = false;
            // Hàng đợi trên băng: không đâm vào bóng trước (giữ khe 60 mm);
            // bóng đầu tới đỉnh chỉ rơi khi khay còn chỗ, không thì chờ.
            let maxS = BELT_LEN;
            for (const o of sim.balls) {
              if (o !== b && o.state === "BELT" && o.s > b.s) maxS = Math.min(maxS, o.s - BELT_QUEUE_GAP_MM);
            }
            if (b.s >= BELT_LEN) {
              if (!trayHasRoom()) { b.waiting = true; b.vS = 0; break; }
              b.waiting = false;
              const p = beltBallPos(BELT_LEN);
              b.x = p.x; b.z = p.z;
              b.vx = BELT_DIR.x * env.beltSpeedMmS;
              b.vz = BELT_DIR.z * env.beltSpeedMmS;
              // Lệnh 04: bóng rời băng chỉ cách tâm puli 20 mm — đẩy ra khỏi
              // vùng loại trừ 34 mm ngay tại điểm rời (tiếp xúc puli thật).
              resolvePulleyContact(b);
              b.state = "DROP";
              emit("drop", b, `Bóng ${b.id} rời puli đỉnh v=(${b.vx.toFixed(0)}, ${b.vz.toFixed(0)}) mm/s`);
              break;
            }
            b.vS = env.beltSpeedMmS;
            b.s = Math.min(maxS, b.s + b.vS * h);
            b.waiting = b.s >= maxS && maxS < BELT_LEN;
            if (b.waiting) b.vS = 0;
            b.stopS = b.s; b.minS = b.s;
            const p = beltBallPos(b.s);
            b.x = p.x; b.z = p.z;
          } else if (!b.restingCleat) {
            // Băng dừng: bóng lăn ngược xuống dốc, a = 4,16 m/s² (Lệnh 04
            // N-P2-08: bóng rỗng lăn không trượt; số cũ 6,31 đã bỏ),
            // tới khi chạm gờ phía dưới (tối đa 1 bước gờ = 30 mm).
            b.vS -= ROLLBACK_A_MM_S2 * h;
            b.s += b.vS * h;
            if (b.s <= 0 && b.vS < 0) {
              // Không còn gờ đỡ ở chân băng → rơi khỏi chân băng.
              b.state = "FLOOR"; b.x = INTAKE_TARGET.x; b.z = BALL_R_MM; b.vx = 0; b.vz = 0;
              sim.fellOffFoot++;
              emit("fell-off", b, `Bóng ${b.id} RƠI khỏi chân băng khi lăn ngược`);
            } else {
              if (b.s <= b.sCleat) {
                // Chạm gờ: dừng ĐÚNG gờ, không xuyên qua (tránh vượt số do
                // bước rời rạc) — rollback tối đa = khoảng gờ 30 mm.
                b.s = b.sCleat; b.vS = 0; b.restingCleat = true;
                emit("rollback", b, `Bóng ${b.id} lăn ngược ${(b.stopS - b.s).toFixed(1)} mm, chạm gờ s=${b.sCleat.toFixed(0)}`);
              }
              if (b.s < b.minS) b.minS = b.s;
              const rb = b.stopS - b.minS;
              if (rb > sim.maxRollbackMm) sim.maxRollbackMm = rb;
              const p = beltBallPos(Math.max(0, b.s));
              b.x = p.x; b.z = p.z;
            }
          }
          break;
        }
        case "DROP": {
          b.vz -= G_MM_S2 * h;
          b.x += b.vx * h;
          b.z += b.vz * h;
          // Lệnh 04: puli đỉnh là vật cản — bóng không xuyên puli được.
          resolvePulleyContact(b);
          // Rãnh R1/R2/R3 (chỉ khi rơi từ trên xuống, trong footprint rãnh).
          let landed = false;
          if (b.vz < 0) {
            for (const gr of GROOVES) {
              if (Math.abs(b.x - gr.x) <= 15 && Math.abs(b.y) <= 25 && b.z - BALL_R_MM <= gr.bottomZ + 0.5) {
                b.x = gr.x; b.y = 0; b.z = gr.bottomZ + BALL_R_MM;
                b.vx = 0; b.vz = 0; b.state = "PLACED"; b.placedIn = gr.key;
                emit("placed", b, `Bóng ${b.id} (${b.color}) nằm lại rãnh ${gr.key}`);
                landed = true;
                break;
              }
            }
          }
          if (landed) break;
          // Khu Chữa Cháy: mặt sàn, chỉ tính khi vừa được thả từ kẹp.
          if (b.vz < 0 && b.z - BALL_R_MM <= 0 && b.x >= FIRE_X_MIN && b.x <= FIRE_X_MAX && b.releasedFromHeld) {
            b.z = BALL_R_MM; b.vx = 0; b.vz = 0; b.state = "PLACED"; b.placedIn = "FIRE";
            emit("placed", b, `Bóng ${b.id} (${b.color}) nằm lại Khu Chữa Cháy`);
            break;
          }
          // Sàn khay: mặt dốc 8° (X −110…−75), ngoài đoạn đó là nắp phẳng
          // Z=280. Phản xạ vận tốc theo pháp tuyến mặt dốc.
          if (b.vz < 0 && b.z - BALL_R_MM <= rampSurfaceZ(b.x) && b.x >= TRAY_BACK_X && b.x <= -9) {
            const onRamp = b.x >= RAMP_X0 && b.x <= RAMP_X1;
            const nx = onRamp ? Math.sin((RAMP_DEG * Math.PI) / 180) : 0;
            const nz = onRamp ? RAMP_COS : 1;
            const tx = nz, tz = -nx; // tiếp tuyến dọc mặt dốc (hướng +X)
            let vn = b.vx * nx + b.vz * nz;
            const vt = b.vx * tx + b.vz * tz;
            if (vn < 0) {
              const vn2 = -RESTITUTION * vn;
              const vt2 = vt * 0.85;
              b.vx = tx * vt2 + nx * vn2;
              b.vz = tz * vt2 + nz * vn2;
              vn = vn2;
            }
            b.z = trayRestZ(b.x);
            if (Math.abs(vn) < 80) {
              // Vận tốc pháp tuyến nhỏ → bóng nằm trên mặt dốc; giữ lại
              // vận tốc dọc dốc (dốc sẽ kéo bóng lăn tiếp ở trạng thái TRAY).
              b.vx = tx * vt * 0.85;
              b.vz = tz * vt * 0.85;
              b.state = "TRAY"; b.dwell = 0; b.readDone = false;
              sim.onTrayCount++;
              emit("drop", b, `Bóng ${b.id} xuống khay tại X=${b.x.toFixed(0)}`);
            }
            break;
          }
          // Sàn sân.
          if (b.z - BALL_R_MM <= 0) {
            b.z = BALL_R_MM;
            b.vz = -b.vz * RESTITUTION;
            if (Math.abs(b.vz) < 80) b.vz = 0;
            b.vx *= 0.5;
            if (b.vz === 0) {
              if (Math.abs(b.vx) < 20) b.vx = 0;
              b.state = "FLOOR"; b.releasedFromHeld = false;
            }
          }
          break;
        }
        case "TRAY": {
          // Lệnh 04 N-P0-04: bóng lăn trên dốc 8° bằng TRỌNG LỰC
          // (a = ⅗·g·sin8° ≈ 819 mm/s²) — KHÔNG còn tốc độ đẩy bịa.
          // Bóng dừng ở cửa đọc (S5 đóng) → đọc 0,5 s → S5 mở → lăn tiếp
          // tới tai chặn ở vị trí gắp.
          resolvePulleyContact(b); // bóng lăn gần mép dốc vẫn chạm puli
          b.z = trayRestZ(b.x);
          b.vz = 0;
          // Hàng đợi trong khay: bóng trước nhất (X lớn nhất) đi trước.
          const ahead = sim.balls.filter((o) => o !== b && o.state === "TRAY" && o.x > b.x);
          const frontX = ahead.length > 0 ? Math.min(...ahead.map((o) => o.x)) : null;
          let targetX: number;
          let atGate = false;
          if (frontX === null) {
            // Bóng trước nhất: tới cổng đọc (đóng) rồi tới vị trí gắp (mở).
            // Đã qua cổng (x > −97,5) thì KHÔNG quay lại cổng nữa — lăn tiếp
            // tới vị trí gắp dù cổng có đóng sau lưng (tránh kẹt dao động).
            const pastGate = b.x > READ_GATE_X + 0.5;
            if (!env.gateOpen && !pastGate) {
              targetX = READ_GATE_X;
              if (b.x >= READ_GATE_X - 0.5) atGate = true;
            } else {
              targetX = TRAY_PICKUP_X;
            }
          } else {
            targetX = frontX - 41; // giữ 1 khe bóng sau bóng trước
          }
          b.trayTargetX = targetX;
          if (atGate) {
            b.x = READ_GATE_X; b.vx = 0; // dừng đúng cổng (cửa S5 chặn)
            b.dwell += h;
            if (!b.readDone && b.dwell >= READ_DWELL_S) {
              // Đọc màu LẤY TỪ CHÍNH màu của bóng này — không gán theo timeline.
              b.readDone = true;
              sim.readsTotal++;
              sim.readsCorrect++; // cảm biến đọc đúng màu bóng thật đang dừng
              emit("read", b, `TCS3200 đọc bóng ${b.id}: ${b.color} (dừng ${b.dwell.toFixed(2)} s)`);
            }
          } else if (b.x < targetX - 0.5) {
            // Lăn xuống dốc (chỉ khi đang trên dốc; ngoài dốc thì không có
            // lực kéo — bóng đứng yên và bộ kiểm kẹt sẽ báo).
            if (b.x >= RAMP_X0 && b.x <= RAMP_X1) {
              b.vx += TRAY_ROLL_A_MM_S2 * h;
            }
            b.x += b.vx * h;
            // Chạm đích thì dừng hẳn (cửa đọc đóng / tai chặn cuối).
            if (b.x >= targetX) { b.x = targetX; b.vx = 0; }
            b.dwell = 0;
          } else {
            b.vx = 0;
          }
          break;
        }
        case "HELD": {
          b.x = gw.x + b.heldDx;
          b.y = gw.y;
          b.z = gw.z + b.heldDz;
          b.vx = gw.vx; b.vy = gw.vy; b.vz = gw.vz;
          if (gap > BALL_R_MM * 2 + 2) {
            // Kẹp mở → thả với vận tốc kẹp + trọng lực (DROP lo phần sau).
            b.state = "DROP"; b.releasedFromHeld = true;
            emit("release", b, `Bóng ${b.id} thả tại (${b.x.toFixed(0)}, ${b.z.toFixed(0)}) v=(${b.vx.toFixed(0)}, ${b.vz.toFixed(0)})`);
          } else if (Math.hypot(b.x - gw.x, b.z - gw.z) > 60) {
            // Rời kẹp khi chưa lệnh mở = TUỘT (K-A5).
            sim.slips++;
            b.state = "DROP"; b.releasedFromHeld = false;
            emit("slip", b, `Bóng ${b.id} TUỘT khỏi kẹp khi đang mang`);
          }
          break;
        }
        case "PLACED":
          break;
      }
    }

    // --- Gắp: kẹp khép (khe ≤ Ø40+2) + tâm bóng trong vùng bắt → HELD. ---
    for (const b of sim.balls) {
      if (b.state !== "TRAY") continue;
      if (Math.abs(b.x - TRAY_PICKUP_X) > 5) continue; // chỉ gắp ở vị trí gắp
      if (gap > BALL_R_MM * 2 + 2) continue;
      const d = Math.hypot(b.x - gw.x, b.y - gw.y, b.z - gw.z);
      if (d <= CATCH_DIST_MM) {
        b.state = "HELD";
        b.heldDx = b.x - gw.x;
        b.heldDz = b.z - gw.z;
        b.releasedFromHeld = false;
        emit("pick", b, `Kẹp gắp bóng ${b.id} (${b.color}) tại khay, khe ${gap.toFixed(1)} mm`);
      }
    }

    // --- Kẹt: băng/con lăn chạy mà bóng tiến <1 mm trong 1 s; bóng trong
    // khay lăn dốc mà không tới đích cũng tính là kẹt (Lệnh 04). ---
    // Bóng đang chờ (khay đầy / bóng trước chắn) không tính là kẹt.
    for (const b of sim.balls) {
      const driving =
        (b.state === "BELT" && env.beltRunning && !b.waiting) ||
        (b.state === "INTAKE" && env.rollerRunning && !blockedAhead(b, 45)) ||
        (b.state === "TRAY" && !b.waiting && b.x < b.trayTargetX - 0.5);
      if (!driving) { b.jamFlag = false; b.progT = sim.t; b.progVal = b.state === "BELT" ? b.s : b.x; continue; }
      const val = b.state === "BELT" ? b.s : b.x;
      if (sim.t - b.progT >= 1) {
        const moved = b.state === "BELT" ? val - b.progVal : (b.state === "TRAY" ? val - b.progVal : b.progVal - val); // INTAKE đi về −X; TRAY/BELT đi về +X/+s
        if (moved < 1 && !b.jamFlag) {
          b.jamFlag = true;
          emit("jam", b, `Bóng ${b.id} KẸT: đứng yên >1 s trong khi băng/con lăn chạy`);
        } else if (moved >= 1) {
          b.jamFlag = false;
        }
        b.progT = sim.t; b.progVal = val;
      }
    }
  }

  return sim;
}

// ---------------------------------------------------------------------------
// Lệnh điều khiển từ UI (BottomControlDock → App → CadViewport). Tay trượt
// tới armTarget với tốc độ giới hạn; bóng vẫn chạy bằng vật lý.
// ---------------------------------------------------------------------------
export interface PhysicsCommand {
  enabled: boolean;
  beltRunning: boolean;
  rollerRunning: boolean;
  gateOpen: boolean; // S5
  diverter: "straight" | "loop"; // S4
  gripperOpen01: number; // 1 mở, 0.88 ôm bóng Ø40, 0 khép
  armTarget: { a1Deg: number; a2Deg: number };
  spawnColor: BallColor | null;
  spawnSeq: number; // tăng mỗi lần bấm thả bóng
  resetSeq: number; // tăng mỗi lần bấm Reset
}
