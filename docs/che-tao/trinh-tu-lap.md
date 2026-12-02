# TRÌNH TỰ LẮP RÁP — BOT 2 / MẪU B

- **Bot:** Bot 2 "ThingBot 02" — repo `ltliem89/fanroc-bot2` — tài khoản Studio: `clbkhkthimlam@gmail.com` — Mẫu B.
- **Ngày lập:** 02/12/2026. **Người lập:** Agent Hồ sơ chế tạo (Đội Bot 2).
- **Nguồn:** `concepts_3_mau.md` §B; `docs/lenh-cai-tien-02.md` §4.4 (thứ tự gợi ý) + bảng B01–B24; `tham-dinh-moi-truong-bot2-mau-b.md`.
- **Quy tắc:** lỗ bắt phải khớp nhau; bước nào chưa lắp được thì ghi rõ, không giấu. Số lượng ốc M3 từng bước chỉ ghi được sau khi chốt tọa độ lỗ (xem `ban-ve-laser.md` §3) — trong file này ghi "ốc M3 × n (đếm theo bản vẽ sau khi chốt lỗ)".

## 0. Chuẩn bị (trước khi lắp)

| Dụng cụ | Dùng cho bước |
|---|---|
| Tua vít bake (+, −), cờ lê M3, kìm | Toàn bộ |
| Thước kẹp / thước lá (±0,5 mm), thước dây | Kiểm tra kích thước tấm sau cắt; đo V-1/V-3/V-9 |
| Cân điện tử nhà bếp (±1 g) | Cân tay + cụm (T3), cân robot (M-m) |
| Bóng thi đấu Ø40 mm × 10 (cam + xanh) | Thử K-B2/K-B3/K-B5/T8 |
| Máy khoan tay / mũi khoan Ø3 mm (cho lỗ M3) | Chỉ khoan sau khi chốt tọa độ lỗ |
| Keo nến / keo dán mica (nếu cần cố định tạm) | Giữ ống B04, khay B09 khi căn chỉnh |

**Kiểm tra trước khi lắp:** mọi tấm cắt xong phải đo lại đường bao ngoài khớp bản vẽ ±0,5 mm; tấm nào lệch thì cắt lại, không "lắp cố". **Không lắp bước nào dùng mảnh "chưa đo" trước khi đo xong phép đo tương ứng.**

## 1. Trình tự lắp (14 bước)

