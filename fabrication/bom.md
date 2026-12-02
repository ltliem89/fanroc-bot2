# BOM — DANH SÁCH MUA SẮM — BOT 1 / MẪU A

- **Bot:** Bot 1 "ThingBot 01" — repo `ltliem89/fanroc-bot2` — Mẫu A (băng nghiêng + tay 2 bậc, KHÔNG leo)
- **Nguồn:** Lệnh 02 §1 + §3.3 (CG-5) — ngày 02/12/2026
- **Đồng bộ Lệnh 04 (02/12/2026):** băng 45°/335,2 mm (puli đỉnh trượt 4,2 mm dọc băng về −127, mép sau −141), 10 gờ, A03 CHỐT 280×240,
  vách khay D01 96 mm, D03 61 mm, C04 247,3 mm, mạch G01 về góc sau-trái,
  kẹp E03 mở 44,0 mm — tổng 13 CHỐT + 10 CHƯA ĐO. Giá chỉ ghi giá đã có, không bịa giá mới.
- **File dữ liệu:** `bom.csv` (43 dòng — bản này là bảng đọc, số liệu lấy từ `bom.csv`)

## 1. Kết quả tổng (đọc kỹ trước khi mua)

| Hạng mục | Số tiền |
|---|---|
| Phần ĐÃ CÓ GIÁ (3 món: mạch ThingBot + 2× MG996R + TCS3200) | **1.269.000 – 1.348.000 ₫** |
| Phần CHƯA CÓ GIÁ | 39/43 dòng — **chưa cộng được** |
| **TỔNG TUYỆT ĐỐI** | **KHÔNG CHỐT** — còn 39 món chưa có giá (xem §3) |

Quy tắc Lệnh 02 §3.3: món chưa có giá ghi "chưa có giá" — không chốt tổng tuyệt
đối khi còn món chưa có giá. Bảng này tuân thủ đúng quy tắc đó.

## 2. Các món đã có giá (3 món)

| Mã | Món | SL | Đơn giá | Thành tiền | Nguồn giá |
|---|---|---|---|---|---|
| G01 | Mạch ThingBot | 1 | 959.000 ₫ | 959.000 ₫ | thingedges.com — giá theo hồ sơ (đã xác minh) |
| SV01 | Servo MG996R (vai S1 + khuỷu S2) | 2 | 90.000 – 105.000 ₫ | 180.000 – 210.000 ₫ | Shopee — khoảng giá thị trường tra cứu 02/12/2026 (nhiều shop 90.000–105.000 ₫); chốt theo hóa đơn mua thật |
| CB01 | Cảm biến màu TCS3200 (module GY-31) | 1 | 130.000 – 179.000 ₫ | 130.000 – 179.000 ₫ | Shopee + dientuvietduc.com — khoảng giá thị trường tra cứu 02/12/2026 (130.000–179.000 ₫); chốt theo hóa đơn mua thật |

Cộng phần có giá: 959.000 + 180.000–210.000 + 130.000–179.000 = **1.269.000 – 1.348.000 ₫** (đã kiểm chứng bằng script trên `bom.csv`).

Lưu ý về giá khoảng: MG996R và TCS3200 ghi theo **khoảng giá thị trường** vì giá
lẻ thay đổi theo shop và thời điểm; đây không phải giá chốt của một shop cụ thể.
Khi mua, lấy giá trên hóa đơn thật điền vào `bom.csv` và tính lại tổng.

## 3. Các món chưa có giá (39 dòng — phải tra/hỏi giá trước khi chốt tổng)

- **Động cơ TT (TT01, ×4):** giá lẻ chưa công bố — hỏi ThingEdu **037 212 1543** /
  anh.vungoc@rogo.com.vn (theo hồ sơ ThingBot 30/11/2026). Chỉ mua mạch + TT từ
  Thing Edges; tuyến mua là mạch + TT riêng, **KHÔNG mua kit nguyên bộ (§7.2)**.
- **Servo SG90 (SV02, ×1):** chưa tách được giá riêng SG90 khỏi listing gộp trên
  sàn (listing gộp SG90/MG90S/MG996R) nên ghi "chưa có giá", không lấy giá listing gộp.
