# BẢNG R01 + BẢNG CỔNG + BẢNG KHỐI LƯỢNG TAY — BOT 1 / MẪU A

- **Bot:** Bot 1 "ThingBot 01" — repo `ltliem89/fanroc-bot2` — Mẫu A (băng nghiêng + tay 2 bậc, KHÔNG leo)
- **Nguồn:** Lệnh 02 §2.2–§2.3, §2.6–§2.7, §3.5–§3.6 (CG-8) — ngày 02/12/2026
- **Đồng bộ Lệnh 04 (02/12/2026):** §1 viết lại theo số đo bằng code sau N-P0-01/N-P0-02 (cất 281 ĐẠT, R2 451
  ĐẠT, R3 481 ĐẠT, Khu Chữa Cháy 361 ĐẠT; cắm cờ 490,5 ĐẠT, biên 9,5 mm — lỗ xa nhất 214 mm → 500,0 đúng giới hạn).
  Va chạm (đo lại Lệnh 04, 02/12/2026 — SỬA ghi chú cũ "0 cặp > 1 mm ở cả 4 mức", SAI): ở
  mức phân rã 0% có **2 cặp > 1 mm: A02↔C03 3 mm và A04↔C03 3 mm** (trục puli đỉnh C03 Ø10×280,
  tâm (−127, 281), chìm 4 mm dưới mặt nắp A02 Z 280 và chạm giằng góc A04 — xem §1.2);
  còn C02↔C03 0,4 mm + C02↔C05 0,2 mm (dưới ngưỡng 1 mm — P2). Ở 25/50/75%: 0 cặp > 1 mm,
  chỉ còn C02↔C03 0,4 mm. Kiểm mesh-level độc lập (không allowlist): trục puli đỉnh còn chồng
  OBB 4,6 mm với thành dẫn C04 2 bên (đầu sau tường X −128) — cùng 1 gốc: trục puli đỉnh
  chưa có giá đỡ/khe hở thiết kế (CHỜ QUYẾT, xem §1.2).
  Trục puli đỉnh KHÔNG được A03 đỡ (tâm Z=281, cao hơn mép tấm 280 đúng 1 mm — Lệnh 04 trượt puli đỉnh 4,2 mm dọc băng) —
  điểm CHỜ QUYẾT, chưa thiết kế giá đỡ riêng.
- **Luật R01 (V4):** lúc cất 300 × 300 × 850 mm; trong trận mở rộng tối đa 500 mm
  MỘT chiều, chiều còn lại ≤ 300 mm, cao ≤ 850 mm. Cờ nạp sẵn KHÔNG tính vào kích
  thước lúc cất (FAQ Câu 40).
- **Datum đo:** đo từ điểm trước nhất thật (mép ngoài bánh xe / đầu tay duỗi hết /
  đầu cờ — lấy điểm xa nhất trong từng tư thế). Mọi số dưới đây đã tính từ datum
  xấu nhất, chưa cộng dung sai thì ghi rõ ở cột dung sai.

## 1. Bảng R01 mọi tư thế

