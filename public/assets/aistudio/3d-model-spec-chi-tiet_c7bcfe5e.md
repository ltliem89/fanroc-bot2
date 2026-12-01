# ĐẶC TẢ 3D CHI TIẾT — ROBOT FANROC "MAKER HÚT – SÚNG" (BẢN DỰNG MÔ HÌNH THẬT)

- **Mục đích:** đặc tả đầy đủ để dựng mô hình 3D CHÂN THẬT của robot — đúng tỉ lệ,
  đúng vật liệu và độ dày, **phân rã được từng mảnh và lắp ráp lại được** thành sản phẩm
  hoàn chỉnh. File này chi tiết hơn `3d-model-spec.md` (bản cũ): mỗi chi tiết có
  thông số thực tế, tọa độ 3D, hướng phân rã, và quy tắc hiển thị tối ưu (hạn chế
  chú thích dư thừa).
- **Đích đến:** mô hình 3D dùng trong không gian trình diễn / công cụ dựng 3D
  (theo yêu cầu ông chủ: mô hình cho Neon GG Studio) — đặc tả trung lập với công cụ,
  đưa được vào Three.js / Blender / CAD. Đơn vị duy nhất: **mm**.
- **Cơ sở:** `report.md` (thiết kế v1) + báo cáo đánh giá
  `~/workspace/downloads/fanroc/thiet-ke-robot-danh-gia/BAO_CAO_DANH_GIA_THIET_KE_ROBOT.md`
  (12 lỗi P0 — các số đo dưới đây ĐÃ ÁP DỤNG cách sửa của báo cáo, mỗi chỗ sửa ghi
  thẻ `[SỬA P0-xx]`) + thông số thật: động cơ TT 1:48 chuẩn (Adafruit/SunFounder),
  cổng mạch ThingBot (thingedges.com, đã kiểm chứng 30/11/2026).
- **Chuẩn áp dụng:** skill `3d-chuan-quoc-te` — đơn vị mm, hệ tọa độ phải,
  dung sai chung ISO 2768-m, xuất STEP AP242 / STL / DXF.
- **Lưu ý:** đội thiết kế đang hoàn thiện `report_v2.md`; 3 chỗ còn chờ v2
  (cơ cấu nâng/máng cấp liệu chi tiết, quyết định 2WD/4WD, số đo lỗ bắt vít mạch
  ThingBot) được ghi rõ `[CHỜ V2]` — các số còn lại trong file này đã đủ để dựng mô hình.

## 1. Tham số toàn cục (single source of truth — mọi số trong file đều suy ra từ đây)

| Tham số | Ký hiệu | Giá trị | Nguồn / ghi chú |
|---|---|---|---|
| Rộng robot (X) | W | 240 mm | R01 ≤ 300 |
| Dài robot (Y) | L | 300 mm | R01 ≤ 300 (kể cả khi đã sửa lỗi lòi nòng/động cơ) |
| Cao robot (Z, chưa tính cờ) | H | 352 mm | R01 ≤ 850 (nòng ở góc cất 45°) |
| Dày Formex | T_F | 10 mm | Quy ước BTC |
| Dày mica trong | T_M | 5 mm | Quy ước BTC |
| Đường kính bóng | D_BALL | 40 mm | Bóng bàn thi đấu |
| Đường kính bánh chủ động | D_WHEEL | 65 mm | Bánh chuẩn động cơ TT |
| Đường kính bánh đa hướng | D_CAST | 30 mm | |
| Động cơ TT 1:48 (thân hộp số) | — | 70 × 22 × 18 mm | Adafruit/SunFounder [SỐ CHUẨN, đo lại trước khi cắt gá] |
| Động cơ TT (cao bao gồm mô-tơ tròn 130) | — | 36,9 mm | Dùng số này khi tính khoảng trống chiều cao |
| Trục động cơ TT | — | Ø5,4 mm, 2 mặt phẳng cách nhau 3,7 mm, thò 2 đầu | Adafruit |
| Tốc độ TT @ 6V / mô-men stall | — | 200 RPM / 0,8 kg·cm | SunFounder |
| Lỗ vít M3 | — | Ø3,2 mm (tấm cắt laser), Ø3,4 mm (chi tiết in 3D) | Bù co ngót in 3D +0,2 mm |
| Bo góc tấm | R | R5 | Mọi góc ngoài tấm phẳng |
| Dung sai chung | — | ISO 2768-m (±0,1 mm ≤6; ±0,2 mm 6–30; ±0,3 mm 30–120; ±0,5 mm 120–400) | |
| Khe hở lắp ghép in 3D (FDM) | — | 0,2–0,35 mm | |
| Khoảng cách tối thiểu khi phân rã 100% | — | 20 mm giữa 2 mảnh kề | |

**Hệ tọa độ (mm):** X = rộng 0–240 (trái→phải nhìn từ sau robot), Y = dài 0–300
(0 = mặt trước, 300 = mặt sau), Z = cao (0 = mặt sàn). Gốc (0,0,0) tại góc
trước-trái dưới của robot. Mọi tâm (Cx, Cy, Cz) và kích thước (X × Y × Z) trong
file này theo hệ này. Góc quay ghi theo trục (VD: "quay 25° quanh trục X").

## 2. Kích thước tổng thể (ĐÃ SỬA — đối chiếu luật R01)

