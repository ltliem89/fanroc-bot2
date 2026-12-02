# Báo Cáo Kiểm Định Bot 1 — Mẫu A (FANROC 2026–2027 · CYAN FLAMES · Luật V4)

- **Tỷ lệ 3D chuẩn**: 1 Three.js unit = 1.0 mm
- **Tổng số mảnh ghép**: 23 mảnh (13 CHỐT + 10 CHƯA ĐO)
- **Tổng các món BOM đã có giá thật**: 1.269.000 – 1.348.000 ₫ (khoảng — MG996R/TCS3200 theo giá thị trường, khớp BOM giấy) (CHƯA CHỐT tổng tuyệt đối — còn món chưa có giá; KIT TT 2.999M chỉ tham khảo, không cộng vào tổng)
- **Mô phỏng 180 s (timeline kịch bản)**: điểm robot 140đ, 12/12 bóng đã đặt, cờ đã cắm (timeline mới Lệnh 03: 0 bóng R1 — bóng xanh vào R2/R3; R1 không đặt vì tay không tới 316,8 mm > 300 mm). Sim vật lý mới (bot1SimPhysics.ts, bóng tích phân 1/240 s, headless — scripts/verify-physics.ts): 13 PASS/0 FAIL — rollback tối đa 29,9 mm trong chuỗi (4,0 mm khi dừng băng), đọc màu 10/10, đặt 5 R2 + 5 Khu Chữa Cháy, 0 vi phạm giới hạn servo dọc đường mang (S1 [7,0°; 179,2°] sau kẹp lật −52° — N-P1-08).

## 0. MÂU THUẪN CẦN QUYẾT — Băng 45° vừa hộp cất 300×300 (Lệnh 03 Q1) — số đo R01 tổng thể đo lại sau
- Bao nhỏ nhất khi đặt băng chéo 45° ≈252.5 mm < hộp cất 300 mm ✓ VỪA (Lệnh 03 Q1 — mâu thuẫn cũ đã giải quyết bằng băng 45°; số đo cất đo lại bằng code: 281 mm, xem §3).
- (a) Rút băng ≤300 mm @ 35° → nâng 172 mm, khay hạ Z~212 — ĐÃ LOẠI (chọn (b)).
- (b) Băng 45°, dài 335,2 mm → vẫn nâng 237 mm, khay giữ Z~280; thử lại K-A2 ở 45° — ĐÃ CHỌN (Lệnh 03 Q1); Lệnh 04 trượt puli đỉnh 4,2 mm (mép sau −141).
- (c) Băng 2 tầng — không có trong brief, cần thiết kế mới — ĐÃ LOẠI.

## 1. Kiểm định tỷ lệ 1:1 mm (3 phép đo trực tiếp trên Box3 Three.js)
- **Chiều dài khung (A01)**: kỳ vọng `280` · đo thực tế `280` → **ĐẠT**
- **Bóng thi đấu Ø**: kỳ vọng `40` · đo thực tế `40` → **ĐẠT**
- **Độ dày Formex (A01)**: kỳ vọng `10` · đo thực tế `10` → **ĐẠT**

## 2. Kết quả quét va chạm OBB–SAT theo từng mesh (lắp ráp + phân rã 25/50/75%)
- **Phân rã 0%**: kiểm 253 cặp mảnh → **CẦN SỬA** (A02 ↔ C03 (3 mm); A04 ↔ C03 (3 mm); C02 ↔ C03 (0.4 mm); C02 ↔ C05 (0.2 mm); C03 ↔ C04 (4.6 mm); E02 ↔ F01 (12.9 mm))
- **Phân rã 25%**: kiểm 253 cặp mảnh → **CẦN SỬA** (C02 ↔ C03 (0.4 mm); C03 ↔ C04 (4.6 mm); E02 ↔ F01 (3 mm))
- **Phân rã 50%**: kiểm 253 cặp mảnh → **CẦN SỬA** (C02 ↔ C03 (0.4 mm); C03 ↔ C04 (3 mm))
- **Phân rã 75%**: kiểm 253 cặp mảnh → **ĐẠT** (C02 ↔ C03 (0.4 mm); C03 ↔ C04 (0.9 mm))

