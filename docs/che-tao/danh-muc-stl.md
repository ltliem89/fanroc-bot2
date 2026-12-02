# DANH MỤC CHI TIẾT PETG IN 3D — BOT 2 / MẪU B

- **Bot:** Bot 2 "ThingBot 02" — repo `ltliem89/fanroc-bot2` — tài khoản Studio: `clbkhkthimlam@gmail.com` — Mẫu B.
- **Ngày lập:** 02/12/2026. **Người lập:** Agent Hồ sơ chế tạo (Đội Bot 2).
- **Nguồn số:** `concepts_3_mau.md` §B + §0 + §7; `docs/lenh-cai-tien-02.md` (bảng B01–B24); `tham-dinh-moi-truong-bot2-mau-b.md`.

## 1. KẾT LUẬN TRUNG THỰC — CHƯA CÓ FILE STL NÀO

> **Chưa có file STL — cần xuất từ CAD.**
>
> Trong đợt hồ sơ này **không tạo được file STL thật nào** (không có file `.stl` nào trong thư mục `che-tao/`), và **không tuyên bố đã có**. Lý do: không một chi tiết PETG nào trong bảng B01–B24 có đủ kích thước đầy đủ để xuất STL thật — mọi chi tiết đều thiếu ít nhất một kích thước chốt (xem cột "Thiếu gì" ở §2), và xuất STL theo số bịa sẽ vi phạm CG-2/CG-4. File STL chỉ được xuất sau khi Studio chốt mô hình 3D theo Lệnh 01 + 02 và sau khi đo thật các phép đo T1–T8. Khi đó mỗi chi tiết phải có 1 file `.stl` đúng tên trong bảng §2, đặt trong thư mục `che-tao/stl/`.

## 2. Danh sách chi tiết PETG (10 chi tiết)

| File STL (đích — chưa có) | Mã | Chi tiết | SL | Kích thước đã biết (nguồn) | Thiếu gì — phải đo/chốt trước khi xuất STL |
|---|---|---|---|---|---|
| `stl/B05-vit-tai.stl` | B05 | Vít tải (trục xoắn ốc đứng) | 1 | Ø50 mm; bước vít ~45 mm; cao ~300 mm; góc nâng ren 16,0°; khe hở vít–ống 3 mm/bên (§B.3; F-B1) | Ø trục vít + chiều dài trục (B06 — chờ V-3 + tỉ số đai B23); chiều dày cánh vít; đầu nối trục–puli. **Lưu ý F-B1:** góc nâng 16,0° cho gia tốc lăn ngược 1,93 m/s² khi vít dừng — khẳng định "dừng vẫn giữ bóng" nhiều khả năng sai; phải thử T8 trước khi chốt cánh vít |
| `stl/B06-o-do-vit.stl` | B06 | Ổ đỡ trục vít trên/dưới | 2 | — (chỉ biết: trục quay trơn, không lắc ngang >0,5 mm) | Toàn bộ: Ø trục, chiều dài trục, vị trí ổ đỡ — **chưa đo — phải đo thật** (V-3 + tỉ số đai M3) |
| `stl/B10-nap-lat-S4.stl` | B10 | Nắp lật phân luồng S4 | 1 | Gạt 2 vị trí cam/xanh; mặc định gạt sang ngăn cam khi đọc lỗi (§B.6 R-B2) | Toàn bộ: kích thước tấm gạt, góc gạt, vị trí trục lật — **chưa đo** (phụ thuộc khay B09 thật; thử bóng thật 10 lần/màu) |
| `stl/B11-gia-cam-bien.stl` | B11 | Giá cảm biến TCS3200 ở cửa ra vít tải | 1 | Đặt ở cửa ra vít tải; điểm đọc là điểm bóng DỪNG thật trong khay | Khoảng cách đọc + thời gian ổn định — **chưa đo** (K-B3: đúng ≥9/10 mỗi màu, thử cả khi vít đang chạy) |
| `stl/B12-de-thap.stl` | B12 | Đế tháp xoay (slew S1) + vòng bi xoay | 1 | Xoay ±180° (§B.3/B.4); trục tháp ở tâm thân, cách mép trước ~140 mm | Cao độ trục tháp (≤221,8 mm mới tới miệng lỗ — G-P0-02); loại servo S1 (180° hay 360° hay bánh răng 2:1 — chưa chốt, §2.6 Lệnh 02); Ø đế tháp; vị trí trục tháp sau V-29 |
| `stl/B14-coc-nha-S3.stl` | B14 | Cốc nhả S3 (ôm bóng Ø40) | 1 | Ø~60 mm (tha sai số ±10 mm); cao độ thả ≤30 mm trên đáy rãnh (§B.3; Lệnh 02 §2.7) | **Gắn cứng hay gimbal — chưa ghi rõ** (F-B3: gắn cứng thì bóng rơi ở góc tay cao; phải chốt + thử mang bóng 0→85°, 10/10 không rơi); chiều cao cốc; Ø khớp nối với tay |
| `stl/B15-gia-giu-co.stl` | B15 | Giá giữ cờ trên thân | 1 | Cờ cần chỗ ~150×45 mm (S-P0-06); cột cờ 120–150 mm | **Chưa có thiết kế — chưa đo.** Vị trí giá + kích thước + cách giữ cờ không rơi khi chạy/va chạm — Studio đề xuất, đội ý tưởng duyệt trước khi chốt |
| `stl/B18-banh-vit-trong-toi.stl` | B18 | Bánh vít + trống tời leo (vít vô tận M4) | 1 | Trống r=10 mm (dùng trong tính G-P0-01); tự khóa, không pawl | **Toàn bộ thông số ren: chưa đo — phải đo thật** (góc nâng, tỉ số, mô-đun — F-B0: không có thì không tính được tự khóa). Cửa sổ lực–tốc độ hiện **không có nghiệm** (cần ≥18,8:1 để đủ lực, chỉ cho phép ≤6,4:1 trong 20 s) — xem `bang-r01.md` §5 + nhánh hoãn leo |
| `stl/B19-rong-roc.stl` | B19 | Ròng rọc dẫn cáp tời | 1 | — | Toàn bộ: Ø ròng rọc, góc ôm cáp, vật liệu móc, hình dạng móc — **chưa đo** (F-B5: không tính được lực giữ cáp theo công thức capstan khi chưa có số) |
| `stl/B21-khay-pin.stl` | B21 | Khay/gá pin 2 cell 18650 | 1 | Đúng 2 cell 18650 nối tiếp (≤9 V danh định); cấm hàn dây trực tiếp vào cực pin (RE03) | Vị trí pin trên thân (ghi tọa độ sau khi đo — G-P2-06); kích thước khay theo cell thật |