| Tư thế | Số đo danh nghĩa (mm) | Giới hạn (mm) | Biên danh nghĩa | Dung sai worst-case | Số đo worst-case | Biên worst-case | Kết luận |
|---|---|---|---|---|---|---|---|
| Thu gọn / cất (tay gập + cờ dọc) — dài | **281,0** (đo bằng code, Lệnh 04: X −141,0 .. +140,0) | 300 | **+19,0** | laser ±0,5 + lắp ±1 = +1,5 | 282,5 | +17,5 | **ĐẠT** — puli đỉnh Ø28 X −141 → mặt trước khung X +140; Y 282, Z 495 (đầu cờ). Tư thế cất mới Lệnh 04 N-P0-01: kẹp (−120, 420) nhánh xuống, khuỷu 77,1°, S1 173,8° |
| Thu gọn / cất — rộng | 282 (khung 280; vành bánh chìa 1 mm mỗi bên, Y ±141) | 300 | 18 | +1,5 | 283,5 | 16,5 | ĐẠT. Rộng cất lấy theo mép ngoài vành bánh xe (282), vẫn trong giới hạn |
| Thu gọn / cất — cao | 495 (đầu cờ Z 495; khuỷu tay gập Z ~420) | 850 | 355,0 | +1,5 | 496,5 | 353,5 | ĐẠT. Cao cất = đầu cờ dọc sau khung Z 495 |
| Tay vươn cắm cờ — dài | **490,5** (đo bằng code, Lệnh 04: X −141,0 .. +349,5) | 500 | **+9,5** | +1,5 | 492,0 | +8,0 | **ĐẠT** — đế cờ chữ D (vát 20 mm, mép trước +2) + cột cờ +8 mm trước tâm kẹp + puli đỉnh trượt 4,2 mm dọc băng (mép sau −141). Phần chìa trước nhất là mép trước cột cờ Ø10 (X +349,5), không phải đế (đế chỉ tới +346,5). Lỗ xa nhất 214 mm → **500,0** (đúng giới hạn, biên 0 — phụ thuộc V-29; lỗ thật ≤211 mm thì biên ≥3 mm). Số brief danh nghĩa **484,5** (mặt sau khung → tâm lỗ cờ, lỗ cách mép chân núi 204,5 mm) |
| Tay vươn cắm cờ — cao | 337 (bao Z toàn robot ở tư thế cắm cờ) | 850 | 513 | +1,5 | 338,5 | 511,5 | ĐẠT |
| Tay vươn đặt bóng R3 — dài | **481,0** (đo bằng code, Lệnh 04: X −141,0 .. +340,0) | 500 | **+19,0** | +1,5 | 482,5 | +17,5 | **ĐẠT** — kẹp tới +340,0 (tâm bóng 330 + 10 kẹp). Tọa độ R3 là giả định theo brief — chờ đo thật (V-29/K-A5) |
| Tay vươn đặt bóng R3 — cao | Tâm bóng R3 Z = 130 (đáy rãnh 110 + bán kính bóng 20); cao robot 337 | 850 | 513 | +1,5 | 338,5 | 511,5 | ĐẠT. Cao độ đặt bóng theo đáy rãnh CAD (R1/R2/R3 tâm bóng = 25/100/130 mm); số brief cũ 35/115/150 mm là SAI (lấy cao gờ làm đáy) |
| Tay vươn đặt bóng R1 — dài | — (không đặt) | 500 | — | — | — | — | **KHÔNG ĐẶT NỮA** (Lệnh 03 Q2 — tay không tới R1: điểm đích cách vai 316,8 mm > tay 300 mm; nếu đặt thì đo bằng code 411,1 mm, ĐẠT về R01 nhưng tay dừng ngắn 16,8 mm). Bóng xanh chia vào R2/R3 |
| Tay vươn đặt bóng R2 — dài | **451,0** (đo bằng code, Lệnh 04: X −141,0 .. +310,0) | 500 | **+49,0** | +1,5 | 452,5 | +47,5 | **ĐẠT** — kẹp tới +310,0 (tâm bóng 300 + 10 kẹp). Phân xử R07 (Lệnh 04): R07 KHÔNG cộng 25 mm vào R01 (xem §1.1) |
| Tay vươn đặt bóng cam — Khu Chữa Cháy — dài | **361,0** (đo bằng code, Lệnh 04: X −141,0 .. +220,0) | 500 | **+139,0** | +1,5 | 362,5 | +137,5 | **ĐẠT** về R01 — biên tầm với 10,2 mm (điểm đặt (210, 40) cách vai 289,8 mm / tay 300 mm; Lệnh 04 dời vào 20 mm từ (230, 40) biên 0,8 mm) — đặt kiểu "đặt" (hạ sát sàn rồi mở kẹp), không thả rơi |
| Cao mọi tư thế | ≤ 495,0 (cao nhất lúc cất — đầu cờ) | 850 | 355,0 | +1,5 | 496,5 | 353,5 | ĐẠT |

