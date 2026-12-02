/**
 * THINGBOT SPECS — BOT 2 "ThingBot 02" · MẪU B (vít tải đứng + tháp xoay + tay 1 bậc + leo)
 * ================================================================================================
 * MỘT NGUỒN SỰ THẬT DUY NHẤT cho Bot 2 — mọi số trong app (3D, R01, cổng, timeline, BOM)
 * đều lấy từ file này, theo concepts_3_mau.md §B + §0 + §7 và Lệnh Cải Tiến 01/02.
 * KHÔNG dùng thông số chuẩn Bảng D2 (lỗi vòng 1 U2-B2-P0-02).
 * Số nào "chưa đo — phải đo thật" được ghi rõ + để dạng tham số, KHÔNG bịa số chốt.
 *
 * HÌNH HỌC TRỤC THÁP — PHÁT HIỆN QUAN TRỌNG (tính lại độc lập 02/12/2026, xem OPEN_ITEMS O-1):
 * Trục tháp ở tâm thân (140, 140), tay cứng 350 mm. Ba mục tiêu của tay (R1, R2, kẹp cờ)
 * chỉ đồng thời đóng trong dung sai khi cao độ trục ≈ 321 mm:
 *   R1 (tâm bóng Y=-65, Z=25): khoảng cách trục→tâm = 360,1 mm → cốc tới gần nhất 10,1 mm.
 *   R2 (tâm bóng Y=-120, Z=100): khoảng cách = 341,2 mm → cốc tới gần nhất 8,8 mm.
 *   Cờ (kẹp giữa cột, tâm cốc Y=-188,5, Z=200): khoảng cách = 350,1 mm → khớp 0,1 mm.
 * Lệnh 02 §2.3 ghi "trục ≤221,8 mm" — giới hạn đó giả định cốc hạ tới miệng lỗ (Z=160)
 * ngay tâm lỗ (Y=-204,5), mà tư thế đó VI PHẠM R01 (mép cốc tới 514,5 mm > 500).
 * Với kẹp giữa cột + tâm cốc 187–190 mm ngoài mặt trước, trục 321 mm là nghiệm duy nhất
 * đóng cả 3 mục tiêu. Đây là THAM SỐ CHỜ ĐỘI Ý TƯỞNG DUYỆT (O-1), không phải số bịa:
 * nếu đội chốt trục khác thì tính lại toàn bộ tầm với tay/cốc trước khi cắt.
 *
 * HÌNH HỌC KHAY — KHE HỞ THIẾT KẾ CÒN MỞ (O-2):
 * Tay cứng 350 mm từ trục tâm thân KHÔNG với tới bất kỳ điểm nào trên thân ở Z~300
 * (mặt cầu R=350 chỉ cắt cột thân ở Z ≳ 600). Khay chờ B09 ở Z~300 theo §B.3 vì vậy
 * KHÔNG gắp trực tiếp được: mô hình dùng MÁNG TRƯỢT GẬP (flip-out) ở mặt trước —
 * bóng lăn từ khay qua máng trong thân ra mép gập, cốc đón ở điểm chờ
 * (Y=-188,5, Z=200) — cùng điểm chờ với giá giữ cờ B15. Máng + giá cờ gập là
 * ĐỀ XUẤT THIẾT KẾ (chưa có trong brief), ghi rõ trong B09/B15, chờ đội ý tưởng duyệt.
 * Nếu đội bác đề xuất này thì khâu lấy bóng/cờ vẫn MỞ (không giấu).
 *
 * LEO — CHƯA CHỨNG MINH (O-3): cửa sổ lực–tốc độ không có nghiệm với số hiện tại
 * (G-P0-01: cần tỉ số ≥18,8:1 để đủ lực, nhưng leo 650 mm trong 20 s chỉ cho phép
 * ≤6,4:1); tự khóa vít vô tận chưa chứng minh (F-B0); móc lên xà chưa mô tả (S-P0-07).
 * Mô hình vẽ móc + tời theo brief NHƯNG mọi thông số ren để dạng tham số "chưa đo",
 * mô phỏng leo chỉ là MINH HỌA có nhãn, KHÔNG dùng làm bằng chứng. Phép thử T4 quyết
 * định giữ hay hoãn leo (242đ → 220đ).
 */