- **Servo S4/S5 (SV03, ×2):** loại servo chưa đo (V-9) — đo rồi mới mua/chốt gá.
- **Pin 18650, sạc, tay cầm PS2:** giá lẻ chưa tra.
- **Vật liệu tấm (Formex 10 mm, mica 5 mm), PETG, dây đai C01, gờ C02, cột cờ F01,
  ốc M3 + đai ốc + vòng đệm (84 ốc):** giá theo nhà cung cấp địa phương / cửa hàng
  vật liệu — chưa tra, ghi "chưa có giá".
- **Vật tư ước lượng (MT01–MT04):** số lượng là ước lượng (diện tích tấm, ~0,5 kg
  PETG, phụ kiện gộp) — chốt sau khi xếp hình cắt (nesting) và sau khi có đủ STL.

## 4. Giá KIT tham khảo (KHÔNG tính vào tổng)

| Món | Giá | Ghi chú |
|---|---|---|
| KIT ThingBot (gồm 4 TT + servo + pin + sạc + tay cầm PS2) | 2.999.000 ₫ | thingedges.com — giá theo hồ sơ (đã xác minh). **Chỉ để tham khảo. Tuyến mua của Bot 1 là CHỈ mạch + TT (§7.2: KHÔNG mua kit nguyên bộ)** nên KIT không cộng vào tổng tiền. |

## 5. Đối chiếu 23 mã §1 (CG-5: mọi mảnh trên mô hình đều có mặt trong BOM và ngược lại)

Đủ 23/23 mã: A01, A02, A03, A04, B01, B02, C01, C02, C03, C04, C05, D01, D02, D03,
E01, E02, E03, E04, F01, G01, G02, H01, H02 — đã kiểm chứng bằng script trên
`bom.csv` (không thiếu mã nào, không trùng mã nào).

Trạng thái 23 mã: 13 CHỐT / 10 CHƯA ĐO — khớp tổng kết §1 Lệnh 02 + A03 chốt lát 12
(CHỐT: A01, A02, A03, C01, C02, C04, C05, D01, D02, D03, E01, E02, F01;
CHƯA ĐO: A04, B01, B02, C03, E03, E04, G01, G02, H01, H02).

Trục puli đỉnh KHÔNG được A03 đỡ (tâm Z=281, cao hơn mép tấm 280 đúng 1 mm —
SỬA số cũ Z=284/4 mm) — điểm CHỜ QUYẾT, chưa thiết kế giá đỡ riêng (xem `bom.csv`
dòng A03/C03). Nặng hơn: trục puli đỉnh Ø10×280 còn chạm nắp A02 và giằng A04
(3 mm mỗi cặp) + thành dẫn C04 (4,6 mm OBB) ở tư thế lắp ráp 0% — xem
`bang-R01-cong.md` §1.2; tới khi có phương án giá đỡ/khe hở thì cấm lắp bước 3.3
theo đúng trục dài 280 như mô hình.

## 6. Ốc M3 (khớp trình tự lắp `lap-rap.md`)

| Loại | Số lượng | Dùng ở đâu |
|---|---|---|
| M3×6 | 20 | Gờ C02 lên đai (10 gờ × 2) |
| M3×8 | 14 | D02 2 + D03 2 + G01 4 + B02 4 + gá TCS3200 2 |
| M3×10 | 38 | A03 8 + C04 10 + C05 4 + D01 4 + H01 8 + G02 4 |
| M3×12 | 4 | Đế vai E04 vào nắp A02 |
| M3×16 | 8 | Góc khung: A01 4 + A02 4 vào giằng A04 |
| **Tổng ốc** | **84** | |
| Đai ốc M3 | 60 | Số lượng dự kiến theo 84 ốc — chốt lại sau khi ráp thử |
| Vòng đệm M3 | 60 | Số lượng dự kiến theo 84 ốc — chốt lại sau khi ráp thử |

## 7. Cách cập nhật BOM sau khi đo/mua

1. Đo xong theo §4 Lệnh 02 → điền kích thước thật vào cột `kich_thuoc` của mã đó.
2. Mua món nào → điền đơn giá trên hóa đơn thật vào `don_gia_vnd`, ghi nguồn vào
   `nguon_gia`, tính lại `thanh_tien_vnd`; đổi `trang_thai` thành "ĐÃ CÓ GIÁ".
3. Khi mọi dòng đều có giá thì mới chốt tổng tuyệt đối; trước đó tổng vẫn là
   "phần có giá + danh sách chưa có giá" như §1.
