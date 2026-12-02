// ============================================================================
// BOT 1 — MẪU A: Băng nghiêng + tay 2 bậc (không leo)
// Repo: ltliem89/fanroc-bot2 — App Studio: "ThingBot 01" — TK: ltliem89@gmail.com
// Nguồn: concepts_3_mau.md §A + §7 · Lệnh cải tiến 01 + 02 · thẩm định vòng 1
// (danh-gia-bot1-bot2-vong1.md §3: 9 P0 / 9 P1 / 4 P2) · thẩm định môi trường
// Bot 1 (tham-dinh-moi-truong-bot1-mau-a.md) · gia-lap-kiem-dinh-simulator.md §4.
// Lệnh 02 thắng brief cũ khi mâu thuẫn. 1 unit Three.js = 1 mm.
// ============================================================================

export type PartId =
  | "A01" | "A02" | "A03" | "A04"
  | "B01" | "B02"
  | "C01" | "C02" | "C03" | "C04" | "C05"
  | "D01" | "D02" | "D03"
  | "E01" | "E02" | "E03" | "E04"
  | "F01"
  | "G01" | "G02"
  | "H01" | "H02";

export type PartStatus = "CHỐT" | "CHƯA ĐO";

export interface HoleCoord {
  label: string;
  xMm: number;
  yMm: number;
  diameterMm: number;
}

export interface LaserPlateSpec {
  plateCode: string;
  moduleId: PartId;
  name: string;
  material: "Formex 10 mm" | "Mica 5 mm" | "Formex 5 mm";
  thicknessMm: number;
  widthMm: number;
  heightMm: number;
  quantity: number;
  toleranceMm: string;
  originNote: string;
  assemblyNote: string;
  holes: HoleCoord[];
  cutouts?: Array<{ label: string; xMm: number; yMm: number; wMm: number; hMm: number }>;
  subPlates?: Array<{ label: string; wMm: number; hMm: number; quantity: number; note?: string }>; // mảnh cắt RIÊNG cùng mã (vẽ thành hình chữ nhật riêng bên cạnh tấm chính — vd vách −Y chẻ 2 đoạn, dốc, tai chặn của D01)
  roundCutouts?: Array<{ label: string; xMm: number; yMm: number; diameterMm: number }>; // khoét tròn (vd bay bánh xe) — tâm + Ø; phần vòng tròn ngoài biên tấm (nếu có) là khấc ở mép tấm
  parametricNote?: string; // mảnh CHƯA ĐO: ghi rõ "chờ đo — chưa cắt"
}

export interface PartSpec {
  id: PartId;
  code: string;
  name: string;
  shape: string;
  material: string;
  thicknessMm: number | null; // null = chưa đo
  dims: string;
  status: PartStatus;
  source: string;
  measureRef: string; // phép đo §4 hoặc nguồn số
  measureNote: string; // "chưa đo — phải đo thật" + cách đo (mảnh CHƯA ĐO)
  group: string;
  assemblyGroup: number; // 1..6 theo §3.4 Lệnh 02
  qty: number;
  explode: [number, number, number]; // hướng phân rã (đơn vị, nhân với tiến độ)
  laserPlate: LaserPlateSpec | null;
  isPetgStl: boolean; // chi tiết PETG in 3D
  massG: number | null; // null = chưa cân thật (M-m)
  massNote: string;
}

// ---------------------------------------------------------------------------
// Hằng số hình học — hệ tọa độ robot: gốc tại tâm khung, mặt đất Z=0,
// +X hướng trước (về phía núi), +Y sang trái, +Z lên. Đơn vị: mm.
// ---------------------------------------------------------------------------
export const BOT1_CONSTANTS = {
  chassisLengthMm: 280, // X: -140 .. +140
  chassisWidthMm: 280, // Y: -140 .. +140
  floorZMm: 40, // cao sàn khung
  topPlateZMm: 280, // mặt trên tấm nắp A02 (Z 270..280)
  sidePlateHeightMm: 240, // A03: Z 40..280 — CHƯA ĐO (tham số)
  beltAngleDeg: 45, // Lệnh 03 Q1 phương án (b) — CHỐT duy nhất
  beltLengthMm: 335.2, // = 237/sin45° — chạy ngang 237 mm, nâng 237 mm (Lệnh 04 N-P0-02: puli đỉnh trượt 4,2 mm dọc băng về phía chân để mép sau về −141; dài băng ngắn 4,2 mm — đai cần căng lại ~8,5 mm vòng, xem C03)
  beltWidthMm: 120,
  beltFoot: { x: 110, z: 44 }, // chân băng (bề mặt đai) — giữ nguyên
  beltTop: { x: -127, z: 281 }, // đỉnh băng 45°: chân + chạy ngang 237 về sau + nâng 237 — cao hơn mặt khay (280) 1 mm (tâm Z=281, mép trên A03 Z=280: khe giá đỡ trục chỉ còn 1 mm, xem A03); puli đỉnh tâm X=−127 (trượt 4,2 mm dọc băng về phía chân so với (−130, 284), Lệnh 04 N-P0-02), r=14 (Ø28 — xem C03); mép sau −141
  beltCleatHeightMm: 15, // gờ ≥15
  beltCleatSpacingMm: 30, // khoảng cách gờ ≤30 → 10 gờ (lát 8 bỏ 2 gờ 2 đầu; 9 khoảng 30 mm)
  beltCleatCount: 10,
  rollerDiameterMm: 34, // con lăn Ø34 (Lệnh 03 cụm con lăn–puli: Ø60 KHÔNG tách được khỏi băng — X=110 kẹt giữa bay A01 và mặt trước khung, hạ Z thì chìm dưới sàn; xem ghi chú ở builder)
  rollerCenter: { x: 110, z: 22 }, // đáy con lăn Z=5 = khe hút 5 mm sát sàn; mép trước X=127 < 140
  footPulleyRadiusMm: 20, // puli chân Ø40 — giữ nguyên
  footPulleySlideMm: 34, // puli chân trượt dọc băng 34 mm về phía đỉnh (tâm (70,4; 52,5)) để tách khỏi con lăn; vẫn nằm trên đường băng 45°, offset tiếp tuyến r+2 giữ nguyên
  guardArcRadiusMm: 48, // tấm chặn C05: cung R48 tâm puli chân mới — đoạn thấp nhất cách mặt con lăn ~3,9 mm (không chồng, khe ≤5)
  rollerLengthMm: 120,
  intakeGapMm: 5, // khe hút sát sàn
  trayZMm: 280,
  trayLengthMm: 150,
  trayX: { from: -105, to: -9 }, // khay dời +75 (Lệnh 03) + lát 8 thu vách về −105 (tránh puli đỉnh)
  trayRampDeg: 8, // Lệnh 04 N-P0-04: sàn khay DỐC 8° (tấm dốc Formex trên nắp A02, X −110…−75) — bóng lăn bằng trọng lực tới cửa đọc rồi vị trí gắp; góc dốc CHƯA HIỆU CHUẨN — chờ K-A2 đo thật (bóng thật có lăn hết dốc không, có dừng đúng gờ không)
  trayRampX: { from: -110, to: -75 }, // tấm dốc: mép trên X=−110 (cách mép trước puli đỉnh X=−113 đúng 3 mm) → mép dưới X=−75 (vị trí gắp); mặt dốc Z 284,9…280,0
  trayStopTabX: -55, // gờ chặn cuối (2 tai bên Y ±16…±22, Z 280…286, mặt chặn tại X=−55) — bóng dừng đúng tâm X=−75
  trayBallCapacity: 1, // Lệnh 04 N-P0-04: khay chỉ giữ 1 bóng/lần (trạm đọc+gắp đơn) — bóng tiếp theo CHỜ Ở ĐỈNH BĂNG (dừng băng), không thả xuống khay (dốc ngắn 35 mm không đủ chỗ cho 2 bóng: bóng thứ 2 dừng tại X≈−115, kẹt mép dốc + chạm puli)
  trayReadGateX: -98, // cửa đọc S5 — dời +75 theo khay, lát 8 dời tiếp tới −98 (tâm cổng X −105..−91)
  trayDiverterX: -91, // cửa phân luồng S4 — trục xoay DỜI sang tường −Y (−91, −26) ở Lệnh 04 (trụ cũ tại Y=0 chắn đường bóng); xem D03
  trayPickupX: -75, // vị trí gắp (xanh + cam đều về đây) — dời +75 theo khay; cách vai (X=82) 157 mm < tay 300 mm ✓
  trayLoopBulgeY: 44, // Lệnh 04: vòng phụ ĐÃ BỎ (rãnh vòng chỉ rộng ~20 mm, bóng Ø40 không lọt; không có đường trở lại vị trí gắp) — hằng số giữ lại để khỏi vỡ code cũ, không còn dùng trong mô hình; S4 đỗ, phân loại bằng tay gắp theo màu đọc
  trayInnerWidthMm: 44, // vừa bóng Ø40 + khe 2 mm/bên
  shoulder: { x: 82, y: 0, z: 300 }, // s = 58 mm từ mặt trước (140−58) — trong 55–60,8
  shoulderSFromFrontMm: 58,
  armL1Mm: 160, // vai–khuỷu
  armL2Mm: 140, // khuỷu–kẹp
  armReachMm: 300,
  shoulderRangeDeg: "servo 0–180° (MG996R); hình học a1 ∈ [−60°; 120°] — quy ước Lệnh 04 N-P0-01: servo S1 = a1 + 60° (gá còi: servo 60° ↔ tay vai nằm ngang hướng +X). Dải cần a1 ∈ [−53,0°; 119,2°] → servo [7,0°; 179,2°] ⊂ [0°; 180°] — vừa, biên mỏng nhất 7,0° ở dây cung lật về vùng lửa (N-P1-08, kẹp lật −52°; quét mịn mỗi 0,05 mm dọc đường — sweep 0,05 s không thấy được dip). Số cũ '0–120°' KHÔNG phải dải hình học cũng không phải dải servo — đã bỏ; số cũ '[2,2°; 179,9°]' cũng SAI (biên 2,2° không tồn tại — đã bỏ).",
  elbowRangeDeg: "0–135° (giới hạn thiết kế S2; servo = độ gập khuỷu, 0° = tay thẳng)",
  gripperOpenMm: 44, // mở ≥40 — phương án (a) đã chọn (xem E03)
  gripperCloseMm: 10, // khép tới Ø10 để giữ cột cờ
  flagPoleDiameterMm: 10,
  flagPoleLengthMm: 150, // cột 120–150
  flagBaseFlatMm: 20, // Lệnh 04 N-P0-02: đế chữ D — vát phẳng 20 mm phía trước (từ mép đĩa Ø44)
  flagBaseFrontOffsetMm: 2, // mép trước đế cách tâm cột +2 mm (thay vì +22) → R01 cắm cờ 490,5 mm; đế vẫn rộng Ø44 theo Y, ngồi phẳng trên đáy lỗ Ø45
  flagPoleOffsetMm: 8, // Lệnh 04 N-P0-02: cột cờ đặt +8 mm trước tâm kẹp (lòng bàn tay E03 rộng 20 mm dừng cùng mức với mép đế chữ D) — cổ tay dừng 8 mm trước tâm lỗ
  flagClothMm: "90 × 60 (tỉ lệ 2:3, trong 70–100)",
  flagHoleDiameterMm: 45,
  flagHoleDepthMm: 30, // theo CAD TiFa; luật ghi 45 mm — chờ đo thật V-29
  flagHoleFromFootMm: 204.5, // CAD TiFa §4.1 (195–214 khi tiếp cận vuông góc)
  flagReachMm: 484.5, // mặt sau robot → lỗ cờ; biên R01 15,5 mm
  stowLimitMm: 295, // cất (tay gập + cờ dọc) ≤295, biên ≥5
  maxHeightMm: 650, // cao mọi tư thế ≤~650 (giới hạn 850)
  ballDiameterMm: 40,
  grooveBottomZ: { R1: 5, R2: 80, R3: 110 }, // đáy rãnh CAD TiFa §4.2
  ballCenterZ: { R1: 25, R2: 100, R3: 130 }, // tâm bóng = đáy + 20
  // Tâm bóng đặt theo tổng dài brief §A.3 (tới tâm bóng), tính từ tâm robot:
  ballCenterX: { R1: 270, R2: 300, R3: 330 }, // tổng dài 410 / 440 / 470
  dropHeightLimitMm: { R1: 13.8, R2: 20.8, R3: 20.8 }, // cao thả tối đa (e=0,85, chờ T7)
  wheelDiameterMm: 80, // H01 — THAM SỐ, chưa đo (V-3)
} as const;

