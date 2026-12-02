# DANH SÁCH STL — CHI TIẾT PETG IN 3D — BOT 1 / MẪU A

- **Bot:** Bot 1 "ThingBot 01" — repo `ltliem89/fanroc-bot2` — Mẫu A (băng nghiêng + tay 2 bậc, KHÔNG leo)
- **Nguồn:** Lệnh 02 §1 + §3.2 (CG-4), Lệnh 03 — ngày 02/12/2026
- **Trạng thái chung: 9/9 FILE STL ĐÃ XUẤT (lát 12, 02/12/2026).**
- **Vị trí file:** `public/deliverables/stl/` — tên file `B1_<mã>.stl` (ví dụ `B1_C03.stl`).
  File này (`fabrication/stl/stl-list.md`) chỉ là DANH SÁCH đối chiếu, không chứa file STL.

## Lịch sử — vì sao xuất lại ở lát 12

Bản Lệnh 02 của file này ghi "CHƯA CÓ FILE STL NÀO ĐƯỢC XUẤT" (đúng lúc đó:
9 chi tiết thuộc nhóm CHƯA ĐO, không xuất STL bịa số). Sau đó quy trình
`scripts/generateDeliverables.ts` đã xuất 9 file — nhưng hàm `exportModuleStl`
bị lỗi double-transform (`clone.applyMatrix4(mesh.matrixWorld)` nhân transform
local 2 lần) nên cả 9 file đều sai hình học (vòng 2 đo: C03 dài 728 mm,
A04 520×520 mm). Lát 12 sửa đúng hàm xuất (copy `matrixWorld` rồi decompose,
không premultiply) và xuất lại toàn bộ 9 file từ mô hình ở **tư thế cất**,
kiểm chứng lại từng file bằng parse ASCII + so bbox với bbox mô hình:
**9/9 khớp, lệch 0,000 mm mỗi chiều** (xem bảng dưới).

Lưu ý: các chi tiết vẫn thuộc nhóm CHƯA ĐO về linh kiện thật (servo V-9,
động cơ TT V-3, mạch V-1, đai C01, kẹp K-A5) — STL ở đây là số THIẾT KẾ
từ mô hình, khớp mô hình 100%. Các phép đo chặn ở cột cuối vẫn phải làm
trước khi in loạt.

## Bảng danh sách (9 chi tiết — khớp §3.2 Lệnh 02; kích thước = bbox đo trên mô hình = bbox file STL)

| # | Mã | Chi tiết | SL | Kích thước bbox (X × Y × Z, mm) | Vị trí lắp | Trạng thái | Phép đo chặn (§4) |
|---|---|---|---|---|---|---|---|
| 1 | A04 | Giằng góc (thanh hộp / thanh dẹt đứng 4 góc) | 4 | 270,0 × 270,0 × 240,0 (X −135..135, Y −135..135, Z 40..280) | 4 góc khung, nối đáy A01 – nắp A02, chống võng khung | ĐÃ XUẤT — `B1_A04.stl` (48 tam giác) | Đo Z thực tế trên khung ráp thử + cân tải thật (G-P2-06); yêu cầu khung không võng > 5 mm khi đủ tải |
| 2 | B01 | Lõi con lăn hút (bọc cao su ngoài) | 1 | 34,0 × 120,0 × 34,0 (X 93..127, Y −60..60, Z 5..39); con lăn Ø34, tâm (110, 22) | Phía trước khung, trước miệng băng C01, khe hút sát sàn ~5 mm | ĐÃ XUẤT — `B1_B01.stl` (192 tam giác) | K-A2 (băng + con lăn với bóng thật, 20 bóng, 0 kẹt) + đo độ dày cao su ảnh hưởng μ hút |
| 3 | C03 | Puli chủ động + puli bị động (+ trục băng) | 2 puli + 2 trục | 231,4 × 280,0 × 262,5 (X −141..90,4, Y −140..140, Z 32,5..295,0); puli chân Ø40 tâm (70,4; 52,5), puli đỉnh Ø28 tâm (−127, 281), trục Ø10 dài 280 | 2 đầu băng nghiêng C01 45° (dài 335,2) | ĐÃ XUẤT — `B1_C03.stl` (272 tam giác, tái xuất Lệnh 04) | V-3 (kích thước TT thật) + đo đai C01 mua thật rồi tính Ø puli (Ø puli quyết định tốc độ băng) |
| 4 | D02 | Cửa đọc S5 + gá TCS3200 | 1 | 23,0 × 59,0 × 57,0 (X −109,5..−86,5, Y −26..33, Z 280..337) — SỬA Lệnh 04 (số cũ 14×51×53 chỉ tính gá TCS, thiếu servo S5 + 2 trụ đứng; Y −26 là trụ −Y dời ra ±24, N-P2-09) | Trên cửa đọc D02, mắt cảm biến nhìn xuống bóng dừng tại cửa | ĐÃ XUẤT — `B1_D02.stl` (100 tam giác — SỬA số cũ 64) | V-9 (kích thước servo S5) + đo module GY-31 thật; đọc đúng khi bóng DỪNG (K-A3: ≥ 19/20 mỗi màu) |
| 5 | E03 | Ngón kẹp 2 ngón S3 (đầu ngón bo tròn, lót cao su nếu chọn phương án lót) | 2 | 20,0 × 34,0 × 46,0 ở tư thế cất mới Lệnh 04 (X −130..−110, Y −17..17, Z 380..426) — SỬA số cũ X 115..135 / Z 330..376 của tư thế cất cũ (125, 370) | Đầu đoạn tay khuỷu E02, kẹp giữ bóng Ø40 và cột cờ Ø10 | ĐÃ XUẤT — `B1_E03.stl` (76 tam giác) | K-A5 (kẹp 20 lần, 0 tuột) + M-μ3 nếu chọn phương án lót (μ ≥ 0,55) |
| 6 | E04 | Gá servo S1/S2 (vai + khuỷu, MG996R) | 2 | 80,0 × 80,0 × 40,0 (X 42..122, Y −40..40, Z 280..320) | Trên đế vai E04: 1 gá tại vai (s = 55–60,8, Z~300), 1 gá tại khuỷu | ĐÃ XUẤT — `B1_E04.stl` (36 tam giác) | V-9 (kích thước + stall servo thật; stall MG996R ≥ 9,4 kg·cm) |
| 7 | G01 | Gá mạch ThingBot (dạng rãnh trượt điều chỉnh) | 1 | 100,0 × 70,0 × 18,0 (X −140..−40, Y −114..−44, Z 50..68) | Trong khung, góc sau-trái (quyết định CoG — G-P2-06) | ĐÃ XUẤT — `B1_G01.stl` (152 tam giác) | V-1 (kích thước mạch ThingBot thật ±0,5 mm); KHÔNG khoan lỗ cố định theo số chưa xác minh |
| 8 | G02 | Khay pin 2S (2 cell 18650) | 1 | 70,0 × 60,0 × 21,0 (X −95..−25, Y −30..30, Z 50..71); cell Ø18 × dài 65 | Trong khung, đặt thấp, gần tâm để CoG Z thấp (G-P2-06) | ĐÃ XUẤT — `B1_G02.stl` (140 tam giác) | M-m (cân robot + vị trí pin/mạch); đúng 2 cell, ≤ 9 V danh định, cấm hàn dây trực tiếp vào cực pin (RE03) |
| 9 | H01 | Bánh xe + gá động cơ TT (trái/phải) | 2 | 80,0 × 282,0 × 80,0 (X −80..0, Y −141..141, Z 0..80); bánh Ø80 tâm (X −40, Z 40), TT 70×22×18 | 2 bên hông khung, TT dẫn động bánh xe (M1/M2) | ĐÃ XUẤT — `B1_H01.stl` (408 tam giác) | V-3 (đo TT thật: dài × rộng × cao, Ø trục); S-P2-02 (vị trí bánh theo Y — bánh chìa trước khung làm lệch gap tì núi) |