## 3. Đo bao hình R01 trên mô hình 3D (mọi tư thế)
- **Thu gọn (cất)**: X 281 × Y 282 × Z 495 mm (X -141…140)
- **Cắm cờ**: X 490.5 × Y 282 × Z 337 mm (X -141…349.5)
- **Đặt bóng R1**: X 411.1 × Y 282 × Z 337 mm (X -141…270.1)
- **Đặt bóng R2**: X 451 × Y 282 × Z 337 mm (X -141…310)
- **Đặt bóng R3**: X 481 × Y 282 × Z 337 mm (X -141…340)

## 4. Bảng kiểm R01 (số brief + số đo trên mô hình + verdict)
- **Thu gọn (cất) — Dài X (trước–sau)**: brief `≤295 mm`, mô hình đo `281 mm`, giới hạn 300 mm → **ĐẠT** (Mép ngoài bánh xe / đầu tay gập / đầu cờ / puli băng sau (datum xấu nhất))
- **Thu gọn (cất) — Dài X — datum XẤU NHẤT THẬT**: brief `— mm`, mô hình đo `281 mm`, giới hạn 300 mm → **ĐẠT** (Puli đỉnh (X=−141) → mặt trước khung (X=+140))
- **Thu gọn (cất) — Rộng Y**: brief `280 mm`, mô hình đo `282 mm`, giới hạn 300 mm → **ĐẠT** (Mép ngoài 2 vành bánh xe (Y ±141))
- **Thu gọn (cất) — Cao Z**: brief `≤~650 mm`, mô hình đo `495 mm`, giới hạn 850 mm → **ĐẠT** (Đầu cờ Z 495 (khuỷu Z 446,4))
- **Cắm cờ — Dài X (mặt sau → lỗ cờ)**: brief `484,5 mm`, mô hình đo `—`, giới hạn 500 mm → **ĐẠT** (Mặt sau robot → tâm lỗ cờ (lỗ cách mép chân núi 204,5 mm — CAD TiFa))
- **Cắm cờ — Dài X — datum XẤU NHẤT THẬT**: brief `— mm`, mô hình đo `490.5 mm`, giới hạn 500 mm → **ĐẠT** (Puli băng sau (X=−141) → mép trước cột cờ Ø10 (X=+349,5))
- **Đặt bóng R3 — Dài X (mặt sau → tâm bóng)**: brief `~470 mm`, mô hình đo `—`, giới hạn 500 mm → **ĐẠT** (Mặt sau robot → tâm bóng R3 (X=330, Z=130))
- **Đặt bóng R3 — Dài X — datum XẤU NHẤT THẬT**: brief `— mm`, mô hình đo `481 mm`, giới hạn 500 mm → **ĐẠT** (Puli băng sau (X=−141) → kẹp tại R3 (X≈+340))
- **Đặt bóng R2 — Dài X (mặt sau → tâm bóng)**: brief `~440 mm`, mô hình đo `—`, giới hạn 500 mm → **ĐẠT** (Mặt sau robot → tâm bóng R2 (X=300, Z=100))
- **Đặt bóng R2 — Dài X — datum XẤU NHẤT THẬT**: brief `— mm`, mô hình đo `451 mm`, giới hạn 500 mm → **ĐẠT** (Puli băng sau (X=−141) → kẹp tại R2 (X≈+310))
- **Đặt bóng R1 — Dài X (mặt sau → tâm bóng)**: brief `~410 mm`, mô hình đo `—`, giới hạn 500 mm → **ĐẠT** (Mặt sau robot → tâm bóng R1 (X=270, Z=25))
- **Đặt bóng R1 — Dài X — datum XẤU NHẤT THẬT**: brief `— mm`, mô hình đo `411.1 mm`, giới hạn 500 mm → **ĐẠT** (Puli băng sau (X=−141) → kẹp tại R1 (X≈+270))

