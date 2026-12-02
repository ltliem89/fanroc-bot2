# 3 MẪU THIẾT KẾ ROBOT FANROC — Ý TƯỞNG CHO GG STUDIO

- **Ngày chốt:** 01/12/2026. **Trạng thái:** tài liệu ý tưởng (nguyên lý + số liệu bao) — đủ rõ để GG Studio vẽ theo. KHÔNG phải đặc tả CAD đầy đủ, KHÔNG vẽ chi tiết từng mảnh.
- **Người kiểm soát ý tưởng:** đội ý tưởng Mi na. **Người vẽ:** GG Studio (theo quyết định của ông chủ 01/12/2026: Mi na không vẽ nữa, chỉ kiểm soát ý tưởng).
- **Bối cảnh:** bản v1, v2, v3 ("Maker Hút – Súng") đều CHƯA ĐẠT (v3: 21 P0 / 50 P1 / 27 P2, vòng 3 ngày 01/12/2026). Hướng mới: bỏ hẳn súng lò xo (nguồn P0 lớn nhất của v1–v3), lấy bóng bằng **hệ thống truyền** (băng tải / vít tải) kết hợp **cánh tay servo** đưa bóng vào khu. 3 mẫu dưới đây khác nhau thật sự — không phải 3 biến thể của 1 mẫu.

## 0. CƠ SỞ CHUNG (áp dụng cho cả 3 mẫu)

**Luật V4 (đã kiểm chứng bằng grep trong `fanroc_text.txt`):** sân 2400×2400 mm, 4 đội hợp tác, điểm trận chung; 10 s setup + 180 s thi đấu. Bóng cam vào Khu Chữa Cháy 5đ/bóng; bóng xanh lên rãnh núi R1/R2/R3 = 5/10/15đ; cờ 20đ (40đ nếu cả 3 rãnh của núi đó đều có ≥1 bóng xanh, KHÔNG cộng dồn 20+40); bóng sai vị trí −3đ; hệ số leo = 1,0 + tổng tăng, tối đa ×1,8; điểm trận = ⌈điểm nhiệm vụ × hệ số⌉, chia chung 4 đội; điểm đội = điểm trận − phạt riêng. Chỉ cờ được nạp sẵn lúc bắt đầu; robot KHÔNG được mang bóng lúc bắt đầu. Cờ rơi được robot bất kỳ nhặt và cắm lại. Leo: bắt đầu từ Khu Đất, đi sang Khu Nước; tối đa 2 robot/thanh; treo hoàn toàn trong Khu Đất +0,10; cao ≤850 mm khi leo. **R01:** 300×300×850 mm lúc bắt đầu, mở rộng tối đa 500 mm MỘT chiều trong trận, chiều còn lại ≤300, cao ≤850. Tối đa **4 động cơ TT + 5 servo**; 1 mạch ThingBot, 1 tay PS2, đúng 2 cell 18650; ThingBot bắt buộc ở chung kết quốc gia; cấm camera/AI/Bluetooth/Wi-Fi/điện thoại. Vật liệu nhựa/gỗ/mica/kim loại/in 3D/cắt laser OK; cấm LEGO/VEX/REV. Khu Chữa Cháy = 2 ô 600×600 mm trên sàn, KHÔNG tường. Sức chứa rãnh: R1 ~20–25, R2 ~10–15, R3 ~6–10 bóng. Núi ~400×400 mm, đỉnh Z≈160 mm, lỗ cắm cờ Ø45. Thanh thang 1300 mm ở cao 650 mm.

**Mốc điểm TRUNG THỰC (vòng 3 đã chứng minh — KHÔNG dùng 340/544, chúng đã bị bác; mẫu A cập nhật sau Lệnh 03):** robot mẫu A **140đ** trần (điểm thật 0đ tới khi sửa xong 4 P0 — xem kiểm chứng Lệnh 03), mẫu B 100đ, mẫu C 95đ; + đồng đội ~110–120đ = ~215–260đ nhiệm vụ; ×1,10 nếu có 1 robot leo → ~242đ; không leo → ~215–260đ. Mọi điểm trận trong tài liệu này đều phụ thuộc giả định đồng đội mỗi lượt ~55–60đ — nếu đồng đội yếu hơn, điểm trận giảm tương ứng.

**Giả định chặn chung (chưa đo thật):** V-29 — vị trí lỗ cờ cách chân núi ~200 mm (±20 mm). Nếu lỗ ở >237 mm thì tay cắm cờ của cả 3 mẫu đều phải tính lại. Bóng thi đấu Ø40 mm (cả 3 mẫu đều thiết kế theo cỡ này).

**Bài học v1–v3 mà cả 3 mẫu đều tuân theo:** đường cấp bóng liên tục, không kẹt; TCS3200 chỉ đọc khi bóng DỪNG (chưa chứng minh đọc được bóng lăn); SG90 (~29 N) không gánh tải nặng; tính mô-men theo tải làm việc, không theo stall; kiểm tra R01 ở MỌI tư thế; chốt khóa leo pawl đã fail 2 lần — chỉ dùng tời vít vô tận tự khóa; một nguồn sự thật duy nhất cho số liệu; BOM cho theo khoảng, ghi rõ món chưa có giá.

**Kiểm tra độc lập:** cả 3 bản thảo đã qua kiểm tra độc lập (`concepts_work/kiem_tra_3_mau.md`, điều phối viên tự kiểm tra vì giao chuyên viên ngoài thất bại). 2 lỗi số học đã sửa trong tài liệu này (xem §8): mẫu A điểm robot 105→**110đ**; mẫu C điểm trận 220→**215đ** (bỏ +5đ cộng trùng). Mọi số điểm dưới đây là số ĐÃ SỬA. Cập nhật Lệnh 03 (02/12/2026): mẫu A **110đ → 140đ trần** (timeline không R1, 4 xanh R2 + 4 xanh R3), điểm thật **0đ/140đ** tới khi sửa xong 4 P0 (kiểm chứng Lệnh 03).

**"Hệ thống truyền" trong tài liệu này:** băng tải dây đai / con lăn / vít tải — 3 biến thể, mỗi mẫu dùng 1 biến thể làm đường truyền chính (A: băng nghiêng; B: vít tải đứng; C: băng ngang racetrack).

---

## MẪU A — Băng tải nghiêng + tay 2 bậc tự do

> Mẫu ĐƠN GIẢN NHẤT. Không súng, không leo. Mục tiêu ~220–230đ, hệ số ×1,00.

### A.1. Nguyên lý hoạt động

Robot hút bóng từ sàn bằng con lăn phía trước, băng tải nghiêng đưa bóng lên khay cao, bóng tự lăn theo dốc trọng lực 8° tới cửa đọc, dừng ngắn để TCS3200 đọc màu; tay 2 bậc tự do gắp theo màu đã đọc (xanh → rãnh núi, cam → Khu Chữa Cháy). Cờ do chính tay này cắm. Toàn bộ dùng 4 TT + 5 servo, không súng lò xo, không cơ cấu leo.

### A.2. Chuỗi cơ cấu

| # | Khâu | Làm gì | Bằng gì | Chuyển động |
|---|---|---|---|---|
| 1 | Hút bóng | Gom bóng sàn vào miệng băng | Con lăn cao su Ø~60 mm, phía trước, thấp (tâm Z~45 mm), quay cuốn bóng vào | Quay liên tục, M3 |
| 2 | Truyền lên | Đưa bóng từ sàn Z~40 mm lên khay Z~280 mm | Băng tải nghiêng **45°, dài 335,2 mm**, gờ ngang chống trượt, 2 bên thành dẫn hướng | Chạy liên tục, M4 |
| 3 | Chờ + đọc màu | Bóng tự lăn theo dốc trọng lực 8° tới cửa đọc, dừng hẳn, đọc màu | Khay chỉ giữ **1 bóng**; dốc Formex 8° (X −110..−75); cửa đọc D02 kiểu nắp treo (S5) tại X=−98; TCS3200 trên cửa đọc (Z=334) | S5 đóng → bóng dừng ~0,5 s → đọc → S5 mở → bóng lăn tới vị trí gắp (−75) |
| 4 | Phân luồng | Xanh → rãnh núi, cam → Khu Chữa Cháy | Tay gắp phân luồng theo màu đã đọc (S4 ĐẬU — tấm gạt D03 đậu trong rãnh vách −Y; không còn lối vòng) | S4 không xoay nữa; bóng đi thẳng qua khay |
| 5 | Gắp | Tay gắp 1 bóng từ khay chờ | Tay 2 bậc: vai MG996R (S1), khuỷu MG996R (S2), kẹp 2 ngón SG90 (S3) | Vai/khuỷu xoay, kẹp đóng/mở |
| 6 | Vào khu | Xanh → rãnh núi; cam → Khu Chữa Cháy | Tay mang bóng tới vị trí, mở kẹp thả | Tay mang qua vòng cung cao d=299,99 mm (quỹ đạo §A.3) |
| 7 | Cắm cờ | Tay gắp cờ (đã nạp sẵn) cắm vào lỗ Ø45 trên núi | Cùng tay 2 bậc, kẹp giữ thân cờ | Vươn + hạ thẳng đứng vào lỗ |

**Vì sao băng nghiêng + cửa đọc dừng khắc phục lỗi v2:** v2 đọc màu trên bóng đang lăn — TCS3200 chưa chứng minh đọc được bóng lăn. Mẫu A tách 2 việc: băng chỉ truyền, cửa đọc chỉ đọc khi bóng đã dừng hẳn (~0,5 s). **Vì sao bỏ súng:** tay 2 bậc đã làm được cả 2 loại bóng; súng thêm khối lượng, thêm điểm fail, đường cấp súng đã kẹt ở cả v1–v3. **Vì sao cờ không cần ray riêng:** tay vươn tới lỗ cờ được; ray riêng thêm 1 cơ cấu, 1 servo, 1 điểm kẹt.

### A.3. Bao hình + tầm với + góc làm việc chính

| Thông số | Giá trị bao |
|---|---|
| Khung gầm | 280 × 280 mm, cao sàn Z~40 mm |
| Chiều cao thu gọn | ≤ 495 mm (đầu cờ Z 495; tay gập Z~420) |
| Băng tải nghiêng | Dài **335,2 mm**, rộng ~120 mm, góc **45°**; chân Z~40 → đỉnh Z~280 (nâng 237 mm); footprint 237×120 mm, vuông nhỏ nhất 252,5 mm < 300 mm — **vừa hộp cất** (Lệnh 03 Q1; số cũ 420 mm @ 35–40° đã bị loại vì footprint tối thiểu 328,1 mm > 300 mm) |
| Khay chờ + cửa đọc | Z~280 mm, dài ~150 mm, **chỉ chứa 1 bóng** (trạm đọc + gắp đơn; bóng tiếp theo chờ ở đỉnh băng, băng dừng); dốc trọng lực 8° (X −110..−75); cửa đọc nắp treo tại X=−98; vị trí gắp X=−75 |
| Tay 2 bậc (gập) | Vai Z~300 mm; vai–khuỷu 160 mm; khuỷu–kẹp 140 mm; tổng tầm với ~300 mm |
| Cờ (nạp sẵn) | Dài ~300 mm, đặt dọc theo thân, đầu cờ Z 495 mm |

Góc làm việc: vai (S1) servo 0–180° (S1 = a1 + 60°, Lệnh 04 N-P0-01 — quy ước cũ '0–120°' là SAI, đã bỏ; cắm cờ 64,3°, đặt R3 42,8°, gắp khay 179,2°, vùng lửa 10,2°); khuỷu (S2) 0–135° (= góc gập khuỷu); kẹp (S3) mở 44 mm / đóng ôm bóng Ø~40 mm (đo thật Lệnh 03); cửa phân luồng S4 ĐẬU (không xoay — phân luồng bằng tay gắp); cửa đọc (S5) đóng/mở 90° (cửa treo trên, Lệnh 04 N-P0-04).