**Ghi chú đo lại Lệnh 04 (02/12/2026):** N-P0-01 đổi tư thế cất thành kẹp (−120, 420) nhánh xuống (khuỷu 77,1°) → cất **281,0 ĐẠT**;
N-P0-02 đổi đế cờ thành chữ D + cột cờ +8 mm trước tâm kẹp + puli đỉnh trượt 4,2 mm dọc băng (tâm (−127, 281), mép sau −141)
→ cắm cờ **490,5 ĐẠT** (biên 9,5 mm), R2 **451,0 ĐẠT**, R3 **481,0 ĐẠT**, Khu Chữa Cháy **361,0 ĐẠT** (điểm đặt dời vào 20 mm, biên tầm với 10,2 mm).
Lỗ xa nhất 214 mm → cắm cờ **500,0** (đúng giới hạn, biên 0 — phụ thuộc V-29). Các số cũ 366,0 / 581,5 / 555,0 / 525,0
(trạng thái khay + puli còn vươn sau X −215) và 510,5 (đế tròn cũ) đã bỏ, chỉ giữ lại trong lịch sử
thẩm định vòng 2 (không dùng để cắt/lắp).

### §1.1 PHÂN XỬ R07 ±25 mm (Lệnh 04 — thắng cách tính cũ)

**Phán quyết:** R07 là sai số vị trí của CẢ CỤM SÂN (núi + rãnh + robot cùng dịch chuyển tương đối với sân), KHÔNG phải sai số
cộng thêm vào khoảng cách robot → mục tiêu. Robot tự lái tới sát chân núi / sát rãnh trước khi cắm cờ / đặt bóng nên hình học
tương đối robot–mục tiêu KHÔNG ĐỔI — **KHÔNG cộng 25 mm vào bất kỳ số R01 nào.** Cách tính cũ (cắm cờ 510,5 + 25 = 535,5;
R3 484 + 25 = 509 VƯỢT) là **SAI, đã bỏ.** Số xấu nhất đúng của cắm cờ là **500,0 mm** (lỗ xa nhất 214 mm, xem §1) — không phải 535,5.

| Trường hợp | Tính toán | Kết quả |
|---|---|---|
| Cắm cờ, lỗ xa nhất 214 mm (CAD TiFa) | 490,5 + 9,5 = 500,0 mm | **ĐẠT, đúng giới hạn, biên 0** — phụ thuộc V-29 đo lỗ thật; lỗ thật ≤211 mm thì biên ≥3 mm |
| Đặt R3 (R07 KHÔNG cộng) | 481,0 mm | **ĐẠT, biên 19,0 mm** — robot lái tới sát rãnh nên R07 không ăn biên |
| Đặt R2 (R07 KHÔNG cộng) | 451,0 mm | **ĐẠT, biên 49,0 mm** — R2 an toàn |
| Cất, sai số chế tạo worst-case | 281,0 + 1,5 = 282,5 mm | **ĐẠT, biên 17,5 mm** — sai số chế tạo không còn là vấn đề chính |
| Quy tắc lái bắt buộc | **Phải căn mặt trước robot vuông góc với mép chân núi trước khi cắm cờ.** Tiếp cận lệch theo trục sân thì lỗ có thể cách mặt trước tới ~230–262 mm, vượt tầm với của tay (S-P1-01 / §5.1 thẩm định môi trường) | Ghi vào hướng dẫn vận hành trong app |

### §1.2 TRỤC PULI ĐỈNH CHẠM 3 CHI TIẾT Ở 0% (Lệnh 04 — CHỜ QUYẾT, chưa thiết kế giá đỡ)

Trục puli đỉnh C03 (Ø10 × 280, tâm (−127, 281), Z 276…286) chạy suốt chiều rộng khung
(Y ±140) mà không có giá đỡ hay khe hở thiết kế — ở tư thế lắp ráp 0% nó chạm:

