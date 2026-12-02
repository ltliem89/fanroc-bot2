# LỆNH CẢI TIẾN 04 — Đội Bot 1 / Mẫu A: sửa 4 P0 còn lại sau Lệnh 03 + phân xử R07

- **Bot:** Bot 1 / Mẫu A (băng nghiêng + tay 2 bậc, KHÔNG leo, KHÔNG súng) — repo `ltliem89/fanroc-bot2`, app "ThingBot 01", TK `ltliem89@gmail.com`.
- **Ngày:** 02/12/2026. **Căn cứ:** báo cáo kiểm chứng độc lập Lệnh 03 `research_notes/fanroc-robot-design/vong2-bot1/kiem-chung-lenh03.md` — verdict **CHƯA ĐẠT 4 P0 / 6 P1 / 7 P2**, điểm thật **0đ/140đ**, trần sau sửa 140đ.
- **Quyết định của ông chủ (đã chốt, không hỏi lại):** làm theo hướng **TỐI ƯU VÀ HIỆN THỰC ĐƯỢC** — chọn phương án tối ưu + hiện thực được, không hỏi lại; sửa cái gì đo được, giữ cái gì chưa đo ở dạng tham số, không bịa số.
- **Phạm vi:** sửa trên code local `~/workspace/fanroc-botclb/` (đã đúng Mẫu A, build pass). **KHÔNG push git** — Mi na kiểm chứng rồi đẩy lên `fanroc-bot2` (ông chủ đẩy). Lệnh 04 xây tiếp trên Lệnh 03, không sửa Lệnh 03.
- **Bản đồ repo (chỉnh 02/12, ông chủ dặn):** Bot 1 / Mẫu A = repo `ltliem89/fanroc-bot2` (KHÔNG phải `fanroc-botclb` như nhiệm vụ ban đầu ghi); thư mục local đội vẫn là `~/workspace/fanroc-botclb`. Mọi file docs đội viết/cập nhật đã sửa `fanroc-botclb` → `fanroc-bot2`.

## §1. NHIỆM VỤ LỆNH 04 (4 P0 + phân xử R07 + các mục còn lại)

| # | Mã | Nội dung |
|---|---|---|
| 1 | N-P0-01 | Tư thế cất cần gập khuỷu 149,1° > giới hạn S2 0–135°; cất khả thi gần nhất (chặn khuỷu 135°) là 308,9 mm > 300. Đồng thời sửa `setArm` CHẶN giới hạn (không cho vẽ tư thế không đạt được). |
| 2 | N-P0-02 | Cắm cờ 510,5 mm > 500 (sàn cứng 506,5; lỗ xa nhất theo TiFa → 520,0). Phải về ≤500 mm cả danh nghĩa lẫn xấu nhất, kiểm bằng code. |
| 3 | N-P0-03 | Tấm đáy A01: bản vẽ laser ≠ mô hình (bản vẽ 1 tấm đặc 280×280; mô hình 3 mảnh với giếng hở X 40..140). Bánh + mô-tơ TT xuyên tấm đáy (OBB 21,0 mm, allowlist giấu nên vòng 2 ghi A01 "ĐẠT"); nhánh về băng bị tấm theo bản vẽ chặn tại X≈43..55. |
| 4 | N-P0-04 | Khâu băng→khay đứt: bóng rời băng chồng puli đỉnh 14,0 mm (sửa đúng hình học vẫn 6,1 mm), cấn sàn khay 1,9 mm, dừng cách cổng đọc ~19 mm KHÔNG có cơ chế đẩy (bóng dừng X≈−117, cổng đọc −98, vị trí gắp −75). Sim KHÔNG được dùng `FEED_SPEED_MM_S = 60` bịa. |
| 5 | N-P1-02 | Phân xử R07: R3 484+25=509 KHÔNG phải vi phạm (R07 là sai số vị trí cả cụm sân; robot tự lái tới gần rãnh nên hình học tương đối không đổi) — R3 ĐẠT, biên 16 mm. Cờ xấu nhất 520,0 (không phải 535,5). Sửa `fabrication/bang-R01-cong.md` theo phân xử này. |
| 6 | Các mục còn lại | Giá đỡ trục puli đỉnh (thiếu 4 mm); hiệu chuẩn lăn ngược — thống nhất MỘT số cho spec + sim + lap-rap (6,31 ↔ 6,93 ↔ 4,16); vùng lửa biên 0,83 mm; cột cờ xuyên đầu tay E02 5,0 mm ở cất (allowlist ghi sai "không xuyên thật"); BOM app ≠ BOM giấy (code tính KIT 2.999M = 3.958M); puli Ø28 chưa chứng minh đai uốn được (V-3 chặn — ghi rõ gate, không bịa). |
| 7 | Gate đo thật | V-29 (lỗ cờ núi thật — chặn mọi số cắm cờ), V-3, V-9 (stall servo + giới hạn S2 0–135° có đúng không), V-1, M-m; thử K-A2 (băng 45° bóng thật 20 bóng), K-A3, K-A5, T7, T2. Cấm cắt laser/in 3D loạt tới khi đủ 6 điều kiện (§7 Lệnh 03) — danh sách "cắt được ngay" chỉ còn D03. |