export const BOT_IDENTITY = {
  bot: 'Bot 2',
  appName: 'ThingBot 02',
  model: 'Mẫu B',
  modelFull: 'Hút hông + Vít tải đứng + Tháp xoay + Tay 1 bậc + Leo',
  repo: 'ltliem89/fanroc-bot2',
  studioAccount: 'clbkhkthimlam@gmail.com',
  competition: 'FANROC 2026–2027 · Bảng Robotics · Luật V4',
  brief: 'concepts_3_mau.md §B + §0 + §7 · Lệnh Cải Tiến 01 + 02 (Vòng 2)',
} as const;

/** Tỉ lệ mô hình: 1 unit Three.js = 1 mm (kiểm chứng bằng 3 số đo: thân 280, bóng Ø40, Formex 10). */
export const MM_PER_UNIT = 1;

/** Thân robot thu gọn 280 × 280 × 450 mm (R01 cất 300×300×850, biên 20/20/400). */
export const BODY = { lengthX: 280, widthY: 280, heightZ: 450 } as const;

/** Tọa độ gốc spec: X 0–280 (trái→phải nhìn từ sau), Y 0–280 (0 = mặt trước), Z 0 = mặt sàn. */
export const BODY_CENTER: [number, number] = [140, 140];

/** Vít tải đứng: vít Ø50, bước 45 mm, trong ống Ø56, cao 300 mm (sàn → Z~300), sát hông trái. */
export const SCREW = {
  diaMm: 50,
  tubeDiaMm: 56,
  tubeHeightMm: 300,
  pitchMm: 45,
  /** Khe hở vít–ống 3 mm/bên; bóng–ống ~8 mm/bên; tâm bóng đi trên quỹ đạo r=8 mm. */
  ballOrbitRadiusMm: 8,
  /** Nâng 300 mm cần 300/45 = 6,67 vòng/bóng. */
  revPerBall: 300 / 45,
  /** Để ≤3 s/bóng (K-B2) vít phải quay ≥ 6,67/3×60 = 133,3 rpm. TT không tải 200 rpm; */
  /** có tải thường còn 60–80% → 120–160 rpm ≈ 2,5–3,3 s/bóng — SÁT tiêu chí, đầu dưới TRƯỢT. */
  rpmRequired: (300 / 45 / 3) * 60,
  rpmNoLoad: 200,
  /** Góc nâng ren 16,0°; gia tốc lăn ngược khi vít dừng 1,93 m/s² (F-B1) — khẳng định */
  /** "dừng vẫn giữ bóng" nhiều khả năng SAI: KHÔNG dừng vít khi còn bóng trong ống. */
  leadAngleDeg: 16.0,
  rollbackAccelMps2: 1.93,
  /** Cửa vào chỉ vừa 1 bóng (~55 mm); cửa xả sự cố ở chân ống, nắp ≥60 mm. */
  inletWidthMm: 55,
  /** Vị trí trục vít: sát hông trái, tâm X=28 (ống X 0–56), Y=140. */
  axisX: 28,
  axisY: 140,
} as const;

/** Hút hông trái: scoop miệng rộng ~120 mm, sát sàn, khe ~5 mm; con lăn cao su (Ø chưa đo). */
export const INTAKE = {
  mouthWidthMm: 120,
  floorGapMm: 5,
  side: 'left' as const,
} as const;

/** Khay chờ 2 ngăn ở Z~300, mỗi ngăn 1 bóng Ø40 (ngăn rộng ~44 mm, hở 2 mm/bên). */
export const TRAY = {
  zMm: 300,
  compartments: 2,
  laneWidthMm: 44,
  /** Tọa độ khay so với trục tháp: CHƯA ĐO — phải đo thật (B09). Khay đặt cạnh cửa ra vít tải. */
  center: [90, 140, 310] as [number, number, number],
} as const;