| Bước | Làm gì (mảnh + ốc + dụng cụ) | Lắp với mảnh nào | Trạng thái |
|---|---|---|---|
| 1 | **Khung thân:** đặt tấm đáy B01 (280×280, Formex 10 mm) lên mặt phẳng; dựng 4 vách B02 (cao 450 mm) quanh đáy, bắt ốc M3 × n (đếm theo bản vẽ sau khi chốt lỗ); vách trái có khe ôm ống Ø56 hướng vào trong | B01 ↔ B02 | **LẮP ĐƯỢC** (đường bao đã chốt). Lỗ M3: chờ chốt tọa độ — tạm giữ bằng kẹp/gá, chưa bắt ốc cố định nếu lỗ chưa chốt |
| 2 | **Bánh xe + động cơ TT:** gắn 2 TT M1/M2 + 2 bánh xe (B22) vào 2 bên thân; gá động cơ bắt ốc M3 | B22 ↔ B01/B02 | **CHƯA LẮP ĐƯỢC HOÀN TOÀN** — kích thước TT thật chưa đo (V-3: stall, RPM có tải, kích thước, mẫu lỗ gá). Vị trí bánh theo Y chưa đo (S-P2-02: bánh chìa trước khung làm lệch "mặt trước tì sát chân núi, gap=0" vài mm). Chỉ lắp thử sau V-3 |
| 3 | **Mạch + pin:** gắn gá mạch B20 (rãnh trượt ±15 mm) + mạch ThingBot; gắn khay pin B21 + 2 cell 18650 nối tiếp; đi dây theo mạch thật. Ghi tọa độ pin/mạch vào bản vẽ (G-P2-06) | B20/B21 ↔ B01/B03 | **CHƯA LẮP ĐƯỢC HOÀN TOÀN** — kích thước mạch thật chưa đo (V-1). Gá rãnh ±15 mm cho phép lắp tạm để đo; không khoan lỗ cố định. Cấm hàn dây trực tiếp vào cực pin (RE03) |
| 4 | **Ống vít tải:** dựng ống B04 (Ø56, cao 300, mica 5 mm) sát hông trái, trong bao 280; chân ống khớp cửa vào B08; đỉnh ống khớp khay B09 | B04 ↔ B02 trái, B08, B09 | **LẮP ĐƯỢC MỘT PHẦN** — ống + chiều cao đã chốt; vị trí khe ôm ống trên vách trái còn THAM SỐ (chờ chốt vị trí ống). Mối nối cuộn ống THAM SỐ |
| 5 | **Vít tải + trục + ổ đỡ:** lắp vít B05 (Ø50, bước 45 mm) vào trong ống B04; lắp trục vít + ổ đỡ trên/dưới B06; nối puli + đai chung M3 (B23) tới con lăn hút B07 | B05/B06 ↔ B04; B23 ↔ M3 | **CHƯA LẮP ĐƯỢC** — B06 (Ø trục, vị trí ổ đỡ) chưa đo; B23 (tỉ số đai) chưa đo — phải đo tốc độ vít có tải thật (K-B2) trước. Vít phải quay trơn trong ống, khe hở 3 mm/bên còn nguyên, không lắc ngang >0,5 mm |
| 6 | **Scoop hút + con lăn:** gắn scoop B07 (miệng ~120 mm, khe ~5 mm) vào hông trái, sát sàn; gắn con lăn cao su + nối đai chung M3 với vít tải | B07 ↔ B02 trái, B23 | **CHƯA LẮP ĐƯỢC HOÀN TOÀN** — chiều dài/rộng scoop, vị trí dọc hông trái, Ø con lăn chưa đo (S-P1-11). Chỉ có miệng 120 mm + khe ~5 mm là chốt. Thử scoop thật với đống bóng (10/10 vào cửa, 0 kẹt) trước khi bắt cố định |
| 7 | **Cửa vào + cửa xả:** gắn cửa vào B08 (~55 mm) ở chân ống; gắn nắp xả sự cố (≥60 mm, mở được bằng tay) ở chân ống | B08 ↔ B04 | **LẮP ĐƯỢC MỘT PHẦN** — cửa vào 55 mm đã chốt; kích thước tấm + vị trí nắp xả THAM SỐ |
| 8 | **Khay chờ + phân loại:** gắn khay B09 (2 ngăn, Z~300) ở đỉnh ống; gắn nắp lật S4 (B10) giữa cửa ra vít và 2 ngăn; gắn giá cảm biến + TCS3200 (B11) ở cửa ra vít tải | B09/B10/B11 ↔ B03/B04 | **CHƯA LẮP ĐƯỢC HOÀN TOÀN** — tọa độ khay so với trục tháp chưa đo; B10 (kích thước tấm gạt, góc gạt, trục lật) chưa đo; B11 (khoảng cách đọc) chưa đo. Điểm đọc phải là điểm bóng DỪNG thật trong khay (K-B3) |
| 9 | **Tháp xoay + tay + cốc:** gắn đế tháp B12 (slew S1, ±180°) lên tấm nóc B03; gắn tay 1 bậc B13 (~350 mm, 0–85°) lên tháp; gắn cốc nhả B14 (Ø~60 mm) vào đầu tay | B12/B13/B14 ↔ B03 | **CHƯA LẮP ĐƯỢC HOÀN TOÀN** — vị trí trục tháp THAM SỐ (chờ V-29); cao độ trục tháp ≤221,8 mm chưa ghi số chốt; loại servo S1 (180°/360°/bánh răng 2:1) chưa chốt; cốc gắn cứng hay gimbal chưa ghi rõ (F-B3). **Kiểm tra va chạm:** tay 350 mm quét vòng Ø700 — kiểm tra tay không chạm ống vít Ø56 (Z 0–300) ở mọi góc làm việc |
| 10 | **Giá giữ cờ:** gắn giá giữ cờ B15 lên thân; đặt cờ B16 (cột 120–150 mm, cờ 70–100 mm) vào giá | B15/B16 ↔ thân | **CHƯA LẮP ĐƯỢC — CHƯA CÓ THIẾT KẾ.** Không còn mặt bằng nào đã định kích thước (S-P0-06). Studio đề xuất vị trí + kích thước, đội ý tưởng duyệt trước khi chốt. Cách giữ cờ không rơi khi chạy/va chạm phải mô tả rõ (R-B-01) |
| 11 | **Cụm leo:** gắn móc leo B17 (gập sát thân) + tời vít vô tận M4 B18 + trống/cáp/ròng rọc B19 | B17/B18/B19 ↔ thân | **CHƯA LẮP ĐƯỢC — CHƯA CÓ THIẾT KẾ + CHƯA CHỨNG MINH ĐƯỢC.** Móc phải vươn ≥207,4 mm lên xà 657,4 mm (S-P0-07); thông số ren tời chưa đo (F-B0); cửa sổ lực–tốc độ không có nghiệm (G-P0-01). **Hoặc hoãn leo theo T4** (xem `bang-r01.md` §5): nếu hoãn thì BỎ toàn bộ bước 11 khỏi robot, không mang khối lượng chết |
| 12 | **Điện + servo:** gắn servo S1–S4 (+ S5 dự phòng) theo `bang-cong.md`; nối TCS3200; đi dây gọn, không vướng tháp xoay/vít tải | B24 ↔ B12/B13/B14/B10 | **LẮP ĐƯỢC MỘT PHẦN** — vị trí servo theo mô hình 3D; loại S1 + stall thật chưa đo (V-9). Không tự thêm cổng/cảm biến/công tắc (RE05) |
| 13 | **Kiểm tra R01 + chạy thử khô:** đo bao hình ở mọi tư thế theo `bang-r01.md` (thu gọn, tay vươn cắm cờ, tay vươn đặt R2, tháp xoay các góc, đang leo); quay tay/tháp/vít bằng tay kiểm tra kẹt/va chạm | Toàn bộ | **KIỂM TRA BẮT BUỘC, chưa làm được đủ** — chỉ đo được tư thế thu gọn khi các bước 2/5/6/8/9/10/11 còn thiếu. Tháp CHỈ xoay khi tay dựng ≥66,4° hoặc tay đã thu (§2.2 Lệnh 02) — vi phạm là FAIL R01 |
| 14 | **Chạy thử có bóng + mô phỏng 180 s:** chạy đủ chuỗi theo `mo-phong-180s.md` (hút → vít → phân loại → tay → vào khu → cắm cờ → leo) | Toàn bộ | **CHƯA CHẠY ĐƯỢC** — phụ thuộc K-B2/K-B3/K-B5/T4/T8. Video quay sẵn không thay thế phép thử (CG-7) |