## §2. CÁCH SỬA (quyết định thiết kế — chi tiết xem `docs/BUILD_NOTES_BOT1_LENH04.md`)

### 2.1. N-P0-01 — Cất nhánh xuống + quy ước servo (lát 3/6)
- Quét IK 2 nhánh (lưới 2 mm): nhánh lên **0 điểm** cất vừa 300 mm trong giới hạn — bắt buộc dùng nhánh xuống. Cất mới **(−120, 420) nhánh xuống**: a1 113,8°, khuỷu 77,1°, S1 173,8°, S2 77,1°, 0 vi phạm; R01 cất **281 mm** (biên 14 mm so với ≤295).
- Phát hiện thêm: điểm gắp cũ (−75, 320) nhánh lên cho a1 **224,9°** (verifier vòng 2 bỏ sót) — nudge sang **(−72, 322) nhánh xuống**: S1 179,2°, khuỷu 118,0° (gắp cũ nhánh xuống cho S1 180,6° — vượt 0,6°).
- **Quy ước servo ĐỊNH NGHĨA** (thay quy ước suy đoán servo = a1 + 105° — sai, đẩy cất tới 224°): **S1 = a1 + 60°** (còi lắp sao cho servo 60° ↔ tay vai nằm ngang hướng +X); **S2 = độ gập khuỷu** (truyền trực tiếp, 0° = tay thẳng). Dải cần S1 [7,0°; 179,2°], S2 [0,9°; 118,0°] (sau kẹp lật −52° — xem §2.5).
- `setArm` nay **CHẶN** a1 ∈ [−60°; 120°] + khuỷu ∈ [0°; 135°], ghi vi phạm vào `armLimitViolations` thay vì vẽ tư thế không đạt được.
- Hai nhánh: cất/gắp dùng nhánh xuống; đặt/cắm dùng nhánh lên; lật nhánh tại điểm gần duỗi hết tay (d=299,99 mm, chênh a1 ~0,9°).

### 2.2. N-P0-02 — Cắm cờ 490,5 / 500,0 mm (lát 4/6)
- 3 thay đổi, giữ nguyên băng 45° (dời puli đỉnh 4 mm sẽ đổi góc băng ~3° và phá hình học khay): **(1)** đế cờ chữ D — đĩa Ø44 cắt vát sâu 20 mm mặt trước (dây X=+2, còn X [−22; +2], Y ±21,9 mm — vẫn ôm lỗ Ø45); **(2)** cột cờ +8 mm trước tâm kẹp (lòng bàn tay E03 và mép đế đều dừng ở cổ tay +10 mm); **(3)** puli đỉnh trượt 4,2 mm dọc băng về phía chân (tâm (−130, 284) → (−127, 281), mép sau −144 → −141; dài băng 339,4 → **335,2 mm**; khe giá đỡ trục cải thiện 4 mm → 1 mm; đai cần căng lại ~8,5 mm vòng).
- Phát hiện khi đo bằng code: mép trước **cột cờ Ø10 (+5)** mới là phần chìa trước nhất (không phải đế +2 hay lòng bàn tay +2) — cột Ø10 là bắt buộc (kẹp khép tối thiểu 10 mm). R01 cắm cờ = lỗ + 5 + 141: danh nghĩa (lỗ 204,5 mm) **490,5 mm** (biên 9,5), lỗ xa nhất (214 mm) **500,0 mm đúng giới hạn** (biên 0 — phụ thuộc V-29). Cất 281 / R2 451 / R3 481 / vùng lửa 361 mm.
- Đế chữ D: trọng tâm cờ lệch sau ~2,07 mm, biên lật trước ~1,3° (P1-02 — mỏng, chưa chứng minh vì chưa cân thật M-m). Nếu V-29 đo lỗ thật ≤204,5 mm thì dùng vát nông 12 mm cho biên lật lớn hơn.
- Vùng lửa (P1, sửa cùng lát): điểm đặt (230, 40) cách vai 299,2 mm — biên tầm với 0,8 mm → dời vào **(210, 40)**: cách vai 289,8 mm, biên **10,2 mm**; R01 vùng lửa 381 → 361 mm.

### 2.3. N-P0-03 — A01 vẽ lại đúng 3 mảnh (lát 1/6)
- A01 vẽ lại thành 3 mảnh như mô hình (giếng bánh/mô-tơ hở 2 mm, khe trục X 40..80); bỏ A01↔H01 khỏi allowlist; SAT không allowlist: A01↔H01 21,0 mm → **0**, không còn cặp A01 nào; SVG↔DXF khớp; R01 không đổi.
- Tác dụng phụ: G01 mất góc đỡ (vùng X −82..−40, Y −114..−97 không còn tấm đỡ chân; 1/4 cọc đồng G01 tại (−45, −109) lơ lửng) — gá G01 CHƯA ĐO (V-1), tính lại khi đo V-1.