| Trạng thái | Rộng (X) | Dài (Y) | Cao (Z) | Vừa R01? |
|---|---|---|---|---|
| Xuất phát (nòng ở góc cất 45°) | 270 mm (kể cả 2 bánh) | 300 mm | 352 mm | ✓ 300×300×850 |
| Thi đấu, tay cờ trượt ra hết cỡ | 270 mm | 500 mm | 352 mm | ✓ mở rộng 1 chiều ≤ 500 |
| Thi đấu, nòng ở góc bắn 25° | 270 mm | 300 mm | 352 mm | ✓ |

- Rộng thực 270 mm: thân 240 mm + 2 bánh mỗi bên lòi 15 mm (tâm bánh X=0/240,
  dày 30 mm) — vẫn < 300 mm. [SỬA P0-04: bánh dời ra ngoài vách, không còn đâm đế/vách]
- Dài thực 300 mm: nòng rút còn 160 mm, tâm nòng Y=190, đuôi nòng ở góc 25°
  Y=262,5 mm; động cơ M3 dời về Y 15–80 (trục ở đầu trước thân, Y=15);
  không còn chi tiết nào lòi khỏi mặt trước (Y=0) hay mặt sau (Y=300).
  [SỬA P0-03]
- Cao thực 352 mm: đỉnh nòng ở góc cất 45° (tâm nòng Z=295 + 80·sin45° ≈ 351,6);
  cờ khi dựng trong ống đỉnh ≈ 490 mm — đều < 850 mm.

## 3. Chi tiết từng mảnh (thông số thực tế)

Quy ước cột: **Tâm** = tâm hình học (Cx, Cy, Cz); **Kích thước** = (X × Y × Z);
**Phân rã** = hướng + khoảng cách ở mức 100%; **Màu** = màu hiển thị trong mô hình.

### 3.1. Tấm cắt laser (Formex 10 mm / mica 5 mm)

| Mã | Tên | Vật liệu | Dày | Kích thước (mm) | Tâm (Cx, Cy, Cz) | Phân rã (100%) | Màu |
|---|---|---|---|---|---|---|---|
| P01 | Đế gầm | Formex | 10 | 240 × 300 × 10 | (120, 150, 40) | Xuống −Z 120 | Xanh lá nhạt |
| P02 | Vách hông trái | Formex | 10 | 10 × 300 × 125 | (5, 150, 82,5) | Trái −X 100 | Xanh lá nhạt |
| P03 | Vách hông phải | Formex | 10 | 10 × 300 × 125 | (235, 150, 82,5) | Phải +X 100 | Xanh lá nhạt |
| P04 | Tấm trước (cửa hút) | Formex | 10 | 220 × 120 × 10 | (120, 5, 85) | Trước −Y 100 | Xanh lá nhạt |
| P05 | Tấm sau | Formex | 10 | 220 × 120 × 10 | (120, 295, 85) | Sau +Y 100 | Xanh lá nhạt |
| P06 | Sàn khay chứa bóng | Mica trong | 5 | 220 × 180 × 5 | (120, 170, 52,5) | Lên +Z 60 | Trong suốt xanh dương |
| P07 | Nắp trên | Mica trong | 5 | 240 × 300 × 5 | (120, 150, 147,5) | Lên +Z 140 | Trong suốt xanh dương |
| P08 | Cột cờ / giá súng (mast) | Formex | 10 | 60 × 200 × 10 | (120, 275, 245) | Lên +Z 220 | Xanh lá nhạt |
| P09 | Gá động cơ TT (×2) | Formex | 10 | 10 × 70 × 40 | (15, 230, 32,5) / (225, 230, 32,5) | Ra ngoài ±X 160 + lên +Z 60 | Xanh lá nhạt |
| P10 | Gá trục con lăn (×2) | Formex | 10 | 10 × 40 × 60 | (15, 15, 55) / (225, 15, 55) | Ra ngoài ∓X 65 | Xanh lá nhạt |

**Chi tiết lỗ/khoét trên từng tấm (gốc tọa độ riêng của tấm: góc dưới-trái, mm):**

- **P01 Đế gầm** — Rãnh bánh xe [SỬA P0-04]: 2 rãnh xuyên dày tấm, X 0–35 và
  X 205–240, Y 195–265 (bánh Ø65 lọt qua, mép trên bánh Z=65 không còn chạm đế).
  Lỗ vít M3 Ø3,2 [SỬA P0-09: đã căn thẳng hàng với bát gá Q02 và vách]:
  (10,30), (20,30), (10,150), (20,150), (10,270), (20,270),
  (220,30), (230,30), (220,150), (230,150), (220,270), (230,270).
  Lỗ khay pin Ø3,2 (khay pin đã dời ra sau — xem P0-05): (100,265), (140,265),
  (100,285), (140,285). Lỗ bánh đa hướng Ø3,2: (110,25), (130,25).
- **P02 Vách hông trái** — Vòm bánh xe [SỬA P0-04]: khoét vòm Y 195–265,
  Z 20–65 (chữ nhật 70×45, bo đỉnh R10) cho bánh Ø65 đi qua vách.
  Lỗ trục M1 Ø8 tại (Y=230, Z=32,5); lỗ gá M1 Ø3,2: (215,4,5), (245,4,5),
  (215,20,5), (245,20,5) (tọa độ tấm: X_tấm=Y_robot, Y_tấm=Z−20).
  Lỗ trục con lăn M3 Ø8 tại (Y=15, Z=55); lỗ gá M3 Ø3,2: (5,27), (25,27),
  (5,43), (25,43). Lỗ bát gá Q02 Ø3,2 (ngang, vào bát): Y=30/150/270, Z=40
  và Z=130 — thẳng hàng với lỗ trên P01/P07 qua bát gá.