**Đường mang (Lệnh 04 N-P0-05 + N-P1-08):** tay mang bóng/cờ qua **vòng cung cao d = 299,99 mm** (tay gần duỗi hết, khuỷu ≈0,9°): cất/gắp nhánh xuống → đỉnh cung (−64,3; 561,9), θ=119,2° → quét cung nhánh xuống → lật nhánh tại điểm lật (chênh a1 ~0,9°) → hạ vào đích nhánh lên; đường về ngược lại. Vùng lửa lật sớm ở θ=−52,0° (đích θ=−63,8° cho S1 âm ở cả 2 nhánh) rồi hạ chéo vào đích. Kẹp cũ −59,0° cho S1min đường về chỉ 0,017° (dây cung cắt vào trong cung — N-P1-08, kiểm chứng lần 2); kẹp −52,0° cho S1min **7,02°** danh nghĩa / 4,88° khi dài tay +0,5 mm. Đường thẳng cũ qua điểm thẳng ĐÃ BỎ (đi sát trục vai, khuỷu tới 166°, S1 qua ±180°: 96 vi phạm/trận). Quét trận 180 s + quét mịn đường mỗi 0,05 mm sau sửa: **0 vi phạm** (S1 [7,0°; 179,2°], khuỷu tối đa 118,0°); sim vật lý 13/13 PASS.

**Kiểm tra R01 ở 3 tư thế:**

| Tư thế | Chiều trước | Giới hạn | Biên | Kết luận |
|---|---|---|---|---|
| Thu gọn (bắt đầu) | **281 mm** (đo bằng code sau Lệnh 04; số cũ trên mô hình băng 35° là 485,6 mm — đã bị loại) | 300 mm | **14 mm** | Mục tiêu Lệnh 03 — giữ tay gập + cờ dọc sát thân, cờ không vươn trước khung |
| Tay vươn cắm cờ | Đo bằng code sau Lệnh 04: 490,5 mm (danh nghĩa, lỗ 204,5 mm); 500,0 mm (lỗ xa nhất 214 mm — đúng giới hạn) | 500 mm | 9,5 mm (danh nghĩa); 0 mm (lỗ xa nhất) | ĐẠT — đế chữ D + cột cờ +8 mm trước tâm kẹp + puli đỉnh trượt 4,2 mm (mép sau −141). Phân xử R07 (Lệnh 04): R07 KHÔNG cộng 25 mm vào R01 (số cũ 535,5 mm là SAI) |
| Tay vươn đặt bóng R3 | Đo bằng code sau Lệnh 04: **481 mm** (puli trượt 3 mm) | 500 mm | **19 mm** | Không đặt R1 nữa (Lệnh 03 Q2) — không vươn thêm, không thêm phụ kiện đầu tay |

Chiều cao mọi tư thế ≤ 495 mm (đầu cờ lúc cất; biên 355 mm dưới giới hạn 850 mm). Không có nòng dài nên không lặp lỗi v3 (cờ + nòng 85° = 503,0 mm FAIL).

### A.4. Ngân sách cổng (4 TT + 5 servo — dùng hết, không thừa)

| Cổng | Thiết bị | Nhiệm vụ |
|---|---|---|
| M1 / M2 | TT trái / phải | Chạy |
| M3 | TT con lăn hút | Hút bóng phía trước |
| M4 | TT băng tải | Truyền bóng lên khay |
| S1 | MG996R — vai | Nâng/hạ tay |
| S2 | MG996R — khuỷu | Duỗi/gập tay |
| S3 | SG90 — kẹp | Đóng/mở kẹp (chỉ kẹp, không chịu tải nâng) |
| S4 | Servo — cửa phân luồng (ĐẬU) | Tấm gạt D03 đậu trong rãnh vách −Y; phân luồng bằng tay gắp theo màu đọc |
| S5 | Servo — cửa đọc | Chặn/mở bóng tại vị trí đọc |

Không còn cổng trống: leo, súng hay cảm biến phụ đều không có cổng trong mẫu này.

### A.5. Điểm đóng góp theo luật V4 trong 180 s (hệ số ×1,00 — không leo)

Timeline: setup 10 s + cắm cờ ~20 s + 4 lượt × ~30 s (3 bóng/lượt) + ~30 s dự phòng = 180 s.

| Nguồn điểm | Số lượng | Điểm |
|---|---|---|
| Cờ | 1 | 20 |
| Bóng xanh R1 (5đ) | **0** | **0** | **Không đặt R1 nữa** — tay cần 316,8 mm > 300 mm (Lệnh 03 Q2) |
| Bóng xanh R2 (10đ) | 4 | 40 | Lệnh 03 Q2 — tay tới R2 biên 17,3 mm; luật V4 không giới hạn bóng tính điểm/rãnh (R2 chứa 10–15) |
| Bóng xanh R3 (15đ) | 4 | 60 | Lệnh 03 Q2 — tay tới R3 biên 10,2 mm; R3 chứa 6–10 |
| Bóng cam vào Khu Chữa Cháy (5đ) | 4 | 20 | |
| **Tổng robot** | **12 bóng + cờ** | **140** |

Tổng robot sau Lệnh 03: **140đ** (cờ 20 + R2 40 + R3 60 + cam 20), tính từ `SCORING_TABLE` trong code + luật V4; kiểm chứng độc lập Lệnh 03 xác nhận số học đúng và luật cho phép 4+4 xanh. Điểm thật hiện tại **140đ/140đ** (kiểm chứng độc lập Lệnh 04 lần 2 xác nhận N-P0-05 đã sửa — đường mang chạy được đi + về, 0 vi phạm — và đội đã sửa kẹp lật −59°→−52° (N-P1-08) cho biên S1 7,0°; quét mịn + sim vật lý 13/13 sau sửa khớp). Bot vẫn **CHƯA ĐẠT tổng thể** — còn P1/P2 (N-P1-02..08, N-P2-01..10) + gate đo thật V-29/V-3/V-9/V-1/M-m (xem `research_notes/.../vong2-bot1/kiem-chung-lenh04.md` và `kiem-chung-lenh04-lan2.md`).

Điểm trận: robot 140đ + 2 đồng đội mỗi lượt ~55–60đ (≈110–120đ) = **~250–260đ** (×1,00). Cờ chỉ tính 20đ chắc chắn; +20đ thưởng thêm nếu đủ 3 rãnh của núi đó — mẫu A không đặt R1 nên chỉ có nếu robot đồng đội điền ≥1 bóng xanh vào R1 của đúng núi đó (kiểm chứng Lệnh 03 §2.3). *(Số đã sửa sau kiểm tra độc lập: bản thảo ghi 105đ do bảng điểm thiếu 1 bóng R1 so với timeline — lấy timeline 12 bóng làm chuẩn.)*

### A.6. Tính khả thi + rủi ro lớn nhất

Khả thi: toàn bộ cơ cấu là công nghệ đã biết — con lăn hút, băng tải, tay servo 2 bậc. Không súng, không leo, không cơ cấu khóa phức tạp. Học sinh tự chế được khung/cơ cấu; chỉ mua mạch ThingBot + động cơ TT.

| # | Rủi ro | Mức độ | Giảm thiểu |
|---|---|---|---|
| R-A1 | Bóng lăn ngược / kẹt ở chân băng nghiêng | Cao | Gờ băng ≥15 mm, thành dẫn kín, tấm chặn cong ở chân băng (khe ≤5 mm), không dừng băng khi có bóng dưới s=30 (sim Lệnh 04: bóng ở chân băng rơi ở 7/12 pha lên băng; bóng ở s≥30 an toàn — gờ chặn lăn ngược tối đa 30 mm). **Lệnh 04: gia tốc lăn ngược 4,16 m/s² (bóng rỗng lăn không trượt; số cũ 6,31 đã bỏ; chưa hiệu chuẩn — chờ K-A2).** |
| R-A2 | TCS3200 đọc sai khi bóng chưa dừng hẳn | Cao | Cửa đọc S5 chặn bóng dừng ~0,5 s mới đọc |
| R-A3 | Tay 2 bậc thiếu mô-men ở tư thế vươn xa | Cao | Vai/khuỷu dùng MG996R (SG90 chỉ kẹp); kiểm chứng mô-men ở tư thế vươn R3 trước khi vẽ |
| R-A4 | Kẹp SG90 tuột bóng khi tay di chuyển nhanh | Trung bình | Kẹp 2 ngón ôm bóng, di chuyển tay chậm khi mang bóng |
| R-A5 | Bóng sai vị trí −3đ/bóng | Trung bình | Chỉ phân luồng sau khi đọc xong; nếu đọc không chắc chắn, mặc định thả cam vào Khu Chữa Cháy |
| R-A6 | Tay vươn quá R01 ở tư thế đặt bóng R3 | Trung bình | Đã tính ở tư thế vươn xa nhất (481 mm, biên 19 mm — đo bằng code Lệnh 04); studio không kéo dài tay thêm |
| R-A7 | Đường mang bóng: biên S1 mỏng 7,0° tại dây cung lật về vùng lửa (Lệnh 04 N-P0-05 + N-P1-08) | Trung bình | Kẹp lật −52,0° (đã sửa từ −59,0° — kẹp cũ cho S1min 0,017°, dài tay +0,5 mm là vi phạm); giữ đúng d=299,99 mm trên cung; còi S1 lắp chính xác ±1°; điểm gắp/cắm không trôi. Sim vật lý kiểm IK từng bước 10 mm dọc đường + quét mịn đường mỗi 0,05 mm — 13 PASS sau sửa. |

**Điều kiện bổ sung sau kiểm tra độc lập:** băng tải phải DỪNG khi khay chờ đầy (khay chỉ chứa 1 bóng) — bản thảo ghi quy tắc dừng ngược logic ("chỉ dừng khi khay trống"). Studio thiết kế liên động dừng-khi-đầy bằng kỷ luật lái + cữ cơ khí (đã hết cổng servo, không thêm cảm biến tự ý).

### A.7. Việc cần kiểm chứng trước khi studio vẽ

| # | Kiểm chứng | Cách làm | Đạt khi |
|---|---|---|---|
| K-A1 | V-29: vị trí lỗ cờ thật | Đo trên núi thật: khoảng cách lỗ Ø45 tới chân núi, cao độ lỗ | Có số đo thật ±5 mm, thay cho giả định ~200 mm ±20 mm |
| K-A2 | Băng nghiêng với bóng thật, góc **45°** | Chạy thử băng nghiêng 45° + con lăn với bóng thi đấu thật, 20 bóng liên tục, kể cả dừng băng giữa chừng | 0 kẹt, 0 bóng rơi khỏi chân băng trong 20 bóng ở 45° (lăn ngược ≤30 mm nhờ gờ là bình thường); đo gia tốc lăn ngược thật để hiệu chuẩn số 4,16 m/s² |
| K-A3 | Đọc màu tại cửa dừng | TCS3200 đọc bóng cam/xanh đã dừng tại cửa đọc, mỗi màu 20 lần | ≥19/20 đúng mỗi màu; xác định thời gian dừng tối thiểu |
| K-A4 | Mô-men tay ở tư thế vươn xa nhất | Tính + thử tải: tay cầm bóng ở tư thế đặt R3 (vai ~80°, khuỷu duỗi) | MG996R giữ được bóng + tay không sụt góc trong 5 s |
| K-A5 | Kẹp SG90 giữ bóng khi di chuyển | Kẹp bóng, di chuyển tay theo quỹ đạo thật 20 lần | 0 lần tuột |
| K-A6 | R01 ở 3 tư thế trên mô hình thật | Đo bao hình bằng thước khi tay ở thu gọn / cắm cờ / đặt R3 | Cả 3 tư thế ≤500 mm một chiều, ≤850 mm cao; cất ≤295 mm (biên ≥14 mm); cắm cờ danh nghĩa ≥9,5 mm, lỗ xa nhất đúng giới hạn 500 mm (biên 0 — phụ thuộc V-29) |

Giả định mở (V-A1–V-A7 trong bản thảo): lỗ cờ ~200 mm (K-A1); bóng Ø~40 lăn được trên băng 35–40° (K-A2); TCS3200 đọc đúng khi bóng dừng ≥0,5 s (K-A3); MG996R đủ mô-men ở tư thế vươn xa (K-A4); sân đủ bóng trong tầm hút + đồng đội ~55–60đ/lượt; khay 1 bóng là đủ (trạm đọc + gắp đơn; bóng tiếp theo chờ ở đỉnh băng — Lệnh 04); cờ cắm bằng tay không cần ray dẫn hướng.

