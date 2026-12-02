# BẢN VẼ LASER — BOT 2 / MẪU B (Vít tải đứng + tháp xoay + tay 1 bậc + leo)

- **Bot:** Bot 2 "ThingBot 02" — repo `ltliem89/fanroc-bot2` — tài khoản Studio: `clbkhkthimlam@gmail.com` — Mẫu B.
- **Ngày lập hồ sơ:** 02/12/2026. **Người lập:** Agent Hồ sơ chế tạo (Đội Bot 2).
- **Nguồn số duy nhất:** `concepts_3_mau.md` §B + §0 + §7; `docs/lenh-cai-tien-02.md` (bảng B01–B24); `docs/lenh-cai-tien-01.md`; `tham-dinh-moi-truong-bot2-mau-b.md` (6 P0); `nghien-cuu-cai-tien-nen-tang.md` (R-B-01..05). Số sân thật từ CAD TiFa (`gia-lap-kiem-dinh-simulator.md` §4).
- **Quy tắc cứng:** số nào chưa đo thật thì ghi **"chưa đo — phải đo thật"**, để tham số, KHÔNG bịa tọa độ lỗ để cắt. Không súng. Cắm cờ phụ thuộc V-29. Leo chưa chứng minh được — hồ sơ ghi cả 2 nhánh (giữ leo / hoãn leo).
- **Không push git, không sửa Lệnh 01/02, brief, điều lệ, không sửa code trong `src/`.**

## 1. Quy ước chung cho mọi file SVG

| Hạng mục | Quy ước |
|---|---|
| Tỉ lệ | **1 unit = 1 mm** (đúng Lệnh 01 P0-03 / Lệnh 02 §4.1). Kiểm chứng tỉ lệ bằng 3 số đo đối chiếu: thân 280 mm, bóng Ø40 mm, Formex 10 mm |
| Gốc tọa độ | Góc dưới–trái của tấm = (0, 0); X sang phải, Y lên trên; ghi rõ trên từng bản vẽ |
| Dung sai cắt | **±0,5 mm** (laser); dung sai lắp ráp ±1 mm (tính vào biên R01 worst-case — xem `bang-r01.md`) |
| Vật liệu / độ dày | Formex 10 mm hoặc mica 5 mm (ghi trên từng tấm); không mảnh nào "chưa rõ vật liệu" |
| Lỗ M3 | Lỗ bắt ốc M3. **Tình trạng thật (xem §3): trong các nguồn chuẩn KHÔNG có bất kỳ tọa độ lỗ M3 nào.** Vì vậy mọi file SVG trong đợt này chỉ chốt được **đường bao ngoài + kích thước đã chốt**; tọa độ lỗ để ở trạng thái **CHỜ ĐO** và KHÔNG được khoan/cắt lỗ theo bản vẽ này cho tới khi đo xong phép đo tương ứng |

## 2. Danh sách file SVG (thư mục `svg/`)

| File SVG | Mảnh | Vật liệu | Kích thước đã chốt (mm) | Trạng thái |
|---|---|---|---|---|
| `svg/B01-tam-day.svg` | B01 — tấm đáy khung thân | Formex 10 mm | 280 × 280 | Đường bao CHỐT; lỗ M3 CHỜ ĐO |
| `svg/B02-vach-truoc-sau.svg` | B02 — vách trước + vách sau (2 tấm giống nhau) | Formex 10 mm | 280 (rộng) × 450 (cao) | Đường bao CHỐT; lỗ M3 CHỜ ĐO |
| `svg/B02-vach-trai.svg` | B02 — vách trái | Formex 10 mm | 280 × 450; khe ôm ống Ø56 | Đường bao CHỐT; vị trí khe ôm ống THAM SỐ |
| `svg/B02-vach-phai.svg` | B02 — vách phải | Formex 10 mm | 280 × 450 | Đường bao CHỐT; lỗ M3 CHỜ ĐO |
| `svg/B03-tam-noc.svg` | B03 — tấm nóc / sàn đỡ tháp + khay | Formex 10 mm | 280 × 280 | Đường bao CHỐT; vị trí trục tháp + lỗ M3 CHỜ ĐO |
| `svg/B04-ong-vit-tai.svg` | B04 — ống vít tải (tấm phẳng cuộn thành ống) | Mica 5 mm trong | 176 (chu vi = π × 56 = 175,9) × 300 (cao) | Kích thước CHỐT (suy ra từ Ø56 × 300); mối nối chồng THAM SỐ |
| `svg/B05-vit-tai-tham-chieu.svg` | B05 — vít tải, mặt cắt dọc THAM CHIẾU | PETG in 3D | Ø50, bước 45 mm, cao ~300, góc nâng ren 16,0° | **Không phải file cắt laser** — vít in 3D (xem `danh-muc-stl.md`) |
| `svg/B07-scoop-hut.svg` | B07 — scoop hút hông + con lăn | Scoop Formex 10 mm / mica 5 mm | Miệng scoop ~120 mm; khe sát sàn ~5 mm | Miệng CHỐT; chiều dài/rộng scoop, vị trí dọc hông, Ø con lăn CHỜ ĐO |
| `svg/B08-cua-vao-xa.svg` | B08 — cửa vào vít tải + cửa xả sự cố | Mica 5 mm (nắp xả) | Cửa vào ~55 mm; nắp xả ≥60 mm | Cửa vào CHỐT; kích thước tấm + vị trí nắp xả THAM SỐ |
| `svg/B09-khay-cho.svg` | B09 — khay chờ 2 ngăn (mặt bằng) | Formex 10 mm / mica 5 mm | Mỗi ngăn ~44 mm; cao độ Z~300; rộng ngoài suy ra 118 mm (= 2×44 + 3×10) | Ngăn + cao độ CHỐT; tọa độ khay so với trục tháp CHỜ ĐO |
| `svg/B20-ga-mach.svg` | B20 — gá mạch ThingBot dạng rãnh trượt | Formex 10 mm / PETG | Rãnh trượt ±15 mm (dài rãnh 30 mm) | Rãnh CHỐT; kích thước mạch thật + kích thước tấm gá CHỜ ĐO (V-1) |