### 2.4. N-P0-04 — Khay dốc trọng lực 8° + cửa treo + gạt đậu (lát 2/6)
- **Cơ chế: dốc trọng lực 8° + tai chặn** (không thêm cơ cấu đẩy/servo): tấm Formex 8° trong khay (X −110..−75, mặt Z 284,9…280,0); bóng lăn tới cổng đọc (−98, tâm Z 303,4) → dừng 0,5 s đọc → cửa mở → lăn tới vị trí gắp (−75, tâm Z 300,2, tốc độ tới ~195 mm/s) → 2 tai chặn X=−55 giữ. **Khay chỉ 1 bóng** (bóng tiếp theo chờ ở đỉnh băng, băng dừng).
- **FEED_SPEED_MM_S = 60 đã xóa thật** (grep 0 hit) — sim dùng số đo/tham số thật. **Lăn ngược thống nhất 4,16 m/s²** (bóng rỗng lăn không trượt, a = ⅗·g·sin45°; số cũ 6,31 = g·sin40° không nguồn gốc — ĐÃ BỎ; trượt 6,94, bóng đặc 4,95). Quy tắc vận hành: **KHÔNG dừng băng khi có bóng dưới s=30** (rơi 7/12 pha lên băng; bóng ở s≥30 an toàn — gờ chặn lăn ngược tối đa 30 mm).
- 2 lỗi hình học phát hiện khi làm khay: **D02** — tấm đứng cũ ở X=−98 khiến bóng dừng tại cổng nằm LỌT trong tấm → đổi thành **cửa treo trên** (tấm 4×44×40 treo trên chốt ngang trục Y tại (−98, Z=328), 2 trụ Y=±24, TCS3200 dời lên Z=334, khoảng đọc ~8 mm — chờ K-A3, S5 lên đỉnh vách +Y); **D03** — trụ xoay cũ (r=4) đứng GIỮA đường bóng, chắn mọi bóng → dời trục sang vách −Y (−91, −26), tấm gạt 61×4×33 đậu trong rãnh vách −Y, **S4 ĐỖ (s4Deg=0 luôn)** — phân loại bằng tay gắp theo màu đọc; **vòng phụ đã bỏ** (rãnh chỉ ~20 mm, bóng Ø40 không lọt, không có đường trở lại vị trí gắp).
- Sim vật lý: tiếp xúc puli đỉnh (vật cản tròn tâm (−127, 281), bán kính loại trừ 34 mm = 14 + 20; đẩy + phản xạ pháp tuyến hồi 0,3, tiếp tuyến ×0,7); bóng rời băng ở (−115,9; 298,1) → đẩy ra (−106,0; 308,0); hạ cánh X≈−106,8 sau ~29 ms; lăn cổng→gắp 238 ms. 2 bug sim tìm ra khi kiểm: cửa đóng lên bóng đang lăn giữa cổng và vị trí gắp (dịch chuyển về cổng) + lăn ngược vượt gờ do tích phân rời rạc (đã sửa: dừng đúng tại gờ, không vượt).
- `scripts/verify-physics.ts` viết lại (13 check): (a) rollback ≤30 mm + 0 rơi + lăn ngược thật + 0 kẹt; (a2) mối nguy s<30 (7/12 pha rơi); (b) chuỗi kín 10 bóng (2 đợt × 5): đọc 10/10, đặt 5 R2 + 5 Khu Chữa Cháy, 0 kẹt/rơi/tuột, rollback ≤30 mm.