// ---------------------------------------------------------------------------
// MÂU THUẪN HÌNH HỌC — ĐÃ ĐỔI PHƯƠNG ÁN (Lệnh 03 Q1, phương án (b)):
// Băng 45°, dài 335,2 mm → footprint 237×120 mm, vuông nhỏ nhất
// (237+120)/√2 = 252,5 mm < 300 mm ✓ VỪA hộp cất R01 300×300.
// LỊCH SỬ (băng 35° cũ, giữ lại để đối chiếu — KHÔNG xóa): băng 420 mm @ 35°
// có hình chiếu ngang 344 mm + puli 2×~20 mm ≈ 376–409 mm theo trục X — VƯỢT
// hộp cất ở MỌI hướng đặt (bao nhỏ nhất ≈328 mm do băng rộng 120 mm).
// Các số đo R01 cũ dưới đây (485,6 / 701,1 / 536,7–606,6) là của băng 35° cũ,
// sẽ ĐO LẠI bằng code sau khi sửa xong các phần khác (cất/cắm cờ/đặt bóng).
// ---------------------------------------------------------------------------
export const BELT_FIT_CONFLICT = {
  title: "Băng 45° vừa hộp cất 300×300 (Lệnh 03 Q1) — số đo R01 tổng thể đo lại sau",
  beltPlanRunMm: 240,
  axialStowMeasuredMm: 281, // Lệnh 04 đo lại bằng code (tư thế cất mới (−120, 420), nhánh xuống; N-P0-02 trượt puli đỉnh về −141): X −141,0 (puli đỉnh Ø28) .. +140,0 (mặt trước khung; đế cờ sau −142, khuỷu X 17,7) — ĐẠT (mục tiêu ≤295, biên 14 mm). Số cũ 291 là cất cũ (125, 370) — khuỷu 149,1° vượt S2, đã bỏ.
  diagonalMinBboxMm: 252.5, // vuông nhỏ nhất băng 45°: (237+120)/√2 — < 300 ✓ (Lệnh 04 trượt puli đỉnh 4,2 mm: 240 → 237)
  stowLimitMm: 295,
  // Chi tiết đo thật CŨ (băng 35°, measureR01, datum xấu nhất thật — từ điểm trước nhất thật):
  // cất X 485,6 (vượt 190,6) · cắm cờ X 701,1 (vượt 201,1 so với 500) · đặt R1 X 536,7 ·
  // đặt R2 X 576,6 · đặt R3 X 606,6 (vượt 106,6). Nguyên nhân chính: puli đỉnh vươn
  // 126,6 mm sau mặt sau khung (−266,6 so với −140) + lá cờ dài 90 mm vươn trước
  // (cắm cờ tới X 434,5; cất tới X 219,0). Ngay cả khi quay lá cờ về sau, cất vẫn
  // 406,6 mm (> 295) chỉ vì phần băng vươn sau. Y 282 ✓ (< 300), Z cất 464,3 ✓ (< 650).
  // → Lệnh 03 Q1 đổi sang băng 45° (puli đỉnh X≈−130, chỉ vươn sau khung ~10 mm);
  // các số trên chỉ còn giá trị lịch sử, đo lại toàn bộ sau khi sửa xong.
  status: "Lệnh 04 đo lại bằng code: cất 281 ✓ (biên 14 mm, tư thế mới (−120, 420) nhánh xuống) / cắm cờ 490,5 ✓ (biên 9,5 mm, đế chữ D + puli đỉnh trượt 4,2 mm — N-P0-02; lỗ xa nhất 214 mm → 500,0 đúng giới hạn) / R2 451 ✓ / R3 481 ✓ — xem R01_ROWS",
  options: [
    "(a) Rút băng ≤300 mm @ 35° → nâng 172 mm, khay hạ Z~212 — ĐÃ LOẠI (chọn (b)).",
    "(b) Băng 45°, dài 335,2 mm → vẫn nâng 237 mm, khay giữ Z~280; thử lại K-A2 ở 45° — ĐÃ CHỌN (Lệnh 03 Q1); Lệnh 04 trượt puli đỉnh 4,2 mm (mép sau −141).",
    "(c) Băng 2 tầng — không có trong brief, cần thiết kế mới — ĐÃ LOẠI.",
  ],
} as const;