**Các chi tiết PETG khác Studio vẽ thêm** (nếu có) phải được thêm vào bảng này với đủ: tên file, mã mảnh, số lượng, kích thước, vị trí lắp — không để chi tiết nào chỉ có trong mô hình mà không có trong danh sách (Lệnh 01 P1-05: bấm từng mảnh phải hiện đủ mã + vật liệu + độ dày + kích thước).

**Không thuộc danh sách PETG:** B04 ống vít tải (mica 5 mm trong suốt — xem `ban-ve-laser.md`, hoặc in 3D trong suốt nếu mica không cuộn được — quyết định sau khi thử); B20 gá mạch (Formex 10 mm / PETG — đã có SVG rãnh trượt); B09 khay chờ (Formex 10 mm / mica 5 mm — đã có SVG mặt bằng).

## 3. Thông số in (khuyến nghị chung — KHÔNG phải số đo)

Áp dụng khi đã có file STL thật. Đây là thông số in PETG thông dụng, ghi để học sinh in thử; **không phải số đã kiểm chứng trên máy in của đội** — in thử 1 chi tiết nhỏ trước, đo lại kích thước sau in rồi mới in hàng loạt.

| Hạng mục | Khuyến nghị |
|---|---|
| Vật liệu | PETG, sợi 1,75 mm (xem giá trong `bom-gia-that.md`: 155.000–210.000đ/cuộn 1 kg) |
| Đầu in / bàn in | Đầu 230–240 °C; bàn 70–80 °C |
| Lớp in | 0,2 mm (chi tiết chịu lực: 0,16 mm) |
| Infill | ≥40% cho B05/B12/B14/B18 (chịu lực); 20–30% cho B10/B11/B15/B21 |
| Thành / đáy | ≥3 lớp thành, ≥4 lớp đáy |
| Hỗ trợ (support) | Bật cho phần nhô ngang (cánh vít B05, cốc B14, bánh vít B18); gỡ support rồi đo lại |
| Dung sai in | Kiểm tra sau in: Ø trong/Ø ngoài lệch ≤0,5 mm so với CAD mới dùng được; lệch hơn thì hiệu chỉnh flow/lớp in, không sửa CAD theo số in sai |
| Kiểm tra sau in | B05 quay trơn trong ống Ø56 (khe 3 mm/bên còn nguyên); B14 ôm bóng Ø40 không rơi ở góc 85°; B12 xoay ±180° không kẹt; B18/B19 treo tải ~3 kg, ngắt điện 30 s không tụt (T4) |

## 4. Cổng CG — tự đánh giá

| Cổng | Trạng thái | Ghi chú |
|---|---|---|
| CG-4 IN ĐƯỢC | **CHƯA QUA** | Danh sách 10 chi tiết đầy đủ tên/số lượng/kích thước đã biết/thiếu gì; nhưng **0 file STL thật** — cần xuất từ CAD sau khi chốt số đo. Chi tiết nào in không được → đổi phương án, ghi rõ lý do (chưa có trường hợp nào) |
| CG-2 SỐ ĐO THẬT | **CHƯA QUA** | Mọi chi tiết đều thiếu ít nhất 1 kích thước chốt (B15/B18/B19/B06 thiếu toàn bộ) |
| CG-1/CG-3/CG-5/CG-6/CG-7/CG-8 | Xem các file tương ứng | Đặc biệt CG-7: B05 phải qua T8 (dừng giữa chừng, 0 bóng tụt quá 45 mm + ≤3 s/bóng) và B14 phải qua thử mang bóng 0→85° trước khi chốt STL |