### 2.5. N-P0-05 — Đường mang vòng cung cao (P0 MỚI từ kiểm chứng Lệnh 04, lát 6/6)
- Kiểm chứng Lệnh 04 phát hiện: đường thẳng cũ (gắp → điểm thẳng → đặt) đi sát trục vai (d tới 41 mm) → khuỷu tới 166°, S1 quét qua ±180°: **96 vi phạm/180 s** (82 S1 + 14 S2); sim vật lý nội suy khớp gập khuỷu tới ~180°, bóng quét xuyên hộp servo vai S1. 13 PASS cũ không chứng minh được chuỗi mang (chỉ kiểm đích). Điểm thật chỉ còn cờ 20đ.
- Đường mới — **vòng cung cao d=299,99 mm** (không đổi phần cứng): cất/gắp nhánh xuống → đỉnh cung (−64,3; 561,9), θ=119,2° → quét cung nhánh xuống (khuỷu ≈0,9°) → lật nhánh tại điểm lật (chênh a1 ~0,9°) → hạ vào đích nhánh lên; đường về ngược lại. Vùng lửa lật sớm ở θ=−52,0° rồi hạ chéo vào đích.
- **N-P1-08 (P1 mới từ kiểm chứng lần 2):** kẹp lật −59,0° cho S1min đường về vùng lửa chỉ **0,017°** (dây cung cắt vào trong cung — sweep 0,05 s và mẫu 10 mm đều bỏ sót dip rộng ~3,4 mm); dài tay +0,5 mm → S1 −2,1° (vi phạm). Đã sửa: nâng kẹp lật lên **−52,0°** → S1min **7,02°** danh nghĩa / 4,88° khi L1+0,5 mm (kiểm bằng Python + quét mịn, khớp kiểm chứng lần 2). `sweep-match-viol.ts` bổ sung quét mịn trực tiếp trên đường `carryPath` mỗi 0,05 mm (không chỉ lấy mẫu thời gian).
- Sim vật lý: `moveAlongPath` thay `moveGripperTo` (nội suy khớp thẳng cũ) — chia mỗi đoạn thành bước ≤10 mm, tính IK + kiểm giới hạn tại **mỗi bước dọc đường** (không chỉ đích). Thả cam sửa theo spec: **(210, 40)** "đặt" sát sàn (không thả rơi 20 mm như (210, 60) cũ — N-P2-08).

### 2.6. Đồng bộ hồ sơ chế tạo (lát 5/6 + sau kiểm chứng lần 2)
- **N-P1-03 BOM app ≠ giấy (ĐÃ SỬA):** `PRICED_BOM`: KIT thành dòng tham khảo (giá null, không cộng tổng) + thêm TT lẻ 4 chiếc (giá null, hỏi ThingEdu); MG996R khoảng [90k,105k]×2, TCS3200 [130k,179k]; FAST-M3 56 → **84 ốc**; MAT-FORMEX 2 → **1 tấm**; BALL-40 12 → **3 quả**. Tổng app **1.269.000–1.348.000 ₫** (khớp BOM giấy).
- **N-P1-05 cột cờ xuyên E02 (CHƯA SỬA hình học):** bỏ [E02,F01] khỏi allowlist (comment cũ "không xuyên thật" là SAI — đã bỏ); xuyên thật 5,0 mm (OBB 12,9 mm) ở cất. Chờ Lệnh 05 quyết: dời điểm kẹp cờ khỏi cổ tay 10–15 mm hoặc khoét lõm đầu E02.
- **N-P1-04 trục puli đỉnh (CHỜ QUYẾT, nặng hơn):** bỏ [C03,C04] khỏi allowlist; trục Ø10×280 chạm A02 3 mm + A04 3 mm + C04 4,6 mm OBB ở 0% (cùng gốc: chưa có giá đỡ/khe hở). Suite nay báo đúng: 0% FAIL 6 cặp (A02↔C03 3, A04↔C03 3, C02↔C03 0,4, C02↔C05 0,2, C03↔C04 4,6, E02↔F01 12,9); 25% FAIL 3 cặp; 50% FAIL 2 cặp; 75% PASS 2 cặp. Số cũ "0 cặp >1 mm ở cả 4 mức" là SAI, đã bỏ.
- **D01 laser (ĐÃ SỬA):** thêm `LaserPlateSpec.subPlates` + generator SVG/DXF vẽ mảnh phụ (vách −Y sau 14×45 + vách −Y trước 21×45 + dốc 8° 35,4×44 + tai chặn 4×6 ×2).
- **N-P2-09 trụ cửa D02 (ĐÃ SỬA):** trụ Y ±22 → **±24** (mặt trong ±22, khe 2,0 mm/bên với bóng Ø40); STL B1_D02 tái xuất (100 tam giác, bbox 23,0×59,0×57,0, Y −26..33).
- **Số cũ (ĐÃ SỬA, N-P2-05 + N-P2-10):** 339,4 → 335,2 mm; 254,6 → 252,5 mm; 6,31 → 4,16 m/s²; S1 0–120° (cắm cờ ~100–110°, R3 ~70–90°) → S1 = a1+60° ∈ [0°; 180°] (64,3°/42,8°/10,2°/179,2°); S4 xoay ~45° → ĐỖ; dải S1 [2,2°; 179,9°] → **[7,0°; 179,2°]** (số cũ khai khống biên 2,2° — đã bỏ); R01 report "11 PASS / rollback 4,4 mm" → **13 PASS / rollback 29,9 mm / đọc 10/10 / đặt 5 R2 + 5 FIRE**. Grep lại toàn repo: 0 chỗ sót (trừ ghi chú lịch sử "số cũ … đã bỏ" và hồ sơ lệnh cũ).

## §3. KIỂM CHỨNG ĐỘC LẬP