// ---------------------------------------------------------------------------
// BẢNG 23 MẢNH — Lệnh 02 §1 (13 CHỐT + 10 CHƯA ĐO — lát 12: A03 chốt theo mô hình)
// ---------------------------------------------------------------------------
export const BOT1_PARTS: PartSpec[] = [
  // ---- 1.1 Khung thân ----
  {
    id: "A01", code: "A01", name: "Tấm đáy khung", group: "A · Khung thân",
    shape: "Tấm đáy khung: tấm chính 180×280 (X −140..40, khoét 2 giếng bánh/mô-tơ X −82..2, Y ±(97..140)) + 2 miếng hông 60×69 (X 80..140, Y ±71..140); khe hở X 40..80 cho trục puli chân + giếng băng X 40..140, Y −71..+71 (Lệnh 04 lát 1, N-P0-03)",
    material: "Formex 10 mm, cắt laser, bo cạnh (không cạnh sắc — RC01)",
    thicknessMm: 10, dims: "3 mảnh cắt từ 1 tấm 280 × 280 × 10: tấm chính 180 × 280 (X −140…40) + 2 miếng hông 60 × 69 (X 80…140, Y ±71…140); lỗ M3 Ø3 tại 4 góc (cách mép 15 mm); giếng băng X 40…140, Y −71…+71 (nhánh về băng tại X=40 có Z≈53,5, trên mặt đáy Z=50 — đủ hở); khe trục puli chân X 40…80 (trục Ø10 tại X 65,4…75,4, Z 47,5…57,5 đi xuyên khe); 2 giếng bánh/mô-tơ X −82…2, Y ±(97…140) — lốp Ø80 hở 2 mm, hộp TT hở 2 mm (Y) / 7 mm (X)",
    status: "CHỐT", source: "Brief §A.3 (khung gầm 280×280, cao sàn Z~40)",
    measureRef: "—", measureNote: "Lệnh 04 lát 1: khoét theo số mô hình (lốp Ø80, hộp TT 70×22) — V-3 đo TT thật rồi kiểm lại khe hở.",
    assemblyGroup: 1, qty: 1, explode: [0, 0, -1],
    laserPlate: {
      plateCode: "A01", moduleId: "A01", name: "Tấm đáy khung", material: "Formex 10 mm",
      thicknessMm: 10, widthMm: 280, heightMm: 280, quantity: 1, toleranceMm: "±0,5 mm",
      originNote: "Gốc tọa độ tại góc trước-trái tấm (mặt trước = phía con lăn).",
      assemblyNote: "Lệnh 04 lát 1 (N-P0-03): 3 mảnh như mô hình, thay bản 1 tấm đặc cũ (chặn nhánh về băng + bánh/mô-tơ xuyên tấm) — cắt 1 tấm 280×280 theo bản vẽ này được đủ 3 mảnh. Lắp với A03 (hông) bằng 4 ốc M3 góc + A04 giằng góc; mặt khoét bay hướng trước. Giếng bánh/mô-tơ hở mép hông Y=±140.",
      holes: [
        { label: "H1", xMm: 15, yMm: 15, diameterMm: 3 },
        { label: "H2", xMm: 265, yMm: 15, diameterMm: 3 },
        { label: "H3", xMm: 15, yMm: 265, diameterMm: 3 },
        { label: "H4", xMm: 265, yMm: 265, diameterMm: 3 },
      ],
      cutouts: [
        { label: "Giếng băng", xMm: 0, yMm: 69, wMm: 100, hMm: 142 },
        { label: "Khe trục puli chân (trái)", xMm: 60, yMm: 0, wMm: 40, hMm: 69 },
        { label: "Khe trục puli chân (phải)", xMm: 60, yMm: 211, wMm: 40, hMm: 69 },
        { label: "Giếng bánh + mô-tơ TT (trái)", xMm: 138, yMm: 0, wMm: 84, hMm: 43 },
        { label: "Giếng bánh + mô-tơ TT (phải)", xMm: 138, yMm: 237, wMm: 84, hMm: 43 },
      ],
    },
    isPetgStl: false, massG: null, massNote: "Chưa cân — cân thật (M-m) trước khi chốt CoG.",
  },
  {
    id: "A02", code: "A02", name: "Tấm nắp trên khung", group: "A · Khung thân",
    shape: "Tấm nắp trên khung: 6 hộp chừa rãnh băng X −140..−109, Y −71..71 (mở ở mép sau X −140; lát 9 cắt mép sau về −140) + 2 rãnh hẹp cho cánh C04 X −109..−59, Y ±(59..71); hộp A X −59..140, hộp B/C/D X −109..−59, hộp E/F X −140..−109, Y ±71..140; 4 lỗ M3 bắt đế vai E04",
    material: "Formex 10 mm, cắt laser",
    thicknessMm: 10, dims: "6 hộp dày 10 (Z 270..280): hộp A 199 × 280 (X −59..140), hộp B/D 50 × 69, hộp C 50 × 118 (X −109..−59), hộp E/F 31 × 69 (X −140..−109, Y ±71..140); rãnh băng 31 × 142 (X −140..−109, Y −71..71); rãnh cánh 50 × 12 (X −109..−59, Y ±59..71); lỗ M3 bắt đế vai E04 tại vị trí vai s = 55–60,8 mm từ mặt trước",
    status: "CHỐT", source: "§A.3; vị trí lỗ vai theo G-P0-03/S-P0-03 (s ≤ 60,8 mm)",
    measureRef: "—", measureNote: "",
    assemblyGroup: 1, qty: 1, explode: [0, 0, 1],
    laserPlate: {
      plateCode: "A02", moduleId: "A02", name: "Tấm nắp trên khung", material: "Formex 10 mm",
      thicknessMm: 10, widthMm: 280, heightMm: 280, quantity: 1, toleranceMm: "±0,5 mm",
      originNote: "Gốc tọa độ tại góc trước-trái tấm.",
      assemblyNote: "Lắp sau cùng nhóm khung (sau A04); đế vai E04 bắt tại 4 lỗ H5–H8. Mặt trên nắp làm đáy khay D01 (phần trước).",
      holes: [
        { label: "H5", xMm: 38, yMm: 120, diameterMm: 3 },
        { label: "H6", xMm: 38, yMm: 160, diameterMm: 3 },
        { label: "H7", xMm: 78, yMm: 120, diameterMm: 3 },
        { label: "H8", xMm: 78, yMm: 160, diameterMm: 3 },
      ],
    },
    isPetgStl: false, massG: null, massNote: "Chưa cân — cân thật (M-m) trước khi chốt CoG.",
  },
  {
    id: "A03", code: "A03", name: "Tấm hông trái + phải", group: "A · Khung thân",
    shape: "Tấm phẳng đứng 280×240, 2 chiếc đối xứng (tấm phải mirror); 1 lỗ trục puli chân Ø10,5 + bay bánh xe Ø80 (khấc bán nguyệt ở mép đáy); KHÔNG lỗ trục puli đỉnh / con lăn; lỗ bắt vít CHỜ ĐO",
    material: "Formex 10 mm, cắt laser",
    thicknessMm: 10, dims: "280 × 240 × 10 (X −140..140, Z 40..280 — đo từ mô hình 02/12/2026, lát 12); lỗ trục puli chân Ø10,5 tại (X 70,4; Z 52,5); bay bánh xe Ø80 tâm (X −40, Z 40)",
    status: "CHỐT", source: "Brief §A (khung 280×280) + đo từ mô hình, lát 12",
    measureRef: "§4 — đo từ mô hình (lát 12); kiểm tra lại trên khung ráp thử trước khi cắt loạt",
    measureNote: "ĐO TỪ MÔ HÌNH 02/12/2026 (lát 12): outline 280×240 (Z 40..280); bay bánh Ø80 tâm (X=−40, Z=40) — tâm bánh đúng mép đáy tấm (Z=40) nên bay là khấc bán nguyệt ở mép đáy (phần trong tấm: X −80..0, Z 40..80); lỗ trục puli chân Ø10,5 tại (70,4; 52,5) (trục C03 Ø10 + khe 0,5). KHÔNG có lỗ trục puli đỉnh: tâm (−127, 281) cao hơn mép trên tấm 1 mm (Lệnh 04 N-P0-02 trượt puli đỉnh xuống 3 mm — khe giá đỡ trục chỉ còn 1 mm, xem lap-rap bước 3.3) — A03 KHÔNG đỡ trục này (cần quyết giá đỡ riêng, không tự thiết kế ở lát này). KHÔNG có lỗ trục con lăn: trục B02 dài 150 (Y −75..75) không tới hông (Y ±130), tâm Z=22 dưới đáy tấm. Lỗ bắt vít: CHỜ ĐO — không có vị trí đo được trong mô hình, không vẽ.",
    assemblyGroup: 1, qty: 2, explode: [0, -1, 0],
    laserPlate: {
      plateCode: "A03", moduleId: "A03", name: "Tấm hông (trái/phải)", material: "Formex 10 mm",
      thicknessMm: 10, widthMm: 280, heightMm: 240, quantity: 2, toleranceMm: "±0,5 mm",
      originNote: "Gốc tại góc trước-dưới tấm trái (nhìn từ ngoài): u = 140 − X_robot, v = Z − 40.",
      assemblyNote: "Tấm trái theo bản vẽ này. Tấm phải: mirror bản vẽ qua đường giữa u=140 trong CAM (không cắt 2 tấm giống hệt — lỗ trục sẽ lệch đối xứng). Bay bánh là khấc bán nguyệt ở mép đáy (tâm bay đúng mép đáy). Lỗ bắt vít CHỜ ĐO — chưa khoan.",
      holes: [{ label: "Trục puli chân C03", xMm: 69.6, yMm: 12.5, diameterMm: 10.5 }],
      roundCutouts: [{ label: "Bay bánh xe H01", xMm: 180, yMm: 0, diameterMm: 80 }],
    },
    isPetgStl: false, massG: null, massNote: "Chưa cân — cân thật (M-m).",
  },
  {
    id: "A04", code: "A04", name: "Thanh giằng góc (4 góc)", group: "A · Khung thân",
    shape: "Thanh hộp / thanh dẹt đứng ở 4 góc, nối đáy–nắp, chống võng khung",
    material: "PETG in 3D (STL) hoặc nhôm hộp",
    thicknessMm: null, dims: "Dài = chiều cao khung (theo A03 sau khi đo); tiết diện + vị trí lỗ M3 CHƯA ĐO",
    status: "CHƯA ĐO", source: "Thiết kế mới — G-P2-06",
    measureRef: "§4 — cân tải thật (M-m)",
    measureNote: "CHƯA ĐO — PHẢI ĐO THẬT: không chốt tiết diện khi chưa cân tải thật (tay + pin + mạch); yêu cầu khung không võng >5 mm khi đặt đủ tải.",
    assemblyGroup: 1, qty: 4, explode: [0, 0, 1], // lát 10b: giằng dâng thẳng +Z thay vì quét chéo +X+Y vào mạch G01 (khe Y ban đầu chỉ 1 mm)
    laserPlate: null, isPetgStl: true,
    massG: null, massNote: "Chưa cân — cân thật (M-m).",
  },
  // ---- 1.2 Con lăn hút trước ----
  {
    id: "B01", code: "B01", name: "Con lăn hút", group: "B · Con lăn hút",
    shape: "Hình trụ tròn, bọc cao su, rãnh/gai bám nhẹ",
    material: "Lõi PETG in 3D (STL) + bọc cao su",
    thicknessMm: null, dims: "Ø ngoài 34; tâm (110, 22); dài = miệng hút ~120 (tham số); khe hút sát sàn 5",
    status: "CHƯA ĐO", source: "Lệnh 03 cụm con lăn–puli (thu từ Ø60 — Ø60 không tách được khỏi băng/puli, xem BOT1_CONSTANTS)",
    measureRef: "§4 — K-A2 (băng + con lăn với bóng thật, 20 bóng)",
    measureNote: "CHƯA ĐO — PHẢI ĐO THẬT: Ø lõi + độ dày lớp cao su chưa đo (ảnh hưởng μ hút); chiều dài để tham số (chưa chốt dung sai dài).",
    assemblyGroup: 3, qty: 1, explode: [1, 0, 0],
    laserPlate: null, isPetgStl: true,
    massG: null, massNote: "Chưa cân — cân thật (M-m).",
  },
  {
    id: "B02", code: "B02", name: "Trục con lăn + giá đỡ 2 bên", group: "B · Con lăn hút",
    shape: "Trục tròn + 2 tấm gá hình chữ L",
    material: "Trục thép; gá Formex 10 mm cắt laser",
    thicknessMm: 10, dims: "Trục dài = dài B01 + 2×dày gá; Ø trục + Ø lỗ gá CHƯA ĐO; tâm trục Z=22, Y tại mặt trước khung",
    status: "CHƯA ĐO", source: "Thiết kế mới — CG-2, CG-6",
    measureRef: "§4 — đo ổ bi / khớp nối M3 có sẵn",
    measureNote: "CHƯA ĐO — PHẢI ĐO THẬT: không khoan lỗ gá theo Ø bịa; đo ổ bi/khớp thật trước khi chốt.",
    assemblyGroup: 3, qty: 1, explode: [1, 0, -0.4],
    laserPlate: null, isPetgStl: false,
    massG: null, massNote: "Chưa cân — cân thật (M-m).",
  },
  // ---- 1.3 Băng nghiêng ----
  {
    id: "C01", code: "C01", name: "Băng tải nghiêng", group: "C · Băng nghiêng",
    shape: "Dây đai phẳng chạy quanh 2 puli",
    material: "Dây đai cao su/vải bố phủ cao su",
    thicknessMm: null, dims: "Dài ~335,2; rộng ~120; GÓC CHỐT 45° (Lệnh 03 Q1, phương án (b)); chân Z~40 → đỉnh Z~280 (nâng 237 mm: 335,2×sin45° = 237,0; Lệnh 04 trượt puli đỉnh 4,2 mm)",
    status: "CHỐT", source: "Lệnh 02 §2.4 — S-P1-12 / GL-P2-01 (ở 40° nâng 270 mm, lệch khay 30 mm)",
    measureRef: "—", measureNote: "Độ dày đai chưa đo — ghi rõ loại đai + độ dày sau khi mua mẫu (K-A2).",
    assemblyGroup: 3, qty: 1, explode: [0, 0, 1],
    laserPlate: null, isPetgStl: false,
    massG: null, massNote: "Chưa cân — cân thật (M-m).",
  },
  {
    id: "C02", code: "C02", name: "Gờ đẩy trên băng", group: "C · Băng nghiêng",
    shape: "Thanh gờ ngang, nhiều chiếc đều nhau trên mặt băng",
    material: "Cao su / PETG dán–bắt vít lên đai",
    thicknessMm: null, dims: "Cao gờ ≥15; khoảng cách gờ ≤30 (tâm–tâm); số gờ = 10 (lát 8 bỏ gờ trên cùng đè puli đỉnh + gờ dưới cùng đè cung C05; 9 khoảng liên tiếp 30 mm)",
    status: "CHỐT", source: "§A.6 R-A1 (gờ ≥15) + F-A2 (khoảng cách ≤30: bóng lăn ngược đạt vận tốc vượt gờ sau 32,7 mm)",
    measureRef: "—", measureNote: "",
    assemblyGroup: 3, qty: 10, explode: [0, 0, 0], // lát 10: gờ đi theo băng C01 (nhóm cha) — tổng [0,0,1], bằng nắp A02/khay D01, không xuyên nắp/cánh/cổng nữa
    laserPlate: null, isPetgStl: false,
    massG: null, massNote: "Chưa cân — cân thật (M-m).",
  },
  {
    id: "C03", code: "C03", name: "Puli chủ động + bị động + trục băng", group: "C · Băng nghiêng",
    shape: "2 puli hình trụ tròn có rãnh đai + 2 trục",
    material: "Puli PETG in 3D (STL); trục thép",
    thicknessMm: null, dims: "Puli đỉnh Ø28 (r=14, Lệnh 03 — tâm tại đỉnh băng (−127, 281), mép sau −141, Lệnh 04 trượt 4,2 mm dọc băng về phía chân để mép sau về −141) + puli chân Ø40 (r=20, tâm (70,4; 52,5) — trượt dọc băng 34 mm từ chân, offset tiếp tuyến r+2 giữ nguyên); dài trục + Ø lỗ trục CHƯA ĐO; khoảng cách tâm 2 puli ~302,0 (ngắn hơn dài băng 33,2 mm do puli chân trượt lên; dài băng 335,2). Đai cần căng lại ~8,5 mm vòng sau khi trượt puli đỉnh (chỉnh bằng giá đỡ puli chân hoặc con lăn căng — P1, xem lap-rap bước 3.3).",
    status: "CHƯA ĐO", source: "Thiết kế mới — CG-2",
    measureRef: "§4 — V-3 (đo đai C01 mua thật + TT M4 thật)",
    measureNote: "CHƯA ĐO — PHẢI ĐO THẬT: Ø puli quyết định tốc độ băng nên không bịa — đo đai + TT thật rồi tính. Lệnh 03 CHỌN puli đỉnh Ø28 để mép sau về −144 (vừa R01) — vẫn phải kiểm đai thật có uốn được Ø28 không (V-3) trước khi chốt; nhánh về đã vẽ lại thành tiếp tuyến ngoài của 2 puli (góc ~49,8°). Lệnh 04 N-P0-02: puli đỉnh trượt thêm 4,2 mm dọc băng về phía chân (tâm (−127, 281)) để mép sau về −141 — R01 cắm cờ xấu nhất về đúng 500,0 mm; đai cần căng lại ~8,5 mm vòng.",
    assemblyGroup: 3, qty: 1, explode: [0, 0, 1.2], // lát 10b: bỏ +Y — puli đỉnh trượt +Y sẽ chui khỏi rãnh nắp (Y ±71) vào hộp E/F; chỉ dâng +Z
    laserPlate: null, isPetgStl: true,
    massG: null, massNote: "Chưa cân — cân thật (M-m).",
  },
  {
    id: "C04", code: "C04", name: "Thành dẫn hướng băng (2 bên)", group: "C · Băng nghiêng",
    shape: "2 tấm phẳng đứng 2 bên băng, dẫn bóng không rơi khỏi băng",
    material: "Formex 10 mm / mica 5 mm, cắt laser",
    thicknessMm: 10, dims: "Dài 247,3 (theo băng 45° — Lệnh 03, cũ 420 @ 35°; lát 8 cắt ngắn đầu trước: mặt đầu X≈59, mép trước X≈73,1, trước gá B02 X≥85); cao hơn mặt băng ít nhất 40 (= Ø bóng) + che kín khe chân băng; khe giữa thành và mép băng ≤2 mm",
    status: "CHỐT", source: "§A.6 R-A1 ('thành dẫn kín')",
    measureRef: "—", measureNote: "",
    assemblyGroup: 3, qty: 2, explode: [0, 0, 1], // lát 10: cánh nâng cùng cụm băng thay vì quét +Y xuyên gờ C02
    laserPlate: {
      plateCode: "C04", moduleId: "C04", name: "Thành dẫn hướng băng", material: "Formex 10 mm",
      thicknessMm: 10, widthMm: 247.3, heightMm: 40, quantity: 2, toleranceMm: "±0,5 mm",
      originNote: "Gốc tọa độ tại góc dưới-trước tấm (đầu chân băng).",
      assemblyNote: "Lắp 2 bên băng C01, khe với mép băng ≤2 mm; lắp sau C01/C03.",
      holes: [
        { label: "H1", xMm: 20, yMm: 10, diameterMm: 3 },
        { label: "H2", xMm: 170, yMm: 10, diameterMm: 3 },
        { label: "H3", xMm: 227.3, yMm: 10, diameterMm: 3 },
      ],
    },
    isPetgStl: false, massG: null, massNote: "Chưa cân — cân thật (M-m).",
  },
  {
    id: "C05", code: "C05", name: "Tấm chặn cong ở chân băng", group: "C · Băng nghiêng",
    shape: "Tấm cong (cung tròn) ôm chân băng, chặn bóng lọt khe",
    material: "Formex 10 mm uốn cong / PETG in 3D",
    thicknessMm: 10, dims: "Cung R48 tâm puli chân mới (70,4; 52,5), ôm chân băng; khe hở giữa tấm chặn và băng ≤5; rộng ~120; cao đủ che khe chân băng; đoạn thấp nhất cách mặt con lăn ~3,9 mm",
    status: "CHỐT", source: "§A.6 R-A1 (tấm chặn cong, khe ≤5 mm); khe 5 mm < bóng Ø40 nên bóng không lọt (A-H1)",
    measureRef: "—", measureNote: "",
    assemblyGroup: 3, qty: 1, explode: [1.8, 0, 0], // lát 10b: +X nhanh hơn (1,8) để góc gờ C02 thấp nhất không chạm đoạn cung 90° ở 50%
    laserPlate: {
      plateCode: "C05", moduleId: "C05", name: "Tấm chặn cong chân băng (khai triển phẳng)", material: "Formex 10 mm",
      thicknessMm: 10, widthMm: 120, heightMm: 60, quantity: 1, toleranceMm: "±0,5 mm",
      originNote: "Gốc tọa độ tại góc dưới-trái tấm khai triển.",
      assemblyNote: "Uốn cong theo cung chân băng sau khi cắt; khe với băng ≤5 mm; lắp sau B01.",
      holes: [
        { label: "H1", xMm: 10, yMm: 10, diameterMm: 3 },
        { label: "H2", xMm: 110, yMm: 10, diameterMm: 3 },
      ],
      parametricNote: "Bán kính uốn theo puli chân băng C03 sau khi đo — kiểm lại trước khi uốn.",
    },
    isPetgStl: false, massG: null, massNote: "Chưa cân — cân thật (M-m).",
  },
  // ---- 1.4 Khay chờ + cửa ----
  {
    id: "D01", code: "D01", name: "Khay chờ", group: "D · Khay + cửa",
    shape: "Máng chữ U: 2 thành đứng (96×45); đáy là mặt nắp A02 (Z 280); không còn tấm đáy rời (Lệnh 03 dời khay +75, bỏ phần vươn sau; lát 8 thu vách về X −105..−9, phần đọc X −140..−105 để trống). Lệnh 04 N-P0-04: + tấm dốc Formex 8° (X −110…−75, mặt Z 284,9…280,0) trên nắp A02 — bóng lăn bằng trọng lực tới cửa đọc rồi vị trí gắp; + 2 tai chặn cuối (X −55…−51, Y ±16…±22, Z 280…286) dừng bóng đúng tâm X=−75; thành −Y chẻ 2 đoạn (X −105…−91 và −30…−9) chừa rãnh X −91…−30 cho tấm gạt S4 đỗ sát tường (xem D03)",
    material: "Formex 10 mm / mica 5 mm, cắt laser",
    thicknessMm: 10, dims: "Cao độ Z~280; dài 96 (X −105…−9); rộng lòng 44 (bóng Ø40 + khe 2 mm/bên); CHỈ CHỨA 1 BÓNG/LẦN (Lệnh 04 — bóng tiếp theo chờ ở đỉnh băng); dốc 8° (chưa hiệu chuẩn — chờ K-A2); 2 lối: xanh đi thẳng tới vị trí gắp X=−75, cam rẽ vòng phụ (bulge Y+44) rồi nhập lại vị trí gắp; cửa đọc X=−98, cửa phân luồng X=−91",
    status: "CHỐT", source: "§A.3 (Z~280 / dài ~150); rộng lòng theo Ø bóng 40 + khe 2 mm/bên",
    measureRef: "—", measureNote: "",
    assemblyGroup: 4, qty: 1, explode: [0, 0, 1],
    laserPlate: {
      plateCode: "D01", moduleId: "D01", name: "Khay chờ — vách +Y + 2 đoạn vách −Y + dốc + tai chặn", material: "Formex 10 mm",
      thicknessMm: 10, widthMm: 96, heightMm: 45, quantity: 1, toleranceMm: "±0,5 mm",
      originNote: "Gốc tọa độ tại góc sau-dưới thành khay (X=−105). Tấm chính = vách +Y (96×45, đặc).",
      assemblyNote: "Lắp 2 bên khay (X −105…−9), bắt vào nắp A02 bằng ốc M3; đáy khay là mặt nắp A02 — không còn tấm đáy rời (Lệnh 03 dời khay +75, bỏ phần vươn sau). Lệnh 04: vách −Y chẻ 2 đoạn (X −105…−91 dài 14 + X −30…−9 dài 21) chừa rãnh X −91…−30 cho tấm gạt S4 đỗ sát tường (tấm gạt 61×4×33 tại Y −28..−24 — CẮT ĐÚNG 2 đoạn, không cắt vách −Y nguyên tấm sẽ chắn gạt).",
      holes: [],
      subPlates: [
        { label: "Vách −Y sau (X −105…−91)", wMm: 14, hMm: 45, quantity: 1 },
        { label: "Vách −Y trước (X −30…−9)", wMm: 21, hMm: 45, quantity: 1 },
        { label: "Tấm dốc 8° (X −110…−75)", wMm: 35.4, hMm: 44, quantity: 1, note: "Formex 2 mm (không phải 10 mm) — mặt dốc Z 284,9…280,0; chưa hiệu chuẩn (K-A2)" },
        { label: "Tai chặn cuối (X −55…−51)", wMm: 4, hMm: 6, quantity: 2, note: "Cắt 4×6 từ Formex 10 mm rồi xén còn cao 6 mm (Z 280…286); Y ±16…±22" },
      ],
    },
    isPetgStl: false, massG: null, massNote: "Chưa cân — cân thật (M-m).",
  },
  {
    id: "D02", code: "D02", name: "Cửa đọc S5 + gá TCS3200", group: "D · Khay + cửa",
    shape: "Cửa lật trên cao (overhead flap): tấm chặn 4×44×40 treo trên trục ngang Y tại Z=328 (2 trụ đứng Y=±22, Z 280…328), đóng = thả xuống chặn bóng (Z 288…328), mở = lật lên nằm ngang trên cao (X −98…−58, Z 326…330) cho bóng lăn qua phía dưới. Lệnh 04 N-P0-04: bỏ tấm chặn đứng cũ (tấm cũ đứng giữa khay tại X=−98 thì bóng dừng ở −98 nằm LỌT trong tấm — sai hình học); trục trên cao + TCS3200 dời lên Z=334 (đọc cách đỉnh bóng ~8 mm — kiểm tra thật K-A3); servo S5 dời lên mép tường +Y",
    material: "Tấm chặn Formex 5–10 mm; gá PETG in 3D (STL); servo S5 (loại CHƯA ĐO — V-9)",
    thicknessMm: 10, dims: "Tấm chặn 4×44×40; trục bản lề ngang Y tại (−98, Z=328); góc đóng/mở 90°; bóng dừng ~0,5 s mới đọc (K-A3: ≥19/20 đúng mỗi màu); khe hở đỉnh bóng–tấm mở 2,6 mm (tâm bóng cửa 303,4, đỉnh 323,4; tấm mở Z 326…330)",
    status: "CHỐT", source: "§A.2 khâu 3 (S5 đóng → bóng dừng ~0,5 s → đọc → S5 mở); TCS3200 chỉ đọc khi bóng DỪNG",
    measureRef: "§4 — K-A3; V-9 (loại servo S5)",
    measureNote: "Loại servo S5 chưa đo (V-9) — gá servo để tham số theo servo thật. Khoảng cách đọc TCS3200 ~8 mm chưa kiểm thật.",
    assemblyGroup: 4, qty: 1, explode: [0, 0.6, 1.0], // lát 10: Z 1,0 = nắp A02, không bị nắp đuổi kịp từ dưới
    laserPlate: {
      plateCode: "D02", moduleId: "D02", name: "Tấm chặn cửa đọc S5 (lật trên cao)", material: "Formex 10 mm",
      thicknessMm: 10, widthMm: 44, heightMm: 40, quantity: 1, toleranceMm: "±0,5 mm",
      originNote: "Gốc tọa độ tại góc dưới-trái tấm chặn.",
      assemblyNote: "Treo tấm chặn trên trục ngang Y tại Z=328 (2 trụ đứng D02 bắt vào thành khay); servo S5 trên mép tường +Y nối trục qua khớp nối; gá TCS3200 (PETG) dời lên Z=334.",
      holes: [{ label: "H1", xMm: 22, yMm: 8, diameterMm: 3 }],
    },
    isPetgStl: true, massG: null, massNote: "Chưa cân — cân thật (M-m).",
  },
  {
    id: "D03", code: "D03", name: "Cửa phân luồng S4", group: "D · Khay + cửa",
    shape: "Tấm gạt đỗ sát tường −Y sau cửa đọc — Lệnh 04 N-P0-04: TRỤC XOAY DỜI từ (X=−91, Y=0) sang tường −Y (−91, −26) vì trụ cũ đứng GIỮA đường bóng (trụ r=4, Z 280…305, chắn bóng tâm Y=0, Z~300). Tấm gạt 61×4×33 đỗ sát tường −Y trong rãnh thành khay (X −91…−30, Y −28…−24, Z 287…320 — đáy tấm cao hơn mặt dốc 2,1 mm); S4 ĐỖ — không xoay (vòng phụ đã bỏ, phân loại bằng tay gắp theo màu đọc)",
    material: "Formex 10 mm / PETG; servo S4 (loại CHƯA ĐO — V-9)",
    thicknessMm: 10, dims: "Tấm gạt dài 61 (X −91…−30); trụ xoay tại (−91, −26), Z 280…320 (gắn tường −Y, trùng vị trí servo S4); đáy tấm Z=287 (tránh mặt dốc 284,9); S4 ĐỖ (không xoay — vòng phụ đã bỏ); đọc không chắc → mặc định cam (R-A5)",
    status: "CHỐT", source: "§A.2 khâu 4 (S4 ĐỖ — Lệnh 04 N-P0-04)",
    measureRef: "§4 — V-9 (loại servo S4)",
    measureNote: "Loại servo S4 chưa đo (V-9) — gá servo để tham số theo servo thật. S4 ĐỖ, không gạt (vòng phụ đã bỏ).",
    assemblyGroup: 4, qty: 1, explode: [0, -0.6, 1.0], // lát 10: Z 1,0 = nắp A02, không bị nắp đuổi kịp từ dưới
    laserPlate: {
      plateCode: "D03", moduleId: "D03", name: "Tấm gạt phân luồng S4", material: "Formex 10 mm",
      thicknessMm: 10, widthMm: 61, heightMm: 33, quantity: 1, toleranceMm: "±0,5 mm",
      originNote: "Gốc tọa độ tại góc dưới-trái tấm gạt (đầu trục servo).",
      assemblyNote: "Bắt vào trục servo S4 tại lỗ H1 (trục tại (−91, −26)); lắp sau D02, đỗ trong rãnh thành −Y của khay D01.",
      holes: [{ label: "H1", xMm: 8, yMm: 8, diameterMm: 3 }],
    },
    isPetgStl: false, massG: null, massNote: "Chưa cân — cân thật (M-m).",
  },
  // ---- 1.5 Tay 2 bậc ----
  {
    id: "E01", code: "E01", name: "Đoạn tay vai", group: "E · Tay 2 bậc",
    shape: "Thanh thẳng vai → khuỷu",
    material: "Formex 10 mm / nhôm hộp nhẹ (tiết diện đủ cứng, võng ≤5 mm khi mang bóng)",
    thicknessMm: 10, dims: "Dài vai–khuỷu 160; vai ở Z~300, vị trí vai s = 55–60,8 mm từ mặt trước (mô hình: s = 58); góc vai S1 = a1+60° ∈ [0°; 180°] (cắm cờ 64,3°, đặt R3 42,8°, vùng lửa 10,2°, gắp 179,2° — Lệnh 04 N-P0-01)",
    status: "CHỐT", source: "§A.3 (dài 160); s ≤ 60,8 mm theo G-P0-03/S-P0-03",
    measureRef: "§4 — M-m (cân thật); V-29 (s tính từ CAD 204,5 mm — đo lại thì tính lại)",
    measureNote: "",
    assemblyGroup: 5, qty: 1, explode: [0.5, 0, 1],
    laserPlate: {
      plateCode: "E01", moduleId: "E01", name: "Đoạn tay vai", material: "Formex 10 mm",
      thicknessMm: 10, widthMm: 160, heightMm: 30, quantity: 1, toleranceMm: "±0,5 mm",
      originNote: "Gốc tọa độ tại tâm trục vai.",
      assemblyNote: "Bắt vào trục servo S1 (vai) tại lỗ H1, khuỷu S2 tại lỗ H2.",
      holes: [
        { label: "H1 vai", xMm: 10, yMm: 15, diameterMm: 3 },
        { label: "H2 khuỷu", xMm: 150, yMm: 15, diameterMm: 3 },
      ],
    },
    isPetgStl: false, massG: null,
    massNote: "CHƯA CÂN — PHẢI CÂN THẬT (M-m): cân điện tử nhà bếp (±1 g). Tay (E01+E02+E03+bóng 2,7 g) ≤ ~0,25 kg, nếu không vai MG996R trực tiếp không đủ mô-men (giới hạn làm việc 40% stall = 3,76 kg·cm, CoG tay ~150 mm khi vươn ngang) → phải thêm giảm tốc, báo đội ý tưởng.",
  },
  {
    id: "E02", code: "E02", name: "Đoạn tay khuỷu", group: "E · Tay 2 bậc",
    shape: "Thanh thẳng khuỷu → kẹp",
    material: "Formex 10 mm / nhôm hộp nhẹ",
    thicknessMm: 10, dims: "Dài khuỷu–kẹp 140; tổng tầm với tay ~300 (160+140); góc khuỷu S2 0–135°",
    status: "CHỐT", source: "§A.3 (dài 140; tổng tầm với 300 là giới hạn cứng để tính R01 cờ 484,5 mm)",
    measureRef: "§4 — M-m (cân thật); V-29 (nếu lỗ >237 mm thì tính lại toàn bộ tay)",
    measureNote: "",
    assemblyGroup: 5, qty: 1, explode: [0.5, 0, 1],
    laserPlate: {
      plateCode: "E02", moduleId: "E02", name: "Đoạn tay khuỷu", material: "Formex 10 mm",
      thicknessMm: 10, widthMm: 140, heightMm: 30, quantity: 1, toleranceMm: "±0,5 mm",
      originNote: "Gốc tọa độ tại tâm trục khuỷu.",
      assemblyNote: "Bắt vào trục servo S2 (khuỷu) tại lỗ H1, kẹp E03 tại lỗ H2.",
      holes: [
        { label: "H1 khuỷu", xMm: 10, yMm: 15, diameterMm: 3 },
        { label: "H2 kẹp", xMm: 130, yMm: 15, diameterMm: 3 },
      ],
    },
    isPetgStl: false, massG: null,
    massNote: "CHƯA CÂN — PHẢI CÂN THẬT (M-m). Xem ghi chú E01: tay ≤ ~0,25 kg.",
  },
  {
    id: "E03", code: "E03", name: "Kẹp 2 ngón S3", group: "E · Tay 2 bậc",
    shape: "2 ngón kẹp đối xứng, đầu ngón bo tròn, KHÔNG lót cao su (phương án (a))",
    material: "Ngón PETG in 3D (STL); servo SG90 S3 (chỉ kẹp, không chịu tải nâng)",
    thicknessMm: null, dims: "Độ mở kẹp ≥40 (PHƯƠNG ÁN (a) ĐÃ CHỌN — tiếp xúc tại/dưới xích đạo, tự khóa hình học; KHÔNG dùng phương án lót cao su μ ≥0,55); khép được tới Ø10 để giữ cột cờ; chiều dài ngón + hình dạng đầu ngón CHƯA ĐO",
    status: "CHƯA ĐO", source: "Lệnh 02 §2.5 — F-A1 (kẹp mở ~35 mm < bóng Ø40: chạm bóng ở cao 9,7 mm trên tâm, góc 29°, cần μ ≥ 0,55; siết mạnh hơn KHÔNG cứu được)",
    measureRef: "§4 — K-A5 (kẹp bóng, di chuyển tay theo quỹ đạo thật 20 lần, 0 tuột); T7 (thả 10 bóng/rãnh, ≥9/10 nằm lại)",
    measureNote: "CHƯA ĐO — PHẢI ĐO THẬT: chiều dài ngón + hình dạng đầu ngón chưa đo (thử K-A5); mở kẹp ≥40 mm đo lại trên kẹp thật.",
    assemblyGroup: 5, qty: 1, explode: [0.8, 0, 0.6],
    laserPlate: null, isPetgStl: true,
    massG: null, massNote: "CHƯA CÂN — PHẢI CÂN THẬT (M-m). Xem ghi chú E01: tay ≤ ~0,25 kg.",
  },
  {
    id: "E04", code: "E04", name: "Đế vai + gá servo S1/S2", group: "E · Tay 2 bậc",
    shape: "Đế phẳng bắt lên nắp A02 + 2 gá giữ servo MG996R (vai + khuỷu)",
    material: "Đế Formex 10 mm; gá PETG in 3D (STL) hoặc nhôm",
    thicknessMm: 10, dims: "Vị trí đế: tâm trục vai s = 55–60,8 mm từ mặt trước, Z~300; kích thước đế + lỗ bắt servo CHƯA ĐO",
    status: "CHƯA ĐO", source: "Thiết kế mới — CG-2",
    measureRef: "§4 — V-9 (kích thước thật servo MG996R)",
    measureNote: "CHƯA ĐO — PHẢI ĐO THẬT: KHÔNG khoan lỗ gá theo số datasheet — đo servo thật rồi mới chốt lỗ.",
    assemblyGroup: 5, qty: 1, explode: [0, 0, 1],
    laserPlate: {
      plateCode: "E04", moduleId: "E04", name: "Đế vai (tấm phẳng)", material: "Formex 10 mm",
      thicknessMm: 10, widthMm: 80, heightMm: 80, quantity: 1, toleranceMm: "±0,5 mm",
      originNote: "Gốc tọa độ tại góc trước-trái đế; tâm trục vai tại (58, 40) theo bản vẽ nắp A02.",
      assemblyNote: "Bắt lên nắp A02 tại 4 lỗ H5–H8; lỗ bắt servo chờ đo V-9 — CHƯA CẮT lỗ servo.",
      holes: [
        { label: "H1", xMm: 10, yMm: 10, diameterMm: 3 },
        { label: "H2", xMm: 70, yMm: 10, diameterMm: 3 },
        { label: "H3", xMm: 10, yMm: 70, diameterMm: 3 },
        { label: "H4", xMm: 70, yMm: 70, diameterMm: 3 },
      ],
      parametricNote: "CHỜ ĐO V-9 — CHƯA CẮT lỗ bắt servo MG996R.",
    },
    isPetgStl: true, massG: null, massNote: "Chưa cân — cân thật (M-m).",
  },
  // ---- 1.6 Cột cờ ----
  {
    id: "F01", code: "F01", name: "Cột cờ + lá cờ + đế cờ", group: "F · Cờ",
    shape: "Cột tròn thẳng, lá cờ hình chữ nhật tỉ lệ 2:3, đế chữ D Ø44 (vát phẳng 20 mm phía trước, mép trước cách cột +2 mm) vừa lỗ Ø45",
    material: "Cột nhựa/gỗ Ø10; lá cờ vải/nhựa; đế nhựa",
    thicknessMm: null, dims: "Cột cao 120–150 (mô hình: 150); lá cờ dài 70–100 (mô hình: 90×60); đế chữ D Ø44 × 8 dày (rộng Y 43,8, sâu X 24: từ −22 tới +2 so với tâm cột), ngồi phẳng trên đáy lỗ Ø45, định tâm bằng thành lỗ theo Y; cột cờ đặt +8 mm trước tâm kẹp (lòng bàn tay E03 dừng cùng mức với mép đế); cờ dài tổng khi nạp sẵn ~300, đặt dọc theo thân, đầu cờ Z~495 (cất mới); lỗ cờ sâu 30 mm theo CAD (luật ghi 45 mm — chờ đo thật V-29); ĐIỂM KẸP trên cột CHƯA ĐO",
    status: "CHỐT", source: "Luật V4 Bảng 4 (cột 120–150); brief §A.3 (đầu cờ Z~450); tư thế cờ thực 484,5 mm (G-P0-03/S-P0-03)",
    measureRef: "§4 — V-29 (lỗ cờ núi thật); T2 (cắm cờ 5/5 trên núi thật)",
    measureNote: "ĐIỂM KẸP trên cột cờ CHƯA ĐO — PHẢI ĐO THẬT (giữa cột hay gần đầu cột — ảnh hưởng s = 55–60,8 mm trong R-A-01). Mọi kích thước cắm cờ CÓ ĐIỀU KIỆN theo V-29: nếu lỗ >237 mm thì tính lại tay cờ.",
    assemblyGroup: 6, qty: 1, explode: [0, 0, 1],
    laserPlate: null, isPetgStl: false,
    massG: null, massNote: "Cột cờ 50–80 g (F-A4) — cân thật (M-m).",
  },
  // ---- 1.7 Mạch + pin ----
  {
    id: "G01", code: "G01", name: "Mạch ThingBot + gá trượt", group: "G · Mạch + pin",
    shape: "Mạch hình chữ nhật đặt trong gá dạng rãnh trượt điều chỉnh — lát 9 dời về góc sau-trái, tâm (−90, −79), KHÔNG xoay (tránh nhánh về băng 45° xuyên vị trí cũ X −20..80; nhánh về ở vị trí mới đã lên Z ≥185)",
    material: "Gá PETG in 3D / Formex; mạch ThingBot (chỉ mua, không chế)",
    thicknessMm: null, dims: "Mạch 100×70×8, tâm (−90, −79) — X −140..−40, Y −114..−44, Z 58–66; shield Z 66–68; 4 cọc đồng (±45/±30 so với tâm) tại (−135/−45, −109/−49), Z 50–58; gá rãnh điều chỉnh ±15 mm dời theo nhóm (§7.2 — kích thước mạch thật chưa đo, V-1); KHÔNG khoan lỗ cố định theo số chưa xác minh",
    status: "CHƯA ĐO", source: "§7.2 — gá rãnh ±15 mm vì kích thước mạch thật chưa đo (V-1); vị trí lát 9 (góc sau-trái)",
    measureRef: "§4 — V-1 (thước/kẹp đo mạch thật, ±0,5 mm)",
    measureNote: "CHƯA ĐO — PHẢI ĐO THẬT: đo mạch thật (V-1) rồi mới chốt; tọa độ mạch trên bản vẽ quyết định CoG (G-P2-06).",
    assemblyGroup: 2, qty: 1, explode: [1, 0, 0.5], // lát 10: trượt ra trước +X thay vì +Y đâm pin G02; khe Y với pin (14 mm) và bánh H01 (4 mm) giữ nguyên
    laserPlate: null, isPetgStl: true,
    massG: null, massNote: "Mạch + pin ~100 g (G-P2-06) — cân thật (M-m); mạch đặt thấp ở góc sau-trái để CoG Z thấp.",
  },
  {
    id: "G02", code: "G02", name: "Pin 2S (2 cell 18650) + khay pin", group: "G · Mạch + pin",
    shape: "2 cell hình trụ đặt trong khay chắc chắn",
    material: "Khay PETG in 3D (STL); pin 18650 mua sẵn; đúng 2 cell, ≤9 V danh định, cấm hàn dây trực tiếp vào cực pin (RE03)",
    thicknessMm: null, dims: "Cell 18650: Ø18 × dài 65 (số chuẩn — đo lại cell thật trước khi cắt khay); vị trí khay pin CHƯA ĐO (đặt thấp, gần tâm để CoG Z thấp)",
    status: "CHƯA ĐO", source: "RE03; G-P2-06",
    measureRef: "§4 — M-m (cân + đo vị trí khay)",
    measureNote: "CHƯA ĐO — PHẢI ĐO THẬT: vị trí khay pin chưa đo; tọa độ khay ghi trên bản vẽ sau khi đo.",
    assemblyGroup: 2, qty: 1, explode: [-1, 0, 0.5], // lát 10b: pin trượt ra sau −X thay vì quét −Y vào mạch G01
    laserPlate: null, isPetgStl: true,
    massG: null, massNote: "Pin + mạch ~100 g — cân thật (M-m).",
  },
  // ---- 1.8 Bánh xe + TT ----
  {
    id: "H01", code: "H01", name: "Bánh xe dẫn động + động cơ TT + gá TT (×2)", group: "H · Bánh + TT",
    shape: "Bánh tròn + TT + gá giữ TT — 2 bộ (trái/phải)",
    material: "Bánh nhựa (cấm bánh gai cứng/bám cao — RC01); TT mua từ Thing Edges; gá PETG/Formex",
    thicknessMm: null, dims: "Số lượng 2 bộ (M1/M2); kích thước TT + Ø bánh + vị trí bánh theo Y CHƯA ĐO; số đo TT chuẩn 70×22×18 mm, trục Ø5,4 mm trong hồ sơ cũ là số CHƯA đo lại",
    status: "CHƯA ĐO", source: "V-3 (kích thước thật TT); S-P2-02 (vị trí bánh theo Y chưa ghi)",
    measureRef: "§4 — V-3 (thước/kẹp đo TT thật: dài × rộng × cao, Ø trục); M-μ1 (μ EVA–bánh xe)",
    measureNote: "CHƯA ĐO — PHẢI ĐO THẬT: đo V-3 rồi mới chốt gá; không cắt gá theo số chuẩn chưa đo lại. Mô hình dùng bánh Ø80 (tham số).",
    assemblyGroup: 2, qty: 2, explode: [0, 0, -1], // lát 10c: bánh + TT rơi thẳng xuống −Z (dâng +Z đẩy hộp TT vào mạch G01; quét ±Y cũng đâm mạch/giằng)
    laserPlate: null, isPetgStl: true,
    massG: null, massNote: "Chưa cân — cân thật (M-m).",
  },
  {
    id: "H02", code: "H02", name: "Bánh phụ / bi cầu sau", group: "H · Bánh + TT",
    shape: "Bánh phụ tròn hoặc bi cầu giữ thăng bằng khung",
    material: "Nhựa / bi cầu mua sẵn",
    thicknessMm: null, dims: "Ø + vị trí CHƯA ĐO (theo chiều cao gầm Z~40 và tải sau khi cân robot — M-m)",
    status: "CHƯA ĐO", source: "Thiết kế mới — M-m",
    measureRef: "§4 — M-m (cân robot thật)",
    measureNote: "CHƯA ĐO — PHẢI ĐO THẬT: để tham số; yêu cầu robot đứng vững khi tay vươn xa nhất, không lật về trước.",
    assemblyGroup: 2, qty: 1, explode: [-1, 0, -0.3],
    laserPlate: null, isPetgStl: false,
    massG: null, massNote: "Chưa cân — cân thật (M-m).",
  },
];