| Cặp | Chồng | Bản chất |
|---|---|---|
| A02 ↔ C03 | 3,0 mm | Trục chìm 4 mm dưới mặt nắp A02 (Z 270…280) ở cả 2 phía Y ±(71…140) — rãnh băng trên nắp chỉ hở Y ±71, 2 hộp E/F (X −140…−109, Y ±71…140) là đặc |
| A04 ↔ C03 | 3,0 mm | 2 đầu trục (Y ±135…140) chạm đỉnh 2 giằng góc sau (Z tới 280) |
| C03 ↔ C04 | 4,6 mm (OBB) | Trục cắt góc trên–sau của 2 thành dẫn (đầu sau tường X −128, tường cao 40 trên mặt băng) — cặp này đang nằm trong allowlist nên quét suite không báo; kiểm mesh-level độc lập 02/12/2026 mới lộ |

Cả 3 cùng 1 gốc: trục puli đỉnh chưa có phương án đỡ/khe hở (N-P1-04). Sửa phải quyết ở
cấp thiết kế — rút ngắn trục, khoét rãnh trên nắp A02, cắt ngắn đầu sau C04, hoặc giá đỡ
riêng trên cao — **không tự sửa trong hồ sơ này**; tới khi có quyết thì cấm lắp bước 3.3
theo đúng trục dài 280 như mô hình. Sau khi bỏ ["C03","C04"] khỏi allowlist (Lệnh 04),
cặp C03↔C04 còn chồng 4,6 mm ở 25%, 3,0 mm ở 50%, 0,9 mm ở 75% — KHÔNG tách hết khi
phân rã (số cũ "0 cặp > 1 mm ở 25/50/75%" là SAI, đã bỏ).

### §1.3 CỘT CỜ XUYÊN ĐẦU TAY E02 5,0 mm Ở TƯ THẾ CẤT (N-P1-05 — Lệnh 04, CHƯA SỬA)

Trục cột cờ (tâm X=−112, Y=0, Z 345..495) → khoảng cách tới hộp E02 (140×30×10) =
**0,00 mm** → cột r=5 **xuyên 5,0 mm** (OBB mesh-level E02↔F01 chồng **12,9 mm** ở 0%,
3,0 mm ở 25%). Lệnh 04 N-P0-02 dời cột +8 mm trước tâm kẹp đã dời cột **vào trong**
E02 ở tư thế cất (gripper-local +X trùng +X thế giới về phía khuỷu) — không sửa được
lỗi này. Comment allowlist cũ "không xuyên thật" là SAI — cặp ["E02","F01"] đã bỏ
khỏi allowlist (Lệnh 04) để suite báo đúng. Chờ Lệnh 05 quyết: dời điểm kẹp cờ khỏi
cổ tay 10–15 mm hoặc khoét lõm đầu E02 — **không tự sửa trong hồ sơ này**.

### Kiểm tra tầm với vai → lỗ cờ (tính lại, khớp G-P0-03/S-P0-03)

Vai Z~300, miệng lỗ Z = 160 (chênh cao 140 mm), lỗ cách mép chân núi 204,5 mm
(danh nghĩa CAD TiFa; khoảng vuông góc 195–214 mm). Vai → miệng lỗ =
√((s + 204,5)² + 140²) ≤ 300 mm (tầm với tối đa của tay 160 + 140):

| Vị trí vai s (từ mặt trước) | Vai → miệng lỗ | Kết luận |
|---|---|---|
| 55 mm (đầu khoảng) | 294,9 mm | ĐẠT, biên tầm với 5,1 mm |
| 58 mm (vị trí vẽ trên A02) | 297,5 mm | ĐẠT, biên tầm với 2,5 mm |
| 60,8 mm (cuối khoảng) | 300,0 mm | ĐẠT, biên tầm với 0 mm — **không lùi vai quá 60,8 mm** |
| 61–95 mm (khoảng cũ Lệnh 01) | > 300 mm | **KHÔNG DÙNG ĐƯỢC** — Lệnh 02 thắng Lệnh 01 ở khoảng này |