### 3.1. Kiểm chứng Lệnh 04 — CHƯA ĐẠT 1 P0 / 7 P1 / 9 P2, điểm thật 20đ/140đ
- Báo cáo `research_notes/fanroc-robot-design/vong2-bot1/kiem-chung-lenh04.md` (02/12/2026). **4 P0 Lệnh 03 đều SỬA XONG** (tính/chạy lại khớp từng số). **P0 mới N-P0-05** (đường mang không chạy được — §2.5) khiến 120đ bóng = 0đ; chỉ cờ 20đ (đường mang cờ chiều đi khả thi).
- 7 P1 / 9 P2 (chi tiết xem báo cáo §3): N-P1-01 biên S1 mỏng 0,8° ở gắp; N-P1-02 cờ xấu nhất biên 0 mm + biên lật đế 1,3°; N-P1-03 BOM app (lúc đó chưa sửa — đã sửa ở lát 5/6); N-P1-04 giá đỡ puli đỉnh + trục xuyên A02/A04; N-P1-05 cột cờ xuyên E02; N-P1-06 puli Ø28 + căng đai; N-P1-07 mối nguy s<30 + quy tắc dừng băng mâu thuẫn với dừng khi khay đầy; N-P2-01 khe G01 + mất góc đỡ; N-P2-02 STL từ mảnh CHƯA ĐO; N-P2-03 cặp nhỏ; N-P2-04 Formex 10 mm; N-P2-05 đồng bộ chữ (đã sửa phần lớn ở lát 5/6); N-P2-06 chunk-size; N-P2-07 sim chưa đủ (10 bóng, chưa chạy 180 s); N-P2-08 sim thả cam (210,60) ≠ spec (210,40) — đã sửa; N-P2-09 trụ D02 khe 0 mm — đã sửa (±24).
- **Cảnh báo chéo V-29:** khoảng lỗ cờ 195–214 mm mà toàn bộ số cắm cờ dựa vào đang bị tranh chấp (kiểm chứng Bot 3 Lệnh 04 cho rằng khoảng này SAI). Biên xấu nhất của Bot 1 đang đúng 0 mm nên bất kỳ sai số nào cũng phá vỡ số 500,0 mm — **phải đối chiếu lại khoảng lỗ trước khi chốt cờ**.

### 3.2. Kiểm chứng lần 2 (chỉ N-P0-05 + N-P2-09 + N-P2-05) — N-P0-05 ĐÃ SỬA, điểm thật 140đ/140đ
- Báo cáo `research_notes/fanroc-robot-design/vong2-bot1/kiem-chung-lenh04-lan2.md` (02/12/2026). Chạy lại khớp đội báo từng số (tsc 0 lỗi; sweep 0 vi phạm, 140đ, 12/12 bóng, cờ đã cắm; verify-physics 13/13; measure-r01 khớp; ARC_TOP d=299,9900 mm; `simulateMatch` trả góc IK thô nên sweep trung thực). **Điểm thật 140đ/140đ** (20 cờ + 40 R2 + 60 R3 + 20 cam) — công nhận vì đường mang đã chứng minh chạy được cả đi lẫn về.
- **P1 mới N-P1-08** (biên S1 đường về vùng lửa 0,017° — §2.5) + **P2 mới N-P2-10** (4 chỗ sót đồng bộ — §2.6). Cả hai đã sửa ở lát 6/6 bổ sung (kẹp lật −52°, S1min 7,02°; 4 chỗ sót đã sửa, grep 0 sót).
- **Sửa phương pháp quét:** sweep thời gian 0,05 s bỏ sót dip rộng 3,4 mm — `sweep-match-viol.ts` nay quét trực tiếp đường `carryPath` mỗi 0,05 mm.

## §4. KẾT QUẢ LỆNH 04 (02/12/2026 — sau kiểm chứng độc lập lần 2 + sửa N-P1-08/N-P2-10)

### Đã sửa xong (đội báo = kiểm chứng độc lập khớp)
- **4 P0 Lệnh 03:** N-P0-01 (cất 281 mm nhánh xuống + setArm chặn + quy ước servo), N-P0-02 (cờ 490,5/500,0 mm), N-P0-03 (A01 3 mảnh, A01↔H01 biến mất), N-P0-04 (khay dốc 8° + cửa treo + gạt đậu, FEED_SPEED bịa đã xóa, lăn ngược 4,16 m/s²).
- **N-P0-05** (đường mang vòng cung cao, 0 vi phạm đi + về) + **N-P1-08** (kẹp lật −52°, S1min 7,02°) + **N-P2-09** (trụ D02 ±24) + **N-P2-10** (4 chỗ sót đồng bộ) + **N-P1-03** (BOM app 1.269–1.348M) + **N-P2-08** (thả cam (210,40)) + phân xử R07 (R3 ĐẠT biên 19 mm; cờ xấu nhất 500,0 mm, không phải 535,5).
- **Điểm thật: 140đ/140đ** (cờ 20 + R2 40 + R3 60 + cam 20) — sweep 180 s: 140đ, 12/12 bóng, cờ đã cắm; sim vật lý 13/13 PASS; R01: cất 281 / cờ 490,5 (lỗ xa nhất 500,0) / R2 451 / R3 481 / lửa 361; kẹp mở 44,0 / khép 10,0 / ôm 39,9 mm.