Ghi chú: H01 rộng 282 mm theo Y (vành bánh chìa 1 mm mỗi bên qua mặt ngoài hông
Y=±140) — số đo từ mô hình, không phải lỗi xuất file; R01 vẫn vừa (giới hạn Y 300 mm).

Ghi chú đồng bộ Lệnh 04 (02/12/2026): parse lại 9 file STL + đo lại trên mô hình ở tư thế
cất mới (−120, 420) — 9/9 bbox khớp mô hình; 2 dòng trong bảng này đã sửa theo file STL
thật (D02: 23×57×57, 100 tam giác; E03: X −130..−110, Z 380..426). Các file STL không
đổi — chỉ bảng đối chiếu này ghi sai số cũ.

Ghi chú G01: bbox Z 50..68 là cả gá gồm 4 cọc đồng (Z 50–58); riêng mạch Z 58–66,
shield Z 66–68 — khớp số lát 13 (mạch Z 58–68), không mâu thuẫn.

## Phương án kẹp E03 đã chọn (ghi rõ theo §2.5 Lệnh 02)

**Chọn phương án (a): mở kẹp 44,0 mm / khép 10,0 mm (đo thật trên mô hình, lát 13;
ôm bóng 39,9 mm)** (tiếp xúc tại/dưới xích đạo bóng → tự khóa
hình học). Không chọn phương án lót cao su (b) — vì vậy **không cần đo μ ngón–bóng
M-μ3** cho phương án này; nếu thử K-A5 trượt (tuột ≥ 1/20 lần) thì mới xem xét
chuyển sang phương án (b) lót cao su μ ≥ 0,55 và đo M-μ3. Kẹp vẫn phải khép được
tới Ø10 để giữ cột cờ (F-A4).

## Kiểm tra in được (CG-4) — áp dụng trước khi in loạt

Trước khi in loạt, kiểm tra từng chi tiết: (1) có mặt đáy phẳng ổn định để in
không bị đổ; (2) kích thước vừa khổ máy in của đội (ghi khổ máy vào đây khi biết);
(3) chiều dày thành ≥ 2 mm (in PETG bền); (4) lỗ M3 in xong doa lại bằng mũi 3 mm.
Chi tiết nào in không được (quá khổ in, không có mặt đáy ổn định) thì đổi phương án
(ví dụ A04 đổi sang nhôm hộp, C05 đổi sang Formex uốn cong) và ghi rõ lý do vào
bảng trên — không tự ý bỏ chi tiết.

## Đối chiếu

- Đủ 9/9 chi tiết PETG của §3.2. Không có chi tiết PETG nào ngoài danh sách này.
- Tên file STL: `B1_<mã>.stl`, đặt trong `public/deliverables/stl/` (quy trình
  `scripts/generateDeliverables.ts`, hàm `exportModuleStl`).
- Kiểm chứng lát 12: parse ASCII từng file STL, so bbox với bbox cùng mảnh
  trong mô hình ở tư thế cất — 9/9 khớp, lệch 0,000 mm mỗi chiều (ngưỡng ≤ 0,5 mm).
