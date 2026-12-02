# BUILD NOTES — BOT 1 / MẪU A — LỆNH 04

## Lát 1/5 — N-P0-03: Tấm đáy A01 (02/12/2026)

### Quyết định A01 đã chọn: 3 mảnh như mô hình + khoét giếng bánh/mô-tơ
- **Chọn 3 mảnh như mô hình** (tấm chính 180×280 + 2 miếng hông 60×69), khoét thêm
  2 giếng bánh/mô-tơ vào tấm chính — KHÔNG chọn 1 tấm khoét đủ.
- **Lý do (1 dòng):** trục puli chân C03 (Ø10, dài 280, X 65,4..75,4, Z 47,5..57,5)
  đi xuyên khe X 40..80 — 1 tấm liền phải xẻ thêm 2 rãnh trục, vẫn tách thành
  3 mảnh nhưng tốn thêm đường cắt; đã thử kéo hông về X=40, scanner báo ngay
  A01↔C03 chồng 1,5 mm.
- **Hình học mới (robot coords, tấm Z 40..50):**
  - Tấm chính X −140..40, đủ Y, khoét 2 giếng X −82..2, Y ±(97..140):
    lốp Ø80 (X −80..0, Y ±118..140) hở 2 mm; hộp TT 70×22 (X −75..−5,
    Y ±99..121) hở 2 mm (Y) / 7 mm (X).
  - 2 miếng hông X 80..140, Y ±71..140 (như mô hình cũ).
  - Khe hở X 40..80 (đủ Y) cho trục puli chân + giếng băng X 40..140, Y ±71..71
    (nhánh về băng qua Z=50 tại X=46,5, đủ hở).
  - 4 lỗ M3 Ø3 góc giữ nguyên (cách mép 15 mm); cắt 1 tấm 280×280 được đủ 3 mảnh.
- **File đã đổi:**
  - `src/data/bot1ModelASpecs.ts` — shape/dims/measureNote + laserPlate A01
    (5 cutouts) + BỎ `["A01","H01"]` khỏi `EXPECTED_CONTACT_PAIRS`.
  - `src/three/bot1ModelABuilder.ts` — A01: tấm chính tách 3 hộp theo giếng
    khoét + 2 miếng hông giữ nguyên (bắt buộc để scanner SAT đo trên mô hình
    khớp bản vẽ; ngoài danh sách file của lát nhưng là phần của N-P0-03).
  - `fabrication/laser/A01.svg` + `fabrication/laser/A01.dxf` (DXF mới — trước
    đây chỉ có ở `public/deliverables/laser/`) — tái sinh bằng
    `scripts/generateDeliverables.ts` từ `LASER_PLATES` (nguồn duy nhất);
    `fabrication/laser/gen_laser_svg.py` KHÔNG sửa (file lưu trữ Lệnh 02,
    đã lỗi thời, đầu file ghi rõ KHÔNG CHẠY LẠI).
  - `public/deliverables/laser/A01.svg`, `A01.dxf`,
    `BOT1_MAU_A_BLUEPRINT.json` — tái sinh cùng lệnh (chỉ 4 file đổi so với
    trước lát này; `R01_PORT_COLLISION_REPORT.md`, STL, BOM CSV không đổi).
  - `docs/BUILD_NOTES_BOT1_LENH04.md` — file này.

### Số đo SAT sau sửa (quét không allowlist `/tmp/scan-run/noallow.ts`, shrink 0,5 mm)
- Trước: 22 cặp (0%), 11 cặp (75%) — gồm **A01↔H01 21,0 mm [ALLOW]**.
- Sau: **21 cặp (0%), 10 cặp (75%) — A01↔H01 BIẾN MẤT ở cả 2 mức.**
- Không còn cặp A01 nào ngoài allowlist; A01↔C03 (lỗi mới ở bản thử 1 tấm)
  đã hết sau khi giữ 3 mảnh.
- App scanner (`generateDeliverables.ts`, 253 cặp/mức): 0% còn 3 va chạm, đều
  ≤1 mm có từ trước, ngoài phạm vi lát này — A02↔E01 0,6 / C02↔C03 0,4 /
  C02↔C05 0,2 mm.
- R01 không đổi: cất 291 / cờ 510,5 / R2 454 / R3 484 mm. Sim 180 s: 140đ.
- `npx tsc --noEmit`: 0 lỗi. `npx vite build`: pass.
- SVG↔DXF A01 đã đối chiếu bằng parse trực tiếp: 5 cutout khớp nhau
  (giếng băng 100×142, 2 khe trục 40×69, 2 giếng bánh/mô-tơ 84×43), viền 280×280.

### Còn tắc / lưu ý cho lát sau (không thuộc lát này)
- G01 (mạch) mất một góc đỡ: vùng X −82..−40, Y −114..−97 không còn tấm đáy
  dưới chân — gá G01 CHƯA ĐO (V-1), tính lại khi đo V-1.
- A01↔H02 (1,0 mm, trục bánh phụ) và A01↔A03/A04 vẫn trong allowlist — tiếp
  xúc lắp ráp có chủ đích, không phải va chạm.
- N-P0-01/02/04 chưa động (lát sau).

## Lát 2/6 — N-P0-04: Khâu băng→khay (02/12/2026, điều phối viên làm trực tiếp)

2 agent builder liên tiếp tràn token ở lát này (0 thay đổi) — lát thiết kế
nặng, nên điều phối viên tính trước toàn bộ số rồi sửa code trực tiếp.

### Quyết định: dốc trọng lực 8° + cửa treo + gạt đậu (KHÔNG thêm cơ cấu đẩy)
- **Chọn dốc trọng lực 8°** (tấm Formex trong khay, X −110..−75, mặt
  Z 284,9…280,0) — KHÔNG chọn thanh đẩy/rung/con lăn dẫn (thêm servo/cổng
  đã hết, thêm điểm kẹt).
- **Lý do (1 dòng):** bóng rời băng đã có vận tốc ~40 mm/s + trọng lực trên
  dốc 8° (a ≈ 819 mm/s²) là đủ để tự lăn tới cổng đọc rồi tới vị trí gắp;
  sim chứng minh bóng dừng đúng cổng, đọc xong lăn tiếp tới vị trí gắp.
- **Khay chỉ chứa 1 bóng** (trạm đọc + gắp đơn; bóng tiếp theo chờ ở đỉnh
  băng, băng dừng) — dốc chỉ dài 35 mm; bóng thứ 2 sẽ dừng ở X≈−115, kẹt
  mép dốc + chạm puli. Số cũ "khay 2–3 bóng" đã bỏ ở mọi nơi (spec, builder,
  lap-rap, concepts §A).
- **Gia tốc lăn ngược thống nhất 4,16 m/s²** (bóng rỗng lăn không trượt,
  a = ⅗·g·sin45°; trượt 6,94 / bóng đặc 4,95; số cũ 6,31 = g·sin40° không
  có nguồn — BỎ). Chưa hiệu chuẩn — chờ K-A2. Kết luận sim bền trong
  [4,16; 6,94] vì gờ (bước 30 mm) chặn lăn ngược về mặt kết cấu.