### P1/P2 còn lại (chi tiết xem báo cáo kiểm chứng Lệnh 04 §3 + lần 2 §7)
| Mã | Mức | Mặt | Nội dung | Trạng thái |
|---|---|---|---|---|
| N-P1-01 | P1 | 7 | Biên S1 mỏng ở gắp (179,2°/180° — 0,8°); nay điểm mỏng nhất là lật vùng lửa 7,0° (N-P1-08 đã sửa) | Còn — còi lắp chính xác ±1° |
| N-P1-02 | P1 | 2 | Cắm cờ xấu nhất biên 0 mm + biên lật đế 1,3° chưa chứng minh; khoảng lỗ 195–214 mm đang tranh chấp với Bot 3 | Còn — chờ V-29 + đối chiếu |
| N-P1-04 | P1 | 3 | Giá đỡ trục puli đỉnh CHỜ QUYẾT (khe 1 mm) + trục xuyên A02/A04 3,0 mm + C04 4,6 mm | Còn — cần quyết thiết kế |
| N-P1-05 | P1 | 5 | Cột cờ xuyên đầu tay E02 5,0 mm ở cất (allowlist đã bỏ — lỗi thật vẫn còn) | Còn — cần quyết (dời điểm kẹp 10–15 mm / khoét lõm E02) |
| N-P1-06 | P1 | 7 | Puli đỉnh Ø28 chưa chứng minh đai uốn được (V-3) + đai ngắn 8,4 mm vòng, chưa có cơ cấu căng | Còn — chờ V-3 + thiết kế căng đai |
| N-P1-07 | P1 | 4 | Mối nguy bóng s<30 rơi 7/12 pha + quy tắc dừng băng mâu thuẫn với dừng khi khay đầy | Còn — cần biện pháp thiết kế, không chỉ quy tắc lái |
| N-P2-01 | P2 | 3 | Khe G01 1 mm + mất góc đỡ dưới mạch | Còn — chờ V-1 |
| N-P2-02 | P2 | 3 | STL 8/9 từ mảnh CHƯA ĐO | Còn — cấm in loạt |
| N-P2-03 | P2 | 5 | Cặp nhỏ (C02↔C03 0,4 / C02↔C05 0,2 / C03↔C04 4,6 / D01↔D02 1,0 mm) | Còn |
| N-P2-04 | P2 | 6 | Formex 10 mm chưa chứng minh chịu tải | Còn |
| N-P2-06 | P2 | 5 | Vite build cảnh báo chunk-size (JS 976 kB > 500 kB) | Còn — thẩm mỹ/hiệu năng |
| N-P2-07 | P2 | 4 | Sim chưa kiểm đủ (10 bóng, chưa chạy đủ 180 s theo timeline mới, chưa thử K-A2/K-A3 với 20 bóng thật) | Còn |

**Verdict tổng thể bot: vẫn CHƯA ĐẠT** (còn 6 P1 + 6 P2 trên + gate đo thật). Điểm 140đ là điểm **danh nghĩa theo mô hình** — chưa có số đo thật nào xác nhận (V-29/V-3/V-9/V-1/M-m đều CHƯA ĐO).

## §5. CÒN TẮC — CẦN ĐO THẬT / CẦN QUYẾT (sang Lệnh 05)

### Cần đo thật (theo thứ tự chặn)
| Phép đo | Chặn cái gì | Trạng thái |
|---|---|---|
| **V-29** — lỗ cờ núi thật (khoảng cách lỗ–chân 4 hướng, Ø, sâu, Z miệng) + đối chiếu khoảng 195–214 mm với Bot 3 | Mọi số cắm cờ; N-P1-02 (lỗ xa nhất biên 0 mm) | CHƯA ĐO — CHẶN |
| **V-3** — TT thật + đai thật (đai có uốn được puli Ø28 không; kích thước TT) | N-P1-06 (puli Ø28 + căng đai 8,4 mm), gá H01, C03/C01, giếng A01 | CHƯA ĐO — CHẶN |
| **V-9** — stall + kích thước servo thật | Giới hạn S2 0–135° có đúng không; gá E04; loại servo S4/S5 | CHƯA ĐO — CHẶN |
| **V-1** — mạch ThingBot thật | Gá G01 (khe 1 mm + mất góc đỡ, N-P2-01) | CHƯA ĐO |
| **M-m** — cân tay + robot, CoG | Mô-men vai (tay ≤~0,25 kg), CoG Z; biên lật đế cờ 1,3° (N-P1-02) | CHƯA ĐO — CHẶN |
| **K-A2** — băng 45° với bóng thật (20 bóng, kể cả dừng giữa chừng + bóng ở chân băng s≈15) | N-P1-07 (mối nguy s<30), hiệu chuẩn 4,16 m/s²; dốc 8° chưa hiệu chuẩn | CHƯA THỬ |
| **K-A3** — đọc màu TCS3200 (20 bóng/màu, ≥19/20) | Chuỗi phân loại; khoảng đọc ~8 mm (Z=334) chưa kiểm chứng | CHƯA THỬ |
| **K-A5** — kẹp giữ bóng 20 lần, 0 tuột | E03 sau khi dời điểm kẹp (N-P1-05) | CHƯA THỬ |
| **T7** — thả bóng vào rãnh mockup (cao thả ≤20,8 mm) | Cao độ thả R2/R3 | CHƯA THỬ |
| **T2** — cắm cờ 5/5 trên núi thật, đo R01 lúc cắm | N-P1-02 (cờ đứng vững? biên lật 1,3°?) | CHƯA THỬ |