- **P03 Vách hông phải** — đối xứng P02 qua trục giữa (không có lỗ con lăn M3);
  vòm bánh xe và lỗ bát gá giống P02.
- **P04 Tấm trước** — Cửa hút bóng: khoét chữ nhật 200 × 50, từ (10,10) đến
  (210,60) (tâm (110,35)). Lỗ bắt vách Ø3,2: (10,110), (210,110), (10,70),
  (210,70). Động cơ M3 (thân Y 15–80) nằm sau tấm (tấm Y 0–10) nên không chạm.
- **P05 Tấm sau** — Lỗ công tắc nguồn Ø12 tại (110,90); lỗ luồn dây Ø8 tại
  (30,90), (190,90); lỗ bắt vách Ø3,2: (10,110), (210,110), (10,70), (210,70).
- **P06 Sàn khay** — Lỗ cấp bóng **Ø42** tại robot (120,240) [SỬA P0-02: rãnh
  cũ 50×12 mm không cho bóng Ø40 qua]. Lỗ bắt vách Ø3,2: (10,10), (210,10),
  (10,170), (210,170) (tọa độ tấm). Không còn vùng chồng với khay pin
  (khay pin đã dời ra sau, Y 255–295) [SỬA P0-05].
- **P07 Nắp trên** — Lỗ nòng súng Ø52 tại (120,210) (tọa độ tấm);
  lỗ bắt mạch ThingBot Ø3,2: (70,110), (170,110), (70,190), (170,190)
  [CHỜ V2: vị trí lỗ bắt vít mạch chưa có số chính thức — dùng gá điều chỉnh,
  xem §8]; lỗ bắt vách Ø3,2: (15,15), (225,15), (15,285), (225,285).
  KHÔNG còn lỗ cột cờ Ø16 tại (120,275) — ống cờ gắn mặt sau cột P08 (xem §3.4).
- **P08 Cột cờ / giá súng** — Rãnh dọc cho cột cờ [SỬA P0-06]: rãnh đứng
  16 (X) × 10 (Y), tâm (120,275), chạy suốt Z 145–345 (cột cờ không còn bị
  tấm đặc chặn). Lỗ chốt nòng súng Ø6 tại (30,155) (tọa độ tấm);
  lỗ tang tời Ø8 tại (30,105); lỗ bắt nắp trên Ø3,2: (10,5), (50,5).
- **P09 Gá động cơ** — Lỗ trục Ø12 tại (35,20) (tọa độ tấm); lỗ bắt vách Ø3,2:
  (10,10), (60,10), (10,30), (60,30). Tâm gá dời về X=21/219
  (mặt gá áp sát mặt trong vách, động cơ không còn lấn 3 mm vào vách) [SỬA P0-04].
- **P10 Gá trục con lăn** — Lỗ trục Ø8 tại (20,45) (tọa độ tấm);
  lỗ bắt vách Ø3,2: (10,10), (30,10).

### 3.2. Chi tiết in 3D (nhựa PETG — đúng quy ước của BTC)

| Mã | Tên | Kích thước (mm) | Tâm (Cx, Cy, Cz) | Phân rã (100%) | Màu |
|---|---|---|---|---|---|
| Q01 | Con lăn hút (ruột) | Trụ tròn Ø40 × 200, trục X | (120, 15, 55) | Trước −Y 200 | Cam |
| Q02 | Bát gá góc (×12) | Hộp 25 × 10 × 25 | 4 góc đế + 4 góc giữa + 4 góc nắp (X=15/225, Y=30/150/270, Z=40/130) | Đi cùng tấm nó gắn | Cam |
| Q03 | Piston súng | Trụ tròn **Ø43 × 30**, trục Y | Trong nòng, (120, 225, 290) | Trượt dọc trục nòng 260 | Cam |
| Q04 | Cò nhả (sear) + chốt | Hộp 40 × 15 × 10 | (120, 275, 285) | Trước −Y 200 | Cam |
| Q05 | Tang tời nạp lò xo | Trụ tròn Ø20 × 25, trục X | (120, 275, 250) | Sau +Y 200 | Cam |
| Q06 | Ống giữ cờ | Trụ tròn rỗng Ø16 × 100, trục Z | (120, 285, 295) | Lên +Z 400 | Cam |
| Q07 | Gá cảm biến màu | Hộp 30 × 20 × 15 | (145, 235, 70) | Phải +X 100 | Cam |
| Q08 | Gá đỡ nòng súng (bạc trượt) | Hộp 60 × 40 × 20 | (120, 190, 280) | Lên +Z 320 | Cam |
| Q09 | Ray trượt đứng cụm súng (×2 ray + xe trượt) | Ray 10 × 10 × 150; xe 60 × 30 × 20 | Ray tại X=105/135, Y=280, Z 150–300; xe tại (120, 280, 280) | Xuống −Z 200 | Cam |
| Q10 | Cửa phân loại (flap) tại lỗ cấp | Tấm 45 × 5 × 30, quay quanh trục X | (120, 240, 60) | Lên +Z 160 | Cam |