---

## MẪU B — Hút hông + vít tải đứng + tháp xoay + tay 1 bậc tự do

> Mẫu DUY NHẤT giữ leo. Mục tiêu ~242đ, hệ số ×1,10 (chỉ robot leo).

### B.1. Nguyên lý hoạt động

Robot hút bóng ở hông trái bằng con lăn/scoop, vít tải đứng nâng bóng lên khay chờ (Z~300 mm), cảm biến màu ở cửa ra vít tải phân luồng cam/xanh, tháp xoay + tay 1 bậc tự do gắp từng bóng ở khay và đặt vào rãnh núi (xanh) hoặc Khu Chữa Cháy (cam), tay tháp tự cắm cờ, cuối trận tời vít vô tận kéo robot treo trên thanh thang. Một chuỗi nâng–chờ–đặt duy nhất phục vụ cả hai loại bóng, không cần súng.

### B.2. Chuỗi cơ cấu

| Khâu | Làm gì | Bằng gì | Chuyển động |
|---|---|---|---|
| Hút | Gom bóng sàn vào miệng hút | Con lăn cao su + scoop hông trái, miệng rộng ~120 mm, sát sàn (khe ~5 mm) | Con lăn quay cuốn bóng vào (M3) |
| Truyền | Nâng bóng sàn → Z~300 mm | Vít tải ĐỨNG Ø50 trong ống Ø56, bước vít ~45 mm, trục đứng sát hông trái | Vít quay, bóng xoắn ốc đi lên (M3, chung đai với con lăn) |
| Chờ / phân loại | Giữ 2 bóng, tách cam/xanh | Khay chờ 2 ngăn ở Z~300 mm; TCS3200 ở cửa ra vít tải; nắp lật phân luồng (S4) | Nắp lật gạt bóng sang ngăn cam hoặc ngăn xanh |
| Tay servo | Gắp 1 bóng, đưa vào khu | Tháp xoay (S1 slew) + tay 1 bậc tự do (S2) + cốc nhả (S3), cốc Ø~60 mm | Tháp xoay ±180°, tay nâng/hạ ~0–85°, cốc mở nhả bóng |
| Cắm cờ | Cắm cờ vào lỗ Ø45 trên núi | Tay tháp gắp cờ (cờ nạp sẵn lúc bắt đầu), đưa tới lỗ, ấn xuống | Tay hạ + ấn thẳng đứng, không ray riêng |
| Leo | Treo robot trên thanh thang | Móc thụ động gập sát thân + tời vít vô tận (M4) | Móc lên thanh, tời kéo robot lên, tự khóa |

**Vì sao vít tải đứng thay băng nghiêng:** băng nghiêng cần chiều dài dốc lớn để lên Z~300 mm (góc <30° → dài >600 mm, chiếm gần hết thân), bóng dễ lăn ngược khi băng dừng. Vít tải đứng chiếm mặt bằng chỉ Ø56 mm, bóng bị kẹp giữa rãnh vít và thành ống nên không lăn ngược, dừng giữa chừng vẫn giữ bóng, nâng thẳng đứng đúng vào khay chờ trên cao. **Vì sao bỏ súng:** tháp + tay đã làm được cả 2 loại bóng, súng thêm khối lượng/điểm fail.

### B.3. Bao hình + tầm với + góc làm việc chính

| Hạng mục | Số liệu bao |
|---|---|
| Thân robot (thu gọn) | 280 × 280 × 450 cao (tháp gập) |
| Vít tải / ống | Vít Ø50, ống Ø56, cao 300 (sàn → Z~300); đặt sát hông trái, trong bao 280 |
| Khay chờ | 2 ngăn, cao độ Z~300, mỗi ngăn 1 bóng; cửa ra vít tải → ngăn qua nắp lật S4 |
| Tháp xoay | S1 slew, xoay ±180°, trục tháp ở tâm thân, cao tháp ~380 khi gập |
| Tay 1 bậc (S2) | Dài ~350, góc làm việc 0–85° so với phương ngang; cốc nhả S3 ở đầu tay |
| Tầm với ngang tối đa | Tay vươn khỏi mép thân ≤200 mm (cắm cờ / đặt bóng rãnh ngoài) |
| Móc leo | Móc thụ động gập sát thân, vươn lên thanh thang cao 650 mm; tời vít vô tận M4 |
| Chiều cao khi leo | Đỉnh thân ≤~620 mm (treo dưới thanh 650 mm), giới hạn 850 mm |

**Kiểm tra R01 ở 3 tư thế:**

| Tư thế | Kích thước | Giới hạn | Biên | Kết luận |
|---|---|---|---|---|
| Thu gọn (lúc bắt đầu) | 280 × 280 × 450 | 300 × 300 × 850 | 20 / 20 / 400 mm | ĐẠT |
| Tay vươn cắm cờ | Dài 280 + 200 = 480, cao ~450 | 500 (một chiều) | 20 mm | ĐẠT, sát giới hạn — studio KHÔNG tăng tầm với |
| Đang leo (treo dưới thanh 650) | Cao ~620, dài 280 | 850 cao | 230 mm | ĐẠT |

**Điều kiện bổ sung sau kiểm tra độc lập:** tháp đặt ở tâm thân (cách mép trước ~140 mm) mà tay dài ~350 mm thì vươn qua mép = 210 mm, không phải ≤200 mm như bản thảo ghi — trường hợp xấu dài 490 mm, biên chỉ còn 10 mm (vẫn đạt). Studio chốt vị trí tháp lùi ≥150 mm khỏi mép trước, hoặc tay hiệu dụng ≤340 mm. Không có nòng nên không lặp lỗi v3 (cờ + nòng 85° = 503,0 mm FAIL).

### B.4. Ngân sách cổng (4 TT + 5 servo — S5 dự phòng)

| Cổng | Cơ cấu | Ghi chú |
|---|---|---|
| M1 / M2 | Bánh trái / phải | Chạy |
| M3 | Con lăn hút + vít tải đứng | CHUNG qua dây đai, đồng bộ nhịp cấp–nâng |
| M4 | Tời leo (vít vô tận) | Tự khóa, không pawl |
| S1 | Tháp xoay (slew) | ±180° |
| S2 | Tay 1 bậc tự do | 0–85° |
| S3 | Cốc nhả | Mở/đóng cốc |
| S4 | Nắp lật khay chờ | Phân luồng cam/xanh |
| S5 | Dự phòng | Chưa gán — giữ trống cho sửa chữa sau thử nghiệm |

M3 chung đai giải phóng đúng 1 cổng TT (M4 dành cho tời leo), đồng thời khóa nhịp hút–nâng thành một tốc độ duy nhất nên bóng vào vít cách nhịp, giảm nguy cơ 2 bóng chui cùng lúc. Giá phải trả: không chỉnh độc lập tốc độ hút và vít — chấp nhận được vì tỉ số đai cố định đã tính theo bước vít 45 mm.

### B.5. Điểm đóng góp theo luật V4 trong 180 s (hệ số ×1,10 — chỉ robot leo)

| Lượt | Thời gian | Việc làm | Điểm |
|---|---|---|---|
| 1 | 0–35 s | Hút 4 cam → thả Khu Chữa Cháy | 4×5 = 20 |
| 2 | 35–75 s | Hút 3 cam + 1 xanh → 3 cam vào Khu CC, 1 xanh R1 | 15 + 5 = 20 |
| 3 | 75–120 s | Như lượt 2 (3 cam + 1 xanh R1) | 15 + 5 = 20 |
| 4 | 120–160 s | Hút 2 xanh → R2, tay cắm cờ | 2×10 + 20 = 40 |
| Leo | 160–180 s | Móc + tời treo hoàn toàn trong Khu Đất | Hệ số +0,10 |
| **Tổng robot** | | 10 cam + 4 xanh (2 R1, 2 R2) + cờ | **100đ** |

Điểm trận: điểm nhiệm vụ = robot 100 + 2 đồng đội mỗi lượt ~60đ = 220đ; hệ số leo = 1,0 + 0,10 = 1,10; điểm trận = ⌈220 × 1,10⌉ = **242đ**, chia chung 4 đội. Cờ chỉ 20đ vì chỉ R1/R2 có bóng xanh (R3 trống), không đủ điều kiện 40đ. Mẫu B chỉ nhắm R1/R2 (đủ 100đ robot); R3 để đồng đội hoặc bản sau. *(Đã kiểm chứng lại toàn bộ: bóng, điểm, timeline 35+40+45+40+20 = 180 s, phép nhân 220×1,10 = 242 — đều đúng.)*

### B.6. Tính khả thi + rủi ro lớn nhất

Khả thi tổng thể: cơ cấu đều là chi tiết quen thuộc (vít tải, slew, tay 1 bậc), không có súng lò xo, không có sear một điểm, không bắt servo gánh tải nặng. Điểm yếu nhất là vít tải + TCS3200 — cả hai đều phải thử với bóng thật trước khi vẽ.

| # | Rủi ro | Mức độ | Giảm thiểu |
|---|---|---|---|
| R-B1 | Kẹt vít tải khi 2 bóng chui cùng lúc | Cao | Cửa vào hẹp 1 bóng (~55 mm), đai chung M3 đồng bộ nhịp, cửa xả sự cố ở chân ống |
| R-B2 | TCS3200 đọc sai màu | Cao | Đọc ở cửa ra vít tải khi bóng dừng trong khay; nếu đọc lỗi, S4 mặc định gạt sang ngăn cam (sai vị trí −3đ còn hơn kẹt chuỗi) |
| R-B3 | Tháp xoay lệch tâm khi robot bị va | Trung bình | S1 slew có phanh giữ vị trí; tay đặt bóng ở tốc độ chậm, cốc nhả rộng Ø60 tha sai số ±10 mm |
| R-B4 | Tời leo thiếu mô-men | Cao | Tời vít vô tận tự khóa, KHÔNG dùng pawl (trả lời trực tiếp lỗi U3-P0-08 của v3); M4 là TT (mô-men lớn hơn servo nhiều); tính theo mô-men làm việc thực |
| R-B5 | Tay 1 bậc với không tới R3 | Trung bình | Mẫu B chỉ nhắm R1/R2 (đủ 100đ robot); R3 để đồng đội hoặc bản sau |
| R-B6 | Hút hông bỏ sót bóng khi sân đông | Thấp | Miệng hút rộng 120 mm, chạy quét chậm |

**Điều kiện bổ sung sau kiểm tra độc lập:**
1. **Thiếu chỗ giữ cờ:** cờ cắm ở lượt 4, nhưng lượt 1–3 tay tháp bận đặt bóng — vậy cờ để ở đâu trong lượt 1–3, và bước "lấy cờ" trước lượt 4 là gì? Bản thảo không mô tả. Studio phải thiết kế giá giữ cờ trên thân + bước lấy cờ vào timeline lượt 4 trước khi vẽ.
2. **Ngân sách leo 20 s chưa chứng minh:** v3 cần ~76 s cho pha leo; timeline B không tính thời gian chạy từ khu bóng tới thanh thang. Nếu leo lố giờ hoặc thất bại, hệ số rơi về ×1,00 → điểm trận 242đ → 220đ. Phải đo/chứng minh thời gian leo (móc + tời + di chuyển tới thang) trước khi vẽ; phương án dự phòng: bắt đầu leo sớm hơn bằng cách rút ngắn lượt 4.
3. **Điểm đọc màu phải là điểm DỪNG thật:** K-B3 phải thử đọc với vít tải ĐANG CHẠY; nếu trượt, thêm cửa dừng ở cửa ra (như mẫu A).

### B.7. Việc cần kiểm chứng trước khi studio vẽ