## 5. Ngân sách cổng ThingBot (4/4 TT · 5/5 servo — dùng hết)
- **M1**: Động cơ TT — trái — Chạy (Bánh trái H01)
- **M2**: Động cơ TT — phải — Chạy (Bánh phải H01)
- **M3**: Động cơ TT — con lăn hút — Hút bóng phía trước (Con lăn B01, quay liên tục khi hút)
- **M4**: Động cơ TT — băng tải — Truyền bóng lên khay (Băng C01; DỪNG khi khay đầy (liên động dừng-khi-đầy: kỷ luật lái + cữ cơ khí))
- **S1**: MG996R — vai — Nâng/hạ tay (servo 0–180° (a1 + 60° — quy ước Lệnh 04 N-P0-01); stall 9,4 kg·cm @ 6 V (số datasheet — đo thật V-9))
- **S2**: MG996R — khuỷu — Duỗi/gập tay (0–135°)
- **S3**: SG90 — kẹp — Đóng/mở kẹp (Chỉ kẹp, không chịu tải nâng; mở ≥40 mm, khép tới Ø10)
- **S4**: Servo — cửa phân luồng — ĐỖ (Lệnh 04 N-P0-04 — tay phân loại theo màu đọc) (s4Deg = 0 luôn; tấm gạt đỗ sát tường −Y (rãnh X −91…−30); đọc không chắc → mặc định cam)
- **S5**: Servo — cửa đọc — Chặn/mở bóng tại vị trí đọc (Cửa treo trên (Lệnh 04 N-P0-04): tấm 4×44×40, chốt Y tại (−98, Z=328); đóng = treo xuống (S5 90°), mở = lật lên ngang (S5 0°); bóng dừng ~0,5 s rồi TCS3200 đọc (Z=334))

## 6. Danh sách file STL PETG đã xuất (9 file)
- `stl/B1_A04.stl` — Thanh giằng góc (4 góc) (SL 4, 48 tam giác)
- `stl/B1_B01.stl` — Con lăn hút (SL 1, 192 tam giác)
- `stl/B1_C03.stl` — Puli chủ động + bị động + trục băng (SL 1, 272 tam giác)
- `stl/B1_D02.stl` — Cửa đọc S5 + gá TCS3200 (SL 1, 100 tam giác)
- `stl/B1_E03.stl` — Kẹp 2 ngón S3 (SL 1, 76 tam giác)
- `stl/B1_E04.stl` — Đế vai + gá servo S1/S2 (SL 1, 36 tam giác)
- `stl/B1_G01.stl` — Mạch ThingBot + gá trượt (SL 1, 152 tam giác)
- `stl/B1_G02.stl` — Pin 2S (2 cell 18650) + khay pin (SL 1, 140 tam giác)
- `stl/B1_H01.stl` — Bánh xe dẫn động + động cơ TT + gá TT (×2) (SL 2, 408 tam giác)

## 7. Phép đo / phép thử phải làm trước khi cắt (CG-2)
- **V-29 — Lỗ cờ núi thật**: CHƯA ĐO — CHẶN (chặn: E01, E02, F01, vị trí vai s, tư thế cờ 484,5 mm)
- **V-1 — Kích thước mạch ThingBot thật**: CHƯA ĐO (chặn: G01)
- **V-3 — Kích thước TT thật**: CHƯA ĐO (chặn: H01, C03)
- **V-9 — Stall + kích thước servo thật**: CHƯA ĐO (chặn: E03, E04, D02, D03)
- **M-m — Cân tay + robot thật**: CHƯA ĐO — CHẶN (chặn: E01, E02, E03, G01, G02)
- **M-μ1 — μ EVA–bánh xe**: CHƯA ĐO (chặn: H01)
- **M-μ3 — μ ngón kẹp–bóng**: KHÔNG CẦN (đã chọn mở ≥40 mm) (chặn: E03)
- **K-A2 — Băng nghiêng với bóng thật**: CHƯA THỬ (chặn: B01, C01, C02, C05, D01)
- **K-A3 — Đọc màu tại cửa dừng**: CHƯA THỬ (chặn: D02)
- **K-A4 — Mô-men tay ở tư thế vươn xa**: CHƯA THỬ (chặn: E01, E02, E04)
- **K-A5 — Kẹp giữ bóng**: CHƯA THỬ (chặn: E03)
- **T7 — Thả bóng vào rãnh mockup**: CHƯA THỬ (chặn: E03, §2.6)
- **T2 — Cắm cờ 5/5 trên núi thật**: CHƯA THỬ (chặn: E01, E02, F01)
- **K-A6 — R01 3 tư thế trên mô hình thật**: CHƯA ĐO (chặn: Toàn robot (§3.5))