**Các mảnh phẳng còn lại trong bảng B01–B24 CHƯA có file SVG — và vì sao:**

| Mảnh | Vì sao chưa có SVG |
|---|---|
| B15 — giá giữ cờ | **Chưa có thiết kế** (Lệnh 02 §1.4: "chưa có thiết kế — chưa đo"). Không còn mặt bằng nào đã định kích thước trên thân 280×280 (S-P0-06). Studio đề xuất vị trí + kích thước, đội ý tưởng duyệt trước khi chốt. Vẽ SVG lúc này = bịa hình dạng |
| B13 — tay 1 bậc | Tay là thanh nhôm hộp / Formex tiết diện hộp, dài ~350 mm, góc 0–85° — mặt cắt ngang + chiều dài cần chốt sau khi đo khối lượng tay (V-9/T3) và cao độ trục tháp (≤221,8 mm). Chưa có tiết diện hộp (rộng × cao thành) trong nguồn nào |
| B16 — cột cờ + cờ | Cột Ø~10 mm, cao 120–150 mm; cờ dài 70–100 mm, tỉ lệ 2:3 — là chi tiết mua/làm thủ công, không phải tấm cắt laser; kích thước chi tiết chờ chốt sau V-29 |
| B22 — gá động cơ TT | Kích thước TT thật chưa đo (V-3) — không có mẫu lỗ bắt để vẽ |
| B23 — đai + puli | Tỉ số truyền đai chưa đo — phải đo tốc độ vít có tải thật (K-B2) trước |
| B06, B10, B11, B12, B14, B17, B18, B19, B21, B24 | Không phải mảnh phẳng cắt laser (chi tiết PETG in 3D / mua sẵn / thép) — xem `danh-muc-stl.md` và `bom-gia-that.md` |

## 3. Bảng tọa độ lỗ M3 — TÌNH TRẠNG THẬT

> **Kết luận trung thực:** không có tọa độ lỗ M3 đầy đủ cho bất kỳ tấm nào trong đợt hồ sơ này, vì **không một nguồn chuẩn nào (brief §B, Lệnh 01/02, thẩm định môi trường, nghiên cứu nền tảng) ghi tọa độ lỗ**. Lệnh 02 §4.1 yêu cầu "tọa độ từng lỗ bắt ốc M3 (gốc tọa độ ghi rõ trên bản vẽ)" — yêu cầu này **chưa thể đáp ứng bằng số thật**; đáp ứng bằng số bịa sẽ vi phạm CG-2 và làm học sinh cắt sai. Bảng dưới ghi rõ từng tấm: lỗ nào, chờ phép đo nào, tiêu chí nào thì được chốt tọa độ.