**V-29 là phép đo chặn:** mọi kích thước tay cắm cờ đều CÓ ĐIỀU KIỆN theo V-29
(lỗ cờ núi thật chưa đo). Nếu đo thật lỗ > 237 mm thì tính lại toàn bộ tay cờ
trước khi chốt bản vẽ (brief §7.2, §8.1). Thử T2: cắm cờ 5/5 trên núi thật,
R01 lúc cắm ≤ 500 mm, cờ đứng vững nghiêng ≤ 45°.

## 2. Bảng cổng — 4 TT + 5 servo (dùng hết, không thừa)

| Cổng | Thiết bị | Loại | Nhiệm vụ | Ghi chú |
|---|---|---|---|---|
| M1 | Động cơ TT trái | TT 1:48 | Chạy | Đo V-3 trước khi cắt gá H01 |
| M2 | Động cơ TT phải | TT 1:48 | Chạy | Đo V-3 trước khi cắt gá H01 |
| M3 | Động cơ TT con lăn hút | TT 1:48 | Hút bóng phía trước (con lăn B01) | Quay liên tục khi hút |
| M4 | Động cơ TT băng tải | TT 1:48 | Truyền bóng lên khay (băng C01) | Không dừng băng khi có bóng trên băng; dừng khi khay đầy (liên động kỷ luật lái + cữ cơ khí) |
| S1 | Servo vai | MG996R | Nâng/hạ tay (E01) | Góc servo 0–180° (S1 = a1 + 60°, Lệnh 04 N-P0-01 — quy ước cũ '0–120°' là SAI, đã bỏ). Các tư thế (tính lại bằng IK Lệnh 04, 02/12/2026 — SỬA 2 số cũ: vùng lửa 3,6° là của điểm đặt cũ (230, 40), cắm cờ 61,5° là của cổ tay cũ (344,5, 209)): vùng lửa **10,2°** / R2 38,7° / R3 42,8° / cắm cờ **64,3°** / cất 173,8° / gắp khay 179,2° — biên mỏng nhất 0,8° ở gắp; đầu thấp 10,2° (vùng lửa): còi phải lắp chính xác ±1° |
| S2 | Servo khuỷu | MG996R | Duỗi/gập tay (E02) | Góc 0–135° |
| S3 | Servo kẹp | SG90 | Đóng/mở kẹp E03 | Chỉ kẹp, không chịu tải nâng; mở 44,0 mm / khép 10,0 mm (đo thật trên mô hình, lát 13), ôm bóng 39,9 mm; khép tới Ø10 giữ cột cờ |
| S4 | Servo cửa phân luồng | Servo (loại CHƯA ĐO — V-9) | **ĐỖ** (Lệnh 04 N-P0-04) | s4Deg = 0 luôn — tay phân loại theo màu đọc, không gạt; tấm gạt đỗ sát tường −Y (rãnh X −91…−30). Không còn lối vòng (bóng Ø40 không lọt lối ~20 mm) |
| S5 | Servo cửa đọc | Servo (loại CHƯA ĐO — V-9) | Chặn/mở bóng tại vị trí đọc | Cửa treo trên (Lệnh 04 N-P0-04): tấm 4×44×40 treo trên chốt Y tại (−98, Z=328), 2 cột Y=±22; đóng = treo xuống (S5 90°), mở = lật lên ngang (S5 0°). TCS3200 dời lên Z=334 (khoảng đọc ~8 mm — kiểm K-A3); bóng dừng ~0,5 s mới đọc |
| **Tổng** | **4 TT + 5 servo** | — | **Dùng hết, 0 cổng dự phòng** | Không tự thêm cổng, cảm biến hay công tắc (RE05; §7.2). TCS3200 là cảm biến duy nhất (đọc khi bóng dừng) |

## 3. Bảng khối lượng tay (E01/E02/E03 + trọng tâm) — §2.7 Lệnh 02