### Cần ông chủ / đội ý tưởng quyết (không tự quyết thay)
| Quyết định | Vì sao cần | Gợi ý từ số đã tính |
|---|---|---|
| Giá đỡ trục puli đỉnh (N-P1-04) | Trục treo lơ lửng + xuyên A02/A04 3,0 mm; A02 không đỡ được (tâm trục 1 mm trên mép tấm — khoan lỗ sẽ vỡ mép) | Thiết kế giá đỡ riêng cao hơn nắp (mảnh mới + mã + vị trí bắt); đồng thời xử lý va chạm A02/A04/C04 |
| Cột cờ xuyên E02 (N-P1-05) | Xuyên thật 5,0 mm ở cất | Dời điểm kẹp cờ khỏi cổ tay 10–15 mm hoặc khoét lõm đầu E02 |
| Cắm cờ xấu nhất biên 0 mm (N-P1-02) | Lỗ xa nhất → đúng 500,0 mm; đế chữ D biên lật 1,3° chưa chứng minh; khoảng lỗ đang tranh chấp | Chờ V-29 (+ đối chiếu khoảng lỗ với Bot 3); nếu lỗ thật ≤204,5 mm thì dùng vát nông 12 mm cho biên lật lớn hơn |
| Cơ chế căng đai 8,4 mm (N-P1-06) | Đai ngắn lại sau khi trượt puli; chưa có con lăn căng/giá đỡ chỉnh | Thiết kế cơ cấu căng (rãnh chỉnh puli chân hoặc con lăn căng) sau V-3 |
| Mối nguy s<30 (N-P1-07) | Rơi 7/12 pha; quy tắc dừng băng mâu thuẫn với dừng khi khay đầy | Biện pháp thiết kế (giữ gờ chân băng / chỉ dừng khi không có bóng s<30), không chỉ quy tắc lái |
| Biên S1 mỏng (N-P1-01) | Gắp 0,8°; lật vùng lửa 7,0° sau sửa | Gá còi có cữ lắp chính xác, hoặc nudge điểm gắp thêm để tăng biên |

## §6. ĐIỀU KIỆN VÀO VÒNG THẨM ĐỊNH LẠI (cập nhật từ §7 Lệnh 03)

1. Sửa xong P0 còn lại (N-P0-05: đường mang vòng cung cao; sweep vi phạm 180 s = 0; sim vật lý chạy lại với đường mới, 10/10 đặt) + P1 puli Ø28/giá đỡ/cột cờ/BOM; R01 đo bằng code giữ nguyên: cất 281, cắm cờ ≤500 có biên, R2/R3 ≤500 có biên. **(N-P0-05 + BOM đã xong; puli/giá đỡ/cột cờ còn — xem §4.)**
2. 0 cặp xuyên nhau ở 0% và các mức explode trung gian **kể cả khi bỏ allowlist kiểm lại** (A02↔C03, A04↔C03, E02↔F01 đã xử lý); kẹp mở ≥40 mm giữ nguyên. **(CHƯA ĐẠT — 0% còn 6 cặp, xem §2.6.)**
3. `PRICED_BOM` trong code khớp `bom.md` (một tuyến mua, không tính KIT); concepts §A + server.ts + EngineeringDrawer + R01 report đồng bộ 140đ / băng 335,2 mm / lăn ngược 4,16 / S1 vùng lửa 10,2° / cắm cờ 64,3°. **(ĐÃ ĐẠT — kiểm chứng lần 2 xác nhận sạch; quét lại sau sửa N-P2-10: 0 sót.)**
4. Sim chạy đủ 180 s theo timeline mới với đường mang mới (không hằng số bịa, không vi phạm giới hạn dọc đường); K-A2/K-A3 có số liệu thử bóng thật. **(Sim 180 s + quét mịn đã xong; K-A2/K-A3 CHƯA THỬ.)**
5. Đo xong V-29 (chặn, kèm đối chiếu khoảng lỗ với Bot 3) + V-9/V-3/V-1/M-m; BOM có tổng chi phí phần đã có giá. **(CHƯA ĐO.)**
6. Push code lên repo sau khi Mi na kiểm chứng lại (không push khi còn P0). **(P0 = 0; còn P1 — xem §4.)**