| # | Việc | Cách kiểm chứng | Tiêu chí đạt |
|---|---|---|---|
| K-B1 | V-29: vị trí lỗ cờ thật | Đo trên núi thật: khoảng cách lỗ Ø45 tới chân núi | Sai số ≤±10 mm so với giả định ~200 mm; nếu lệch, sửa tầm với tay |
| K-B2 | Vít tải với bóng thật | Chế vít Ø50/ống Ø56 thử, cho 10 bóng chạy liên tục | 0 kẹt / 10 bóng; thời gian nâng 1 bóng ≤3 s |
| K-B3 | Đọc màu ở cửa ra vít tải | TCS3200 đọc bóng cam/xanh khi bóng dừng trong khay, ánh sáng sân — **thử cả khi vít tải đang chạy** | Đúng ≥9/10 lần mỗi màu; ghi rõ khoảng cách đọc và thời gian ổn định |
| K-B4 | Mô-men tời leo với tải thật | Treo robot (khối lượng thật) bằng tời vít vô tận M4, đo dòng/mô-men | Nâng được toàn bộ khối lượng + biên độ ≥30%; tự khóa khi ngắt điện (không tụt) |
| K-B5 | Tay đặt bóng vào R1/R2 | Mô hình núi đúng kích thước (~400×400, đỉnh Z≈160), tay đặt 10 bóng | Rơi đúng rãnh ≥9/10; không bóng sai vị trí (−3đ) |
| K-B6 | Móc leo + thanh 1300 mm ở cao 650 mm | Móc thử lên thanh thật, treo 30 s | Không trượt, không tuột; chiều cao robot ≤850 mm |

Giả định mở (V-B1–V-B8 trong bản thảo): lỗ cờ ~200 mm (K-B1); bóng vừa ống Ø56 (Ø ≲50 mm); đồng đội mỗi lượt ~60đ; khối lượng robot đủ nhẹ để 1 TT tời lên; TCS3200 phân biệt được cam/xanh khi bóng dừng dưới ánh sáng sân; rãnh R1/R2 chứa đủ bóng mẫu B đặt; thanh thang chịu được 2 robot treo cùng lúc; cốc nhả Ø~60 mm tha sai số ±10 mm.

---

## MẪU C — Hút gầm + băng tải ngang + tay thò thụt 3 đoạn

> Mẫu có HỒ SƠ KỸ THUẬT CHẮC NHẤT (mọi hình học/mô-men đã tính lại khớp 100%). Không súng, không leo. Mục tiêu 215đ, hệ số ×1,00, kỳ vọng thực tế 235–255đ nhờ lượt bóng thứ hai.

### C.1. Nguyên lý hoạt động

Robot chạy đè lên đống bóng như máy hút bụi đi qua đống bụi: bóng chui qua khe hở gầm (46 mm) dưới bụng xe, con lăn thấp phía trước cuốn bóng lên dốc vào băng tải ngang hình đường đua (racetrack) ở cao độ thấp (Z=60); băng tải đưa bóng theo một hàng đơn tới trạm chờ ở cuối làn 2; MỘT cảm biến màu TCS3200 duy nhất tại cửa hút đọc màu từng bóng khi vào, phần mềm giữ hàng đợi FIFO — tay luôn lấy bóng đầu hàng đợi; tài xế lập kế hoạch mục tiêu (Khu Chữa Cháy / R1 / R2 / R3) theo đúng thứ tự hàng đợi; tay thò thụt 3 đoạn + khớp nghiêng + kẹp 2 ngón gắp bóng ở trạm chờ và đặt thẳng vào rãnh (hoặc thả bóng cam vào Khu Chữa Cháy); cờ được kẹp trong tay ngay từ lúc setup, đặt TRƯỚC TIÊN, nhả bằng chính servo kẹp (không Bowden, không ray cờ riêng); leo HOÃN — thời gian leo được dùng cho lượt bóng thứ hai.

**Trình tự trận đấu (chiến thuật chốt): CỜ TRƯỚC, BÓNG SAU.** Sau khi hút bóng, kẹp bận mang bóng nên không thể mang cờ; khi cờ đã cắm thì tay rảnh hoàn toàn cho bóng. Nếu lượt cờ thất bại, lái thả cờ xuống sàn (mất điểm cờ) và chuyển sang bóng — không kẹt trận đấu.

### C.2. Chuỗi cơ cấu

| Khâu | Làm gì | Bằng gì | Chuyển động |
|---|---|---|---|
| (a) Hút gầm | Xe chạy đè lên đống bóng; bóng chui qua khe gầm 46 mm; con lăn cuốn bóng lên dốc vào băng tải | Khung bụng cao (mặt dưới sàn bụng Z=46); cửa hút trước rộng 200 mm, cao 46 mm; con lăn Ø44 dài 196 mm (M3) ở mép trước, trục Z=46 | Con lăn quay (mặt trên lăn về phía sau + lên trên) cuốn bóng lên dốc; xe chạy 0,51 m/s khi hút |
| (b) Dốc vào | Bóng lăn từ sàn (Z=0) lên mặt băng (Z=60) | Tấm dốc Formex, Y 25–130, Z 0→60, rộng 44 mm, dốc ~30°, có gờ dẫn 2 bên | Bóng lăn/trượt lên dốc nhờ con lăn đẩy + bóng sau đẩy bóng trước; dốc có khía chống lăn ngược |
| (c) Băng tải ngang (racetrack) | Đưa bóng một hàng đơn từ dốc tới trạm chờ, giữ đúng thứ tự hút vào | 1 băng tải vòng kín hình đường đua nằm ngang, mặt băng Z=60, rãnh rộng 44 mm (bóng Ø40 + 2 mm/bên): làn 1 (X 98–142) chạy từ sau dốc ra sau, cua U 180° ở đuôi, làn 2 (X 148–192) chạy từ sau về trước; dẫn động M4 qua puli; nắp khay mica trong để lái nhìn thấy hàng đợi bằng mắt | Băng chạy 1 chiều, tốc độ thấp (~0,2 m/s); bóng đi hết vòng đua thì tới trạm chờ; KHÔNG có cửa phân luồng vật lý |
| (d) Đọc màu + FIFO phần mềm | Đọc màu từng bóng khi vào; giữ hàng đợi; báo cho lái | CHỈ MỘT cảm biến TCS3200 (GY-31) tại cửa hút, mắt nhìn ngang qua rãnh 44 mm, mắt–mặt bóng 15 ±2 mm; còi buzzer; nút PS2 "đồng bộ lại hàng đợi" | Bóng lăn qua cửa hẹp với tốc độ thấp → đọc 2 lần/bóng, 2 lần đồng ý mới ghi vào hàng đợi; nếu 2 lần khác nhau → ghi "không rõ", còi báo dài, lái quyết bằng mắt. Hàng đợi hiển thị bằng còi (cam 1 bíp / xanh 2 bíp cho bóng ĐẦU hàng đợi) + nhìn trực tiếp qua nắp mica |
| (e) Trạm chờ + ngón chặn | Giữ bóng đầu hàng đợi đứng yên để tay gắp; các bóng sau xếp hàng chờ | Trạm chờ tại cuối làn 2 (X=170, Y=60, bóng tâm Z=80); ngón chặn S4 (SG90) chặn trước trạm; vách rãnh 44 mm giữ bóng một hàng | S4 đóng → bóng dừng ở trạm; tay gắp xong → S4 mở ~1 s cho bóng tiếp theo tiến vào trạm → S4 đóng lại. S4 KHÔNG bao giờ mở khi tay đang ở trong trạm |
| (f) Tay thò thụt | Đưa kẹp tới trạm chờ, tới từng rãnh, tới lỗ cờ | Tay 3 đoạn × 180 mm (PETG/Formex, tiết diện hộp), đế tay tại (X=170, Y=235, Z=210) trên trụ sau; S1 (MG996R) truyền động bằng bánh răng–thanh răng đoạn 1 + cáp đồng bộ 2:1 cho đoạn 2–3; chồng lấn ≥40 mm/khớp khi duỗi hết | Thò/thụt dọc trục tay: cất L=185 mm → duỗi tối đa L=460 mm; hành trình 275 mm |
| (g) Khớp nghiêng | Đưa đầu tay lên/xuống đúng cao độ rãnh (R1 thấp, R3 cao, cờ cao nhất) | Khớp nghiêng S2 tại đế tay: MG996R + giảm tốc 4:1; góc làm việc −35°…+15° (0° = nằm ngang, hướng về phía trước) | S2 quay tới góc làm việc rồi KHÓA vị trí; chỉ đổi góc khi tay đã thụt về gần vị trí cất hoặc khi không mang bóng nặng |
| (h) Kẹp 2 ngón | Gắp bóng Ø40 ở trạm chờ; gắp/giữ cột cờ Ø10; thả bóng/cờ đúng chỗ | Kẹp 2 ngón S3 (SG90), ngón có rãnh V kép (rãnh lớn ôm bóng Ø40, rãnh nhỏ ôm cột cờ Ø10); tâm bóng thấp hơn trục đầu tay 25 mm | S3 đóng → kẹp; S3 mở → thả. Nhả cờ = S3 mở kẹp (nguồn lực servo trực tiếp ~12 N — KHÔNG qua Bowden, KHÔNG qua cam thụ động) |
| (i) Đặt bóng / cắm cờ | Đặt bóng vào R1/R2/R3; thả bóng cam vào Khu Chữa Cháy; cắm cờ vào lỗ đỉnh núi | Chính tay (f)+(g)+(h); robot áp sát chân núi, mặt trước TÌ VÀO chân núi (gap = 0 — luật cho robot chạm/tì vào núi, cấm leo/đứng lên núi); với bóng cam: tay thụt ngắn, mở kẹp thả bóng xuống sàn Khu Chữa Cháy ở cao độ thấp | Tay duỗi tới L/góc của mục tiêu (bảng §C.3) → S3 mở → tay thụt về. Cờ: tay duỗi tới lỗ (L=442, +11°), S3 mở, cột cờ rơi 45 mm vào lỗ |

**Sai lệch duy nhất so với brief gốc (đã chấp nhận, có tính toán):** brief chốt tay "2 đoạn thò thụt, duỗi 150→300 mm", nhưng kiểm tra hình học cho thấy 300 mm KHÔNG tới được R3 (cần L≈347 mm) và lỗ cờ (cần L≈442 mm). Mẫu C chốt **tay 3 đoạn × 180 mm, cất 190 mm, duỗi tối đa 460 mm, chồng lấn ≥40 mm/khớp** — thay đổi KÍCH THƯỚC, không đổi hướng (vẫn tay thò thụt + khớp nghiêng + kẹp, vẫn bỏ súng, vẫn hoãn leo). Mọi số tầm với trong mẫu này dùng bộ số mới này, nhất quán toàn file.

### C.3. Bao hình + tầm với + góc làm việc chính (BẢNG SỐ ĐÓNG BĂNG — studio vẽ theo bảng này)

Hệ tọa độ: X 0–240 (trái→phải, nhìn từ sau), Y 0–260 (0 = mặt trước, 260 = mặt sau), Z 0 = mặt sàn. Mọi kích thước mm, góc độ. **Một nguồn sự thật duy nhất:** nếu studio phát hiện mâu thuẫn nội bộ, bảng này là chuẩn; sửa tài liệu này trước, không sửa bản vẽ theo số lẻ.

| Hạng mục | Số chốt |
|---|---|
| Khung cất | X 0–240; Y 0–260; Z 0–450. Bánh Ø65 ngoài khung (tâm X=−13/253) → rộng tổng 292 |
| Khe hở gầm | Mặt dưới sàn bụng Z=46 → khe 46 mm (bóng Ø40 chui qua, hở 6 mm phía trên bóng) |
| Cửa hút | X 20–220 (rộng 200), Z 0–46 |
| Con lăn hút | Ø44, dài 196 (X 22–218), trục (Y=15, Z=46), M3 |
| Dốc vào | Y 25–130, Z 0→60, rộng 44, dốc ~30° |
| Băng tải racetrack | Mặt băng Z=60; rãnh rộng 44; làn 1 X 98–142 (tâm 120), Y 130–230; cua U tâm Y≈230, bán kính đường tâm ~40; làn 2 X 148–192 (tâm 170), Y 230–60; tổng đường đi ~500 mm |
| Trạm chờ | (X=170, Y=60), bóng tâm Z=80; ngón chặn S4 ngay trước trạm |
| Sức chứa vận hành | 8 bóng (đường băng chứa ~11 chỗ, chừa ≥1 khoảng trống ở cua U — không nhồi kín) |
| Cảm biến màu | TCS3200 tại cửa hút, mắt–mặt bóng 15 ±2 mm; đọc 2 lần/bóng |
| Đế tay | (X=170, Y=235, Z=210), trên trụ sau |
| Tay thò thụt | 3 đoạn × 180 mm; cất L=185 (đầu tay Y=50); duỗi tối đa L=460; chồng lấn ≥40 mm/khớp |
| Khớp nghiêng S2 | MG996R + giảm tốc 4:1; góc làm việc −35°…+15° |
| Kẹp S3 | SG90, 2 ngón, rãnh V kép (Ø40 / Ø10); tâm bóng thấp hơn trục đầu tay 25 mm |
| Cờ | Cột Ø10×140, đế Ø30; kẹp trong tay từ lúc setup; đặt cờ trước tiên |
| Khối lượng tay + kẹp (ngân sách) | ≤0,70 kg (để mô-men S2 trong giới hạn làm việc — đo ở V-C8) |