/**
 * Tháp xoay + tay 1 bậc + cốc nhả.
 * Trục tháp (140, 140, Z=321) — xem ghi chú đầu file (O-1). Tay cứng 350 mm, góc 0–85°
 * so với phương ngang (làm việc); cốc nhả Ø60, GIMBAL tự giữ thăng bằng (quyết định
 * theo Lệnh 02 §2.5 — cốc gắn cứng sẽ làm rơi bóng ở góc cao; gimbal giữ cốc luôn đứng).
 */
export const TURRET = {
  axisX: 140,
  axisY: 140,
  /** Cao độ trục tháp — THAM SỐ CHỜ DUYỆT (O-1): 321 mm đóng R1/R2/cờ; Lệnh 02 §2.3 ghi ≤221,8 mm. */
  axisZMm: 321,
  axisZMaxPerLenh02Mm: 221.8,
  yawRangeDeg: 180,
  yawRangeLabel: '±180° (tổng 360°)',
  /** Loại servo S1: CHƯA CHỐT — servo 180° chỉ cho ±90° (đủ nhu cầu thực khay→khu); */
  /** muốn ±180° thì dùng servo 360° hoặc bánh răng 2:1 (giảm nửa mô-men). Xem O-4. */
  servoS1Type: 'CHƯA CHỐT — 180° hay 360° hay bánh răng 2:1',
  armLengthMm: 350,
  /** Tay hiệu dụng ≤340 mm nếu tháp ở tâm thân (giữ biên trường hợp xấu ≥10 mm) — §B.3. */
  armEffectiveMaxMm: 340,
  armElevRangeDeg: [0, 85] as [number, number],
  /** Tầm với ngang tối đa khỏi mép thân ≤200 mm (cắm cờ / đặt bóng rãnh ngoài). */
  maxReachBeyondBodyMm: 200,
  cupDiaMm: 60,
  cupMount: 'gimbal — tự giữ thăng bằng (Lệnh 02 §2.5)',
  /** Cửa sổ khả thi duy nhất cho tâm cốc khi cắm cờ: 187–190 mm ngoài mặt trước (rộng 3 mm). */
  /** Đo theo mép cốc: tổng dài 497–500 mm, biên chỉ 0–3 mm — CÓ ĐIỀU KIỆN, xem R01. */
  flagCupCenterWindowMm: [187, 190] as [number, number],
  /** Điểm chờ/đón ở mặt trước: cốc đón bóng từ máng gập + kẹp cờ ở giá gập (O-2). */
  waitPoint: { x: 140, y: -188.5, z: 200 } as const,
  /** Liên động R01 (S-P0-05): tháp quét vi phạm R01 ở góc yaw 23,6°–66,4° khi tay ở elev làm việc thấp (−20,2°). */
  /** CHỈ xoay khi tay dựng ≥66,4° HOẶC tay đã thu đúng tư thế cất (elev ≈ −59,5°, yaw 45°).
   * HIỆU CHỈNH 02/12: "elev ≤ −50°" chung chung là SAI — ở −50° cửa sổ vi phạm vẫn rộng
   * 35–55°; ở −58° bao cất 301,2 mm còn VI PHẠM R01 1,2 mm. Chỉ đúng tư thế cất −59,5°
   * (bao 295,6 mm) mới quét 0 vi phạm ở mọi yaw. */
  interlockMinRaisedElevDeg: 66.4,
  interlockFoldedElevDeg: -59.5,
  /** Quét đầy đủ yaw 0–180° ở elev làm việc −20,2°: vi phạm 24°–156° (cả 2 chiều >300 mm).
   * Góc phần tư trước 24°–66° khớp Lệnh 02 §2.2 ghi 23,6°–66,4° (Lệnh 02 chỉ quét tới 90°);
   * nửa sau 90°–156° vi phạm phía sau thân (cốc vươn quá mép sau). */
  sweepViolationRangeDeg: [24, 156] as [number, number],
} as const;