**Cấm cắt laser / in 3D loạt cho tới khi đủ 6 điều kiện trên.** Danh sách "cắt được ngay" hiện chỉ còn **D03** (D02 nay đã đủ điều kiện về hình học/khe — trụ ±24, STL khớp — nhưng puli đỉnh/giá đỡ (N-P1-04) và cột cờ (N-P1-05) vẫn chặn các mảnh liên quan).

## §7. FILE ĐÃ ĐỔI / TẠO (Lệnh 04 — code local, CHƯA push git)

**Code (`src/`):** `src/data/bot1ModelASpecs.ts` (khay/dốc/cửa/gạt, cất/gắp nhánh xuống, đế cờ chữ D, puli trượt, BOM khoảng giá, S1/S4/S5, dải S1 [7,0°; 179,2°]); `src/three/bot1ModelABuilder.ts` (A01 3 mảnh, D01 dốc + tai chặn + vách tách, D02 cửa treo + trụ ±24, D03 gạt đậu, `solveArmIK` 2 nhánh + `setArm` chặn giới hạn + `carryPath`/`pathPos`/`arcFlipThetaDeg` (kẹp −52°) + `simulateMatch` đường cung, D-base ExtrudeGeometry, flagGroup +8); `src/three/bot1SimPhysics.ts` (rollback 4,16; FEED_SPEED đã xóa; tiếp xúc puli đỉnh; dốc khay + cửa + tai chặn; TRAY_CAPACITY=1); `server.ts` (số mới 335,2/4,16/S1=a1+60°/S4 ĐỖ/đường cung/R01 mới); `src/components/EngineeringDrawer.tsx` (vùng lửa 10,2 mm; băng 335,2 mm).
**Script (`scripts/`):** `scripts/verify-physics.ts` (viết lại: 13 check + `moveAlongPath` kiểm IK từng bước 10 mm dọc đường); `scripts/sweep-match-viol.ts` (mới: quét trận 180 s + quét mịn đường mỗi 0,05 mm); `scripts/measure-r01.ts` (mới: R01 5 tư thế + cắm cờ theo lỗ + servo mọi tư thế); `scripts/measure-gripper.ts` (đã có); `scripts/generateDeliverables.ts` (dòng sim 13 PASS + `LaserPlateSpec.subPlates`).
**Hồ sơ (`fabrication/` + `public/deliverables/`):** `fabrication/lap-rap.md` (bước 3.3 puli + căng đai, 3.4 quy tắc dừng băng + 4,16, 4.1–4.3 khay/cửa/gạt, 6.1 cờ chữ D); `fabrication/bang-R01-cong.md` (§1 số mới + §1.1 phân xử R07 + §1.2 trục puli + §1.3 E02↔F01 + bảng cổng); `fabrication/bom.md` + `fabrication/bom.csv` (khoảng giá 1.269–1.348M); `fabrication/laser/D01.svg/.dxf` (mảnh phụ) + `D02/D03.svg/.dxf`; `fabrication/stl/stl-list.md` (C03/D02 bbox mới); deliverables tái xuất (STL B1_C03/B1_D02, laser, BOM, blueprint, R01_PORT_COLLISION_REPORT.md).
**Docs:** `docs/lenh-cai-tien-04.md` (file này); `docs/concepts_3_mau.md` (§A: khay, dốc, S4 đỗ, đường mang vòng cung cao, R-A7, điểm thật **140đ/140đ** — bản copy repo, master trong `research_notes` KHÔNG sửa); `docs/BUILD_NOTES_BOT1_LENH04.md` (lát 1/6–6/6 + bổ sung N-P1-08/N-P2-10).
**Báo cáo kiểm chứng:** `research_notes/fanroc-robot-design/vong2-bot1/kiem-chung-lenh04.md` (CHƯA ĐẠT 1 P0 / 7 P1 / 9 P2, 20đ/140đ) + `kiem-chung-lenh04-lan2.md` (N-P0-05 ĐÃ SỬA, 140đ/140đ, P1 mới N-P1-08 + P2 mới N-P2-10).

**LƯU Ý CHO LỆNH 05:** đừng tin số ở đích — kiểm cả đường đi (bài học N-P0-05: 13 PASS ở đích không thấy khuỷu 180° dọc đường; bài học N-P1-08: lấy mẫu thưa không thấy dip 0,017° rộng 3,4 mm). Quét mịn đường mỗi ≤0,05 mm + kiểm IK từng bước dọc đường là bắt buộc cho mọi đường mang sau này.