**Tầm với + góc làm việc (tính từ đế tay (Y=235, Z=210); đầu tay = tâm bóng + 25 mm Z; đã tính lại độc lập, khớp 100%):**

| Mục tiêu | Đầu tay (Y, Z) | L (mm) | Góc S2 |
|---|---|---|---|
| Lấy bóng ở trạm chờ | (60, 105) | 204 | −31° |
| Đặt R1 (tâm bóng Y=−13, Z=35) | (−13, 60) | 290 | −31° |
| Đặt R2 (tâm bóng Y=−80, Z=115) | (−80, 140) | 323 | −13° |
| Đặt R3 (tâm bóng Y=−110, Z=150) | (−110, 175) | 347 | −6° |
| Cắm cờ (đáy cột ở miệng lỗ Y=−200, Z=160) | (−200, 290) | 442 | +11° |
| Thả bóng cam (Khu Chữa Cháy) | Tùy vị trí robot; tay duỗi 185–250 mm, góc −20°…−35°, thả ở Z thấp | 185–250 | −20°…−35° |

Tâm bóng các rãnh lấy từ luật: rãnh cao Z 15/95/130 + bán kính bóng 20 mm = tâm 35/115/150 mm.

**Kiểm R01 (3 tư thế, tính từ datum xấu nhất + dung sai worst-case laser ±0,5 / lắp ±1 mm):**

| Tư thế | Dài × Rộng × Cao (danh nghĩa) | Worst-case | Kết luận |
|---|---|---|---|
| Cất (tay thụt hết, cờ kẹp trong tay) | 292 × 260 × 450 | 295 × 263 × 453 | ĐẠT, biên worst 5 / 37 / 397 mm. Lưu ý: rộng 292 do bánh ngoài khung — biên worst chỉ 5 mm, không được nới bánh ra ngoài thêm |
| Vươn cắm cờ (tay duỗi hết L=442, góc +11°) | 292 × 460 × ~310 | 292 × 463 × ~313 | ĐẠT, biên worst 37 mm (danh nghĩa 40 mm). Nếu V-29 đo lỗ ở 220 mm: dài 480, biên 20 mm — vẫn đạt; nếu lỗ ở >237 mm: dài >497, biên <3 mm — PHẢI tính lại |
| Tư thế kết hợp (tay duỗi hết + S2 ở góc làm việc) | Dài nhất chính là tư thế cờ (460); R1/R2/R3 ngắn hơn | Như trên | ĐẠT. Không có tư thế nào vươn 2 chiều cùng lúc; liên động phần mềm: S1 chỉ duỗi khi S2 đã ở góc lệnh; tay không duỗi khi robot đang di chuyển nhanh |

**Gầm cao 46 mm và ổn định:** gầm 46 mm là BẮT BUỘC để bóng Ø40 chui qua. Giá phải trả: trọng tâm cao hơn (ước tính Z≈150–170). Lật ngang: góc lật ≈ atan(133/160) ≈ 40° — an toàn trên sàn phẳng. Lật dọc: ≈ atan(90/160) ≈ 29° — an toàn, nhưng CẤM phanh gấp khi tay đang duỗi hết mang bóng. Rủi ro thực không phải lật mà là BÊNH BÁNH: một bánh lăn lên bóng Ø40 trong lúc hút → mất bám một phía, xe lệch hướng. Giảm bằng: con lăn cuốn bóng đi trước khi bánh tới; lái tấn công đống bóng từ mép, không lao thẳng vào giữa đống cao.

### C.4. Ngân sách cổng (4 TT + 5 servo — S5 dự phòng)

| Cổng | Cơ cấu | Loại | Chức năng |
|---|---|---|---|
| M1 / M2 | Bánh lái trái / phải | TT 1:48, bánh Ø65 | Lái |
| M3 | Con lăn hút gầm | TT 1:48 | Cuốn bóng từ sàn lên dốc vào băng tải; chỉ chạy khi hút |
| M4 | Băng tải racetrack | TT 1:48 (+ puli dẫn động) | Chạy băng tải một chiều, đưa bóng tới trạm chờ |
| S1 | Duỗi/thụt tay | MG996R 180° (+ bánh răng–thanh răng, cáp đồng bộ 2:1) | Thò/thụt 3 đoạn: 185 → 460 mm |
| S2 | Nghiêng tay | MG996R 180° + giảm tốc 4:1 | Góc làm việc −35°…+15° |
| S3 | Kẹp 2 ngón | SG90 180° | Gắp/thả bóng Ø40 và cột cờ Ø10; nhả cờ |
| S4 | Ngón chặn trạm chờ | SG90 180° | Giữ/nhả từng bóng vào vị trí lấy |
| S5 | (DỰ PHÒNG — chưa giao việc) | SG90 | Để trống làm dự phòng thay thế; KHÔNG tự giao thêm chức năng khi chưa họp |
| IO0/IO1 + IO4 | TCS3200 (GY-31) | Cảm biến màu | Đọc màu tại cửa hút |
| Còi buzzer | Báo màu bóng đầu hàng đợi | — | Cam 1 bíp / xanh 2 bíp; "không rõ" báo dài |
| Nút PS2 | "Đồng bộ lại hàng đợi" | — | Lái bấm khi nghi hàng đợi lệch |

Tổng: TT 4/4, servo 5/5 (S1, S2 MG996R; S3, S4 SG90; S5 SG90 dự phòng), cảm biến 1, microswitch 0 (không dùng công tắc hành trình — dừng tay bằng cữ cơ khí + hẹn giờ + dòng stall; nếu studio thấy cần công tắc giới hạn cho S1 thì phải họp phân bổ lại, không tự thêm cổng).

### C.5. Điểm đóng góp theo luật V4 trong 180 s (hệ số ×1,00 — hoãn leo)

**Lượt 1 đầy (khay 8 bóng: 5 cam + 3 xanh — thành phần 8 bóng là GIẢ ĐỊNH, màu hút được phụ thuộc Hộp Phân Phối và đống bóng trên sàn):**

| Nhiệm vụ | Cách làm | Điểm |
|---|---|---|
| Cờ (đặt trước tiên) | Kẹp trong tay từ setup → duỗi tới lỗ (L=442, +11°) → S3 mở → cột rơi vào lỗ | 20đ, lên **40đ** khi cả 3 rãnh đều có ≥1 bóng xanh (R1+R2+R3 trong lượt này) |
| 5 bóng cam → Khu Chữa Cháy | Tay lấy từng bóng cam ở trạm chờ → thụt ngắn → thả vào ô sàn Chữa Cháy | 5 × 5đ = **25đ** |
| 1 bóng xanh → R1 | Tay duỗi L=290, góc −31° | 1 × 5đ = **5đ** |
| 1 bóng xanh → R2 | Tay duỗi L=323, góc −13° | 1 × 10đ = **10đ** |
| 1 bóng xanh → R3 | Tay duỗi L=347, góc −6° | 1 × 15đ = **15đ** |
| **Tổng robot (lượt 1)** | | **95đ** (25 + 30 + 40) |
| Liên minh (mục tiêu trung thực) | Robot này 95đ + đồng minh 2 lượt × 60đ = 120đ | **215đ nhiệm vụ** |
| Điểm trận | 215 × 1,00 (không leo) | **⌈215⌉ = 215đ** |

*(Số đã sửa sau kiểm tra độc lập: bản thảo ghi 220đ do cộng trùng +5đ "đồng minh điền 1 bóng vào R1 nếu robot thiếu xanh" — khoản +5đ đó chỉ xảy ra khi robot thiếu xanh, mà khi đó robot không đạt 95đ. Tổng đúng là 95 + 120 = 215đ.)*

**Timeline 180 s:** đặt cờ 20 s + hút lượt 1 (8 bóng) 30 s + đặt 8 bóng lượt 1 25 s + di chuyển về đống bóng 10 s + hút lượt 2 30 s + đặt bóng lượt 2 25 s + đệm/xử lý sự cố 40 s = 180 s. *(Đã thống nhất theo bảng: lượt 2 = 55 s làm việc, đệm = 40 s.)*

**Upside lượt 2 (KHÔNG lập kế hoạch theo số này — chỉ ghi khả năng):** lượt 2 đầy thêm tối đa ~55đ bóng (5 cam 25đ + 3 xanh 30đ, nếu rãnh còn chỗ — sức chứa luật còn rất nhiều sau lượt 1) → nhiệm vụ lên tới ~270đ. Thực tế lượt 2 thường chỉ được một phần (hết bóng đúng màu, kẹt hàng đợi, hết đệm) — kỳ vọng thực tế +20–40đ → **235–255đ nhiệm vụ**.

**Chi phí điểm của việc "xả" bóng sai màu trong FIFO (nêu rõ):** hàng đợi là thứ tự hút vào — tài xế KHÔNG chọn được màu bóng đầu hàng đợi, chỉ chọn được ĐIỂM ĐẾN trong 4 điểm đến hợp lệ (Khu Chữa Cháy, R1, R2, R3). Cần cam mà đầu hàng đợi là xanh → đặt xanh vào R1 (5đ) thay vì cam vào Chữa Cháy (5đ): **0đ**. Cần xanh (R2/R3) mà đầu hàng đợi là cam → thả cam vào Chữa Cháy (5đ) thay vì xanh vào R2 (10đ)/R3 (15đ): **5–10đ cơ hội**; nếu đó là bóng xanh CUỐI CÙNG của khay thì rãnh cao mất luôn + cờ có thể tụt 40đ→20đ. Cần xanh để mở khóa cờ 40đ mà cả khay toàn cam → cờ ở mức 20đ: **−20đ** (trường hợp xấu nhất của FIFO + thành phần khay lệch). Đọc màu SAI (hàng đợi lệch 1 vị trí) → 0–10đ/bóng sai + thời gian đồng bộ lại (~5 s); xấu nhất nếu thả nhầm vào vị trí sai (xanh vào Chữa Cháy / cam lên núi): **−3đ + mất giá trị bóng (5–15đ)**. Cách giảm: (1) lái NHÌN THẤY màu thật ở trạm chờ qua nắp mica trước khi gắp — kiểm chứng cuối bằng mắt; (2) tài xế lập kế hoạch theo hàng đợi, không ép hàng đợi theo kế hoạch; (3) chiến thuật hút: chọn đống có màu đang cần; (4) phối hợp liên minh: đồng minh điền xanh vào rãnh của núi này nếu khay robot thiếu xanh.

### C.6. Tính khả thi + rủi ro lớn nhất

**Các số đã tính sơ bộ (đã tính lại độc lập, khớp 100% — chưa đo thật, đo ở §C.7):**
- **S1 (duỗi/thụt):** tải dọc trục ≈ 9 N → pinion r=10 mm → mô-men ≈ 0,09 N·m ≈ 0,9 kg·cm — MG996R (stall danh nghĩa 9,4 kg·cm @6V) dư biên lớn.
- **S2 (nghiêng):** mô-men giữ lớn nhất khi tay nằm ngang, duỗi hết: m=0,70 kg, trọng tâm tay ở ~45% L (0,20 m) → M ≈ 1,37 N·m ≈ 14,0 kg·cm. Với giảm tốc 4:1, servo chịu ≈ 3,5 kg·cm — trong giới hạn làm việc của MG996R (≈40% stall ≈ 3,8 kg·cm), **biên mỏng (~1,1×)**. Kết luận: ngân sách khối lượng tay ≤0,70 kg là ĐIỀU KIỆN; nếu cân thật nặng hơn → tăng giảm tốc lên 5:1 hoặc khoét nhẹ tay. Đo ở V-C8. Không tính mô-men bằng stall như v2.
- **S3 (kẹp):** giữ bóng 2,7 g cần ~0,5 N; giữ cột cờ ~50–80 g bằng ma sát cần ~3 N. SG90 qua tay đòn 15 mm cho ~12 N — đủ.
- **M3 (con lăn):** TT stall 0,8 kg·cm @6V qua con lăn r=22 mm cho lực ~3,6 N — đủ cho 1 bóng + ma sát. **M4 (băng tải):** tải 8 bóng (~22 g) + ma sát; TT qua puli Ø20 cho lực stall ~8 N — đủ. **M1/M2 (lái):** như v3 — xe 0,58 m/s @PWM 80% nhánh A.