export const BOT1_PART_COUNTS = { total: 23, locked: 12, unmeasured: 11 } as const;

// Mảnh phẳng có bản vẽ laser + mảnh PETG có STL
export const LASER_PLATES: LaserPlateSpec[] = BOT1_PARTS.filter(
  (p) => p.laserPlate !== null
).map((p) => p.laserPlate as LaserPlateSpec);

export const PETG_STL_PARTS: PartSpec[] = BOT1_PARTS.filter((p) => p.isPetgStl);

// ---------------------------------------------------------------------------
// Tư thế tay (góc hình học: a1 = góc E01 so với trục +X, dương về +Z;
// a2 = góc tuyệt đối của E02. IK tính trong builder từ điểm đích kẹp.)
// ---------------------------------------------------------------------------
export type PoseId = "stow" | "flag" | "placeR1" | "placeR2" | "placeR3" | "fireZone";

export interface PoseDef {
  id: PoseId;
  label: string;
  gripperTarget: { x: number; z: number }; // điểm đích của kẹp (tọa độ robot, Y=0)
  holding: "flag" | "ball-blue" | "ball-orange" | "none";
  note: string;
}

export const BOT1_POSES: PoseDef[] = [
  {
    id: "stow", label: "Thu gọn (cất)", gripperTarget: { x: -120, z: 420 },
    holding: "flag",
    note: "Tay gập + cờ dọc SAU khung. Lệnh 04 N-P0-01: cất cũ (125, 370) cần khuỷu 149,1° > S2 135° (nhánh lên không có nghiệm vừa 300 mm trong giới hạn — quét 2 mm: 0 điểm); cất mới nhánh XUỐNG: a1 113,8°, khuỷu 77,1°, S1 173,8°, S2 77,1° — 0 vi phạm. Cờ: đáy Z 341..349 (trên đỉnh puli 295 đúng 46 mm), đầu Z 495. R01 = 281 mm (khung +140 / puli −141), biên 14 mm. Điểm gắp khay nudge (−72, 322) cũng nhánh xuống (S1 179,2°, khuỷu 118,0°).",
  },
  {
    id: "flag", label: "Cắm cờ", gripperTarget: { x: 336.5, z: 209 }, // Lệnh 04 N-P0-02: cổ tay dừng 8 mm trước tâm lỗ (cột cờ +8 trước tâm kẹp)
    holding: "flag",
    note: "Kẹp giữ cột cờ thẳng đứng, đế cờ vào lỗ Ø45 (sâu 30 mm CAD, đế chạm đáy lỗ). Tổng dài mặt sau khung → lỗ = 484,5 mm. Lệnh 04 N-P0-02: đế chữ D (vát 20 mm, mép trước +2) + cột cờ +8 mm trước tâm kẹp → cổ tay dừng tại X=336,5 (cách tâm lỗ 8 mm), R01 datum xấu nhất 490,5 mm (danh nghĩa) / 500,0 mm (lỗ xa nhất 214 mm — đúng giới hạn, biên 0; xem bảng R01). Cổ tay thụ động chỉnh tay khi nạp cờ (không chiếm cổng servo).",
  },
  {
    id: "placeR1", label: "Đặt bóng R1", gripperTarget: { x: 270, z: 45 },
    holding: "ball-blue",
    note: "Tâm bóng R1 = 25 mm (đáy rãnh 5 + 20). Thả kiểu 'đặt': hạ sát đáy rồi mở kẹp, cao thả ≤13,8 mm. Tổng dài tới tâm bóng 410 mm / tới mép trước bóng 430 mm. KHÔNG TỚI: điểm đích cách vai 316,8 mm > tay 160+140 = 300 mm (kẹp dừng ngắn 16,8 mm) — timeline Lệnh 03 không đặt bóng R1 (tổng robot 140đ); cần dời trạm núi lại gần ≥40 mm hoặc nối dài tay nếu muốn dùng lại R1.",
  },
  {
    id: "placeR2", label: "Đặt bóng R2", gripperTarget: { x: 300, z: 120 },
    holding: "ball-blue",
    note: "Tâm bóng R2 = 100 mm (đáy rãnh 80 + 20). Cao thả ≤20,8 mm. Tổng dài tới tâm bóng 440 mm / tới mép trước bóng 460 mm.",
  },
  {
    id: "placeR3", label: "Đặt bóng R3", gripperTarget: { x: 330, z: 150 },
    holding: "ball-blue",
    note: "Tâm bóng R3 = 130 mm (đáy rãnh 110 + 20). Cao thả ≤20,8 mm. Tổng dài tới tâm bóng 470 mm (biên 30) / tới mép trước bóng 490 mm (biên 10 — datum xấu nhất). Tọa độ R3 là giả định theo tổng dài brief §A.3 — chờ đo thật trên núi. Biên tầm với chỉ 10,2 mm (cách vai 289,8 mm / tay 300 mm).",
  },
  {
    id: "fireZone", label: "Đặt bóng cam — Khu Chữa Cháy", gripperTarget: { x: 210, z: 40 }, // Lệnh 04: dời vào 20 mm (từ 230) để biên tầm với 0,8 → 10,2 mm
    holding: "ball-orange",
    note: "Robot quay 90° về Khu Chữa Cháy rồi đặt bóng xuống sàn (đặt, không thả rơi). Điểm đặt minh họa trong mô phỏng. Lệnh 04: dời điểm đặt vào 20 mm (230 → 210) — biên tầm với 10,2 mm (cách vai 289,8 mm / tay 300 mm), vẫn trong ô 600×600 (cách mép gần 70 mm).",
  },
];

