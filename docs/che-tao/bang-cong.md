# BẢNG CỔNG — BOT 2 / MẪU B (4 TT + 5 servo)

- **Bot:** Bot 2 "ThingBot 02" — repo `ltliem89/fanroc-bot2` — tài khoản Studio: `clbkhkthimlam@gmail.com` — Mẫu B.
- **Ngày lập:** 02/12/2026. **Người lập:** Agent Hồ sơ chế tạo (Đội Bot 2).
- **Nguồn:** `concepts_3_mau.md` §B.4 + §0 + §7.2; `docs/lenh-cai-tien-02.md` §2.6 + §4.5; luật V4 (RE01–RE05, RC01, RC04).
- **Giới hạn luật:** tối đa **4 động cơ TT + 5 servo**; 1 mạch ThingBot; 1 tay PS2; đúng 2 cell 18650; cấm camera/AI/Bluetooth/Wi-Fi/điện thoại. Không tự thêm cổng, cảm biến hay công tắc khi chưa họp — mọi thay đổi linh kiện điện tử phải báo BTC phê duyệt (RE05).

## 1. Bảng cổng động cơ TT (4/4 — dùng hết)

| Cổng | Thiết bị | Nhiệm vụ | Ghi chú |
|---|---|---|---|
| M1 | Động cơ TT — bánh trái | Chạy | TT 1:48 (theo KIT ThingBot — nội dung KIT chưa xác minh); kích thước thật + stall + RPM có tải: **chưa đo — phải đo thật** (V-3) |
| M2 | Động cơ TT — bánh phải | Chạy | Như M1. Bánh nhựa (cấm bánh gai cứng/bám cao — RC01). Vị trí bánh theo Y chưa đo (S-P2-02); bán kính quay đầu chưa đo (S-P2-03) |
| M3 | Động cơ TT — con lăn hút + vít tải đứng | Hút + truyền (CHUNG qua dây đai, đồng bộ nhịp cấp–nâng) | Đai chung giải phóng đúng 1 cổng TT (M4 dành cho tời leo); khóa nhịp hút–nâng thành một tốc độ duy nhất nên bóng vào vít cách nhịp, giảm nguy cơ 2 bóng chui cùng lúc. Giá phải trả: không chỉnh độc lập tốc độ hút và vít. **Tỉ số truyền đai: chưa đo — phải đo thật** (phụ thuộc bước vít 45 mm; đo tốc độ vít có tải thật K-B2: cần ≥133,3 rpm để ≤3 s/bóng; nếu vít có tải <133 rpm thì báo lại đội ý tưởng, không tự sửa tỉ số) |
| M4 | Động cơ TT — tời leo (vít vô tận) | Leo: kéo robot treo trên thanh thang | Tự khóa, **KHÔNG dùng chốt pawl** (đã fail 2 lần ở v3). Thông số ren: **chưa đo — phải đo thật** (F-B0). Cửa sổ lực–tốc độ hiện không có nghiệm (G-P0-01) — xem `bang-r01.md` §5. **Nếu hoãn leo (nhánh B): M4 bỏ trống**, không giao việc khác khi chưa họp |

## 2. Bảng cổng servo (5/5 — 4 đã gán + S5 dự phòng)

| Cổng | Thiết bị | Loại | Nhiệm vụ | Góc / hành trình | Ghi chú |
|---|---|---|---|---|---|
| S1 | Tháp xoay (slew) | **CHƯA CHỐT: 180° hay 360° hay bánh răng 2:1** | Xoay tháp ±180° | ±180° (tổng 360°) theo §B.3/B.4 | **Vấn đề (§2.6 Lệnh 02):** servo positional 180° chỉ cho tổng 180° (±90°) — mà ±90° là ĐỦ cho nhu cầu thực (khay trái −90° → khu phải +90° = 180° tổng). Nếu brief giữ ±180° thì S1 phải là servo 360° liên tục hoặc bánh răng 2:1 (giảm nửa mô-men — tính lại mô-men tháp). **Studio chốt loại S1, ghi loại + tỉ số truyền vào đây và vào BOM.** Kích thước thật + stall thật: **chưa đo** (V-9: stall MG996R ≥9,4 kg·cm ghi số thật; nếu <9,4 thì tính lại mô-men tháp + tay) |
| S2 | Tay 1 bậc tự do | MG996R (180°) | Nâng/hạ tay | 0–85° so với phương ngang | Tay ~350 mm; tay hiệu dụng ≤340 mm nếu tháp ở tâm thân. Mô-men tháp + tay **không tính được** nếu thiếu: loại S1, khối lượng tay + tháp, cao độ trục tháp, tọa độ khay (G-P1-05) — tính theo **tải làm việc, không theo stall**. Khối lượng tay + cốc: **chưa đo — phải đo thật** (cân thật, T3) |
| S3 | Cốc nhả | SG90 (180°) | Mở/đóng cốc nhả Ø~60 mm | Mở/đóng | Chỉ nhả bóng, không chịu tải nâng. **Gắn cứng hay gimbal: phải ghi rõ** (F-B3 — xem `danh-muc-stl.md` B14). Cao độ thả ≤30 mm trên đáy rãnh (đặt, không thả rơi) |
| S4 | Nắp lật khay chờ | SG90 (180°) | Phân luồng cam/xanh | Gạt 2 vị trí | Gạt theo kết quả đọc TCS3200; nếu đọc lỗi thì **mặc định gạt sang ngăn cam** (sai vị trí −3đ còn hơn kẹt chuỗi — R-B2) |
| S5 | **DỰ PHÒNG — chưa gán** | SG90 (dự phòng) | **Trống — giữ trống cho sửa chữa sau thử nghiệm** | — | Chỉ dùng khi đội ý tưởng đồng ý (RE05). Ứng viên duy nhất đã nêu: cơ cấu đưa móc leo lên thanh (nếu móc không lên được bằng cách thụ động) — **chưa quyết**, không tự gán |