| Mã rủi ro | Rủi ro | Nguồn bài học | Cách giảm |
|---|---|---|---|
| R-C1 (P0) | **Bóng kẹt dưới gầm / xe bênh bánh.** Đống bóng cao >1 lớp (>40 mm) chui không lọt khe 46 mm; bóng kẹt nâng một bánh lên, xe mất bám, lệch hướng | Mới (chỉ mẫu C hút gầm) | Tấn công đống từ MÉP, con lăn đi trước, không lao thẳng vào giữa đống cao; mép trước bụng xe vát chéo 30° như lưỡi ủi; con lăn Ø44 đặt TRƯỚC bụng xe (Y=15) cuốn bóng đi trước khi bánh tới; liên động: M3 kẹt >3 s → tự ngắt + còi; thử V-C1 bắt buộc trước khi chốt |
| R-C2 (P0) | **Đọc màu sai trên bóng đang lăn → lệch cả hàng đợi FIFO.** Một lần đọc RGB cần thời gian tích phân dài hơn thời gian bóng lăn qua cảm biến (~0,1–0,2 s) | v2 U-P1-32 (V-10 chỉ thử bóng đứng yên) | Đọc ở cửa hẹp 44 mm, bóng đi chậm (~0,2 m/s); đọc 2 lần/bóng, 2 lần đồng ý mới ghi; khác nhau → "không rõ" + còi dài; kiểm chứng cuối bằng mắt ở trạm chờ; nút PS2 đồng bộ lại; thử V-C2: 20 bóng lăn liên tục, yêu cầu ≥19/20 đúng mỗi màu — trượt thì bắt buộc dừng-đọc 0,5 s/bóng |
| R-C3 (P0) | **Tay thò thụt võng ở tầm với 460 mm.** Đầu tay lệch xuống/lệch ngang → bóng rơi lệch rãnh (dung sai ngang 0–5 mm); cờ lệch khỏi lỗ Ø45 (dung sai 7,5 mm) | v2 U-P0-06 (ray chồng lấn 7,5 mm/khớp → rơ đầu tay ~60 mm) | Chồng lấn ≥40 mm/khớp khi duỗi hết; tiết diện hộp; khe trượt ≤0,5 mm/bên; ngân sách võng đầu tay ≤5 mm khi mang bóng ở L=347 (R3) — đo ở V-C6, trượt thì tăng dày thành hoặc giảm khối lượng tay; lái đặt bóng chậm, tay dừng 1 s cho hết rung mới mở kẹp |
| R-C4 (P0) | **R01 biên 0 do datum sai** (v3: dài cất 296,9 mm tưởng biên 3,1 mm, datum thật làm thành 300,0 — biên 0) | v3 U3-P1-11 | Mọi biên trong §C.3 tính từ datum xấu nhất + dung sai worst-case + V-29 ±20 mm; biên worst nhỏ nhất là 5 mm (rộng cất) và 17 mm (dài vươn cờ với lỗ ở 220 mm). Không chốt số nào có biên worst <5 mm |
| R-C5 | **Đường bóng không liên tục / vùng chết / dốc ngược** | v2 U-P1-23/U-P1-24/U-P1-31 | Rãnh băng tải 44 mm LIÊN TỤC từ dốc tới trạm chờ — một hàng đơn, không thu hẹp cổ; dốc CHỈ chạy lên, không có đoạn phẳng; cua U có vách dẫn liên tục; MỘT datum sàn duy nhất: mặt băng Z=60 |
| R-C6 | **Nhả cờ không có nguồn lực thật** (v3: que dò 10 g ~0,1 N không kéo nổi ~5 N) | v3 U3-P0-12 | Nhả cờ = S3 mở kẹp (servo SG90 trực tiếp ~12 N). KHÔNG dùng Bowden, KHÔNG dùng kẹp thụ động, KHÔNG dùng cam. Liên động: S3 chỉ mở cờ khi tay đã duỗi hết (L≥430) + S2 ở +11° ±3°. Nút nhả cờ riêng trên PS2 (không chung nút thả bóng) |
| R-C7 | **Leo hoãn — mất hệ số.** Không leo = ×1,00 thay vì ×1,10 → mất ~22đ trên 220đ | v3 U3-P0-08, U3-P1-22 | Hoãn là QUYẾT ĐỊNH, không phải lỗi chưa sửa: M4 đã giao cho băng tải; +0,10 ≈ +22đ không đáng ~76 s leo + rủi ro tời/chốt hãm chưa có lời giải tin cậy; 76 s đó dùng cho lượt bóng 2, kỳ vọng +20–40đ — lợi hơn leo. Điều kiện quay lại leo: có thiết kế tời + chốt hãm đã chứng minh được VÀ còn cổng M4 — tức là một mẫu khác, không phải mẫu C. Mẫu C không mang bất kỳ chi tiết leo nào (không móc, không cột, không tời, không cáp) để khỏi mang khối lượng chết lên cao |
| R-C8 (P1) | **Bóng kẹt ở cua U của băng tải đường đua** | Mới (chỉ mẫu C dùng racetrack) | Bán kính đường tâm cua ~40 mm (≥ đường kính bóng); vách cua cao ≥45 mm; tốc độ băng thấp (~0,2 m/s); vận hành chừa ≥1 khoảng trống ở cua; thử V-C3: 20 bóng qua cua, kẹt 0 mới được giữ thiết kế racetrack — trượt thì chuyển sang băng tải thẳng + sức chứa 5–6 bóng |
| R-C9 | **Súng bỏ — mất phương án bắn nhanh** | v3 U3-P0-10/U3-P0-11, v2 U-P0-01/U-P0-08 | Bỏ súng là QUYẾT ĐỊNH theo bài học: súng là nguồn P0 lớn nhất của v1–v3. Tay thò thụt thay súng cho MỌI điểm đến bằng một cơ cấu duy nhất, chậm nhưng xác định (không có phát bắn trượt, không có bóng nảy ra khỏi rãnh). Giá phải trả: robot phải di chuyển tới sát từng mục tiêu (thêm ~10 s di chuyển/lượt — đã tính trong timeline §C.5) |
| R-C10 | **BOM cộng sai / cận dưới** (v2: 1,79 triệu cộng sai, đúng 2,002 triệu; v3: 2,15–2,20 triệu chỉ là cận dưới) | v2 U-P1-06; v3 U3-P1-47 | Cho chi phí theo KHOẢNG, ghi rõ phần nào đã có giá, phần nào chưa — xem §5 |

### C.7. Việc cần kiểm chứng trước khi studio vẽ

Thứ tự đo: đo P0 trước (V-29, V-1, V-C1, V-C2), rồi P1. "MỞ" = chưa có số đo thật nào.

| Mã | Nội dung | Mức | Tiêu chí đạt |
|---|---|---|---|
| V-29 | Vị trí lỗ cờ trên núi thật: cách chân núi, Ø lỗ, sâu lỗ, Z mặt đỉnh, độ phẳng mặt đỉnh, khoảng trống xe tiến trước chân núi | P0 | Đo đủ 9 hạng; **chốt lại L cờ (442 mm) và dài vươn (460 mm)** theo số thật; lỗ >237 mm → tính lại toàn bộ tay cờ |
| V-1 | Kích thước mạch ThingBot thật (L×W, 4 lỗ, Ø lỗ, H_stack, vị trí cổng) | P0 | Đo xong; gá rãnh dài ±15 mm, không khoan lỗ cố định |
| V-2 | Điện áp ra cổng động cơ ở pin 8,4 V, PWM 100%/70% (có hạ áp không) | P0 | Chốt nhánh A (0,58 m/s) hay B (0,44 m/s, timeline giãn ×1,32) |
| V-3 | Kích thước thật động cơ TT (L×W×H, trục, mẫu lỗ) | P0 | Đo xong; chặn cắt gá động cơ + lỗ gá trên vách |
| V-9 | Kích thước thật servo SG90/MG996R + kiểm tra 180°/360° | P1 | Đo xong; chặn cắt gá S1–S4; xác minh stall MG996R/SG90 cho tính ở §C.6 |
| V-C1 | **Thử hút gầm với đống bóng thật (MỚI — P0).** Xe chạy đè lên đống 20 bóng (1 lớp + 2 lớp), con lăn cuốn bóng vào rãnh; thử cả đống ở mép trái/phải cửa hút | P0 | **20/20 bóng vào rãnh, kẹt 0**; xe không bênh bánh quá 10 mm; đống 2 lớp: xe không lao vào giữa đống mà chỉ ăn từ mép. Trượt → đổi góc vát mép bụng / tăng lực con lăn (không hạ gầm — gầm 46 mm là tối thiểu cho bóng Ø40) |
| V-C2 | **Thử độ chính xác đọc màu FIFO trên 20 bóng lăn liên tục (MỚI — P0).** 10 cam + 10 xanh trộn, cho lăn qua cửa hút ở tốc độ băng (~0,2 m/s), đọc 2 lần/bóng | P0 | **≥19/20 đúng mỗi màu**; 2 lần đọc đồng ý ≥19/20. Trượt → bắt buộc dừng-đọc 0,5 s/bóng |
| V-10 | TCS3200 tĩnh: khoảng cách đọc + độ chính xác (bóng 30–60 mm, 20 lần/màu, ánh sáng sân) | P1 | ≥19/20 đúng khi bóng ĐỨNG YÊN (làm chuẩn trước V-C2) |
| V-C3 | **Thử cua U băng tải (MỚI — P1).** 20 bóng qua đường đua đầy đủ (dốc → làn 1 → cua U → làn 2 → trạm chờ) | P1 | **Kẹt 0/20**; bóng không văng khỏi rãnh ở cua. Trượt → chuyển băng tải thẳng + sức chứa 5–6 bóng |
| V-34 | Hàng đợi màu FIFO: hút + phân loại + đặt 10 quả (lái theo còi + nhìn trạm chờ + nút PS2 đồng bộ) | P1 | **Đặt nhầm ≤1 quả/10** mới được giữ FIFO; >1/10 sau hiệu chỉnh TCS + tập lái → họp phương án dự phòng (cửa phân luồng vật lý — cần cổng) |
| V-C4 | **Thử lấy bóng ở trạm chờ (MỚI — P1).** Tay gắp bóng ở trạm 10 lần, bóng tiếp theo tự tiến vào trạm sau mỗi lần gắp | P1 | **10/10 gắp được, không làm lệch hàng đợi**; S4 mở/đóng đúng nhịp |
| V-C5 | **Thử đặt bóng vào rãnh trên mô hình núi thật (MỚI — P1).** R1/R2/R3 mỗi rãnh 5 lần, trên núi mô phỏng đúng cao độ luật (Z 15/95/130) | P1 | **5/5 mỗi rãnh**, bóng nằm ổn định, không nảy ra. Trượt → giảm tốc độ thả / hạ thấp điểm thả |
| V-C6 | **Thử võng đầu tay (MỚI — P1).** Tay duỗi hết L=347 (R3) và L=442 (cờ), mang bóng/cờ, đo độ võng đầu tay | P1 | **Võng ≤5 mm** ở R3; lệch ngang đầu tay khi cắm cờ ≤7,5 mm. Trượt → tăng dày thành tay / tăng chồng lấn / giảm khối lượng tay |
| V-C7 | **Thử giữ + nhả cờ (MỚI — P1).** Kẹp giữ cột cờ, xe chạy 2 m + phanh gấp + quay 180° ×5; nhả cờ 5 lần ở tư thế cắm | P1 | **Giữ 5/5 không tuột/xê >1 mm; nhả 5/5 khi S3 mở** |
| V-30 | Thử cắm cờ 5/5 trên núi thật (tay thò thụt + kẹp S3) | P0 | **5/5 lần cắm được**; <5/5 → chỉnh cữ/góc S2 (2 lần) → họp lại |
| V-C8 | **Cân + tính lại mô-men S2 (MỚI — P1).** Cân tay + kẹp thật; tính lại mô-men giữ ở tay ngang duỗi hết theo §C.6 | P1 | Khối lượng tay + kẹp **≤0,70 kg** và mô-men servo sau giảm tốc 4:1 **≤3,8 kg·cm** (40% stall). Trượt → giảm tốc 5:1 hoặc khoét nhẹ tay |
| V-C9 | **Trọng tâm + ổn định (MỚI — P1).** Cân từng cụm, đo CoG; thử xe chạy qua 1 bóng Ø40 dưới gầm; thử phanh gấp khi tay duỗi mang bóng | P1 | CoG Z ≤170 mm; xe không bênh bánh >10 mm khi cán 1 bóng; không lật khi phanh gấp ở tốc độ làm việc |
| V-12 | Tốc độ xe có tải + dòng đỉnh (xe đi 2 m trên thảm EVA, đủ tải) | P1 | Xe 0,58 m/s ±10% (nhánh A); dòng đỉnh ≤3 A |
| V-18 | Hành vi bóng trong khay 1 ngăn (8 bóng, lắc nhẹ/quay gấp) | P1 | Bóng không dồn 1 phía làm lệch hàng đợi; lọt khe → bịt khe (không thêm servo) |
| V-35 | Thử hút 20 bóng liên tục (kẹt 0 ở cổ + cửa hút; bóng vào kênh đơn đúng thứ tự hút) | P1 | **Kẹt 0/20** |
| V-24 | Khối lượng thực từng cụm (cân điện tử sau lắp) | P1 | Chốt tổng khối lượng; dùng cho V-C8/V-C9 |