// ---------------------------------------------------------------------------
// Bảng kiểm R01 — số đo TRÊN MÔ HÌNH (builder tính từ bounding box thật).
// Cột modelMm: số mô hình đo được (builder ghi đè khi chạy); briefMm: số brief.
// ---------------------------------------------------------------------------
export interface R01Row {
  pose: string;
  measure: string;
  limitMm: number;
  briefMm: string;
  modelMm: number | null; // builder điền khi chạy
  datum: string;
  verdict: "ĐẠT" | "KHÔNG ĐẠT" | "CHƯA ĐO";
  note: string;
}

export const R01_ROWS: R01Row[] = [
  {
    pose: "Thu gọn (cất)", measure: "Dài X (trước–sau)", limitMm: 300,
    briefMm: "≤295", modelMm: 281,
    datum: "Mép ngoài bánh xe / đầu tay gập / đầu cờ / puli băng sau (datum xấu nhất)",
    verdict: "ĐẠT",
    note: "Lệnh 04 đo bằng code: 281 mm (puli đỉnh X −141 → mặt trước khung X +140; đế cờ sau −142, khuỷu X 17,7), ĐẠT, biên 14 mm so với mục tiêu ≤295. Cất cũ 291 mm đã bỏ (khuỷu 149,1° vượt S2).",
  },
  {
    pose: "Thu gọn (cất)", measure: "Dài X — datum XẤU NHẤT THẬT", limitMm: 300,
    briefMm: "—", modelMm: 281,
    datum: "Puli đỉnh (X=−141) → mặt trước khung (X=+140)",
    verdict: "ĐẠT",
    note: "Lệnh 04 đo bằng code: 281 mm, ĐẠT, biên 14 mm. Điểm cất cờ mới (−120, 420), nhánh xuống.",
  },
  {
    pose: "Thu gọn (cất)", measure: "Rộng Y", limitMm: 300,
    briefMm: "280", modelMm: 282,
    datum: "Mép ngoài 2 vành bánh xe (Y ±141)",
    verdict: "ĐẠT",
    note: "Biên 18 mm (dung sai laser ±0,5 / lắp ±1 mm đã tính).",
  },
  {
    pose: "Thu gọn (cất)", measure: "Cao Z", limitMm: 850,
    briefMm: "≤~650", modelMm: 495,
    datum: "Đầu cờ Z 495 (khuỷu Z 446,4)",
    verdict: "ĐẠT",
    note: "Biên 355 mm dưới giới hạn 850 mm. (Lệnh 04 N-P0-01: cất mới (−120, 420) — đầu cờ 495 thay vì 445 do điểm cất dời lên sau khung.)",
  },
  {
    pose: "Cắm cờ", measure: "Dài X (mặt sau → lỗ cờ)", limitMm: 500,
    briefMm: "484,5", modelMm: null,
    datum: "Mặt sau robot → tâm lỗ cờ (lỗ cách mép chân núi 204,5 mm — CAD TiFa)",
    verdict: "ĐẠT",
    note: "Biên R01 15,5 mm (theo datum mặt khung). PHÂN XỬ R07 (Lệnh 04): dung sai sân R07 ±25 mm KHÔNG cộng vào tổng dài cắm cờ (R07 là sai số vị trí cả cụm sân; robot tự lái tới sát chân núi nên khoảng cách tương đối robot–lỗ không đổi) — số cũ 'lỗ xa thêm 25 mm → 509,5 mm VƯỢT' là SAI. Biến thiên thật duy nhất là vị trí lỗ trên núi (CAD 195–214 mm, danh nghĩa 204,5) — CÓ ĐIỀU KIỆN theo V-29.",
  },
  {
    pose: "Cắm cờ", measure: "Dài X — datum XẤU NHẤT THẬT", limitMm: 500,
    briefMm: "—", modelMm: 490.5,
    datum: "Puli băng sau (X=−141) → mép trước cột cờ Ø10 (X=+349,5)",
    verdict: "ĐẠT",
    note: "Lệnh 04 N-P0-02 đo bằng code: 490,5 mm (danh nghĩa, lỗ 204,5 mm), ĐẠT, biên 9,5 mm. Lỗ xa nhất theo CAD TiFa 214 mm → 500,0 mm (đúng giới hạn, biên 0 — phụ thuộc V-29 đo lỗ thật; nếu lỗ thật ≤211 mm thì biên ≥3 mm). Đế tròn cũ 510,5 mm đã bỏ. PHÂN XỬ R07 (Lệnh 04): lỗ xa thêm 25 mm do R07 KHÔNG cộng vào R01 cắm cờ (R07 là sai số vị trí cả cụm sân; robot tự lái tới gần rãnh nên hình học tương đối không đổi) — số cũ 535,5 mm là SAI, số xấu nhất đúng là 520,0 mm với đế tròn cũ (500,0 mm với đế chữ D + puli trượt).",
  },
  {
    pose: "Đặt bóng R3", measure: "Dài X (mặt sau → tâm bóng)", limitMm: 500,
    briefMm: "~470", modelMm: null,
    datum: "Mặt sau robot → tâm bóng R3 (X=330, Z=130)",
    verdict: "ĐẠT",
    note: "Biên 30 mm tới tâm bóng. Datum xấu nhất (mép trước bóng Ø40): 490 mm, biên chỉ 10 mm. Tọa độ R3 là giả định theo brief — chờ đo thật.",
  },
  {
    pose: "Đặt bóng R3", measure: "Dài X — datum XẤU NHẤT THẬT", limitMm: 500,
    briefMm: "—", modelMm: 481,
    datum: "Puli băng sau (X=−141) → kẹp tại R3 (X≈+340)",
    verdict: "ĐẠT",
    note: "Lệnh 04 đo bằng code: 481 mm (puli trượt 3 mm), ĐẠT, biên 19 mm. Số ~470 mm của brief đo từ mặt sau khung tới tâm bóng.",
  },
  {
    pose: "Đặt bóng R2", measure: "Dài X (mặt sau → tâm bóng)", limitMm: 500,
    briefMm: "~440", modelMm: null,
    datum: "Mặt sau robot → tâm bóng R2 (X=300, Z=100)",
    verdict: "ĐẠT",
    note: "Biên 60 mm tới tâm bóng / 40 mm tới mép trước bóng.",
  },
  {
    pose: "Đặt bóng R2", measure: "Dài X — datum XẤU NHẤT THẬT", limitMm: 500,
    briefMm: "—", modelMm: 451,
    datum: "Puli băng sau (X=−141) → kẹp tại R2 (X≈+310)",
    verdict: "ĐẠT",
    note: "Lệnh 04 đo bằng code: 451 mm (puli trượt 3 mm), ĐẠT, biên 49 mm. Số ~440 mm của brief đo từ mặt sau khung tới tâm bóng.",
  },
  {
    pose: "Đặt bóng R1", measure: "Dài X (mặt sau → tâm bóng)", limitMm: 500,
    briefMm: "~410", modelMm: null,
    datum: "Mặt sau robot → tâm bóng R1 (X=270, Z=25)",
    verdict: "ĐẠT",
    note: "Biên 90 mm tới tâm bóng / 70 mm tới mép trước bóng.",
  },
  {
    pose: "Đặt bóng R1", measure: "Dài X — datum XẤU NHẤT THẬT", limitMm: 500,
    briefMm: "—", modelMm: 411.1,
    datum: "Puli băng sau (X=−141) → kẹp tại R1 (X≈+270)",
    verdict: "ĐẠT",
    note: "Lệnh 04 đo bằng code: 411,1 mm (puli trượt 3 mm) — nhưng timeline mới KHÔNG đặt R1 (tay không tới, 316,8 > 300 mm); số này chỉ tham khảo.",
  },
];