- **Q03 piston Ø43** [SỬA P0-01: cũ Ø46 kẹt cứng trong lòng nòng Ø46 — nay Ø43,
  khe hở 1,5 mm mỗi bên; gioăng mút bù khe hở; đo Ø trong ống PVC thật trước khi in].
- **Q01 con lăn:** bọc mút xốp/mút silicon bên ngoài (lớp bọc dày 3 mm → Ø ngoài 46)
  để tăng ma sát với bóng. Trục con lăn Ø8, dài 220, gác trên 2 gá P10.
- **Q07 cảm biến màu** [SỬA P0-08: cũ gá chắn ngang đường bóng — nay dời sang HÔNG
  máng cấp tại X=145, mắt cảm biến nhìn hướng −X qua cửa sổ Ø10, không còn vật
  nào nằm trên đường bóng đi. Servo S2 không còn chồng lấn Q07].
- **Q09 ray trượt** [SỬA P0-02: cụm súng trượt đứng trên ray gắn mặt trước cột P08
  để chuyển giữa 2 vị trí — vị trí NẠP (nòng hạ xuống, miệng nạp ngang tầm sàn
  khay) và vị trí BẮN (nòng lên cao). Chi tiết dẫn động ray [CHỜ V2]].
- **Q10 cửa phân loại** [SỬA P0-11: cửa flap 2 trạng thái do servo S2 điều khiển —
  MỞ chỉ khi cảm biến đọc đúng màu bóng cần bắn, ĐÓNG để bóng ở lại khay;
  nhờ đó robot chọn được màu bóng đưa vào nòng thay vì bắn theo thứ tự ngẫu nhiên].

### 3.3. Súng bắn bóng (nòng PVC + lò xo) — ĐÃ SỬA

| Chi tiết | Thông số thực tế | Tâm / vị trí | Phân rã (100%) | Màu |
|---|---|---|---|---|
| Nòng súng (ống PVC) | Ø50 (ngoài) × **160** mm, lòng trong ≈ Ø46 mm | Tâm (120, 190, 295), góc bắn mặc định 25° (quay quanh trục X qua gá Q08) | Trước-lên (−Y +Z) 220 | Trắng |
| Piston Q03 | Ø43 × 30 (xem §3.2) | Trong nòng | Trượt ra −Y 260 | Cam |
| Lò xo R10 | Ø40, dài tự do ≈ 120 mm, k ≈ 0,4 N/mm | Trong nòng, sau piston | Sau +Y 340 | Xám kim loại |
| Cò Q04, tang tời Q05 | Xem §3.2 | Trên cột P08 | Xem §3.2 | Cam |

- **Nòng rút còn 160 mm, tâm dời về Y=190** [SỬA P0-03: cũ dài 200 mm, tâm Y=230
  → đuôi nòng lòi 20,6–28,5 mm khỏi Y=300; nay đuôi nòng ở góc 25° Y=262,5 mm].
- **Góc nòng: −5° đến +45°** (servo S1 qua thanh nối) [SỬA P0-10: cũ chỉ 10°–45°
  và nòng cao Z≈300 nên bóng bay qua núi — nay nòng hạ được xuống −5° để bắn
  chúc xuống rãnh núi ở cự ly gần].
- **Chế độ bắn (đã tính năng lượng lò xo E = ½·k·x², bóng 2,7 g):**

  | Chế độ | Mục tiêu | Góc nòng | Hành trình nén | Năng lượng | Vận tốc thực ước tính | Cự ly bắn |
  |---|---|---|---|---|---|---|
  | Bắn xa | Khu Chữa Cháy (ô 600×600) | 10° | 80 mm | 1,28 J | 5–10 m/s | 1,5–2,5 m |
  | Bắn rãnh | Rãnh núi 1/2/3 (cao 15/95/130 mm) | −5° đến 0° | 40 mm | 0,32 J | 3–5 m/s | 0,6–0,8 m, đứng sát chân núi |
  | Cất | — | 45° | — | — | — | — |
  Số liệu vận tốc thực là ước tính theo phương pháp đã kiểm chứng ở report.md §6.3
  (hao phí ma sát + khối lượng piston) — **bắt buộc kiểm chứng trên sân tập**
  trước khi chốt góc và cự ly thi đấu.
- **Vị trí NẠP vs BẮN (2 tư thế của cụm súng trên ray Q09):**
  NẠP — cụm súng hạ xuống, miệng nạp ngang tầm sàn khay (miệng nòng ≈ Z 75,
  khớp lỗ cấp Ø42 tại (120,240)); BẮN — cụm súng nâng lên, tâm nòng Z=295.
  Mô hình 3D có công tắc chuyển 2 tư thế này.

### 3.4. Cắm cờ (kiểu thả + tay trượt) — ĐÃ SỬA

| Chi tiết | Thông số thực tế | Tâm / vị trí | Phân rã (100%) | Màu |
|---|---|---|---|---|
| Ống giữ cờ Q06 | Ø16 × 100, trục Z | (120, 285, 295) — gắn mặt sau cột P08 qua xe trượt Q11 | Lên +Z 280 | Cam |
| Xe trượt cờ Q11 | Hộp 40 × 20 × 60 | (120, 285, 295) | Trái −X 120 + lên +Z 200 | Cam |
| Cột cờ | Trụ Ø10 × 140 | Trong ống Q06, tâm (120, 285, 380) | Lên +Z 480 | Trắng |
| Lá cờ | Phẳng 90 × 60, dày 1 | Gắn đỉnh cột, tâm (120, 330, 445) | Lên +Z 320 | Đỏ |