/** Cờ thi đấu: cột Ø10 × 120–150 mm, lá 70–100 mm (tỉ lệ 2:3), lỗ Ø45, sâu 30 mm CAD / 45 mm luật. */
export const FLAG = {
  poleDiaMm: 10,
  poleLengthMm: 140,
  clothMm: [90, 60] as [number, number],
  holeDiaMm: 45,
  holeDepthCadMm: 30,
  holeDepthRuleMm: 45,
  /** Lỗ cách mép chân núi 195–214 mm (danh nghĩa 204,5 mm, V-29 chưa đo); >237 mm → tính lại tay. */
  holeDistFromFootMm: 204.5,
  holeDistRangeMm: [195, 214] as [number, number],
  /** Cốc kẹp GIỮA cột cờ (không kẹp đầu): khi cắm, đáy cột ở Z=130, đỉnh cột Z=270. */
  gripStyle: 'kẹp giữa cột (đáy cột Z=130 · đỉnh cột Z=270 khi cắm)',
} as const;

/** Cụm leo — CHƯA CHỨNG MINH (O-3). Móc + tời vẽ theo brief, thông số ren để tham số. */
export const CLIMB = {
  barHeightRuleMm: 650,
  barHeightCadMm: 657.4,
  barDiaMm: 20,
  /** Móc phải vươn ≥207,4 mm trên đỉnh robot (450 mm) lên xà 657,4 mm + phần qua ống Ø20. */
  hookReachMinMm: 207.4,
  hookThroatMm: 30,
  /** Đỉnh móc khi giơ (robot còn trên sàn) tới ~667 mm; đỉnh khi treo ~697 mm (<850, biên ~150). */
  hookTopRaisedMm: 667,
  hookTopHungMm: 697,
  /** Tời vít vô tận M4, tự khóa, KHÔNG dùng chốt pawl (đã fail 2 lần ở v3). */
  winch: {
    type: 'vít vô tận + trống tời',
    drumRadiusMm: 10,
    /** Thông số ren đầy đủ: CHƯA ĐO — PHẢI ĐO THẬT (góc nâng, tỉ số, mô-đun). */
    gearRatio: 'CHƯA ĐO — phải đo thật',
    leadAngle: 'CHƯA ĐO — phải đo thật',
    module: 'CHƯA ĐO — phải đo thật',
    /** Cửa sổ lực–tốc độ KHÔNG có nghiệm với số hiện tại (G-P0-01): cần ≥18,8:1 để đủ */
    /** lực (robot ~3 kg → 29,43 N; trống r=10 cần 3,00 kg·cm) nhưng leo 650 mm trong */
    /** 20 s chỉ cho phép ≤6,4:1; ở 7,35:1 leo mất 22,8 s chưa kể móc + di chuyển. */
    forceSpeedWindow: 'KHÔNG CÓ NGHIỆM với số hiện tại — phải đo/tính lại, báo đội ý tưởng',
    timeBudgetSec: 20,
  },
  /** Leo bắt đầu ở Khu Đất, đi dọc xà sang Khu Nước; treo hoàn toàn +0,10 hệ số. */
  startZone: 'Khu Đất',
  endZone: 'Khu Nước',
  /** Phép thử T4 quyết định: treo 30 s không tụt + leo ≤20 s → giữ leo; trượt → hoãn leo. */
  testT4: 'treo tải thật 30 s không tụt + leo 650 mm ≤20 s (chưa kể di chuyển)',
} as const;

/** R01 — giới hạn luật V4: cất 300×300×850; trong trận mở rộng tối đa 500 mm MỘT chiều, chiều còn lại ≤300, cao ≤850. */
export const R01 = {
  stowed: [300, 300, 850] as [number, number, number],
  maxExtendedOneDirMm: 500,
  maxOtherDirMm: 300,
  maxHeightMm: 850,
  /** Dung sai sân R07 ±25 mm ăn hết biên cắm cờ (biên chỉ 0–3 mm tới mép cốc) — bắt buộc */
  /** căn mặt trước vuông góc mép chân núi trước khi cắm cờ/đặt bóng (DR-1). */
  fieldToleranceMm: 25,
} as const;