**Ngưỡng tính được:** vai trực tiếp MG996R, giới hạn làm việc 40% stall =
3,76 kg·cm (stall datasheet 9,4 kg·cm @6 V — **số datasheet, chưa đo trên linh
kiện thật, V-9**). CoG tay ở ~150 mm khi vươn ngang → mô-men = 0,25 kg × 150 mm
= 3,75 kg·cm ≈ giới hạn 3,76 kg·cm. **Tay chỉ được nặng tối đa ~0,25 kg**
(cả 2 đoạn + kẹp + bóng 2,7 g). Nếu tay thật > ~0,25 kg thì vai phải thêm giảm tốc
(báo lại đội ý tưởng — không tự đổi servo, vì đã hết cổng và RE05 yêu cầu báo BTC
khi đổi linh kiện điện tử).

| Đoạn tay | Khối lượng thiết kế | Khối lượng thật (cân) | Trọng tâm (từ trục vai) | Trạng thái |
|---|---|---|---|---|
| E01 — đoạn vai (160 mm) | chưa tính | **CHƯA ĐO** | chưa đo | Chờ cân M-m (cân điện tử nhà bếp ±1 g) |
| E02 — đoạn khuỷu (140 mm) | chưa tính | **CHƯA ĐO** | chưa đo | Chờ cân M-m |
| E03 — kẹp 2 ngón S3 (+ servo SG90) | chưa tính | **CHƯA ĐO** | chưa đo | Chờ cân M-m |
| Bóng thi đấu Ø40 | 2,7 g (luật) | — | đầu kẹp | Số luật, không cần cân |
| **Tổng tay (E01+E02+E03+bóng)** | — | **CHƯA ĐO** | ~150 mm khi vươn ngang (giả định tính ngưỡng) | **Ngưỡng: ≤ ~0,25 kg. Vượt ngưỡng → vai thêm giảm tốc (báo đội ý tưởng)** |

Thử K-A4: tay cầm bóng ở tư thế đặt R3 (vai ~80°, khuỷu duỗi), giữ 5 s —
MG996R giữ được bóng + tay không sụt góc trong 5 s thì đạt.

## 4. Bảng tọa độ pin / mạch (G01/G02) — §3.6 Lệnh 02

| Hạng mục | Tọa độ | Trạng thái |
|---|---|---|
| Mạch ThingBot G01 | Tâm (−90, −79); X −140..−40, Y −114..−44; mạch Z 58–68 (cọc đồng Z 50–58, shield Z 66–68) — góc sau-trái | ĐÃ DỜI (lát 9) — vị trí mới tránh nhánh về băng 45° xuyên vị trí cũ X −20..80; kích thước mạch thật vẫn CHƯA ĐO (V-1). Gá rãnh trượt ±15 mm; khối lượng pin + mạch ~100 g; vị trí quyết định CoG (G-P2-06) |
| Khay pin G02 (2 cell 18650) | CHƯA ĐO — đặt thấp, gần tâm để CoG Z thấp | Vị trí đo sau khi cân robot (M-m); đúng 2 cell, ≤ 9 V danh định |

## 5. Cao độ đặt bóng (theo đáy rãnh CAD TiFa — §2.6 Lệnh 02)

| Rãnh | Đáy rãnh | Tâm bóng (= đáy + 20) | Cao gờ rãnh | Cao độ thả tối đa (đặt, không thả rơi) |
|---|---|---|---|---|
| R1 | 5 mm | **25 mm** | 10 mm | ≤ 13,8 mm trên đáy rãnh |
| R2 | 80 mm | **100 mm** | 15 mm | ≤ 20,8 mm trên đáy rãnh |
| R3 | 110 mm | **130 mm** | 15 mm | ≤ 20,8 mm trên đáy rãnh |

Cao độ thả tối đa tính với hệ số nảy e = 0,85 — **giả định minh họa chưa đo**;
cao độ thả chốt sau phép thử T7 (§4). Quy trình đúng: hạ kẹp tới sát đáy rãnh
rồi mới mở (đặt, không thả rơi); thử thả 10 bóng/rãnh, ≥ 9/10 nằm lại trong rãnh.
Số brief cũ (tâm bóng 35/115/150 mm) là SAI — lấy cao gờ 15/95/130 làm đáy.
Tránh thả nhầm lên tầng trang trí (đáy 40, gờ 50 — V4 = 0đ, bóng cam ở đó vẫn −3đ).