- **Ống cờ gắn mặt sau cột P08** (không xuyên qua tấm cột) [SỬA P0-06: cũ lỗ Ø16
  trên nắp nằm dưới tấm P08 đặc → cột cờ bị chặn; nay ống gắn mặt sau cột qua
  xe trượt, rãnh dọc trên P08 (xem §3.1) chỉ là rãnh dẫn hướng].
- **Tay trượt vươn 200 mm** [SỬA P0-07: cũ ống cờ chỉ vào được 25 mm từ chân
  núi, thiếu ~175 mm mới tới trên lỗ đỉnh núi — nay xe trượt Q11 đẩy ống cờ
  ra sau +Y 200 mm khi cắm: tâm ống từ Y=285 → Y=485; robot lùi sát chân núi,
  ống cờ nằm đúng trên lỗ (lỗ cách chân núi 200 mm). Tổng dài khi trượt hết cỡ
  500 mm = đúng giới hạn mở rộng R01 (1 chiều ≤ 500 mm)].
- Cờ rơi tự do 135 mm từ ống xuống lỗ (đỉnh núi Z=160, đáy lỗ Z=115); cột cờ
  Ø10 × 140 vừa lỗ Ø45 sâu 45 mm; lá cờ 90 × 60 đúng tỉ lệ 2:3.

### 3.5. Động cơ, bánh xe, điện tử (mua sẵn — thông số thực tế)

| Mã | Tên | Thông số thực tế | Tâm (Cx, Cy, Cz) | Phân rã (100%) | Màu |
|---|---|---|---|---|---|
| M1 | Động cơ TT trái | Thân hộp số 70 × 22 × 18; cao bao 36,9; trục Ø5,4 | (21, 230, 32,5) | Trái −X 160 | Vàng |
| M2 | Động cơ TT phải | Như M1 | (219, 230, 32,5) | Phải +X 160 | Vàng |
| M3 | Động cơ TT con lăn | Như M1; thân Y 15–80, trục ở đầu trước thân Y=15 | (18, 47,5, 55) | Trái −X 160 | Vàng |
| M4 | Động cơ TT (dự phòng) | Như M1 | Chưa gắn (để trong hộp vật tư) | — | Vàng |
| R01 | Bánh xe chủ động (×2) | Ø65 × 30, trục X | (0, 230, 32,5) / (240, 230, 32,5) | Ra ngoài ±X 200 | Đen, vành vàng |
| R02 | Bánh đa hướng trước | Ø30 | (120, 30, 15) | Xuống −Z 140 | Đen |
| S1 | Servo góc nòng SG90 | 23 × 12 × 29 | (135, 275, 290) | Phải +X 120 + lên +Z 200 | Xanh dương |
| S2 | Servo cửa phân loại SG90 | 23 × 12 × 29 | (140, 240, 65) | Lên +Z 100 | Xanh dương |
| S3 | Servo cò SG90 | 23 × 12 × 29 | (105, 275, 285) | Trước −Y 200 + lên +Z 60 | Xanh dương |
| S4 | Servo nạp MG996R 360° | 40 × 20 × 43 | (135, 275, 250) | Sau +Y 260 | Xanh dương |
| S5 | Servo kẹp cờ SG90 | 23 × 12 × 29 | (135, 285, 330) | Phải +X 120 + lên +Z 280 | Xanh dương |
| — | Mạch ThingBot | Hộp 100 × 80 × 15 [SỐ GIỮ CHỖ] | (120, 150, 157) | Lên +Z 170 | Xanh lá bo mạch |
| — | Đầu nhận PS2 | Hộp 30 × 20 × 10 | (120, 190, 168) | Lên +Z 220 | Đen |
| — | Khay pin 2×18650 | Hộp 75 × 40 × 20 | (120, 275, 55) | Lên +Z 100 | Xanh lá đậm |
| — | Công tắc nguồn | Trụ Ø12 × 15, trục Y | (120, 295, 85) | Sau +Y 160 | Đỏ |
| — | Cảm biến màu | Hộp 20 × 15 × 10 (trên gá Q07) | (140, 235, 70) | Lên +Z 100 | Đen |

- **Tâm động cơ M1/M2 dời về X=21/219** [SỬA P0-04: cũ X=18/222 lấn 3 mm vào
  trong tấm vách; nay mặt động cơ áp sát mặt trong vách].
- **M3 dời về Y 15–80** [SỬA P0-03: cũ thân Y −17,5–47,5 lòi 17,5 mm khỏi mặt
  trước; nay thân hoàn toàn trong Y 15–80, trục ở Y=15 khớp trục con lăn].
- **Tâm bánh dời ra ngoài vách X=0/240** [SỬA P0-04: cũ tâm X=−8/248, bánh đâm
  đế và vách; nay bánh ngoài vách, rộng thực 270 mm; vòm bánh trên vách + rãnh
  bánh trên đế xem §3.1].
- **Khay pin dời ra sau Y 255–295** [SỬA P0-05: cũ Y 180–220 xuyên sàn khay
  P06; nay nằm sau khay chứa bóng, trên đế P01, không còn chồng lấn].