// ---------------------------------------------------------------------------
// Bảng cổng — 4 TT + 5 servo, dùng hết, không thừa (§A.4)
// ---------------------------------------------------------------------------
export interface PortRow {
  port: string; device: string; task: string; detail: string;
}

export const PORT_BUDGET: PortRow[] = [
  { port: "M1", device: "Động cơ TT — trái", task: "Chạy", detail: "Bánh trái H01" },
  { port: "M2", device: "Động cơ TT — phải", task: "Chạy", detail: "Bánh phải H01" },
  { port: "M3", device: "Động cơ TT — con lăn hút", task: "Hút bóng phía trước", detail: "Con lăn B01, quay liên tục khi hút" },
  { port: "M4", device: "Động cơ TT — băng tải", task: "Truyền bóng lên khay", detail: "Băng C01; DỪNG khi khay đầy (liên động dừng-khi-đầy: kỷ luật lái + cữ cơ khí)" },
  { port: "S1", device: "MG996R — vai", task: "Nâng/hạ tay", detail: "servo 0–180° (a1 + 60° — quy ước Lệnh 04 N-P0-01); stall 9,4 kg·cm @ 6 V (số datasheet — đo thật V-9)" },
  { port: "S2", device: "MG996R — khuỷu", task: "Duỗi/gập tay", detail: "0–135°" },
  { port: "S3", device: "SG90 — kẹp", task: "Đóng/mở kẹp", detail: "Chỉ kẹp, không chịu tải nâng; mở ≥40 mm, khép tới Ø10" },
  { port: "S4", device: "Servo — cửa phân luồng", task: "ĐỖ (Lệnh 04 N-P0-04 — tay phân loại theo màu đọc)", detail: "s4Deg = 0 luôn; tấm gạt đỗ sát tường −Y (rãnh X −91…−30); đọc không chắc → mặc định cam" },
  { port: "S5", device: "Servo — cửa đọc", task: "Chặn/mở bóng tại vị trí đọc", detail: "Cửa treo trên (Lệnh 04 N-P0-04): tấm 4×44×40, chốt Y tại (−98, Z=328); đóng = treo xuống (S5 90°), mở = lật lên ngang (S5 0°); bóng dừng ~0,5 s rồi TCS3200 đọc (Z=334)" },
];

// ---------------------------------------------------------------------------
// Timeline 180 s + điểm robot 140đ (§A.5)
// ---------------------------------------------------------------------------
export interface TimelineLeg { ball: number; color: "blue" | "orange"; target: string; points: number; }
export interface TimelinePhase {
  name: string; t0: number; t1: number; legs: TimelineLeg[]; note: string;
}