## 2. Thứ tự phân rã / lắp lại (đối chiếu Lệnh 01 P1-05 — phân rã 13 mảnh)

Phân rã 13 mảnh phải liệt kê đủ 13 mảnh gồm những mảnh nào — **danh sách này do Studio chốt trên mô hình 3D** (hiện chưa có vì mô hình vòng 1 CHƯA ĐẠT, preview kẹt). Đề xuất 13 mảnh phân rã (để Studio đối chiếu, không phải danh sách chốt): B01, B02 (gộp 4 vách = 1 cụm), B03, B04, B05, B07, B08, B09, B12, B13, B14, B20, B22. Kéo thanh trượt phân rã 0% → 50% → 100% và lắp lại được; quét va chạm ở vị trí lắp ráp + 3 mức phân rã trung gian 25%/50%/75%, **0 cặp xuyên nhau** (bài học v2: 43 cặp xuyên nhau chỉ lộ ở vị trí trung gian).

## 3. Các bước chưa lắp được — tóm tắt

| Bước | Vì sao chưa lắp được | Mở khóa bằng phép đo/thử nào |
|---|---|---|
| 2 (B22) | Kích thước TT thật + vị trí bánh chưa đo | V-3; S-P2-02 |
| 3 (B20/B21) | Kích thước mạch thật chưa đo | V-1 |
| 5 (B05/B06/B23) | Ø trục, ổ đỡ, tỉ số đai chưa đo | V-3; K-B2 (tốc độ vít có tải ≥133 rpm) |
| 6 (B07) | Scoop + con lăn chưa đủ số | Thử scoop thật S-P1-11 |
| 8 (B09/B10/B11) | Tọa độ khay, tấm gạt, khoảng cách đọc chưa đo | Chốt trục tháp (V-29); K-B3 |
| 9 (B12/B13/B14) | Trục tháp, cao độ trục, loại S1, gắn cứng/gimbal chưa chốt | V-29; §2.6 Lệnh 02; thử mang bóng 0→85° |
| 10 (B15/B16) | Chưa có thiết kế giá giữ cờ | R-B-01 — Studio đề xuất, đội ý tưởng duyệt |
| 11 (B17/B18/B19) | Chưa có thiết kế móc/tời; chưa chứng minh được leo | T4 (treo 30 s không tụt + leo ≤20 s) hoặc hoãn leo |

## 4. Cổng CG — tự đánh giá

| Cổng | Trạng thái | Ghi chú |
|---|---|---|
| CG-6 LẮP ĐƯỢC | **CHƯA QUA** | Trình tự 14 bước đầy đủ mảnh + ốc M3 + dụng cụ + thứ tự; nhưng 8/14 bước chưa lắp được hoàn toàn (ghi rõ lý do + phép đo mở khóa, không giấu). Số lượng ốc M3 từng bước chờ chốt tọa độ lỗ |
| CG-2 SỐ ĐO THẬT | **CHƯA QUA** | Như `ban-ve-laser.md` §3 |
| CG-1/CG-3/CG-4/CG-5/CG-7/CG-8 | Xem các file tương ứng | |