- **Mạch ThingBot: kích thước 100×80×15 là SỐ GIỮ CHỖ** — trang bán hàng không
  công bố kích thước và vị trí lỗ bắt vít; mô hình dùng hộp giữ chỗ này, gá mạch
  thiết kế dạng rãnh dài điều chỉnh được [CHỜ V2: thay bằng số đo thật khi có
  file STEP hãng hoặc đo mạch thật]. Cổng M1–M4, S1–S5, PS2, jack nguồn 5–9V
  đã kiểm chứng trên thingedges.com.
- **M4 để dự phòng** (luật cho tối đa 4 TT, không bắt buộc dùng đủ 4):
  dùng làm con lăn phụ ở cổ nạp nếu bóng hay kẹt, hoặc để trống.

### 3.6. Bóng trong khay (8 bóng bàn Ø40 mm)

| Làn | Vị trí tâm (X, Y, Z) | Phân rã |
|---|---|---|
| Làn trái (X=80) | Y = 110, 150, 190, 230; Z = 75 | Lên +Z 80 (rời khỏi khay) |
| Làn phải (X=160) | Y = 110, 150, 190, 230; Z = 75 | Lên +Z 80 |

- Bóng: hình cầu Ø40, màu 4 cam + 4 xanh (tỉ lệ minh họa; trận thật theo
  Hộp Phân Phối 200 xanh + 100 cam). Bóng nằm trên sàn khay P06 (Z=55),
  tâm Z=75. Khay chứa tối đa 8 bóng (2 làn × 4).

## 4. Trình tự lắp ráp (kết hợp lại thành sản phẩm — ngược với phân rã)

Làm theo đúng thứ tự; mỗi bước kiểm tra xong mới sang bước sau.

| Bước | Lắp | Dụng cụ | Kiểm tra |
|---|---|---|---|
| 1 | Đế P01 đặt lên bàn (mặt rãnh bánh hướng lên) | — | Rãnh bánh đúng vị trí Y 195–265 |
| 2 | Dựng vách P02/P03 lên đế, bắt 6 bát gá Q02 dưới | Tua vít, vít M3 | Vách đứng vuông góc, không lung lay |
| 3 | Gắn động cơ M1/M2 qua gá P09 vào vách; lắp bánh Ø65 vào trục | Tua vít | Quay thử bánh: không chạm đế/vách (khe hở ≥ 2 mm) |
| 4 | Gắn bánh đa hướng R02 vào đế | Tua vít | Robot đứng 3 điểm vững, không nghiêng |
| 5 | Gắn tấm trước P04 + tấm sau P05 | Tua vít | Cửa hút 200×50 thông suốt |
| 6 | Đặt sàn khay P06 (lỗ cấp Ø42 ở phía sau, robot Y=240) | Tua vít | Lỗ cấp thẳng hàng với máng cấp |
| 7 | Lắp con lăn Q01 + gá P10 + động cơ M3; gắn cảm biến Q07 (hông máng) + cửa Q10 | Tua vít | Quay thử con lăn; cửa flap đóng/mở trơn |
| 8 | Dựng cột P08; lắp ray Q09 + cụm súng (nòng, piston Ø43, lò xo, cò Q04, tời Q05) + servo S1/S3/S4 | Tua vít | Nòng xoay −5°–45° trơn; piston trượt không kẹt |
| 9 | Lắp cụm cờ (ống Q06 + xe trượt Q11 + S5); làm cờ 90×60 | Tua vít | Xe trượt ra/vào 200 mm trơn; cờ rơi tự do |
| 10 | Đậy nắp P07, bắt 6 bát gá Q02 trên | Tua vít | Nắp không cấn nòng/cột |
| 11 | Gắn mạch ThingBot (gá rãnh điều chỉnh) + đầu nhận PS2 + khay pin + công tắc; đi dây | Tua vít | Mọi dây nối trực tiếp vào ThingBot (RE03) |
| 12 | Cho 8 bóng vào khay; kiểm tra cuối theo checklist report.md §9.3 | — | Robot gọn 240×300×352; chạy thử từng cơ cấu |

## 5. Bảng phân rã chốt (100% — đã kiểm tra va chạm, khe hở tối thiểu 20 mm)

Bảng này là giá trị CHỐT sau khi kiểm tra va chạm toàn bộ cụm (khắc phục P0-12
của bản cũ: cụm trên cột từng va chạm khi phân rã). Thanh trượt "Phân rã" nội
suy tuyến tính 0% (tâm lắp ráp) → 100% (tâm phân rã). Thứ tự phân rã = ngược
thứ tự lắp ráp (§4): bóng → điện tử → nắp → cờ → súng → thu bóng → khay →
trước/sau → bánh/động cơ → vách → đế.