export const MATCH_TIMELINE: TimelinePhase[] = [
  { name: "Setup", t0: 0, t1: 10, legs: [], note: "Đặt robot vào vị trí xuất phát, cờ đã nạp sẵn trên tay." },
  {
    name: "Cắm cờ", t0: 10, t1: 30, legs: [{ ball: 0, color: "blue", target: "Lỗ cờ Ø45", points: 20 }],
    note: "Tay mang cờ tới lỗ, hạ thẳng đứng, nhả kẹp. Cờ 20đ — không còn đủ 3 rãnh vì R1 trống (tay không tới R1) nên cờ chỉ 20đ, không có 40đ thưởng thêm.",
  },
  {
    name: "Lượt 1", t0: 30, t1: 60,
    legs: [
      { ball: 1, color: "blue", target: "Rãnh R2", points: 10 },
      { ball: 2, color: "orange", target: "Khu Chữa Cháy", points: 5 },
      { ball: 3, color: "blue", target: "Rãnh R3", points: 15 },
    ],
    note: "3 bóng/lượt.",
  },
  {
    name: "Lượt 2", t0: 60, t1: 90,
    legs: [
      { ball: 4, color: "blue", target: "Rãnh R2", points: 10 },
      { ball: 5, color: "orange", target: "Khu Chữa Cháy", points: 5 },
      { ball: 6, color: "blue", target: "Rãnh R3", points: 15 },
    ],
    note: "3 bóng/lượt.",
  },
  {
    name: "Lượt 3", t0: 90, t1: 120,
    legs: [
      { ball: 7, color: "blue", target: "Rãnh R2", points: 10 },
      { ball: 8, color: "orange", target: "Khu Chữa Cháy", points: 5 },
      { ball: 9, color: "blue", target: "Rãnh R3", points: 15 },
    ],
    note: "3 bóng/lượt.",
  },
  {
    name: "Lượt 4", t0: 120, t1: 150,
    legs: [
      { ball: 10, color: "blue", target: "Rãnh R2", points: 10 },
      { ball: 11, color: "orange", target: "Khu Chữa Cháy", points: 5 },
      { ball: 12, color: "blue", target: "Rãnh R3", points: 15 },
    ],
    note: "3 bóng/lượt.",
  },
  { name: "Dự phòng", t0: 150, t1: 180, legs: [], note: "~30 s dự phòng (kẹt bóng, đọc lại màu, căn lại vị trí)." },
];

export const MATCH_SCORE = {
  flag: 20,
  blueR1: { count: 0, points: 0 },
  blueR2: { count: 4, points: 40 },
  blueR3: { count: 4, points: 60 },
  orange: { count: 4, points: 20 },
  robotTotal: 140,
  matchEstimate: "~250–260đ (robot 140đ + 2 đồng đội ~55–60đ/lượt, hệ số ×1,00 — không leo)",
} as const;

// Chuỗi 7 khâu §A.2
export const CHAIN_7_STEPS = [
  { n: 1, name: "Hút bóng", by: "Con lăn B01 (M3)", desc: "Con lăn cao su Ø34, tâm Z=22, quay cuốn bóng sàn vào miệng băng (khe hút 5 mm)." },
  { n: 2, name: "Truyền lên", by: "Băng nghiêng C01 (M4)", desc: "Băng 45°, dài ~335,2, rộng ~120 — đưa bóng từ Z~40 lên khay Z~280. Gờ ≥15 mm, khoảng cách gờ ≤30 mm." },
  { n: 3, name: "Chờ + đọc màu", by: "Cửa đọc S5 + TCS3200 (D02)", desc: "S5 đóng → bóng dừng ~0,5 s → TCS3200 đọc khi bóng ĐỨNG YÊN → S5 mở." },
  { n: 4, name: "Phân luồng", by: "Cửa phân luồng S4 (D03)", desc: "Tấm gạt ĐỖ (S4 PARKED — Lệnh 04 N-P0-04: vòng phụ đã bỏ, không phân luồng; tay gắp phân loại theo màu đọc: xanh → R2/R3, cam → Khu Chữa Cháy)." },
  { n: 5, name: "Gắp", by: "Tay 2 bậc E01–E03 (S1/S2/S3)", desc: "Vai/khuỷu MG996R, kẹp SG90 mở ≥40 mm — gắp 1 bóng từ khay chờ." },
  { n: 6, name: "Vào khu", by: "Tay 2 bậc", desc: "Xanh → rãnh núi (tâm bóng R1/R2/R3 = 25/100/130 mm); cam → Khu Chữa Cháy. Thả kiểu 'đặt' (hạ sát đáy rồi mở kẹp)." },
  { n: 7, name: "Cắm cờ", by: "Cùng tay 2 bậc", desc: "Tay giữ thân cờ, vươn + hạ thẳng đứng vào lỗ Ø45 (sâu 30 mm CAD). Không ray cờ riêng." },
] as const;

// ---------------------------------------------------------------------------
// Trình tự lắp ráp §3.4 — 6 nhóm, 12 bước
// ---------------------------------------------------------------------------
export interface AssemblyStep {
  step: number; group: number; title: string; parts: PartId[];
  screws: string; tools: string; note: string;
}

export const ASSEMBLY_STEPS: AssemblyStep[] = [
  { step: 1, group: 1, title: "Khung thân — đáy + giằng + hông", parts: ["A01", "A04", "A03"], screws: "Ốc M3 ×12 (góc + giằng)", tools: "Tua vít, thước", note: "Lắp A01 trước, dựng A04 ở 4 góc, ốp A03 hai bên. Kiểm tra khung không võng >5 mm." },
  { step: 2, group: 1, title: "Khung thân — nắp trên", parts: ["A02"], screws: "Ốc M3 ×4", tools: "Tua vít", note: "Lỗ khoét băng hướng về sau (đỉnh băng); 4 lỗ đế vai hướng về trước (s = 58 mm từ mặt trước)." },
  { step: 3, group: 2, title: "Truyền động — TT + bánh xe", parts: ["H01"], screws: "Ốc M3 ×8 (gá TT)", tools: "Tua vít, kìm", note: "Gá TT cắt theo số đo V-3 — KHÔNG cắt trước khi đo TT thật. Bánh Ø80 (tham số)." },
  { step: 4, group: 2, title: "Truyền động — pin + mạch", parts: ["G02", "G01"], screws: "Ốc M3 ×4 (gá mạch)", tools: "Tua vít", note: "Pin đặt thấp, gần tâm (CoG Z thấp). Mạch dời về góc sau-trái, tâm (−90, −79) — lát 9, tránh nhánh về băng 45°. Gá mạch dạng rãnh trượt ±15 mm — không khoan lỗ cố định (V-1). Cấm hàn dây trực tiếp vào cực pin (RE03)." },
  { step: 5, group: 3, title: "Cơ cấu hút — trục + con lăn", parts: ["B02", "B01"], screws: "Ốc M3 ×4 (gá chữ L)", tools: "Tua vít, thước", note: "Tâm trục Z=22, khe hút sát sàn 5 mm. Lỗ gá theo ổ bi thật — đo trước khi khoan." },
  { step: 6, group: 3, title: "Cơ cấu truyền — puli + băng + gờ", parts: ["C03", "C01", "C02"], screws: "Ốc M3 ×4 (trục puli)", tools: "Tua vít", note: "Góc băng 45° duy nhất. Gắn 10 gờ, khoảng cách ≤30 mm, cao ≥15 mm. Không dừng băng khi có bóng dưới s=30 (rơi 7/12 pha — Lệnh 04); dừng khi khay đầy. Đai cần căng lại ~8,5 mm vòng sau khi trượt puli đỉnh (Lệnh 04 N-P0-02)." },
  { step: 7, group: 3, title: "Cơ cấu truyền — thành dẫn + tấm chặn cong", parts: ["C04", "C05"], screws: "Ốc M3 ×8", tools: "Tua vít", note: "Khe thành–mép băng ≤2 mm; khe tấm chặn–băng ≤5 mm. Thành cao hơn mặt băng ≥40 mm." },
  { step: 8, group: 4, title: "Khay + cửa đọc + cửa phân luồng", parts: ["D01", "D02", "D03"], screws: "Ốc M3 ×6", tools: "Tua vít", note: "Khay Z~280, lòng 44 mm, 1 bóng (dốc 8°). S5 đóng/mở 90° (cửa treo), S4 ĐỖ. TCS3200 trên cửa đọc — chỉ đọc khi bóng dừng." },
  { step: 9, group: 5, title: "Tay — đế vai + đoạn vai", parts: ["E04", "E01"], screws: "Ốc M3 ×8 (đế + servo S1)", tools: "Tua vít", note: "Tâm trục vai s = 55–60,8 mm từ mặt trước (mô hình: 58). Lỗ gá servo theo V-9 — đo servo thật trước." },
  { step: 10, group: 5, title: "Tay — đoạn khuỷu + kẹp", parts: ["E02", "E03"], screws: "Ốc M3 ×4 (servo S2 + kẹp S3)", tools: "Tua vít", note: "Kẹp mở ≥40 mm (đo lại trên kẹp thật). Khuỷu tay khi gắp ở khay không chạm khung băng/khay — quét va chạm trước khi siết." },
  { step: 11, group: 6, title: "Cờ — nạp sẵn lên tay", parts: ["F01"], screws: "—", tools: "Tay", note: "Cờ đặt dọc theo thân, đầu cờ Z~450. Điểm kẹp trên cột cờ theo V-29 — ghi lại vị trí kẹp sau khi đo." },
  { step: 12, group: 6, title: "Kiểm tra tổng — R01 + cổng + chạy thử", parts: ["A01"], screws: "—", tools: "Thước, cân", note: "Đo R01 3 tư thế (K-A6), cân tay ≤~0,25 kg (M-m), chạy thử K-A2 (20 bóng, 0 kẹt) trước khi nộp." },
];

// ---------------------------------------------------------------------------
// BOM — chỉ ghi giá CÓ NGUỒN; món chưa có giá ghi "chưa có giá" (CG-5).
// Nguồn giá: nghiên cứu ThingBot 30/11/2026 (thingedges.com).
// ---------------------------------------------------------------------------
export interface BomItem {
  code: string; name: string; spec: string; unit: string; qty: number;
  unitPriceVnd: number | null; // null = chưa có giá
  priceRangeVnd?: [number, number] | null; // khoảng giá thị trường [thấp, cao] — chốt theo hóa đơn mua thật (Lệnh 04 N-P1-03: đồng bộ BOM app với BOM giấy)
  source: string;
}

export const PRICED_BOM: BomItem[] = [
  { code: "G01", name: "Mạch ThingBot", spec: "Mạch điều khiển (mua sẵn)", unit: "chiếc", qty: 1, unitPriceVnd: 959000, source: "thingedges.com (30/11/2026)" },
  { code: "H01-TT-KIT", name: "KIT TT (4 chiếc 1:48) — CHỈ THAM KHẢO, KHÔNG CỘNG VÀO TỔNG", spec: "Kit 4 TT 1:48 — tuyến mua Bot 1 là CHỈ mạch + TT lẻ (§7.2: KHÔNG mua kit nguyên bộ)", unit: "kit", qty: 1, unitPriceVnd: null, source: "thingedges.com — kit 2.999.000₫/4 chiếc (30/11/2026); quy ra 749.750₫/chiếc — chỉ để tham khảo" },
  { code: "H01-TT", name: "Động cơ TT 1:48 (mua lẻ — M1/M2 chạy + M3 con lăn + M4 băng tải)", spec: "TT 1:48 — cần 4 chiếc; 70×22×18 mm, trục Ø5,4 mm (số chưa đo lại — V-3)", unit: "chiếc", qty: 4, unitPriceVnd: null, source: "Giá lẻ chưa công bố — hỏi ThingEdu (037 212 1543); đo V-3" },
  { code: "S1-S2", name: "Servo MG996R (vai + khuỷu)", spec: "MG996R — stall 9,4 kg·cm @ 6 V (datasheet)", unit: "chiếc", qty: 2, unitPriceVnd: null, priceRangeVnd: [90000, 105000], source: "Shopee — khoảng giá thị trường tra cứu 02/12/2026 (90.000–105.000₫/chiếc); chốt theo hóa đơn mua thật" },
  { code: "S3", name: "Servo SG90 (kẹp)", spec: "SG90 — chỉ kẹp", unit: "chiếc", qty: 1, unitPriceVnd: null, source: "Chưa có giá" },
  { code: "S4-S5", name: "Servo cửa phân luồng + cửa đọc", spec: "Loại theo V-9 (chưa đo)", unit: "chiếc", qty: 2, unitPriceVnd: null, source: "Chưa có giá — chốt loại sau V-9" },
  { code: "D02-TCS", name: "Cảm biến màu TCS3200 (module GY-31)", spec: "Đọc màu tại cửa dừng (Z=334, khoảng đọc ~8 mm — kiểm K-A3)", unit: "chiếc", qty: 1, unitPriceVnd: null, priceRangeVnd: [130000, 179000], source: "Shopee + dientuvietduc.com — khoảng giá thị trường tra cứu 02/12/2026 (130.000–179.000₫); chốt theo hóa đơn mua thật" },
  { code: "G02-PIN", name: "Pin 18650 (2 cell, 2S)", spec: "Ø18 × 65, đúng 2 cell, ≤9 V danh định", unit: "cell", qty: 2, unitPriceVnd: null, source: "Chưa có giá" },
  { code: "MAT-FORMEX", name: "Tấm Formex 10 mm", spec: "A01, A02, A03, C04, C05, D01, D02, D03, E01, E02, E04", unit: "tấm", qty: 1, unitPriceVnd: null, source: "Chưa có giá — 1 tấm 600×600 mm (ước lượng theo tổng diện tích mảnh — chốt sau khi xếp hình cắt); giá nhà cung cấp địa phương" },
  { code: "MAT-MICA", name: "Tấm mica 5 mm (dự phòng)", spec: "Thay Formex ở C04/D01 nếu cần nhẹ", unit: "tấm", qty: 1, unitPriceVnd: null, source: "Chưa có giá" },
  { code: "MAT-PETG", name: "Nhựa PETG in 3D", spec: "A04, B01 (lõi), C03, D02 (gá), E03, E04 (gá), G01, G02, H01 (gá)", unit: "cuộn", qty: 1, unitPriceVnd: null, source: "Chưa có giá" },
  { code: "MAT-RUBBER", name: "Cao su bọc con lăn + đai băng", spec: "B01 bọc ngoài; đai C01 cao su/vải bố", unit: "bộ", qty: 1, unitPriceVnd: null, source: "Chưa có giá" },
  { code: "FAST-M3", name: "Ốc M3 + đai ốc + vòng đệm", spec: "Theo trình tự lắp §3.4 (đếm trên bom.csv: 84 ốc — M3×6 20 + M3×8 14 + M3×10 38 + M3×12 4 + M3×16 8; đai ốc + vòng đệm 60 mỗi loại, ước lượng)", unit: "bộ", qty: 84, unitPriceVnd: null, source: "Chưa có giá — đếm theo bom.csv (84 ốc)" },
  { code: "F01-FLAG", name: "Cột cờ + lá cờ + đế cờ", spec: "Cột Ø10 × 150, lá 90×60 (2:3), đế chữ D Ø44 (vát 20 mm, mép trước +2 — Lệnh 04 N-P0-02)", unit: "bộ", qty: 1, unitPriceVnd: null, source: "Chưa có giá" },
  { code: "BALL-40", name: "Bóng thi đấu Ø40 (vật tư thử nghiệm K-A2/K-A3/K-A5/T7)", spec: "Bóng bàn Ø40 — không làm hư bóng; không phải linh kiện robot", unit: "quả", qty: 3, unitPriceVnd: null, source: "Chưa có giá" },
];