/** Bảng cổng §B.4: 4 TT + 5 servo — S5 dự phòng trống. */
export const PORTS = [
  { port: 'M1', device: 'Động cơ TT chạy trái', task: 'Dẫn động bánh trái' },
  { port: 'M2', device: 'Động cơ TT chạy phải', task: 'Dẫn động bánh phải' },
  { port: 'M3', device: 'Động cơ TT con lăn hút + vít tải đứng', task: 'CHUNG qua dây đai, đồng bộ nhịp cấp–nâng' },
  { port: 'M4', device: 'Động cơ TT tời leo (vít vô tận)', task: 'Tự khóa, không pawl — CHƯA CHỨNG MINH (O-3)' },
  { port: 'S1', device: 'Servo tháp xoay (slew)', task: '±180° — loại servo CHƯA CHỐT (O-4)' },
  { port: 'S2', device: 'Servo tay 1 bậc', task: 'Nâng/hạ tay 0–85°' },
  { port: 'S3', device: 'Servo cốc nhả', task: 'Mở/đóng cốc Ø60 (gimbal)' },
  { port: 'S4', device: 'Servo nắp lật khay chờ', task: 'Phân luồng cam/xanh; mặc định gạt cam nếu đọc lỗi' },
  { port: 'S5', device: '(DỰ PHÒNG — chưa gán)', task: 'Giữ trống cho sửa chữa sau thử nghiệm' },
] as const;

/** Timeline §B.5 (180 s): robot 100đ (10 cam + 4 xanh: 2 R1, 2 R2 + cờ); trận ⌈220×1,10⌉ = 242đ (leo) / 220đ (hoãn leo). */
export const TIMELINE = [
  { phase: 'setup', start: 0, end: 10, label: 'Thiết lập 10 s', score: 0 },
  { phase: 'round1', start: 10, end: 35, label: 'Lượt 1: 4 cam → Khu Chữa Cháy', score: 20 },
  { phase: 'round2', start: 35, end: 75, label: 'Lượt 2: 3 cam + 1 xanh R1', score: 20 },
  { phase: 'round3', start: 75, end: 120, label: 'Lượt 3: 3 cam + 1 xanh R1', score: 20 },
  { phase: 'round4', start: 120, end: 160, label: 'Lượt 4: 2 xanh R2 + cắm cờ', score: 40 },
  { phase: 'climb', start: 160, end: 180, label: 'Leo: móc + tời treo trong Khu Đất (+0,10)', score: 0 },
] as const;

export const SCORE = {
  robotPoints: 100,
  taskPointsWithAllies: 220,
  climbFactor: 1.1,
  matchPointsWithClimb: 242,
  matchPointsWithoutClimb: 220,
  ballsOrange: 10,
  ballsBlueR1: 2,
  ballsBlueR2: 2,
} as const;

/** Cao độ rãnh thật (CAD TiFa): đáy R1/R2/R3 = 5/80/110 mm; tâm bóng 25/100/130 mm; gờ 10/15 mm. */
export const TRENCH = {
  R1: { bottomZ: 5, rimZ: 15, ballCenterZ: 25, maxDropMm: 13.8, frontDistMm: 65, score: 5 },
  R2: { bottomZ: 80, rimZ: 95, ballCenterZ: 100, maxDropMm: 20.8, frontDistMm: 120, score: 10 },
  R3: { bottomZ: 110, rimZ: 130, ballCenterZ: 130, maxDropMm: 20.8, frontDistMm: 165, score: 15 },
  PEAK: { mouthZ: 160, holeDepthMm: 30, holeDiaMm: 45, frontDistMm: 204.5, score: 20 },
  DECOR_TRAP: { bottomZ: 40, rimZ: 50, score: 0 },
} as const;