**Không cần đo (đã bỏ theo mẫu C):** V-6/V-7/V-11/V-15/V-16 (lò xo súng, piston, v₀, nạp lò xo, lực kéo cò — súng đã bỏ); V-8/V-23/V-27 (xà leo, hộp số tời, thời gian leo — leo đã hoãn); V-31/V-32/V-33 (lực kéo ray cờ, kẹp cờ thụ động, võng dầm P15 — ray cờ/dầm đã bỏ; thay bằng V-C6/V-C7/V-C8).

---

## 5. BẢNG SO SÁNH 3 MẪU

| Tiêu chí | A — Băng nghiêng + tay 2 bậc | B — Vít tải đứng + tháp xoay | C — Hút gầm + băng ngang + tay thò thụt |
|---|---|---|---|
| Hút bóng | Con lăn TRƯỚC | Con lăn/scoop HÔNG TRÁI | Khe GẦM + con lăn thấp |
| Truyền bóng | Băng tải NGHIÊNG 35–40° (Z 40→280) | Vít tải ĐỨNG Ø50/ống Ø56 (→Z~300) | Băng tải NGANG racetrack (Z=60) |
| Tay servo | Tay 2 bậc (vai + khuỷu MG996R) | Tháp XOAY ±180° + tay 1 bậc + cốc nhả | Tay THÒ THỤT 3 đoạn + khớp nghiêng + kẹp |
| Phân loại màu | TCS3200 + cửa phân luồng (vật lý) | TCS3200 + nắp lật, khay 2 ngăn (vật lý) | FIFO phần mềm, 1 TCS3200 (không cửa vật lý) |
| Súng lò xo | Bỏ (cả 3 mẫu) | Bỏ (cả 3 mẫu) | Bỏ (cả 3 mẫu) |
| Cờ | Tay tự cắm | Tay tháp tự cắm | Tay thò thụt tự cắm, cờ trước bóng sau |
| Leo | Hoãn | **GIỮ — tời vít vô tận M4** | Hoãn (quyết định, không phải lỗi) |
| Điểm robot (đã kiểm chứng) | **140đ** (trần sau Lệnh 03; điểm thật 0đ tới khi sửa xong 4 P0) | **100đ** | **95đ** |
| Điểm trận mục tiêu (đã kiểm chứng) | **~250–260đ** (×1,00) | **242đ** (×1,10, chỉ khi leo thành công; rớt về 220đ nếu leo fail) | **215đ** (×1,00); kỳ vọng thực tế **235–255đ** nhờ lượt 2 |
| R01 — biên mỏng nhất | 14 mm (cất 281/295, nhánh xuống, khuỷu 77,1°); 19 mm (đặt R3 481/500); cắm cờ 9,5 mm (490,5/500; lỗ xa nhất 214 mm → 500,0 đúng giới hạn) | 10–20 mm (tay vươn cắm cờ) | 5 mm worst-case (rộng cất 295 mm); 37 mm worst-case (vươn cờ) |
| Cổng (4 TT + 5 servo) | 4 + 5, dùng hết, **0 dự phòng** | 4 + 4, **S5 dự phòng** | 4 + 4, **S5 dự phòng** |
| Rủi ro P0 lớn nhất | Bóng lăn ngược/kẹt chân băng (R-A1); đọc sai nếu bóng chưa dừng (R-A2) | Kẹt vít tải (R-B1); ngân sách leo 20 s chưa chứng minh (R-B4/B5) | Bóng kẹt dưới gầm / bênh bánh (R-C1); đọc sai trên bóng lăn → lệch FIFO (R-C2) |
| Độ khó chế tạo | **Dễ nhất** — cơ cấu quen thuộc, toàn chi tiết phẳng/quay đơn giản | **Khó nhất** — vít tải + ống (gia công), tháp xoay (ổ/slew), tời leo | **Trung bình** — băng racetrack + tay thò thụt 3 đoạn (chủ yếu cắt laser + lắp), nhưng hút gầm là kiểu mới chưa từng thử |
| Chi phí ước tính (gồm KIT 2.999.000đ) | **~3,4–3,6 triệu** (vật tư ~400–600k) — ƯỚC TÍNH của điều phối viên, bản thảo A không có BOM | **~3,5–3,8 triệu** (vật tư ~500–800k) — ƯỚC TÍNH của điều phối viên, bản thảo B không có BOM | **~3,4–3,7 triệu** (vật tư 400–700k, theo bản thảo C) + servo ngoài KIT (chưa giá) + pin (chưa giá) |
| Hồ sơ kỹ thuật | Đủ dùng; thiếu tọa độ chính xác (vai tay, R3) | Đủ dùng; 2 khe logic (chỗ giữ cờ, điểm đọc dừng) | **Chắc nhất** — hình học/mô-men tính lại khớp 100%, bảng số đóng băng, rủi ro ghi mã lỗi v1–v3 |

*Lưu ý về chi phí: cả 3 mẫu đều dùng chung KIT 2.999.000đ (mạch ThingBot + 4 TT + PS2 + servo theo shop — NỘI DUNG KIT CHƯA XÁC MINH; nếu KIT thiếu MG996R/SG90 cần dùng thì mua thêm, chưa có giá). Vật tư khung/cơ cấu (Formex, mica, PETG, vít, băng tải, con lăn...) là ước tính — lấy báo giá thật trước khi chốt. Không chốt tổng tuyệt đối khi còn món chưa có giá (bài học v2/v3).*

**3 mẫu khác nhau thật sự:** mọi cặp mẫu đều khác nhau trên ≥3 trong 4 trục (hút / truyền / tay / phân loại). A–B giống nhau nhất ở phân loại (cả 2 đều dùng cửa vật lý sau khi đọc), nhưng khác nhau ở hút/truyền/tay nên vẫn là 2 mẫu khác nhau. Cả 3 đều bỏ súng, đều dùng tay tự cắm cờ — đó là điểm chung do bài học v1–v3 bắt buộc, không phải do thiếu khác biệt.

---

## 6. KHUYẾN NGHỊ

### Mẫu chính: C — Hút gầm + băng tải ngang + tay thò thụt

**Lý do chọn:**
1. **Hồ sơ chắc nhất, đã kiểm chứng độc lập 100%:** mọi hình học tay (L 204/290/323/347/442, góc −31/−31/−13/−6/+11), mọi mô-men (S1/S2/S3/M3/M4), góc lật, biên R01 worst-case — tính lại đều khớp. Đây là mẫu duy nhất có "bảng số đóng băng" làm một nguồn sự thật duy nhất (bài học đắt nhất của v3).
2. **Rủi ro lớn nhất đều quyết định được bằng phép thử rẻ TRƯỚC KHI VẼ:** V-C1 (hút gầm với đống bóng thật) và V-C2 (đọc màu FIFO ≥19/20) — nếu trượt thì loại mẫu C trước khi tốn giờ vẽ của studio. Không có rủi ro nào chỉ phát hiện được sau khi đã cắt vật liệu.
3. **Rẻ nhất (cùng khoảng với A, rẻ hơn B):** ~3,4–3,7 triệu, nhờ bỏ súng + leo + ray cờ.
4. **Còn cổng dự phòng (S5) và còn đường tăng điểm:** lượt bóng thứ hai kỳ vọng +20–40đ → 235–255đ mà không cần thêm cơ cấu mới; S5 trống để sửa sai sau thử nghiệm.
5. **Trung thực về điểm yếu:** FIFO và hút gầm được nêu là P0 với phương án dự phòng cụ thể (dừng-đọc 0,5 s; chuyển băng thẳng + sức chứa 5–6 bóng), không giấu rủi ro.

**Điều kiện tiên quyết trước khi studio vẽ mẫu C:** V-29 (đo lỗ cờ thật) + V-C1 + V-C2 phải ĐẠT. Nếu V-C1 trượt (hút gầm không ăn được đống bóng) → chuyển sang mẫu dự phòng B. Nếu V-C2 trượt → bắt buộc dừng-đọc 0,5 s/bóng (đã có phương án trong bản thảo).

### Mẫu dự phòng: B — Hút hông + vít tải đứng + tháp xoay

**Lý do:** trần điểm cao nhất (242đ) vì là mẫu duy nhất giữ leo; vít tải đứng giải quyết gọn bài toán nâng bóng (không lăn ngược, chiếm ít mặt bằng); M3 chung đai là ý hay (đồng bộ nhịp, giải phóng M4 cho tời). **Điều kiện để B thành mẫu chính:** (1) chứng minh ngân sách leo 20 s (so với 76 s của v3) hoặc rút ngắn lượt 4 để leo sớm; (2) thiết kế giá giữ cờ + bước lấy cờ trước lượt 4; (3) K-B3 thử đọc màu với vít tải đang chạy phải đạt; (4) chốt vị trí tháp (biên cắm cờ thực chỉ 10 mm). Nếu cả 4 điều kiện đều đạt trước khi vẽ, B có thể vượt C nhờ trần 242đ.

### Mẫu thứ ba: A — Băng tải nghiêng + tay 2 bậc

Giữ lại làm phương án thứ ba nếu đội ưu tiên **tốc độ chế tạo và độ đơn giản** hơn điểm số: cơ cấu quen thuộc nhất, dễ chế tạo nhất, không có kiểu hút/truyền nào chưa từng thử. Hạn chế: trần ~220–230đ (đã sửa), hết cổng (0 dự phòng), không có đường leo, timeline mỗi lượt 30 s cho 3 bóng là căng nhất trong 3 mẫu, và biên R01 tư thế cất = 0 mm (phải giữ ≤295 mm). A phù hợp nếu đội cần 1 mẫu "chắc chắn làm được" làm phương án an toàn song song, không phải mẫu chính.

---

## 7. BRIEF CHO GG STUDIO (theo từng mẫu)

### 7.1. Studio phải giao (chung cho cả 3 mẫu)