export function computeBomPricedTotalVnd(): number {
  return PRICED_BOM.reduce(
    (sum, it) => sum + (it.unitPriceVnd ?? 0) * it.qty, 0
  );
}

// Tổng theo khoảng giá (Lệnh 04 N-P1-03): giá cố định cộng đúng giá; món có
// khoảng giá cộng [thấp, cao]; món chưa có giá cộng 0. Khớp BOM giấy
// 1.269.000–1.348.000 ₫ (mạch 959k + MG996R 2×[90k,105k] + TCS3200 [130k,179k]).
export function computeBomPricedRangeVnd(): [number, number] {
  let lo = 0, hi = 0;
  for (const it of PRICED_BOM) {
    if (it.unitPriceVnd !== null) { lo += it.unitPriceVnd * it.qty; hi += it.unitPriceVnd * it.qty; }
    else if (it.priceRangeVnd) { lo += it.priceRangeVnd[0] * it.qty; hi += it.priceRangeVnd[1] * it.qty; }
  }
  return [lo, hi];
}

export function bomHasUnpriced(): boolean {
  return PRICED_BOM.some((it) => it.unitPriceVnd === null);
}

// ---------------------------------------------------------------------------
// Phép đo / phép thử phải làm trước khi cắt — Lệnh 02 §4
// ---------------------------------------------------------------------------
export interface MeasurementRow {
  code: string; name: string; method: string; pass: string; blocks: string; status: string;
}

export const MEASUREMENTS: MeasurementRow[] = [
  { code: "V-29", name: "Lỗ cờ núi thật", method: "Thước/kẹp + thước dây trên núi thi đấu thật, đo cả 4 núi: khoảng cách lỗ Ø45 tới chân núi (4 hướng), Ø lỗ, sâu lỗ, Z miệng lỗ, độ phẳng", pass: "Lỗ 195–214 mm vuông góc (danh nghĩa 204,5 mm) hoặc ghi số thật để tính lại tay; sâu ≥30 mm; Ø45", blocks: "E01, E02, F01, vị trí vai s, tư thế cờ 484,5 mm", status: "CHƯA ĐO — CHẶN" },
  { code: "V-1", name: "Kích thước mạch ThingBot thật", method: "Thước/kẹp đo mạch thật", pass: "Có số đo thật ±0,5 mm; gá rãnh ±15 mm khớp mạch", blocks: "G01", status: "CHƯA ĐO" },
  { code: "V-3", name: "Kích thước TT thật", method: "Thước/kẹp đo TT thật (dài × rộng × cao, Ø trục)", pass: "Có số đo thật; gá H01 cắt theo số này", blocks: "H01, C03", status: "CHƯA ĐO" },
  { code: "V-9", name: "Stall + kích thước servo thật", method: "Servo kéo quả cân qua ròng rọc ở 6 V, ghi lực stall; thước/kẹp đo SG90/MG996R", pass: "Stall MG996R ≥9,4 kg·cm (ghi số thật; nếu <9,4 thì báo lại — tay A có thể phải thêm giảm tốc)", blocks: "E03, E04, D02, D03", status: "CHƯA ĐO" },
  { code: "M-m", name: "Cân tay + robot thật", method: "Cân điện tử nhà bếp (±1 g): cân từng đoạn tay E01/E02/E03 + robot + vị trí pin/mạch", pass: "Tay ≤~0,25 kg (vai trực tiếp MG996R); ghi CoG từng đoạn", blocks: "E01, E02, E03, G01, G02", status: "CHƯA ĐO — CHẶN" },
  { code: "M-μ1", name: "μ EVA–bánh xe", method: "Kéo khối bánh xe trên thảm EVA thật bằng cân lực kế tới khi trượt; μ = lực kéo / trọng lượng; lặp 5 lần", pass: "μ_s ≥0,30 (vượt ngưỡng quay gấp 0,23 với biên ~30%); 0,23–0,30: hạn chế quay gấp tốc độ tối đa; <0,23: đổi bánh mềm hơn hoặc giảm tốc độ quay", blocks: "H01", status: "CHƯA ĐO" },
  { code: "M-μ3", name: "μ ngón kẹp–bóng", method: "Mặt phẳng nghiêng với ngón kẹp thật + bóng Ø40", pass: "μ ≥0,55 nếu chọn phương án lót cao su (E03); đã chọn phương án mở ≥40 mm nên không cần μ này — chỉ đo nếu đổi phương án", blocks: "E03", status: "KHÔNG CẦN (đã chọn mở ≥40 mm)" },
  { code: "K-A2", name: "Băng nghiêng với bóng thật", method: "Chạy thử băng nghiêng 45° + con lăn với bóng thi đấu thật, 20 bóng liên tục, thử cả dừng băng giữa chừng + khay đầy (Lệnh 04 N-P2-08: gia tốc lăn ngược CHỐT 4,16 m/s² — bóng bàn rỗng lăn không trượt, a = ⅗·g·sin45°; trượt thuần 6,94, bóng đặc 4,95; số cũ 6,31 = g·sin40° không có nguồn gốc, ĐÃ BỎ; số 4,16 vẫn CHƯA HIỆU CHUẨN — chờ đo thật thời gian/quãng lăn ngược)", pass: "0 kẹt, 0 lăn ngược trong 20 bóng", blocks: "B01, C01, C02, C05, D01", status: "CHƯA THỬ" },
  { code: "K-A3", name: "Đọc màu tại cửa dừng", method: "TCS3200 đọc bóng cam/xanh đã dừng tại cửa đọc, mỗi màu 20 lần, ánh sáng sân", pass: "≥19/20 đúng mỗi màu; xác định thời gian dừng tối thiểu (~0,5 s)", blocks: "D02", status: "CHƯA THỬ" },
  { code: "K-A4", name: "Mô-men tay ở tư thế vươn xa", method: "Tính + thử tải: tay cầm bóng ở tư thế đặt R3 (vai ~80°, khuỷu duỗi), giữ 5 s", pass: "MG996R giữ được bóng + tay không sụt góc trong 5 s", blocks: "E01, E02, E04", status: "CHƯA THỬ" },
  { code: "K-A5", name: "Kẹp giữ bóng", method: "Kẹp bóng, xe chạy 2 m + phanh + quay 180°, di chuyển tay theo quỹ đạo thật 20 lần", pass: "0 lần tuột / 20 lần", blocks: "E03", status: "CHƯA THỬ" },
  { code: "T7", name: "Thả bóng vào rãnh mockup", method: "Mockup rãnh bằng vật liệu núi thật (đáy 5/80/110, gờ 10/15 mm), thả bóng từ 15/30/50/100 mm, 10 lần/cao độ", pass: "Chốt cao độ thả tối đa (mục tiêu ≤13,8 mm R1 / ≤20,8 mm R2/R3); ≥9/10 bóng nằm lại trong rãnh", blocks: "E03, §2.6", status: "CHƯA THỬ" },
  { code: "T2", name: "Cắm cờ 5/5 trên núi thật", method: "Tay thật (hoặc tay cầm tay mô phỏng đúng tầm với), robot áp mặt trước tì sát chân núi, căn vuông góc; cắm 5 lần; đo tổng dài R01 lúc cắm tới mặt trước nhất thật", pass: "5/5 cờ vào lỗ, đứng vững nghiêng ≤45°, R01 ≤500 mm", blocks: "E01, E02, F01", status: "CHƯA THỬ" },
  { code: "K-A6", name: "R01 3 tư thế trên mô hình thật", method: "Đo bao hình bằng thước khi tay ở thu gọn / cắm cờ / đặt R3", pass: "Cả 3 tư thế ≤500 mm một chiều, ≤850 mm cao; biên ≥20 mm (riêng tư thế cất: tay gập + cờ ≤295 mm)", blocks: "Toàn robot (§3.5)", status: "CHƯA ĐO" },
];

// ---------------------------------------------------------------------------
// Kiểm chứng tỉ lệ 1 unit = 1 mm — 3 số đo đối chiếu (P1-03)
// ---------------------------------------------------------------------------
export const SCALE_CHECKS = [
  { label: "Chiều dài khung (A01)", expectedMm: 280, note: "Đo bounding box tấm đáy trên mô hình." },
  { label: "Bóng thi đấu Ø", expectedMm: 40, note: "Đo đường kính bóng trên mô hình." },
  { label: "Độ dày Formex (A01)", expectedMm: 10, note: "Đo chiều dày tấm đáy trên mô hình." },
] as const;

// Cặp tiếp xúc DỰ KIẾN (cho phép) trong quét va chạm AABB — các cặp ngoài
// danh sách này mà giao nhau thì báo là xuyên nhau.
export const EXPECTED_CONTACT_PAIRS: Array<[PartId, PartId]> = [
  ["A01", "A03"], ["A01", "A04"], ["A02", "A03"], ["A02", "A04"], ["A02", "E04"],
  ["A03", "A04"], // giằng góc bắt vào hông (tiếp xúc thật 5 mm ở 4 góc)
  ["A01", "B02"], ["A03", "B02"], ["A03", "C03"], ["A03", "C04"],
  ["B01", "B02"],
  ["C01", "C03"], ["C01", "C02"], ["C01", "C04"], ["C01", "C05"],
  ["D01", "D02"], ["D01", "D03"], ["D01", "A02"], // Lệnh 04: ["C03","C04"] ĐÃ BỎ khỏi allowlist — trục puli đỉnh Ø10×280 xuyên góc trên–sau C04 4,6 mm OBB (N-P1-04, chờ quyết giá đỡ/khoét rãnh)
  ["E04", "E01"], ["E01", "E02"], ["E02", "E03"], ["E03", "F01"],
  ["A01", "G01"], ["A01", "G02"], ["A01", "H02"], // Lệnh 04 lát 1: A01↔H01 ĐÃ BỎ khỏi allowlist (N-P0-03 đã sửa — giếng bánh/mô-tơ khoét đủ, không còn chồng)
  ["A03", "H01"], // trục bánh xe xuyên hông — bánh nằm trong bay hông A03 (A03 cần khoét bay Ø80 khi cắt laser, xem ghi chú A03)
  ["A03", "C03"], // trục băng xuyên hông
  // Lệnh 04: ["E02","F01"] ĐÃ BỎ khỏi allowlist — cột cờ XUYÊN THẬT đầu tay E02 5,0 mm ở tư thế cất (trục cột–hộp E02 = 0,00 mm; OBB 12,9 mm; N-P1-05). Lệnh 04 dời cột +8 mm trước tâm kẹp đã dời cột VÀO TRONG E02 ở cất (gripper-local +X trùng +X thế giới về phía khuỷu). Chờ Lệnh 05 quyết: dời điểm kẹp cờ khỏi cổ tay 10–15 mm hoặc khoét lõm đầu E02. Comment cũ "không xuyên thật" là SAI, đã bỏ.
  ["C01", "A02"], ["D01", "C04"], ["B02", "C05"], ["A03", "D01"],
  // KHÔNG đưa vào allowlist (va chạm thật, phải sửa thiết kế — xem BELT_FIT_CONFLICT
  // và báo cáo kiểm định): B01↔C01 (con lăn Ø60 đè lên mặt băng ở chân băng),
  // B01↔C03 (con lăn Ø60 xuyên puli chân băng Ø40 — tâm cách nhau ~22,8 mm < 30+20),
  // B01↔C05 (cung chặn chân băng đi xuyên con lăn), C01↔D01 (đầu băng đâm góc đáy khay).
];

export type SimulationState = {
  playing: boolean;
  timeSec: number;
  speed: number;
  showArena: boolean;
};

export type ModuleId = PartId;