/**
 * ĐIỂM CÒN MỞ — ghi rõ trong app (tab kiểm tra) và báo cáo, KHÔNG giấu.
 * O-1: cao độ trục tháp 321 mm (tính lại) vs Lệnh 02 §2.3 "≤221,8 mm".
 * O-2: máng trượt gập + giá cờ gập là đề xuất mới (khay/cờ trên thân không tới được tay 350 mm).
 * O-3: leo chưa chứng minh (G-P0-01/F-B0/S-P0-07) — phép thử T4 quyết định giữ/hoãn.
 * O-4: loại servo S1 chưa chốt (180°/360°/bánh răng 2:1) + mô-men tháp/tay chưa tính được (G-P1-05).
 * O-5: V-29 chưa đo — vị trí lỗ cờ thật chặn chốt tay cờ cả 3 mẫu.
 * O-6: vít tải dừng giữa chừng: bóng tụt (F-B1) + tốc độ sát tiêu chí (F-B2) — thử T8/K-B2.
 * O-7 (PHÁT HIỆN MỚI 02/12): tư thế cất elev −58° cho bao 301,2×301,2 mm — VI PHẠM R01 1,2 mm
 *   (cốc Ø60 tính tới mép thật); đã sửa thành −59,5° → bao 295,6 mm, biên chỉ 4,4 mm, đáy cốc
 *   cách sàn 2,4 mm. "Thu" trong DR-3 KHÔNG có nghĩa elev ≤ −50° chung chung (ở −50° cửa sổ
 *   vi phạm vẫn rộng 35–55°) — chỉ đúng tư thế cất −59,5° mới quét 0 vi phạm ở mọi yaw.
 */
export const OPEN_ITEMS = [
  {
    id: 'O-1',
    title: 'Cao độ trục tháp 321 mm vs Lệnh 02 §2.3 "≤221,8 mm"',
    detail:
      'Trục 321 mm là nghiệm duy nhất đóng đồng thời R1 (10,1 mm), R2 (8,8 mm) và kẹp cờ giữa cột (0,1 mm) với tay cứng 350 mm từ tâm thân. Giới hạn ≤221,8 mm giả định cốc hạ tới miệng lỗ ngay tâm lỗ — tư thế đó vi phạm R01 (mép cốc 514,5 mm). Cần đội ý tưởng duyệt trục 321 mm hoặc đổi thiết kế tay (thò thụt / 2 đoạn).',
  },
  {
    id: 'O-2',
    title: 'Máng trượt gập + giá cờ gập là đề xuất mới (khay/cờ không tới được tay)',
    detail:
      'Tay cứng 350 mm từ trục tâm thân không với tới bất kỳ điểm nào trên thân ở Z~300 (mặt cầu R=350 chỉ cắt cột thân ở Z ≳ 600). Khay B09 (Z~300) và giá cờ B15 trên thân vì vậy không gắp trực tiếp được. Mô hình đề xuất máng trượt gập ở mặt trước + giá cờ gập chung điểm chờ (Y=-188,5, Z=200); nếu đội bác đề xuất này thì khâu lấy bóng/cờ vẫn MỞ.',
  },
  {
    id: 'O-3',
    title: 'Leo chưa chứng minh được (G-P0-01 / F-B0 / S-P0-07)',
    detail:
      'Cửa sổ lực–tốc độ không có nghiệm với số hiện tại; tự khóa vít vô tận chưa chứng minh (không có thông số ren); cơ cấu đưa móc lên xà 657,4 mm chưa mô tả (lò xo bị cấm RC04, servo hết cổng trừ S5). Mô phỏng leo chỉ là minh họa có nhãn. Phép thử T4 (treo 30 s không tụt + leo ≤20 s) quyết định giữ leo hay hoãn leo (242đ → 220đ).',
  },
  {
    id: 'O-4',
    title: 'Loại servo S1 chưa chốt + mô-men tháp/tay chưa tính được (G-P1-05)',
    detail:
      'Servo 180° chỉ cho ±90° (đủ nhu cầu thực khay→khu); muốn ±180° thì dùng servo 360° hoặc bánh răng 2:1 (giảm nửa mô-men). Mô-men tháp + tay không tính được nếu thiếu: loại S1, khối lượng tay + tháp, tọa độ khay. Đo V-9 (stall thật) + cân M-m trước khi chốt.',
  },
  {
    id: 'O-5',
    title: 'V-29 chưa đo — vị trí lỗ cờ thật chặn chốt tay cờ',
    detail:
      'Lỗ >237 mm thì tay cờ cả 3 mẫu phải tính lại. Nếu lái không căn mặt trước vuông góc mép chân núi, lỗ có thể cách mặt trước tới ~230–262 mm, vượt tầm với của cả 3 mẫu.',
  },
  {
    id: 'O-6',
    title: 'Vít tải: bóng tụt khi dừng (F-B1) + tốc độ sát tiêu chí (F-B2)',
    detail:
      'Góc nâng ren 16,0° → gia tốc lăn ngược 1,93 m/s² khi vít dừng; mỗi lần dừng, bóng trong ống tụt xuống đáy và phải nâng lại. Tốc độ cần ≥133,3 rpm; có tải ước 120–160 rpm (đầu dưới 120 rpm → 3,33 s/bóng đã TRƯỢT K-B2). Phép thử T8 (dừng 10 s, 0 bóng tụt quá 45 mm) + K-B2 (10 bóng, 0 kẹt, ≤3 s/bóng) bắt buộc trước khi cắt.',
  },
  {
    id: 'O-7',
    title: 'Tư thế cất: elev −58° VI PHẠM R01 1,2 mm — đã sửa thành −59,5° (biên chỉ 4,4 mm)',
    detail:
      'Cốc Ø60 tính tới mép thật: ở elev −58°, yaw 45°, bao cất là 301,2×301,2 mm (vượt 300 mm). Đã sửa tư thế cất thành elev −59,5° → bao 295,6×295,6 mm, biên 4,4 mm, đáy cốc cách sàn 2,4 mm. Biên mỏng — bắt buộc giữ đúng elev −59,5° ±0,5° khi cất; nếu đội muốn biên rộng hơn thì phải đổi thiết kế (cốc tháo rời cất riêng, hoặc tay thò thụt).',
  },
] as const;