| Mã | Tâm lắp ráp (Cx, Cy, Cz) | Vector phân rã (dx, dy, dz) | Tâm phân rã 100% |
|---|---|---|---|
| P01 | (120, 150, 40) | (0, 0, −120) | (120, 150, −80) |
| P02 | (5, 150, 82,5) | (−100, 0, 0) | (−95, 150, 82,5) |
| P03 | (235, 150, 82,5) | (+100, 0, 0) | (335, 150, 82,5) |
| P04 | (120, 5, 85) | (0, −100, 0) | (120, −95, 85) |
| P05 | (120, 295, 85) | (0, +100, 0) | (120, 395, 85) |
| P06 | (120, 170, 52,5) | (0, 0, +60) | (120, 170, 112,5) |
| P07 | (120, 150, 147,5) | (0, 0, +140) | (120, 150, 287,5) |
| P08 | (120, 275, 245) | (0, 0, +220) | (120, 275, 465) |
| P09 trái / phải | (15, 230, 32,5) / (225, 230, 32,5) | (−160, 0, +60) / (+160, 0, +60) | (−145, 230, 92,5) / (385, 230, 92,5) |
| P10 trái / phải | (15, 15, 55) / (225, 15, 55) | (−65, 0, 0) / (+65, 0, 0) | (−50, 15, 55) / (290, 15, 55) |
| Q01 | (120, 15, 55) | (0, −200, 0) | (120, −185, 55) |
| Q02 (×12) | Theo tấm nó gắn | Đi cùng tấm | — |
| Q03 | (120, 225, 290) | Dọc trục nòng 260 (−236, +110) theo (Y, Z) | (120, −11, 400) |
| Q04 | (120, 275, 285) | (0, −200, 0) | (120, 75, 285) |
| Q05 | (120, 275, 250) | (0, +200, 0) | (120, 475, 250) |
| Q06 | (120, 285, 295) | (0, 0, +400) | (120, 285, 695) |
| Q07 | (145, 235, 70) | (+100, 0, 0) | (245, 235, 70) |
| Q08 | (120, 190, 280) | (0, 0, +320) | (120, 190, 600) |
| Q09 (ray) | (105/135, 280, 225) | (0, 0, −200) | (105/135, 280, 25) |
| Q10 | (120, 240, 60) | (0, 0, +160) | (120, 240, 220) |
| Q11 | (120, 285, 295) | (−120, 0, +200) | (0, 285, 495) |
| Nòng súng | (120, 190, 295) | (−160, 0, +150) | (120, 30, 445) |
| Lò xo | (120, 275, 283) | (0, +340, 0) | (120, 615, 283) |
| Cột cờ | (120, 285, 380) | (0, 0, +480) | (120, 285, 860) |
| Lá cờ | (120, 330, 445) | (0, 0, +480) | (120, 330, 925) |
| M1 / M2 | (21, 230, 32,5) / (219, 230, 32,5) | (−160, 0, 0) / (+160, 0, 0) | (−139, 230, 32,5) / (379, 230, 32,5) |
| M3 | (18, 47,5, 55) | (−160, 0, 0) | (−142, 47,5, 55) |
| Bánh trái / phải | (0, 230, 32,5) / (240, 230, 32,5) | (−200, 0, 0) / (+200, 0, 0) | (−200, 230, 32,5) / (440, 230, 32,5) |
| Bánh đa hướng | (120, 30, 15) | (0, 0, −140) | (120, 30, −125) |
| S1 | (135, 275, 290) | (+120, 0, +200) | (255, 275, 490) |
| S2 | (140, 240, 65) | (0, 0, +100) | (140, 240, 165) |
| S3 | (105, 275, 285) | (0, −200, +60) | (105, 75, 345) |
| S4 | (135, 275, 250) | (0, +260, 0) | (135, 535, 250) |
| S5 | (135, 285, 330) | (+120, 0, +280) | (255, 285, 610) |
| Mạch ThingBot | (120, 150, 157) | (0, 0, +170) | (120, 150, 327) |
| Đầu nhận PS2 | (120, 190, 168) | (0, 0, +220) | (120, 190, 388) |
| Khay pin | (120, 275, 55) | (0, 0, +100) | (120, 275, 155) |
| Công tắc | (120, 295, 85) | (0, +160, 0) | (120, 455, 85) |
| Bóng (×8) | X=80/160; Y=110/150/190/230; Z=75 | (0, 0, +80) | Z=155 |

Lưu ý: Q02 (bát gá) đi cùng tấm nó gắn, không có vector riêng. M4 (động cơ dự
phòng) không có trong mô hình lắp ráp — để trong hộp vật tư.

## 6. Tối ưu hiển thị mô phỏng (hạn chế chú thích dư thừa)

Nguyên tắc: **khung 3D chỉ cho xem — mọi chữ số nằm trong panel khi bấm chọn.**
Ngân sách chú thích: tối đa 1 nhãn/mảnh, chỉ hiện khi người xem yêu cầu.

| Quy tắc | Cụ thể |
|---|---|
| Mặc định | Chỉ robot lắp ráp + lưới sàn. KHÔNG nhãn nổi, KHÔNG số đo, KHÔNG ghi chú trong khung 3D. |
| Hover | Mảnh sáng lên + tooltip 1 dòng duy nhất: "P01 · Đế gầm". |
| Click | Panel bên hiện đầy đủ: mã, tên, vật liệu, độ dày, kích thước (X×Y×Z), vị trí, ghi chú. Đây là NƠI DUY NHẤT hiện chi tiết — không ghi lại trong khung 3D. |
| Thanh trượt phân rã | 0–100%, nội suy tuyến tính theo Bảng §5. |
| 4 nút tư thế (không hơn) | Lắp ráp / Phân rã / Vị trí NẠP / Vị trí BẮN. |
| Tối đa 4 công tắc | Kích thước tổng (240/300/352) / Lưới sàn / Mica trong suốt (wireframe) / Tự xoay. Không thêm công tắc khác. |
| Màu vật liệu | Legend 1 lần ở góc khung hình (Formex/mica/PETG/vàng/xanh dương/đen/trắng). Không ghi chú màu trên từng mảnh. |
| KHÔNG hiện | Số đo từng lỗ, tên cổng M/S, ghi chú dài, nhãn tên từng mảnh ở trạng thái mặc định, chú thích trùng nhau ở 2 chỗ. |
| Hiệu năng | Pixel ratio ≤ 2; bóng mềm (PCFSoft); mục tiêu 60 fps; dispose geometry khi thay mô hình. |