1. **Mô hình 3D phân rã được** (exploded view): từng cụm tách rời được, xem được đường đi của bóng từ cửa hút tới khu vực mục tiêu và quỹ đạo tay ở mọi tư thế làm việc.
2. **Từng mảnh có vật liệu / độ dày / kích thước:** ghi rõ trên từng chi tiết (ví dụ: Formex 10 mm, mica 5 mm, PETG in 3D, nhôm/thép nếu có) — không để chi tiết nào "chưa rõ vật liệu".
3. **Bản vẽ cắt laser** cho mọi mảnh phẳng (Formex/mica), kèm dung sai cắt (±0,5 mm) và ghi chú lắp ráp.
4. **Video mô phỏng cơ cấu chạy:** hút → truyền → phân loại → tay đưa bóng vào khu → cắm cờ (và leo, nếu mẫu B) — chạy đủ 1 lượt thi đấu mô phỏng, thấy được bóng di chuyển liên tục không kẹt.
5. **Bảng kiểm R01:** đo bao hình mô hình 3D ở MỌI tư thế (thu gọn / tay vươn cắm cờ / tay vươn đặt bóng xa nhất / đang leo nếu có), ghi số đo + biên an toàn từng tư thế — không chỉ ghi "đạt".
6. **Bảng cổng:** liệt kê đúng 4 TT + 5 servo đã phân bổ cho mẫu đó, ghi rõ cổng nào dự phòng (nếu có).

### 7.2. Ràng buộc KHÔNG ĐƯỢC VI PHẠM (chung cho cả 3 mẫu)

- **R01:** cất 300×300×850 mm; trong trận mở rộng tối đa 500 mm MỘT chiều, chiều còn lại ≤300, cao ≤850. Kiểm tra ở mọi tư thế, tính từ datum xấu nhất (mép ngoài bánh xe, đầu tay duỗi hết), cộng dung sai worst-case.
- **Cổng:** tối đa 4 động cơ TT + 5 servo; 1 mạch ThingBot, 1 tay PS2, đúng 2 cell 18650. Không tự thêm cổng, cảm biến hay công tắc khi chưa họp — S5 dự phòng (mẫu B, C) chỉ dùng khi đội ý tưởng đồng ý.
- **Vật liệu:** học sinh tự chế khung và cơ cấu (Formex/mica/PETG/nhựa/gỗ/kim loại/in 3D/cắt laser). Chỉ mua mạch ThingBot + động cơ TT từ Thing Edges; KHÔNG mua kit nguyên bộ. Cấm chi tiết LEGO/VEX/REV.
- **ThingBot bắt buộc ở chung kết quốc gia:** gá mạch giữ dạng rãnh điều chỉnh (±15 mm) vì kích thước mạch thật chưa đo (V-1) — không khoan lỗ cố định theo số đo chưa xác minh.
- **Bóng:** thiết kế theo bóng thi đấu Ø40 mm; khe/rãnh/ống phải vừa bóng với khe hở đã ghi trong từng mẫu (không tự nới).
- **Không súng lò xo:** cả 3 mẫu đều bỏ súng — studio KHÔNG vẽ lại bất kỳ chi tiết súng nào (nòng, piston, lò xo, cò).
- **Cờ:** lỗ cắm cờ Ø45, vị trí lỗ CHƯA đo thật (V-29) — mọi kích thước tay cắm cờ trong tài liệu này đều là CÓ ĐIỀU KIỆN theo V-29; nếu V-29 đo khác giả định thì tính lại trước khi chốt bản vẽ tay cờ.
- **Một nguồn sự thật duy nhất:** mọi số trong bản vẽ phải khớp đúng 1 bộ số trong tài liệu này (mẫu C: bảng §C.3 là chuẩn). Phát hiện mâu thuẫn → báo lại đội ý tưởng, không tự sửa bản vẽ theo số lẻ.

### 7.3. Lưu ý riêng từng mẫu (studio đọc kỹ trước khi vẽ)

**Mẫu A — Băng tải nghiêng + tay 2 bậc:**
- Giữ tay gập + cờ dọc ≤295 mm ở tư thế cất (biên ≥5 mm) — bản thảo ghi 300 mm là đúng giới hạn, không có biên.
- Tay vươn đặt bóng R3: **đo lại bằng code sau Lệnh 03** (số cũ ≤470 mm theo băng 35° đã bị loại) — không kéo dài tay thêm, không thêm phụ kiện đầu tay.
- Thiết kế liên động dừng băng khi khay chờ đầy (khay chỉ 2–3 bóng) bằng kỷ luật lái + cữ cơ khí — không thêm cảm biến khi chưa họp (đã hết cổng).
- Gờ băng ≥15 mm, khoảng cách gờ < đường kính bóng; tấm chặn cong ở chân băng, khe hở ≤5 mm.
- Vai/khuỷu dùng MG996R; SG90 chỉ kẹp, không chịu tải nâng.

**Mẫu B — Vít tải đứng + tháp xoay:**
- Chốt vị trí tháp lùi ≥150 mm khỏi mép trước (hoặc tay hiệu dụng ≤340 mm) — biên cắm cờ thực chỉ 10 mm nếu tháp ở tâm thân.
- Thiết kế giá giữ cờ trên thân + bước lấy cờ trước lượt 4 (bản thảo chưa có — studio đề xuất vị trí giá, đội ý tưởng duyệt trước khi chốt).
- Cửa vào vít tải chỉ vừa 1 bóng (~55 mm); cửa xả sự cố ở chân ống để lấy bóng kẹt.
- Tời leo vít vô tận tự khóa, KHÔNG dùng chốt pawl; chứng minh thời gian leo (móc + tời + di chuyển tới thang) trong video mô phỏng — nếu leo quá 20 s thì báo lại, không tự kéo dài timeline.
- Điểm đọc màu TCS3200 phải là điểm bóng DỪNG thật ở cửa ra vít tải (không đọc trên bóng đang bị vít đẩy).

**Mẫu C — Hút gầm + băng tải ngang + tay thò thụt:**
- Vẽ theo ĐÚNG bảng số đóng băng §C.3 — không dùng số nào khác trong file cho cùng một hạng mục.
- Tay 3 đoạn × 180 mm, chồng lấn ≥40 mm/khớp khi duỗi hết; tiết diện hộp (không thanh dẹt); khe trượt ≤0,5 mm/bên; khối lượng tay + kẹp ≤0,70 kg.
- Rộng cất 292 mm (bánh ngoài khung) — biên worst chỉ 5 mm, không nới bánh ra ngoài thêm.
- Gầm 46 mm là tối thiểu cho bóng Ø40 — không hạ gầm; mép trước bụng xe vát chéo 30° như lưỡi ủi.
- Liên động phần mềm: S1 chỉ duỗi khi S2 đã ở góc lệnh; tay không duỗi khi robot đang di chuyển nhanh; S3 chỉ mở cờ khi tay đã duỗi hết (L≥430) + S2 ở +11° ±3°; nút nhả cờ riêng trên PS2.
- Không mang bất kỳ chi tiết leo nào (không móc, không cột, không tời, không cáp).

---

## 8. VIỆC KIỂM CHỨNG CHUNG + NHẬT KÝ SỬA SAU KIỂM TRA

### 8.1. Việc kiểm chứng gộp chung (đo 1 lần, dùng cho cả 3 mẫu)

| Việc | Nội dung | Chặn mẫu nào |
|---|---|---|
| V-29 | Vị trí lỗ cờ thật (cách chân núi, Ø lỗ, sâu lỗ, Z mặt đỉnh, độ phẳng, khoảng trống trước chân núi) | **Cả 3** — đo 1 lần, dùng chung; nếu lỗ >237 mm thì tính lại tay cờ cả 3 mẫu |
| V-1 | Kích thước mạch ThingBot thật | Cả 3 (gá mạch rãnh ±15 mm) |
| V-2 | Điện áp cổng động cơ ở pin 8,4 V (nhánh A 0,58 m/s hay B 0,44 m/s) | Cả 3 (timeline nào cũng phụ thuộc tốc độ xe) |
| V-3 | Kích thước thật động cơ TT | Cả 3 (chặn cắt gá động cơ) |
| V-9 | Kích thước thật servo SG90/MG996R + kiểm tra 180°/360° + stall | Cả 3 (tính mô-men tay) |
| V-10 | TCS3200 tĩnh (bóng đứng yên, 20 lần/màu, ánh sáng sân) | Cả 3 (làm chuẩn trước mọi phép thử đọc màu động) |
| Đồng đội ~55–60đ/lượt | Giả định chung, không phải phép đo | Cả 3 (mọi điểm trận đều phụ thuộc nó) |

Các phép thử riêng từng mẫu (đọc màu tại cửa dừng / cửa ra vít / trên bóng lăn; hút gầm; vít tải; cua U; võng tay; tời leo...) KHÔNG gộp được vì bối cảnh cơ cấu khác nhau — xem §A.7, §B.7, §C.7.

### 8.2. Nhật ký sửa sau kiểm tra độc lập (điều phối viên áp dụng trực tiếp khi tổng hợp)

| # | Mẫu | Lỗi tìm được | Cách sửa trong tài liệu này |
|---|---|---|---|
| 1 | A | Bảng điểm 105đ ≠ timeline 110đ (thiếu 1 bóng R1) | Lấy timeline làm chuẩn: robot **110đ**, điểm trận **~220–230đ** |
| 2 | A | Biên cất ghi "0–20 mm" trong khi tay gập + cờ = 300 mm = đúng giới hạn | Ghi rõ biên **0 mm**; điều kiện studio giữ ≤295 mm |
| 3 | A | Quy tắc dừng băng ngược logic ("chỉ dừng khi khay trống") | Bổ sung liên động dừng băng khi khay đầy (§A.6) |
| 4 | B | Tầm với tay ghi ≤200 mm nhưng tháp ở tâm thân + tay 350 mm → 210 mm | Điều kiện: tháp lùi ≥150 mm khỏi mép trước hoặc tay ≤340 mm; biên thực 10 mm |
| 5 | B | Thiếu chỗ giữ cờ trong lượt 1–3 + bước lấy cờ trước lượt 4 | Bổ sung điều kiện thiết kế giá giữ cờ + bước lấy cờ (§B.6) |
| 6 | B | Ngân sách leo 20 s chưa chứng minh (v3 cần ~76 s), chưa tính thời gian chạy tới thang | Điều kiện: chứng minh thời gian leo trước khi vẽ; dự phòng rút ngắn lượt 4 |
| 7 | B | Điểm đọc màu có thể không phải điểm dừng thật (vít tải cấp liên tục) | K-B3 phải thử với vít tải đang chạy (§B.6, §B.7) |
| 8 | C | Điểm trận 220đ cộng trùng +5đ (2 kịch bản loại trừ nhau) | Sửa thành **215đ**; upside 270đ (kỳ vọng 235–255đ) |
| 9 | C | Timeline phân bổ không nhất quán (lượt 2: 65 s + đệm 30 s ↔ 55 s + 40 s) | Lấy bảng làm chuẩn: lượt 2 = 55 s, đệm = 40 s |
| 10 | C | Nhãn "biên dài 37 mm danh nghĩa" (thực ra là biên worst-case) | Sửa thành "biên worst-case 37 mm (danh nghĩa 40 mm)" |

Báo cáo kiểm tra đầy đủ: `concepts_work/kiem_tra_3_mau.md`.

### 8.3. Tài liệu nguồn

- Bản thảo ý tưởng: `concepts_work/concept_A.md`, `concepts_work/concept_B.md`, `concepts_work/concept_C.md`.
- Kiểm tra độc lập: `concepts_work/kiem_tra_3_mau.md`.
- Luật V4: `~/workspace/downloads/fanroc/fanroc_v4.docx` (`fanroc_text.txt` — đã grep kiểm chứng).
- Bài học thất bại: `~/workspace/research_notes/fanroc-robot-design/report_v3.md` (v3 CHƯA ĐẠT); `~/workspace/downloads/fanroc/thiet-ke-robot-danh-gia/BAO_CAO_DANH_GIA_THIET_KE_ROBOT_V3.md` (vòng 3: 21 P0 / 50 P1 / 27 P2); `BAO_CAO_DANH_GIA_THIET_KE_ROBOT_V2.md` (v2: 24 P0).
- Tài liệu này KHÔNG sửa report_v3.md, 3d-model-spec_v3.md hay các báo cáo đánh giá. Tài liệu này là brief ý tưởng cho GG Studio; khi chốt sẽ bổ sung vào repo dưới `docs/concepts_3_mau.md`.