**Tổng cổng:** TT 4/4, servo 5/5 (S1–S2 MG996R — S1 chờ chốt loại; S3–S4 SG90; S5 SG90 dự phòng). **Không còn cổng trống ngoài S5.**

## 3. Cảm biến + tín hiệu (không chiếm cổng TT/servo)

| Kênh | Thiết bị | Nối vào | Ghi chú |
|---|---|---|---|
| TCS3200 (GY-31) | Cảm biến màu ở cửa ra vít tải (B11) | Chân IO trên mạch ThingBot — **số chân cụ thể chưa ghi trong brief §B; chờ đo mạch thật (V-1)** | Điểm đọc phải là điểm bóng DỪNG thật trong khay; thử cả khi vít tải đang chạy (K-B3: đúng ≥9/10 mỗi màu). Nếu trượt thì thêm cửa dừng ở cửa ra (như Mẫu A) — không đọc trên bóng đang bị vít đẩy. **Không tự thêm cảm biến/công tắc khác** (RE05) |
| Tay PS2 | Tay điều khiển PS2 (theo KIT) | Mạch ThingBot | 1 tay PS2 duy nhất; lái bằng tay PS2 + kỷ luật lái (liên động dừng vít khi khay đầy bằng kỷ luật lái + cữ cơ khí — đã hết cổng servo, không thêm cảm biến tự ý) |

## 4. Liên động bắt buộc (ghi vào code điều khiển — việc của agent xây dựng, hồ sơ ghi yêu cầu)

| # | Liên động | Vì sao |
|---|---|---|
| L1 | **Tháp S1 chỉ xoay khi tay S2 đã dựng ≥66,4° hoặc tay đã thu** | Xoay ở góc 23,6°–66,4° khi tay vươn ngang = vi phạm R01 cả 2 chiều >300 mm (S-P0-05) |
| L2 | **S3 chỉ mở cốc khi tay đã hạ tới cao độ thả ≤30 mm trên đáy rãnh** | Thả rơi từ cao → bóng nảy ra khỏi rãnh (G-P2-03) |
| L3 | **S4 mặc định gạt sang ngăn cam khi TCS3200 đọc lỗi/không chắc chắn** | Sai vị trí −3đ còn hơn kẹt chuỗi (R-B2) |
| L4 | **Vít tải M3 dừng khi khay chờ đầy (2 bóng)** — bằng kỷ luật lái + cữ cơ khí | Khay chỉ chứa 2 bóng; **lưu ý F-B1:** dừng vít giữa chừng có thể làm bóng tụt (gia tốc lăn ngược 1,93 m/s²) — phải thử T8; nếu tụt thì chạy vít liên tục, không dừng khi có bóng trong ống |
| L5 | **M4 tời leo chỉ chạy khi móc đã bám chắc thanh + robot ở Khu Đất** | Leo bắt đầu từ Khu Đất, đi sang Khu Nước (P13); không leo lên núi (P12) |

## 5. Cổng CG — tự đánh giá

| Cổng | Trạng thái | Ghi chú |
|---|---|---|
| CG-8 KIỂM ĐƯỢC | **CHƯA QUA (một phần)** | Bảng cổng đủ 4 TT + 5 servo, ghi rõ S5 dự phòng trống; nhưng **loại servo S1 chưa chốt**, chân IO của TCS3200 chưa ghi, stall thật servo/TT chưa đo (V-3/V-9). Bảng tự kiểm tra 24 mục (phụ lục luật V4) chưa lập — chờ Studio giao mô hình vòng 2 |
| CG-1 LUẬT | QUA | Đúng giới hạn 4 TT + 5 servo; 1 ThingBot; 2 cell 18650; RE05 được viện dẫn |
| CG-2 SỐ ĐO THẬT | **CHƯA QUA** | V-3/V-9 chưa đo; tỉ số đai M3 chưa đo |