/** Quy tắc lái bắt buộc (liên động + vận hành). */
export const DRIVING_RULES_B = [
  {
    id: 'DR-1',
    title: 'Căn vuông góc chân núi trước khi cắm cờ/đặt bóng',
    rule: 'Luôn ép mặt trước robot vuông góc mép chân núi (biên cắm cờ tới mép cốc chỉ 0–3 mm; dung sai sân R07 ±25 mm; tiếp cận lệch góc khiến lỗ xa 230–262 mm, vượt tầm với tay).',
  },
  {
    id: 'DR-2',
    title: 'Không dừng vít tải khi còn bóng trong ống (F-B1)',
    rule: 'Góc nâng ren 16,0° → bóng lăn ngược 1,93 m/s² khi vít dừng; dừng giữa chừng là bóng tụt xuống đáy và phải nâng lại từ đầu. Chạy vít liên tục tới khi khay đầy 2/2 rồi mới ngắt M3.',
  },
  {
    id: 'DR-3',
    title: 'Liên động tháp xoay R01 (S-P0-05)',
    rule: 'CHỈ xoay tháp khi tay dựng ≥66,4° HOẶC tay đã thu đúng tư thế cất (elev ≈ −59,5°, yaw 45°). Xoay khi tay ở elev làm việc thấp ở góc 24°–156° làm cả 2 chiều bao hình >300 mm → VI PHẠM R01. "Thu" không có nghĩa elev ≤ −50° chung chung (ở −50° cửa sổ vi phạm vẫn rộng 36–144°; ở −58° bao cất còn 301,2 mm). Cốc gimbal giữ bóng không rơi khi dựng tay.',
  },
  {
    id: 'DR-4',
    title: 'Đặt sát đáy rãnh — KHÔNG thả rơi (G-P2-03)',
    rule: 'Hạ cốc tới sát đáy rãnh (thả ≤13,8 mm R1 / ≤20,8 mm R2) rồi mới mở S3; tránh tầng trang trí đáy 40 mm (0đ, bóng cam −3đ). Đặt bóng chậm, đặt vào khoảng trống, không thả từ cao.',
  },
  {
    id: 'DR-5',
    title: 'Leo chỉ khi T4 đạt — không tự kéo dài timeline',
    rule: 'Ngân sách leo 20 s (160–180 s) chưa chứng minh (v3 cần ~76 s). Nếu T4 trượt thì hoãn leo như Mẫu C (242đ → 220đ), không tự sửa timeline hay tỉ số tời.',
  },
] as const;