- **FEED_SPEED_MM_S = 60 đã XÓA khỏi sim** (số bịa, chính code ghi "CHƯA CÓ
  trong spec/code") — thay bằng tiếp xúc puli thật + lăn trọng lực trên dốc.

### 2 lỗi hình học phát hiện khi làm khay (sửa luôn trong lát này)
- **D02 cũ sai:** tấm chặn đứng tại X=−98 — bóng dừng ở cổng ngồi LỌT TRONG
  tấm. Mới: **cửa treo trên cao** — tấm 4×44×40 treo trên chốt ngang trục Y
  tại (−98, Z=328), 2 trụ đỡ Y=±22 (Z 280…328); đóng treo thẳng (Z 288…328),
  mở lật ngang trên khay (X −98…−58, Z 326…330 — cao hơn đỉnh bóng 323,4
  đúng 2,6 mm); TCS3200 dời lên Z=334 (khoảng đọc ~8 mm — kiểm tra ở K-A3);
  servo S5 lên đỉnh vách +Y.
- **D03 cũ sai:** trụ xoay S4 (r=4, Z 280…305) đứng tại (−91, 0) — ĐÚNG
  GIỮA đường bóng, chặn mọi bóng. Mới: trụ xoay dời sang vách −Y tại
  (−91, −26) (cùng chỗ servo S4); tấm gạt 61×4×33 đậu trong rãnh vách −Y
  (X −91…−30, Y −28…−24, Z 287…320, đáy cao hơn dốc 2,1 mm).
  **S4 ĐẬU (s4Deg=0 luôn)** — phân luồng bằng tay gắp theo màu đọc.
- **Lối vòng đã BỎ** (cả code lẫn animation): khe lối vòng chỉ ~20 mm, bóng
  Ø40 không lọt; lối vòng không có đường về vị trí gắp; animation cũ giả
  bóng về qua vách. Bóng cam đi thẳng như bóng xanh trong animation.
- Vách −Y khay tách 2 đoạn (X −105..−91 và −30..−9) để chừa rãnh tấm gạt;
  bulge lối vòng đã xóa khỏi builder.

### Tiếp xúc puli đỉnh trong sim (mới)
- Puli đỉnh = chướng ngại tròn tâm (−130, 284), bán kính loại trừ 34 mm
  (= puli r14 + bóng r20); bóng đẩy ra theo bán kính + phản xạ vận tốc
  pháp tuyến (hồi 0,3, tiếp tuyến ×0,7).
- Bóng rời băng tại (−115,9, 298,1), cách tâm puli 19,9 mm → đẩy ra tới
  (−106,0, 308,0) (đúng điểm kiểm chứng độc lập); khoảng cách nhỏ nhất
  tới tâm puli trong bay tự do 30,7 mm (< 34 — tiếp xúc trong bay là bắt
  buộc, không tùy chọn); đáp dốc X≈−106,8, Z≈304,1, t≈29 ms; tốc độ
  ngược lúc đáp ~28,3 mm/s, dừng sau 0,49 mm leo dốc rồi lăn xuống;
  đáp→cổng (−98) 147 ms, cổng→gắp (−75) 238 ms, tốc độ tới gắp 195 mm/s
  (2 tab chặn X=−55 giữ bóng); tâm bóng Z: cổng 303,4 / gắp 300,2 / đỉnh
  dốc 305,1.

### 2 lỗi sim phát hiện khi chạy kiểm chứng (sửa luôn)
- **Cổng đóng lên bóng giữa cổng và vị trí gắp** (gateShouldOpen cũ tắt ở
  x≥−80 → bóng bị dịch ngược về cổng, dao động vô hạn). Sửa: sim chỉ quay
  về cổng khi bóng CHƯA qua cổng (x ≤ −97,5); script giữ cổng mở tới khi
  bóng tới vị trí gắp (x ≥ −76).
- **Rollback vượt 30 mm do rời rạc** (31,4 mm): bóng vượt qua gờ 1 bước
  tích phân. Sửa: cập nhật sCleat mỗi substep (kể cả khi bóng chờ ở đỉnh)
  + dừng ĐÚNG gờ khi chạm (không xuyên qua).
- **Mối nguy s<30 phụ thuộc pha lên băng** (s−offset không đổi khi chạy):
  thử 12 pha lên băng khác nhau bằng cách chạy băng rỗng trước khi thả
  bóng → rơi ở 7/12 pha. Quy tắc "không dừng băng khi có bóng dưới s=30"
  là bắt buộc; bóng ở s≥30 không bao giờ rơi (gờ luôn đỡ).
- **SpawnBall đặt bóng thứ 6 trở đi ngoài vùng thu** (x>400, không bao giờ
  vào băng): chuỗi 10 bóng chạy 2 đợt × 5 bóng, sim mới mỗi đợt.

### File đổi (lát này)
- `src/data/bot1ModelASpecs.ts` — hằng khay (dốc 8°, X −110..−75, tab
  X=−55, sức chứa 1, ghi chú gạt/vòng); D01 (dốc + 2 tab + vách −Y tách);
  D02 (cửa treo); D03 (trụ (−91,−26), tấm 61×4×33, gạt 40° ghi chú);
  ghi chú K-A2 (4,16 m/s², số cũ 6,31 đã bỏ). Đã sửa lỗi khóa trùng do
  sửa tay (xóa dòng `trayBallCapacity: "2–3 bóng"` cũ).
- `src/three/bot1ModelABuilder.ts` — D01: hộp dốc (35,4×44×2 tại
  (−92,5, 0, 281,45), rotation.y +8°), 2 tab chặn (4×6×6 tại (−53, ±19,
  283)), vách −Y tách 2 đoạn, xóa bulge lối vòng. D02: nhóm gateS5 tại
  (−98, 0, 328), tấm (4,44,40), chốt (r=2, dài 48, trục Y), 2 trụ
  (4×4×48 tại (±22, Z 304)), cảm biến Z=334, servo S5 đỉnh vách +Y. D03:
  flapS4 tại (−91, −26, 303,5), tấm (61,4,33), trụ r=4 Z 280…320.
  Animation: `gateS5.rotation.y = degToRad(sim.s5Deg − 90)`; s4Deg ép 0
  cho bóng cam; nhánh cam đi thẳng như xanh.
- `src/three/bot1SimPhysics.ts` — ROLLBACK_A = 4160 (cũ 6310);
  FEED_SPEED_MM_S đã xóa; helper dốc (rampSurfaceZ, trayRestZ,
  TRAY_ROLL_A ≈ 819 mm/s²), loại trừ puli 34 mm + resolvePulleyContact();
  BELT→DROP áp tiếp xúc puli lúc rời; DROP áp tiếp xúc mỗi substep +
  sàn dốc với phản xạ theo pháp tuyến dốc; TRAY viết lại thành lăn
  trọng lực (tăng tốc trên dốc, dừng cứng ở cổng đóng / tab cuối, dừng
  0,5 s + đọc ở cổng); detector kẹt mở rộng cho bóng TRAY; thêm
  trayTargetX vào PhysBall. TRAY_CAPACITY = 1. Sửa thêm: sCleat cập nhật
  mỗi substep + dừng đúng gờ (xem trên).
- `scripts/verify-physics.ts` — viết lại: (a) rollback + (a2) 12 pha +
  (b) chuỗi kín 2 đợt × 5 bóng (đọc 10/10, đặt 5 R2 + 5 FIRE).
- `fabrication/lap-rap.md` — bước 3.4 (quy tắc dừng băng + 4,16 m/s² +
  rollback 4,0 mm), 4.1 (khay 1 bóng + dốc 8°), 4.2 (cửa treo D02),
  4.3 (gạt đậu D03, S4 đậu), kiểm tra cuối GĐ4.
- `docs/concepts_3_mau.md` (bản copy repo, §A) — A.1/A.2/A.3/A.4/A.6/A.7:
  dốc 8°, khay 1 bóng, S4 đậu, lối vòng bỏ, 4,16 m/s², K-A2 sửa "0 lăn
  ngược" → "0 rơi, rollback ≤30 mm". Bản master trong research_notes
  KHÔNG sửa.

### Số đo kiểm chứng sau sửa (`npx tsx scripts/verify-physics.ts`)
- **12 PASS / 0 FAIL.** (a) rollback tối đa 4,0 mm, 0 rơi, rollback thật
  > 0, 0 kẹt. (a2) rơi ở 7/12 pha lên băng. (b) đọc 10/10, đặt 5 R2 +
  5 FIRE, 0 kẹt, 0 rơi, 0 tuột, rollback tối đa 29,9 mm, thời gian sim
  43 s (đợt 1: 5/5, đợt 2: 5/5).
- `npx tsc --noEmit`: 0 lỗi. `npx vite build`: pass.
- `npx tsx scripts/measure-gripper.ts`: mở 44,0 / đóng 10,0 mm, ôm bóng
  0,88 = 39,9 mm — ĐẠT.

### Còn tắc / lưu ý cho lát sau
- N-P0-01 (cất/khuỷu + setArm chặn giới hạn) đã xong (xem dưới, "Lát 3/6 — N-P0-01"); N-P0-02 (cắm cờ ≤500 mm) đã xong (xem dưới, "Lát 4/6 — N-P0-02").
- Dốc 8° chưa hiệu chuẩn — chờ K-A2 (băng 45° bóng thật 20 bóng).
- Khoảng đọc TCS3200 ~8 mm (Z=334) chưa kiểm chứng — chờ K-A3.

---

## Lát 3/6 — N-P0-01 (tư thế cất + setArm chặn giới hạn) — XONG 02/12/2026

### Bài toán (vòng 2)
- Tư thế cất (125, 370) cần gập khuỷu 149,1° > giới hạn S2 0–135°; cất khả thi gần nhất (chặn khuỷu 135°) là 308,9 mm > 300. `setArm` không chặn giới hạn nên mô hình âm thầm vẽ tư thế servo không đạt được.
- Phát hiện thêm (vòng 2 bỏ sót — mức P0): vị trí gắp khay (−75, 320) nhánh LÊN cho a1 = 224,9° — tư thế gắp đã mô hình cũng không đạt được.
- Quy ước servo cũ của vòng 2 (servo = a1 + 105°) là SAI (đẩy cất tới 224°) — quy ước chưa từng được định nghĩa.

### Thiết kế (hướng (b): thiết kế lại tư thế cất + tay 2 nhánh)
- **Tay 2 nhánh:** tư thế gần (cất, gắp khay) dùng nhánh XUỐNG; tư thế làm việc xa (cờ/R2/R3/vùng lửa) giữ nhánh LÊN. Lật nhánh tại điểm thẳng (d = 299,99 mm về phía đích) — 2 nhánh chỉ chênh ~0,9° a1 tại đó (2,8° ở d = 299,9), không nhảy cóc. Quét 2 mm chứng minh: nhánh lên KHÔNG có điểm cất nào vừa 300 mm trong giới hạn (0 điểm); nhánh xuống có 6762 điểm. Tay 1 nhánh toàn bộ bị loại bằng tính toán (nhánh lên dải a1 281° — không servo nào làm được; nhánh xuống dải 184,9° — vượt 180° đúng 4,9° và khuỷu làm việc thấp sát sàn/núi, không kiểm chứng được khi chưa có V-29/CAD).
- **Cất mới: kẹp (−120, 420), nhánh xuống** — a1 113,8°, khuỷu 77,1°, S1 173,8°, S2 77,1°, 0 vi phạm; R01 = 281 mm (khung +140 / puli −141 sau lát 4), biên 14 mm. Cờ dọc sau khung: đáy Z 341..349, đầu Z 495.
- **Gắp khay nudge (−72, 322), nhánh xuống** — (−75, 320) cũ nhánh xuống cho S1 180,6° (vượt 0,6°); nudge cho a1 119,2°, khuỷu 118,0°, S1 179,2°, 0 vi phạm. Tâm bóng vẫn ở (−75, 300) — đích kẹp lệch tâm bóng 3 mm X / 2 mm Z, trong tầm bắt 35 mm.
- **Quy ước servo ĐỊNH NGHĨA (thay quy ước cũ): S1 = a1 + 60°** (còi lắp sao cho servo 60° ↔ tay trên nằm ngang hướng trước, a1 = 0°; servo 0° ↔ a1 = −60°, servo 180° ↔ a1 = +120°). **S2 = góc gập khuỷu** (truyền trực tiếp, 0° = tay thẳng). Dải cần (theo tư thế): S1 [10,2° (vùng lửa, (210,40)); 179,2° (gắp)] ⊂ [0°; 180°]; S2 [8,5°; 118,0°] ⊂ [0°; 135°]. Rủi ro dư P1-01: biên S1 mỏng (0,8° ở gắp, 10,2° ở vùng lửa) — còi phải lắp chính xác ±1°, đích gắp/vùng lửa không được trôi. (Số cũ 'vùng lửa 3,6° / cắm cờ 61,5°' là của đích cũ (230,40)/(344,5,209) — đã đính chính: vùng lửa 10,2°, cắm cờ 64,3°.)

### File đổi (lát 3/6)
- `src/three/bot1ModelABuilder.ts` — `solveArmIK(tx, tz, branch?)` (mặc định "up", trả branch + elbowPos); `SERVO_S1_OFFSET_DEG = 60`, `SERVO_S1_MIN/MAX_DEG = 0/180`, `SERVO_S2_MIN/MAX_DEG = 0/135`, `servoAnglesFor()`, `checkArmLimits()`, `armLimitViolations[]`; `setArm` CHẶN a1 vào [−60°; 120°] và khuỷu vào [0°; 135°], ghi vi phạm thay vì vẽ tư thế không đạt được; `STOW_TARGET = (−120, 420)`; `PICKUP_GRIP = (−72, 322)`; `straightPoint(tx, tz)` (d = 299,99); sim trận mang cờ qua điểm cao (120, 430) → điểm thẳng → đích cờ, nhánh xuống→lên; các chặng tay chia mang (gắp→thẳng xuống, thẳng→đặt lên) và về (đặt→thẳng lên, thẳng→cất xuống); `applyPose` dùng nhánh xuống cho cất, lên cho còn lại.
- `src/data/bot1ModelASpecs.ts` — `shoulderRangeDeg` (servo 0–180°, a1 ∈ [−60°; 120°], S1 = a1 + 60°; "0–120°" cũ là sai — đã bỏ); `elbowRangeDeg` (S2 = góc gập khuỷu); `axialStowMeasuredMm` 291 → 281 (sau lát 4); BOT1_POSES cất (−120, 420); R01_ROWS cất; S1 port (servo 0–180°).
- `scripts/verify-physics.ts` — `runWave` tay khởi đầu `solveArmIK(−72, 322, "down")`; `moveGripperTo(tx, tz, sec, branch)` (nội suy không gian khớp a1/a2 — lật nhánh cưỡi lerp này, kẹp vồng lên qua khung thay vì xuyên khung); kiểm mới: 0 vi phạm giới hạn servo ở mọi đích tay trong chuỗi.

### Số đo kiểm chứng (lát 3/6)
- 13 PASS / 0 FAIL (`npx tsx scripts/verify-physics.ts`): (a) rollback tối đa 4,0 mm; (a2) 7/12 pha rơi; (b) 10/10 đọc, 10/10 đặt (5 R2 + 5 FIRE), 0 kẹt, 0 rơi, 0 tuột, rollback ≤29,9 mm, 43 s; kiểm mới: 0 vi phạm servo — dải servo trong chuỗi (tính từ IK, không hard-code): S1 ∈ [21,3°; 179,2°] (đích đặt (210,60)), S2 ∈ [39,2°; 118,0°]; dải theo tư thế: S1 [10,2°; 179,2°], S2 [8,5°; 118,0°]. tsc 0 lỗi, vite build pass.

---

## Lát 4/6 — N-P0-02 (cắm cờ ≤500 mm cả danh nghĩa lẫn xấu nhất) — XONG 02/12/2026

### Bài toán (vòng 2)
- Cắm cờ 510,5 mm > 500 (datum xấu nhất thật: puli băng sau −144 → mép đế cờ tròn +366,5). Sàn cứng 506,5 mm (dù mép sau về đúng mặt khung −140 vẫn vượt 6,5 vì đế Ø44 chìa 22 mm quá tâm lỗ). Lỗ xa nhất theo CAD TiFa 214 mm → 520,0 mm.
- Robot đã chạm sát chân núi (khe hở = 0) nên không lái gần hơn được; tầm với tay không phải ràng buộc (lỗ cố định theo sân).

### Thiết kế (3 thay đổi, không chạm băng 45°/khay/tay)
1. **Đế cờ chữ D** — đĩa Ø44 vát phẳng 20 mm phía trước: mép trước chỉ còn cách tâm cột +2 mm (thay vì +22). Đế vẫn rộng Ø44 theo Y (ôm lỗ Ø45, định tâm bằng thành lỗ) và ngồi phẳng trên đáy lỗ (không nghiêng). Trọng tâm cờ lùi ~2 mm sau cột → biên lật trước ~4,1 mm / 1,3° (rủi ro dư P1-02 — nếu V-29 đo lỗ thật ≤204,5 mm thì dùng vát nông 12 mm cho biên lật lớn hơn).
2. **Cột cờ +8 mm trước tâm kẹp** — lòng bàn tay E03 (rộng 20 mm) và mép trước đế chữ D cùng dừng tại tâm kẹp +10 mm. Kẹp ôm cột ở ngón (ngón dài 40 mm, kẹp từ 2 bên Y), cổ tay vẫn giữ cột thẳng đứng. Cổ tay dừng 8 mm trước tâm lỗ: tư thế cắm cờ (336,5; 209).
3. **Puli đỉnh trượt 4,2 mm dọc băng về phía chân** — tâm (−130, 284) → (−127, 281), mép sau −144 → −141. Đường băng 45° KHÔNG đổi (chỉ ngắn 4,2 mm: dài băng 339,4 → 335,2); khe giá đỡ trục puli đỉnh còn 1 mm (tâm Z=281, mép trên A03 Z=280 — cải thiện từ 4 mm). Đai cần căng lại ~8,5 mm vòng (chỉnh bằng giá đỡ puli chân hoặc con lăn căng — P1, ghi ở lap-rap bước 3.3).

### Phát hiện khi đo bằng code (quan trọng — số tay tính sai)
- Đo bbox thật lần đầu (đế chữ D, chưa trượt puli): cắm cờ **498,5 mm**, không phải 490,5 — vì **mép trước cột cờ Ø10** (tâm lỗ +5) mới là phần chìa trước nhất, không phải đế (+2) hay lòng bàn tay (+2). Cột Ø10 là bắt buộc (kẹp E03 khép tối thiểu 10 mm — cột mỏng hơn không kẹp được).
- Lỗ xa nhất 214 mm khi đó cho **503 mm** (vượt 3 mm) — buộc phải trượt puli (thay đổi 3) mới về đúng 500,0 mm. Không trượt puli thì xấu nhất không đạt.

### Số đo bằng code (sau 3 thay đổi — `scripts/measure-r01.ts`, `scripts/generateDeliverables.ts`)
- Cắm cờ danh nghĩa (lỗ 204,5 mm): **490,5 mm** (X −141..+349,5), ĐẠT, biên 9,5 mm.
- Cắm cờ lỗ xa nhất (214 mm, đo bằng mô hình): **500,0 mm** (X −141..+359), đúng giới hạn, biên 0 — phụ thuộc V-29; lỗ thật ≤211 mm thì biên ≥3 mm.
- Cất: **281 mm** (biên 14 mm, tốt hơn 284 nhờ puli trượt); R2 **451 mm** (biên 49); R3 **481 mm** (biên 19); Khu Chữa Cháy **381 mm**; R1 411,1 mm (không đặt).
- Sim vật lý 13/13 PASS (dài băng mới 335,2; TRAY_BACK_X −127); sim trận 180 s: 140đ, 12/12 bóng, cờ đúng. tsc 0 lỗi, vite build pass.
- Va chạm: còn 1 cặp C02↔C03 chồng 0,4 mm (dưới ngưỡng 1 mm — P2, có từ trước, không phải mới).

### Phân xử R07 (N-P1-02) — đã sửa vào `fabrication/bang-R01-cong.md` §1.1
- R07 là sai số vị trí của CẢ CỤM SÂN, KHÔNG phải sai số cộng thêm vào khoảng cách robot → mục tiêu. Robot tự lái tới sát chân núi/rãnh nên hình học tương đối không đổi — **KHÔNG cộng 25 mm vào bất kỳ số R01 nào.** Cách tính cũ (cắm cờ 510,5 + 25 = 535,5; R3 484 + 25 = 509 VƯỢT) là **SAI, đã bỏ.** Số xấu nhất đúng của cắm cờ là 500,0 mm (lỗ xa nhất 214 mm), không phải 535,5. R3 ĐẠT, biên 19 mm (481 mm).

### File đổi (lát 4/6)
- `src/data/bot1ModelASpecs.ts` — C: `flagBaseFlatMm 20`, `flagBaseFrontOffsetMm 2`, `flagPoleOffsetMm 8`; `beltLengthMm 335,2`, `beltTop (−127, 281)`; F01 (đế chữ D + cột +8); BOT1_POSES flag (336,5; 209); R01_ROWS (cất 281, cờ 490,5, R2 451, R3 481, R1 411,1; datum −141); C03 (tâm puli, khoảng cách tâm ~302,0, căng lại đai); A03 (khe giá đỡ 1 mm); BELT_FIT_CONFLICT.
- `src/three/bot1ModelABuilder.ts` — đế chữ D (ExtrudeGeometry, cung r=22 cắt bởi dây X=+2); flagGroup +8 mm trước tâm kẹp (+ setExplode giữ offset); sim trận: đích cắm cờ (336,5; 209); STOW_TARGET comment; C03 comment (trượt puli).
- `src/three/bot1SimPhysics.ts` — `TRAY_BACK_X = C.beltTop.x` (−127).
- `scripts/verify-physics.ts` — trayFree dùng TRAY_BACK_X.
- `scripts/measure-r01.ts` (mới) — đo R01 5 tư thế + cắm cờ theo lỗ 195/204,5/214 + đo bằng mô hình ở lỗ xa nhất + giới hạn servo mọi tư thế.
- Deliverables tái xuất (`scripts/generateDeliverables.ts`): STL B1_C03 (bbox 231,4×280,0×262,5; X −141..90,4, Z 32,5..295,0), laser SVG/DXF, BOM, blueprint (335,2 / −127), R01_PORT_COLLISION_REPORT.md.
- Docs: `fabrication/bang-R01-cong.md` (§1 số mới + §1.1 phân xử R07 + bảng cổng S1 0–180°/S4 đỗ/S5 cửa treo trên); `fabrication/bom.md` + `fabrication/bom.csv` (C01/C03); `fabrication/lap-rap.md` (bước 3.3 puli + căng đai, bước 6.1 cờ chữ D); `fabrication/stl/stl-list.md` (C03 bbox mới); `docs/concepts_3_mau.md` (§A: góc S1, hàng cắm cờ, hàng R01, K-A6).

### Còn tắc / lưu ý cho lát sau
- N-P0-02 XONG (cả danh nghĩa lẫn xấu nhất ≤500, đo bằng code). Rủi ro dư: biên lật trước của đế chữ D mỏng (~1,3°) — P1-02; biên xấu nhất 0 mm — phụ thuộc V-29 (lỗ thật ≤211 mm thì biên ≥3 mm); đai cần căng lại ~8,5 mm vòng sau khi trượt puli (P1); giá đỡ trục puli đỉnh còn thiếu (khe 1 mm — CHỜ QUYẾT, không tự thiết kế).
- **Vùng lửa (P1, xong cùng lát 4/6):** điểm đặt (230, 40) cách vai 299,2 mm — biên tầm với chỉ 0,8 mm. Dời vào 20 mm → (210, 40): cách vai 289,8 mm, biên 10,2 mm (bằng R3); vẫn trong ô 600×600 (cách mép gần 70 mm); R01 vùng lửa 381 → 361 mm. Sửa ở PLACE_TARGETS.FIRE + BOT1_POSES.fireZone + verify-physics (210, 60) + measure-r01 + bang-R01-cong.md. Sim 13/13 PASS, sim trận 140đ.
- Dốc 8° chưa hiệu chuẩn — chờ K-A2. Khoảng đọc TCS3200 ~8 mm chưa kiểm chứng — chờ K-A3.

---

## Lát 5/6 — Đồng bộ hồ sơ chế tạo + sửa P1 (sau báo cáo hồ sơ, 02/12/2026)

### Agent hồ sơ chế tạo đã làm (báo cáo `vong2-bot1/ho-so-che-tao-lenh04.md`)
- Đối chiếu chéo spec ↔ bang-R01 ↔ BOM ↔ lap-rap ↔ stl-list ↔ deliverables: R01/R07/băng/khay/D03/cất/S1/F01/C03/A01 khớp sau sửa.
- Sửa trong `fabrication/`: laser D01/D02/D03.svg+dxf (D02 44×40, D03 61×33); bang-R01-cong.md (header va chạm + §1.2 trục puli + bảng cổng S1/S4/S5); bom.md §5 + bom.csv 7 dòng (A03/D01/D02/D03/E01/F01 + sửa lỗi CSV dòng C04); lap-rap.md (B02 Z=22, S1 0–180°, cất 281 mm, cảnh báo D01); stl-list.md (D02 23×57×57/100 tam giác, E03 X −130..−110/Z 380..426).
- Phát hiện mới (xem dưới): N-P1-05 (cột cờ xuyên E02), N-P1-04 nặng hơn (trục puli chạm 3 chi tiết), D01 laser thiếu rãnh S4, BOM app ≠ giấy, số cũ trong code/docs.

### Điều phối viên sửa tiếp (lát 5/6)
1. **S1 đính chính (số builder cũ sai):** cắm cờ **64,3°** (không phải 61,5°), vùng lửa **10,2°** (không phải 3,6°) — nguyên nhân: `measure-r01.ts` còn đích cờ cũ (344,5; 209) và `verify-physics.ts` hard-code chuỗi "S1 ∈ [3,6°; 179,2°]". Đã sửa: measure-r01 đích cờ (336,5; 209); verify-physics tính dải servo thật từ IK (chuỗi: S1 [21,3°; 179,2°], S2 [39,2°; 118,0°]); concepts §A + BUILD_NOTES + bang-R01-cong.md §2 đồng bộ (tư thế: S1 [10,2°; 179,2°]).
2. **N-P1-05 — cột cờ xuyên E02 (mới, CHƯA SỬA hình học):** trục cột (X=−112, Z 345..495) cách hộp E02 0,00 mm → xuyên **5,0 mm** (OBB 12,9 mm ở 0%, 3,0 mm ở 25%). Lệnh 04 dời cột +8 mm đã dời cột VÀO TRONG E02 ở cất. **Đã sửa allowlist:** bỏ ["E02","F01"] khỏi allowlist (comment cũ "không xuyên thật" là SAI, đã bỏ) + ghi N-P1-05 vào bang-R01-cong.md §1.3. Chờ Lệnh 05 quyết: dời điểm kẹp cờ khỏi cổ tay 10–15 mm hoặc khoét lõm đầu E02.
3. **N-P1-04 — trục puli đỉnh (nặng hơn, CHỜ QUYẾT):** trục Ø10×280 chạm A02 3 mm + A04 3 mm + C04 4,6 mm OBB ở 0% (cùng gốc: chưa có giá đỡ/khe hở). **Đã sửa allowlist:** bỏ ["C03","C04"] khỏi allowlist (chỉ có trục xuyên góc C04, không phải tiếp xúc dự kiến). Suite nay báo đúng: 0% FAIL 6 cặp (A02↔C03 3, A04↔C03 3, C02↔C03 0,4, C02↔C05 0,2, C03↔C04 4,6, E02↔F01 12,9); 25% FAIL 3 cặp (C02↔C03 0,4, C03↔C04 4,6, E02↔F01 3,0); 50% FAIL 2 cặp; 75% PASS 2 cặp (0,4 + 0,9). Số cũ "0 cặp > 1 mm ở cả 4 mức" là SAI, đã bỏ (bang-R01-cong.md §1.2 đính chính).
4. **N-P1-03 — BOM app ≠ giấy (ĐÃ SỬA):** app 3.958M (KIT 2.999M) vs giấy 1.269–1.348M. Đã sửa `PRICED_BOM`: KIT thành dòng tham khảo (giá null, không cộng tổng) + thêm TT lẻ 4 chiếc (giá null, hỏi ThingEdu); MG996R khoảng [90k,105k]×2, TCS3200 khoảng [130k,179k] (thêm `priceRangeVnd` + `computeBomPricedRangeVnd()`); FAST-M3 56 → **84 ốc** (20+14+38+4+8); MAT-FORMEX 2 → **1 tấm**; BALL-40 12 → **3 quả**; F01 spec đế chữ D. Tổng app nay **1.269.000–1.348.000 ₫** (khớp BOM giấy; BOM CSV + blueprint + R01 report §0 đã tái xuất).
5. **D01 laser (ĐÃ SỬA):** thêm `LaserPlateSpec.subPlates` + generator SVG/DXF vẽ mảnh phụ; D01 nay: tấm chính vách +Y 96×45 (qty 1) + sub-plates [vách −Y sau 14×45, vách −Y trước 21×45, dốc 8° 35,4×44 (Formex 2 mm), tai chặn 4×6 ×2]. Tái xuất D01.svg/.dxf (đã copy sang `fabrication/laser/`).
6. **Số cũ trong code (ĐÃ SỬA):** 339,4 mm (BELT_FIT_CONFLICT.options, C01 dims, CHAIN_7_STEPS) → 335,2; `diagonalMinBboxMm` 254,6 → **252,5** ((237+120)/√2); generateDeliverables §0 "cất 291 mm" → **281 mm**; PORT_BUDGET S4 "Xoay ~45°" → **ĐỖ**, S5 cửa treo trên; ASSEMBLY_STEPS bước 6 "không dừng băng dưới s=30" + căng đai. Concepts §A: băng 335,2/237 mm, cao cất ≤495, đầu cờ Z 495, S1 64,3°/10,2°, R3 481 mm biên 19 mm, R-A6 481/19 mm, thu gọn 281 mm biên 14 mm.

### Còn tắc / lưu ý cho lát sau (Lệnh 05)
- N-P1-05 (E02↔F01 5,0 mm) + N-P1-04 (trục puli chạm 3 chi tiết) — cần QUYẾT thiết kế, không tự sửa.
- G01 mất góc đỡ (X −82..−40, Y −114..−97; cọc (−45,−109) lơ lửng) — chờ V-1.
- Formex 10 mm chưa có bằng chứng chịu tải (N-P2-04); puli Ø28 gate V-3 (đai có uốn được không).
- Cắt được ngay: chỉ còn **D03**. Cấm cắt/in loạt tới khi đủ 6 điều kiện §7 Lệnh 03 — hiện thiếu cả 6 (nặng nhất điều kiện (2): 0 cặp xuyên kể cả bỏ allowlist — chưa đạt).
- Dốc 8° chưa hiệu chuẩn — chờ K-A2. Khoảng đọc TCS3200 ~8 mm chưa kiểm chứng — chờ K-A3.

---

## Lát 6/6 — Sửa P0 mới N-P0-05 (đường mang bóng) + đồng bộ số cũ (sau kiểm chứng Lệnh 04, 02/12/2026)

### Kiểm chứng độc lập Lệnh 04 (báo cáo `vong2-bot1/kiem-chung-lenh04.md`) — CHƯA ĐẠT 1 P0 / 7 P1 / 9 P2, điểm thật 20đ/140đ
- **4 P0 Lệnh 03 đều SỬA XONG** (kiểm chứng tính/chạy lại khớp từng số: cất 281 mm nhánh xuống 0 vi phạm; cờ 490,5/500,0 mm; A01 3 mảnh, A01↔H01 biến mất; khay dốc 8° đưa bóng tới cổng + vị trí gắp, FEED_SPEED đã xóa, lăn ngược 4,16 m/s²; verify-physics chạy lại 13/13).
- **P0 MỚI N-P0-05 — đường mang bóng như vẽ không chạy được:** animation trận (`simulateMatch`, đường thẳng Descartes qua điểm thẳng) kẹp `setArm` **96 lần/180 s** (82 S1 + 14 S2; 23 lần/lượt bóng × 4 + 4 lần pha cờ); đoạn gắp→điểm thẳng đi qua cách vai chỉ 41–94 mm → khuỷu tới **144–166°** (>135°); a1 quét qua ±180° (S1 cần ~242°); riêng điểm thẳng vùng lửa đã ngoài giới hạn (S1 −3,4°). Sim vật lý (`moveGripperTo` nội suy khớp thẳng) gập khuỷu tới **~179,8°**, kẹp qua cách trục vai 20 mm, bóng quét xuyên hộp servo vai S1 (E04). Script chỉ kiểm đích nên 13 PASS không thấy — đúng kiểu lỗi N-P0-04 vòng trước (PASS dựa trên chuyển động không chạy được). Điểm thật chỉ còn cờ 20đ (đường mang cờ chiều đi khả thi); 120đ bóng = 0đ.
- **Đính chính hồ sơ lát 4/6:** ghi chú "sim trận 140đ" ở lát 4/6 là CHƯA ĐÚNG lúc đó (điểm trận tính trên đường mang chưa chạy được — kiểm chứng Lệnh 04 chứng minh). Số 140đ chỉ đúng SAU khi sửa N-P0-05 (lát 6/6).
- **Các mục verifier báo mà lát 5/6 đã sửa trước (báo cáo verifier viết song song, đã cũ):** N-P1-03 BOM app (đã sửa 1.269–1.348M); allowlist [E02,F01] + [C03,C04] (đã bỏ); concepts 61,5°/3,6° (đã sửa 64,3°/10,2°); R01 report 291 mm/3.958M (đã tái xuất). Verifier cũng phát hiện: `measure-r01.ts` còn đích cờ cũ (đã sửa ở lát 5/6); BUILD_NOTES lát 4 ghi "còn 1 cặp C02↔C03 0,4 mm" là SAI (bỏ sót A02/A04↔C03 3,0 mm — đã đính chính ở lát 5/6 §3).

### Thiết kế đường mang mới — vòng cung cao d=299,99 mm (không đổi phần cứng)
- Tính bằng Python trước khi code: ra hướng tâm từ điểm gắp (nhánh xuống) → đỉnh cung P1 (−64,3; 561,9), θ=119,2° → quét cung d=299,99 (nhánh xuống, khuỷu ≈0,9°) → lật nhánh TẠI điểm lật (chênh a1 ~0,9°) → hạ vào đích (nhánh lên); đường về ngược lại. Góc lật = hướng tới đích, không dưới −59,0° (vùng lửa θ=−63,8° cho S1 −3,4°/−4,2° ở cả 2 nhánh — lật sớm ở −59,0° rồi hạ chéo vào đích: S1 lật 0,6°/1,4°, hạ [0,8°; 10,2°]).
- Kiểm Python từng đoạn (đi + về, R2/R3/vùng lửa/cờ): gắp→P1 S1 [153,4°; 179,2°] khuỷu ≤118,0°; cất→P1 S1 [163,6°; 178,8°] khuỷu ≤77,1°; cung R2 S1 [23,8°; 178,8°], R3 [28,8°; 178,8°], lửa [3,8°; 178,8°], cờ [43,8°; 178,8°] — khuỷu 0,9°; hạ R2 [20,9°; 38,7°], R3 [29,3°; 42,8°], lửa [0,8°; 10,2°], cờ [40,8°; 64,3°] — **0 vi phạm toàn bộ** (chỉ 1 điểm biên do làm tròn S1=−0,0° ở lật vùng lửa θ=−59,6° → dùng −59,0°).

### File đổi (lát 6/6)
- `src/three/bot1ModelABuilder.ts` — mới: `carryPath(from, to, dir)` (đường mang: "out" xuống→cung→lật→lên, "back" ngược lại; góc lật theo đích đặt) + `pathPos(pts, u)` (nội suy theo độ dài cung) + `ARC_TOP` (TÍNH từ `arcPoint(119,2°)` — KHÔNG hard-code tọa độ làm tròn: (−64,4; 561,9) làm tròn cho d=300,04 mm > tầm với, IK báo không tới — lỗi này do verify-physics phát hiện ở lần chạy đầu, đã sửa) + `arcFlipThetaDeg`/`arcPoint`; `simulateMatch`: pha cắm cờ (đi 10–24 s + về 28–30 s) và pha mang bóng (đi s∈[8,2; 9] + về s∈[9,2; 10]) đều dùng `carryPath`/`pathPos` thay cho đường thẳng qua điểm thẳng/điểm cao (120, 430) cũ; `straightPoint` còn lại không dùng (giữ, tsc không báo). Sửa comment STOW_TARGET "đế cờ sau −142" → **−134** (verifier: đế chữ D X −134..−110, mép sau quyết định vẫn là puli −141). **N-P2-09:** trụ cửa D02 Y ±22 → **±24** (mặt trong ±22, khe 2 mm với bóng Ø40; trụ cũ chạm khít bóng).
- `scripts/verify-physics.ts` — mới: `moveAlongPath(pts, sec)` thay `moveGripperTo` (nội suy khớp thẳng cũ): mỗi đoạn chia bước ≤10 mm, tính IK tại mỗi bước + ghi mọi vi phạm giới hạn DỌC ĐƯỜNG (không chỉ đích); mang xanh R2 (300, 120), cam Khu Chữa Cháy **(210, 40)** — N-P2-08: spec "đặt" sát sàn (kẹp Z=40, tâm bóng 20 = chạm sàn), không thả rơi 20 mm như (210, 60) cũ; về khay qua `carryPath(..., "back")`; bỏ lệnh `moveGripperTo(−72, 322)` đầu lượt (kẹp đã ở vị trí gắp — no-op).
- `scripts/sweep-match-viol.ts` (mới) — quét vi phạm giới hạn servo dọc trận 180 s (bước 0,05 s, 3601 mẫu): đếm S1 ngoài [0°; 180°] + S2 > 135°, ghi S1 toàn trận + khuỷu tối đa + điểm cuối trận.
- `server.ts` — sửa số cũ (N-P2-05): băng 339,4 → **335,2** (= 237/sin45°, puli trượt 4,2 mm), vuông nhỏ nhất 254,6 → **252,5**, khay 2–3 bóng → **1 bóng**, lăn ngược 6,31 → **4,16** (số cũ g·sin40° không nguồn gốc — đã bỏ), S1 0–120° (cắm cờ ~100–110°, R3 ~70–90°) → **S1 = a1+60° ∈ [0°; 180°]** (cắm cờ 64,3°, R3 42,8°, vùng lửa 10,2°, gắp 179,2°), S4 "xoay ~45°" → **ĐỖ**, S5 cửa treo, thêm đường mang vòng cung cao + R01 mới (cất 281, cờ 490,5, R2/R3 451/481).
- `src/data/bot1ModelASpecs.ts` — CHAIN_7_STEPS bước 4 (S4 xoay ~45° → **ĐỖ**, phân loại bằng tay gắp); ASSEMBLY_STEPS bước 8 (S4 xoay ~45° → **ĐỖ**, khay 1 bóng dốc 8°); D03 shape/dims/source/measureNote (xoay ~40°/lối A-B → **S4 ĐỖ, không xoay**).
- `src/components/EngineeringDrawer.tsx` — "Khu Chữa Cháy biên chỉ 0,8 mm" → **"biên tầm với 10,2 mm"**; "Băng 339,4 mm" → **335,2 mm**.
- `src/three/bot1SimPhysics.ts` — comment `BELT_LEN // 339,4` → **335,2**; `src/three/bot1ModelABuilder.ts` — 3 comment 339,4 → 335,2 (đỉnh băng (−127, 281); khoảng vòng gờ 335,2−270=65,2 mm; C04 dài 247,3 thay vì 335,2).
- `fabrication/stl/stl-list.md` — D02 bbox sửa **23,0 × 59,0 × 57,0 (Y −26..33)** (số cũ 23,0 × 57,0 × 57,0 / Y −24..33 sai — đo lại từ STL tái xuất: Y −26 là trụ −Y dời ra ±24).
- `docs/concepts_3_mau.md` (§A, bản copy repo — master không sửa): A.2 khâu 6 (đường mang vòng cung cao); A.3 thêm đoạn "Đường mang (Lệnh 04 N-P0-05)" + quét trận 0 vi phạm; A.6 thêm R-A7 (biên S1 mỏng 0,4° tại lật vùng lửa). A.5 (điểm thật) CHƯA sửa — chờ kiểm chứng độc lập lần 2 xác nhận 140đ.
- Deliverables tái xuất (`scripts/generateDeliverables.ts`): STL B1_D02 (100 tam giác, bbox 23,0×59,0×57,0, Y −26..33 — trụ dời); R01_PORT_COLLISION_REPORT.md (sim 180 s: 140đ, 12/12 bóng, cờ đã cắm); va chạm 0% vẫn FAIL 6 cặp (A02↔C03 3, A04↔C03 3, C02↔C03 0,4, C02↔C05 0,2, C03↔C04 4,6, E02↔F01 12,9 — chưa sửa, chờ Lệnh 05).

### Kiểm chứng sau sửa (đội tự chạy — CHỜ kiểm chứng độc lập lần 2)
- `npx tsc --noEmit`: **0 lỗi**; `npx vite build`: PASS (1,11 s; còn cảnh báo chunk-size 976 kB — N-P2-06).
- `scripts/sweep-match-viol.ts`: **0 vi phạm / 180 s** (từ 96), S1 toàn trận **[3,1°; 179,2°]**, khuỷu tối đa **118,0°** (t=38,00 s, điểm gắp), điểm cuối trận **140đ, 12/12 bóng, cờ đã cắm**.
- `scripts/verify-physics.ts`: **13 PASS / 0 FAIL** (lần chạy đầu 12/13 — FAIL do ARC_TOP hard-code làm tròn d=300,04 > tầm với; đã sửa thành tính từ arcPoint, chạy lại 13/13). (a) rollback 4,0 mm, 0 rơi, 0 kẹt; (a2) rơi 7/12 pha; (b) đọc 10/10, đặt 5 R2 + 5 FIRE, 0 kẹt/rơi/tuột, rollback 29,9 mm, 37 s; servo dọc đường S1 **[0,4°; 179,2°]**, S2 **[0,9°; 118,0°]** — 0 vi phạm.
- `scripts/measure-r01.ts`: cất 281 / cờ 490,5 / R2 451 / R3 481 / lửa 361; lỗ xa nhất 214 mm → **500,0** (mô hình); servo mọi tư thế 0 vi phạm (cất 173,8/77,1; gắp 179,2/118,0; cờ 64,3/51,6; R2 38,7/39,2; R3 42,8/30,0; lửa 10,2/30,0). `measure-gripper.ts`: mở 44,0 / khép 10,0 / ôm 39,9 mm.

### Còn tắc / lưu ý cho Lệnh 05 (sau lát 6/6)
- **Điểm thật đội báo: 140đ/140đ** (cờ 20 + R2 40 + R3 60 + cam 20) — CHỜ kiểm chứng độc lập lần 2 (agent đã giao, báo cáo `vong2-bot1/kiem-chung-lenh04-lan2.md`) xác nhận rồi mới chốt vào concepts §A.5.
- **N-P1-01 nặng hơn:** biên S1 mỏng nhất giờ là **0,4° tại điểm lật vùng lửa** (không phải 0,8° ở gắp) — còi S1 phải lắp chính xác ±1°, điểm lật không được trôi (giữ đúng d=299,99 mm).
- N-P1-05 (E02↔F01 5,0 mm) + N-P1-04 (trục puli chạm A02/A04/C04) + N-P1-02 (cờ xấu nhất biên 0 mm + đế lật 1,3° + khoảng lỗ 195–214 mm đang bị tranh chấp với Bot 3 — đối chiếu trước khi chốt) + N-P1-06 (puli Ø28 + căng đai 8,4 mm) + N-P1-07 (mâu thuẫn quy tắc dừng băng: dừng khi khay đầy vs không dừng khi có bóng s<30) — cần QUYẾT/đo thật, không tự sửa.
- Va chạm 0% còn 6 cặp (trên) — điều kiện (2) vào vòng thẩm định lại chưa đạt. Cắt được ngay: chỉ còn **D03**. Cấm cắt/in loạt tới khi đủ 6 điều kiện §7 Lệnh 03.
- Gate đo thật chưa đo: V-29 (chặn, kèm đối chiếu khoảng lỗ với Bot 3), V-3, V-9, V-1, M-m; thử K-A2/K-A3/K-A5/T7/T2.

---

## Bổ sung lát 6/6 — Sửa P1 mới N-P1-08 + P2 mới N-P2-10 (sau kiểm chứng lần 2, 02/12/2026)

### Kiểm chứng độc lập lần 2 (báo cáo `vong2-bot1/kiem-chung-lenh04-lan2.md`) — N-P0-05 ĐÃ SỬA (danh nghĩa), điểm thật 140đ/140đ
- Chạy lại khớp đội báo từng số: tsc 0 lỗi; sweep 180 s = 0 vi phạm, 140đ, 12/12 bóng, cờ đã cắm; verify-physics 13/13; measure-r01 khớp (cất 281 / cờ 490,5 / R2 451 / R3 481 / lửa 361; lỗ xa nhất 500,0); ARC_TOP tính từ `arcPoint` cho d=299,9900 mm (hard-code cũ 300,04 đã sửa thật); `simulateMatch` trả góc IK thô nên sweep không bị kẹp giấu.
- **P1 MỚI N-P1-08 (Mặt 7) — biên S1 đường về vùng lửa chỉ 0,017°:** đội báo S1 thấp nhất 0,4° (verify-physics, mẫu mỗi 10 mm) / 3,1° (sweep, mẫu mỗi 0,05 s) — cả hai đều **đo thiếu** vì lấy mẫu thưa. Quét mịn (code repo + Python độc lập, mỗi 0,05 mm, khớp tới 0,0001°) cho min thật **0,0171°** tại dây cung lật về (−59°→−54°, nhánh xuống), cách điểm lật 3,4 mm — dây cung cắt vào trong cung tròn nên S1 tụt dưới cả hai đầu mút (điểm lật 0,56°/1,44°). Độ nhạy ~4,3°/mm: dài tay L1 hoặc L2 +0,5 mm → S1 **−2,1° (vi phạm)**. Là P1 (danh nghĩa 0 vi phạm; khi vượt cữ, kẹp lệch ~11 mm trong đoạn dip rồi về lại đường vẽ, bóng vẫn tới đích). Đích/vai ±2 mm không đổi S1min (điểm lật do kẹp −59° quyết định).
- **P2 MỚI N-P2-10 (đồng bộ, 4 chỗ):** specs:423 (E01 dims) còn "S1 0–120° (cắm cờ ~100–110°, R3 ~70–90°)"; specs:112 `shoulderRangeDeg` ghi sai dải S1 [2,2°; 179,9°] (thật [0,02°; 179,2°] — khai khống biên 2,2°); R01 report dòng 6 còn sim cũ "11 PASS / rollback 4,4 mm"; comment builder + lap-rap 4.2 còn "trụ D02 Y=±22".
- **Đính chính BUILD_NOTES lát 6/6:** ghi "chỉ 1 điểm biên do làm tròn S1=−0,0° ở lật vùng lửa θ=−59,6° → dùng −59,0°" — đội đã biết góc lật nhạy, nhưng chọn −59,0° chỉ sửa được điểm lật (0,56°), không sửa được dip giữa dây cung (0,017°).

### Sửa N-P1-08 — nâng kẹp lật −59,0° → −52,0° (không đổi phần cứng, không đổi đích, không đổi R01)
- Tính lại bằng Python trước khi code (khớp kiểm chứng lần 2): kẹp −55° → BACK FIRE 4,02° danh nghĩa / 1,88° khi L1+0,5 mm; kẹp **−52° → 7,02° / 4,88°** (chịu được sai số dài tay tới ~1,6 mm) — chọn **−52°** (an toàn hơn; chỉ thu hẹp bước cung thì không đủ: kẹp −58° + bước 2,5° vẫn vi phạm khi L1+0,5 mm).
- Sửa `arcFlipThetaDeg`: `Math.max(th, -59.0)` → `Math.max(th, -52.0)` + comment giải thích cơ chế dip; comment đoạn đường cung cập nhật (S1 lật 7,6°/8,4°, hạ [8,4°; 10,2°]; S1 trong [7,0°; 179,2°]).
- **Sửa phương pháp quét (theo yêu cầu kiểm chứng lần 2 §7.3):** `scripts/sweep-match-viol.ts` bổ sung quét mịn trực tiếp trên đường `carryPath` mỗi 0,05 mm (8 đường: OUT/BACK × R2/R3/FIRE/FLAG + đoạn cất→gắp) — không chỉ lấy mẫu thời gian.

### Sửa N-P2-10 (4 chỗ)
- `src/data/bot1ModelASpecs.ts:112` `shoulderRangeDeg`: dải cần → **a1 ∈ [−53,0°; 119,2°] → servo [7,0°; 179,2°]** (biên mỏng nhất 7,0° ở dây cung lật về vùng lửa, kẹp −52°; số cũ [2,2°; 179,9°] SAI — đã bỏ).
- `src/data/bot1ModelASpecs.ts:423` (E01 dims): "S1 0–120° (cắm cờ ~100–110°, R3 ~70–90°)" → **"S1 = a1+60° ∈ [0°; 180°] (cắm cờ 64,3°, R3 42,8°, vùng lửa 10,2°, gắp 179,2°)"**.
- `scripts/generateDeliverables.ts:114` (nguồn sinh R01 report): "11 PASS/0 FAIL — rollback 4,4 mm, đọc 1/1, đặt R2" → **"13 PASS/0 FAIL — rollback 29,9 mm trong chuỗi (4,0 mm khi dừng băng), đọc 10/10, đặt 5 R2 + 5 Khu Chữa Cháy, 0 vi phạm servo dọc đường (S1 [7,0°; 179,2°] sau kẹp −52° — N-P1-08)"**; tái xuất R01 report (dòng 6 đã đúng).
- Comment builder dòng 78 (dải S1 [2,2°; 179,9°] → **[7,0°; 179,2°]**) + comment D02 (trụ Y=±22 → **±24**, mặt trong ±22) + lap-rap 4.2 (trụ Y=±22 → **±24**).
- Grep lại toàn repo (src/server.ts/scripts/fabrication/docs/concepts): **0 chỗ sót** số cũ 339,4/6,31/S1 0–120°/S4 xoay ~45°/trụ D02 ±22/[2,2°; 179,9°] (trừ ghi chú lịch sử "số cũ … đã bỏ" và hồ sơ lệnh cũ).

### Kiểm chứng sau sửa N-P1-08 (đội tự chạy)
- `npx tsc --noEmit`: **0 lỗi**; `npx vite build`: PASS (1,22 s; còn cảnh báo chunk-size — N-P2-06).
- `scripts/sweep-match-viol.ts` (đã có quét mịn): sweep thời gian **0 vi phạm**, S1 [10,2°; 179,2°], khuỷu tối đa 118,0°, 140đ, 12/12 bóng, cờ đã cắm; quét mịn: OUT R2 20,89° / BACK R2 19,47° / OUT R3 28,22° / BACK R3 27,85° / **OUT FIRE 8,22° / BACK FIRE 7,02°** / OUT FLAG 40,76° / BACK FLAG 39,34° / cất→gắp 172,02° — **S1min toàn bộ 7,017°, vi phạm=0** (khớp kiểm chứng lần 2: BACK FIRE 7,02°).
- `scripts/verify-physics.ts`: **13 PASS / 0 FAIL** (S1 dọc đường [7,4°; 179,2°] theo mẫu 10 mm — min thật 7,017° theo quét mịn; S2 [0,9°; 118,0°]); `measure-r01.ts`: cất 281 / cờ 490,5 / R2 451 / R3 481 / lửa 361, lỗ xa nhất 500,0, servo mọi tư thế 0 vi phạm.
- **Điểm thật đội báo (sau N-P1-08): 140đ/140đ VỮNG** (kiểm chứng lần 2 công nhận 140đ danh nghĩa + yêu cầu sửa kẹp lật lên −55° rồi mới coi 140đ là vững — đã sửa lên −52°, biên 7,0°).
- N-P1-08 + N-P2-10 đã sửa ở vòng này nên KHÔNG cần kiểm chứng lần 3 riêng — các số sau sửa khớp kiểm chứng lần 2 (phương án sửa do chính kiểm chứng lần 2 tính + đội tính lại bằng Python khớp từng số) và được quét mịn bằng code repo xác nhận. Ghi chú cho Mi na: nếu hội đồng yêu cầu kiểm chứng lần 3 thì quét mịn + verify-physics + sweep ở trên là đủ để chạy lại trong 1 phút.