## 7. Đối chiếu 12 lỗi P0 (báo cáo đánh giá → đã sửa ở đâu trong file này)

| Mã lỗi | Vấn đề (bản v1) | Đã sửa trong file này |
|---|---|---|
| U-P0-01 | Piston Ø46 kẹt trong lòng nòng Ø46 | Q03 → Ø43 (§3.2) |
| U-P0-02 | Không có đường cấp bóng lên nòng; rãnh 12 mm | Lỗ cấp Ø42 (§3.1 P06) + ray trượt Q09 + 2 tư thế NẠP/BẮN (§3.3); dẫn động ray [CHỜ V2] |
| U-P0-03 | Dài tổng 338–346 mm vượt R01 300 mm | Nòng 160 mm, tâm Y=190 (§3.3); M3 thân Y 15–80 (§3.5); dài tổng 300 mm (§2) |
| U-P0-04 | Bánh Ø65 đâm đế/vách; động cơ lấn 3 mm vào vách | Rãnh bánh trên P01 + vòm bánh trên P02/P03 (§3.1); tâm bánh X=0/240, tâm động cơ X=21/219 (§3.5) |
| U-P0-05 | Khay pin xuyên sàn khay | Khay pin dời ra sau Y 255–295 (§3.5); lỗ pin trên P01 dời theo (§3.1) |
| U-P0-06 | Cột cờ bị tấm P08 đặc chặn | Rãnh dọc trên P08 + ống cờ gắn mặt sau cột (§3.1, §3.4) |
| U-P0-07 | Ống cờ thiếu ~175 mm mới tới lỗ đỉnh núi | Xe trượt Q11 vươn +200 mm (§3.4); tổng dài khi trượt 500 mm = giới hạn R01 |
| U-P0-08 | Gá cảm biến chắn đường bóng; S2 chồng Q07 | Q07 dời sang hông máng, mắt nhìn qua cửa sổ Ø10 (§3.2) |
| U-P0-09 | Lỗ vít đế/nắp không gặp vách | Lỗ P01/P07 căn thẳng hàng với bát gá Q02 và vách (§3.1) |
| U-P0-10 | Súng không đưa bóng lên rãnh núi | Góc nòng −5° đến +45° + chế độ bắn rãnh (nén 40 mm, cự ly 0,6–0,8 m) (§3.3) |
| U-P0-11 | Phân loại màu không chọn được bóng để bắn | Cửa phân loại Q10 + servo S2: chỉ mở khi đúng màu (§3.2) |
| U-P0-12 | Cụm trên cột va chạm khi phân rã 100% | Bảng phân rã §5 đã kiểm tra va chạm toàn bộ (khe hở ≥ 20 mm) |

## 8. Những số chưa chốt (đo lại / chờ V2 — không bịa)

| # | Số cần chốt | Cách chốt |
|---|---|---|
| 1 | Kích thước mạch ThingBot (dài × rộng, vị trí/Ø 4 lỗ bắt vít, chiều cao chồng 2 mạch) | Xin file STEP/bản vẽ ThingEdu (037 212 1543 / anh.vungoc@rogo.com.vn) hoặc đo mạch thật; mô hình đang dùng hộp giữ chỗ 100×80×15, gá rãnh điều chỉnh |
| 2 | Ø trong ống PVC Ø50 thật (quyết định Ø piston cuối cùng Ø43 hay Ø44) | Đo ống thật trước khi in Q03 |
| 3 | Kích thước thân động cơ TT thật (70×22×18 là số chuẩn chung) | Đo động cơ thật trước khi cắt gá P09/P10 |
| 4 | Ø bánh xe thật (65 mm là số chuẩn chung) | Đo bánh thật; tốc độ 0,55 m/s tính lại theo Ø thật |
| 5 | Chi tiết dẫn động ray trượt Q09 (nâng/hạ cụm súng) | Theo report_v2 của đội thiết kế |
| 6 | Quyết định 2WD hay 4WD (ảnh hưởng cổng M4 và bố trí động cơ) | Theo report_v2 của đội thiết kế |
| 7 | Hệ số lò xo k thật + vận tốc bắn thực tế từng chế độ | Kiểm chứng trên sân tập, ghi lại số liệu |

## 9. Danh mục file bàn giao (kèm file này)

- File này: `3d-model-spec-chi-tiet.md` (đặc tả 3D chi tiết — phân rã/lắp ráp).
- `report.md` (thiết kế v1) + `3d-model-spec.md` (bản cũ — chỉ tham khảo, số đo cũ
  có lỗi P0, không dùng để dựng mô hình mới).
- `BAO_CAO_DANH_GIA_THIET_KE_ROBOT.md` (báo cáo đánh giá 12 P0).
- `BAO_CAO_THONG_SO_MACH_THINGBOT_WEB.md` (thông số mạch + động cơ đã kiểm chứng).
- Sắp có từ đội thiết kế: `report_v2.md` + `3d-model-spec_v2.md` (theo skill
  `3d-chuan-quoc-te`); sau đó sinh file CAD: mỗi mảnh 1 file tham số + xuất
  STEP AP242 / STL / DXF, 1 file assembly STEP toàn bộ sản phẩm.