| Tấm | Lỗ M3 cần có | Chờ phép đo | Tiêu chí để chốt tọa độ lỗ |
|---|---|---|---|
| B01 — tấm đáy | Lỗ bắt 4 vách B02; lỗ bắt gá TT M1/M2 (B22); lỗ bắt chân ống B04; lỗ bắt gá mạch/pin (B20/B21) | V-3 (kích thước TT thật + mẫu lỗ gá TT); V-1 (kích thước mạch thật); mô hình 3D chốt vị trí ống/khay | Gá TT khớp lỗ bắt TT thật; lỗ vách cách mép ≥10 mm (vách dày 10 mm); đo lại trên mô hình 3D trước khi cắt |
| B02 — 4 vách | Lỗ bắt tấm đáy B01; lỗ bắt tấm nóc B03; lỗ bắt gá TT; vách trái: lỗ/khe ôm ống Ø56 | V-3; vị trí ống vít sau khi chốt (ống sát hông trái, trong bao 280) | Lỗ vách–đáy–nóc thẳng hàng theo phương đứng; khe ôm ống vừa Ø56, không kẹp ống |
| B03 — tấm nóc | Lỗ trục tháp S1 (B12); lỗ bắt khay B09; lỗ bắt 4 vách | V-29 (vị trí lỗ cờ → vị trí trục tháp); chốt cao độ trục tháp ≤221,8 mm | Trục tháp ở vị trí đã tính lại theo V-29; lỗ trục không trùng lỗ khay |
| B07 — scoop | Lỗ bắt trục con lăn; lỗ bắt vào vách trái | Thử scoop thật với đống bóng (S-P1-11: 10/10 bóng vào cửa, 0 kẹt) | Trục con lăn song song mặt sàn, khe ~5 mm giữ nguyên sau khi bắt |
| B08 — cửa vào/xả | Lỗ bắt nắp xả vào chân ống; lỗ bản lề nắp (nếu có) | K-B2 (vít tải thật, 10 bóng, 0 kẹt) | Nắp xả mở được bằng tay, lấy được bóng Ø40 ra (nắp ≥60 mm) |
| B09 — khay chờ | Lỗ bắt khay vào tấm nóc/thân; lỗ bắt nắp lật S4 (B10) | Chốt vị trí trục tháp → đo tọa độ khay trên mô hình 3D; cốc Ø60 lọt vào khay, khe hở cốc–vách khay ≥2 mm | Tay 350 mm với tới khay; nắp lật gạt đúng ngăn cam/xanh 10 lần/màu |
| B20 — gá mạch | Rãnh trượt ±15 mm (đã vẽ); lỗ bắt gá vào thân | V-1 (đo mạch thật bằng thước/kẹp) | Gá ôm chắc mạch, không rung khi chạy; không khoan lỗ cố định theo số chưa xác minh |

**Quy trình chốt lỗ (bắt buộc trước khi cắt lỗ):** đo thật (T1–T8 trong Lệnh 02 §3) → cập nhật tọa độ lỗ vào file SVG tương ứng → ghi ngày đo + dụng cụ đo vào file này → cắt thử 1 tấm → ráp thử khớp lỗ mới cắt hàng loạt. **Học sinh chỉ được cắt đường bao ngoài của các tấm đã chốt ở §2; không cắt lỗ theo bản vẽ này.**

## 4. Ghi chú lắp ráp từng tấm

- **B01 ↔ B02:** 4 vách đứng trên tấm đáy, thành hộp 280×280×450; vách dày 10 mm nên mặt trong hộp còn 260×260 mm — kiểm tra ống Ø56 + khay 2 ngăn + tháp xoay Ø700 quét đều nằm trong hộp này (xem `bang-r01.md` §2.2 về tháp quét vi phạm R01).
- **B02 trái ↔ B04:** ống vít Ø56 đặt sát hông trái, trong bao 280 mm, cao 300 mm (sàn → Z~300); khe ôm ống trên vách trái chỉ cắt sau khi chốt vị trí ống.
- **B03 ↔ B12/B09:** tấm nóc đỡ tháp xoay + khay chờ 2 ngăn ở Z~300; vị trí trục tháp và tọa độ khay là 2 tham số liên quan nhau — chốt cùng lúc sau V-29.
- **B04 ↔ B05/B08:** ống mica trong suốt để nhìn bóng; vít Ø50 trong ống Ø56 (khe hở 3 mm/bên); cửa vào ~55 mm ở chân ống; cửa xả sự cố ở chân ống.
- **B09 ↔ B10/B11:** cửa ra vít tải → ngăn qua nắp lật S4; TCS3200 ở cửa ra, điểm đọc phải là điểm bóng DỪNG thật trong khay.
- **B20 ↔ mạch ThingBot:** gá rãnh ±15 mm, không khoan lỗ cố định; vị trí pin/mạch ghi tọa độ vào bản vẽ sau khi đo (G-P2-06: pin + mạch ~100 g quyết định CoG).

## 5. Cổng CG — tự đánh giá

| Cổng | Trạng thái | Ghi chú |
|---|---|---|
| CG-1 LUẬT | QUA | Mọi kích thước lấy từ §B + §7; R01, RC01, RC04, RE03, P12/P13 được viện dẫn trong `bang-r01.md` / `bang-cong.md` |
| CG-2 SỐ ĐO THẬT | **CHƯA QUA** | 12/24 mảnh còn "chưa đo"; tọa độ lỗ M3 chưa có tấm nào — chờ T1–T8 |
| CG-3 CẮT ĐƯỢC | **CHƯA QUA (một phần)** | 11 file SVG đúng tỉ lệ 1 unit = 1 mm, dung sai ±0,5 mm, vật liệu + độ dày đầy đủ; nhưng chỉ cắt được ĐƯỜNG BAO NGOÀI của tấm đã chốt — lỗ M3 và 6 tấm (B15, B13, B16, B22, B23 + chi tiết khác) chưa vẽ được. Cần xuất thêm file DXF khi Studio chốt mô hình 3D |
| CG-4..CG-8 | Xem từng file tương ứng | `danh-muc-stl.md` (CG-4), `bom-gia-that.md` (CG-5), `trinh-tu-lap.md` (CG-6), `mo-phong-180s.md` (CG-7), `bang-r01.md` + `bang-cong.md` (CG-8) |
