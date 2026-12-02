# LỆNH CẢI TIẾN 02 — BOT 2 (MẪU B) — TĂNG ĐỘ CHÍNH XÁC TỪNG MẢNH

- **Bot:** Bot 2 "ThingBot 02" — repo `ltliem89/fanroc-bot2` — tài khoản Studio: clbkhkthimlam@gmail.com
- **Mẫu:** Mẫu B — Vít tải đứng + tháp xoay + tay 1 bậc + leo (`concepts_3_mau.md` §B + §0 + §7)
- **Ngày lệnh:** 02/12/2026 (sau thẩm định vòng 1 ngày 01/12/2026 và thẩm định môi trường Bot 2 ngày 02/12/2026)
- **Verdict vòng 1: CHƯA ĐẠT — 9 P0 / 8 P1 / 5 P2** (hợp nhất từ 51 phát hiện thô của 5 mặt độc lập)
- **Thẩm định môi trường Bot 2: CHƯA ĐẠT — 6 P0** (trọng lực 2 / ma sát 1 / không gian 3) — **xa đạt nhất trong 3 mẫu**
- **Báo cáo vòng 1:** `danh-gia-bot1-bot2-vong1.md` (§4: bảng U2-B2-…)
- **Thẩm định môi trường:** `tham-dinh-moi-truong-bot2-mau-b.md` (mã G-… / F-… / S-…)
- **Nền tảng nghiên cứu:** `nghien-cuu-cai-tien-nen-tang.md` (mục R-B-01..05)
- **Số liệu sân thật:** `gia-lap-kiem-dinh-simulator.md` (§4: số CAD TiFa từ `layout.ts`)

## ĐIỀU KHOẢN TÊN BOT — DỪNG LẠI NẾU KHÔNG KHỚP

File này chỉ đúng cho **đúng 1 bot**: app Studio **"ThingBot 02"**, repo **`ltliem89/fanroc-bot2`**, tài khoản Studio **`clbkhkthimlam@gmail.com`**, **Mẫu B** (vít tải đứng + tháp xoay + leo).

**Nếu bất kỳ yếu tố nào trong 4 yếu tố trên không khớp** — ví dụ app đang mở tên khác, repo khác, tài khoản khác, hoặc mẫu trong app không phải Mẫu B — thì **DỪNG LẠI NGAY, không sửa gì thêm, phản hồi xin phép ông chủ trước khi cải tiến**. Không tự đổi tên bot, không tự gán lệnh này cho Bot 1 (Mẫu A) hay Bot 3 (Mẫu C).

## THỨ TỰ ÁP DỤNG — LỆNH 01 TRƯỚC, LỆNH 02 SAU

1. **Studio áp dụng Lệnh 01 (`docs/lenh-cai-tien-01.md`) TRƯỚC.** Lệnh 01 sửa preview kẹt "App is loading", đồng bộ toàn bộ số theo §B + §7 (bỏ số chuẩn Bảng D2), thiết kế giá giữ cờ + bước lấy cờ, chứng minh thời gian leo, và giao đủ hồ sơ chế tạo (DXF/SVG, STL, BOM, bảng R01, bảng cổng, mô phỏng tương tác).
2. **Chỉ sau khi Lệnh 01 đã áp dụng xong mới làm Lệnh 02 này.** Nếu Lệnh 01 chưa áp dụng thì **làm Lệnh 01 trước**, không nhảy sang Lệnh 02.
3. Lệnh 02 **không thay thế Lệnh 01** và không lặp lại chi tiết các mục P0/P1/P2 của Lệnh 01. Lệnh 02 chỉ làm **một việc**: tăng độ chính xác **từng mảnh ghép** — mỗi mảnh phải có hình dạng và kích thước đầy đủ, học sinh cắt/in/mua/lắp được ngoài đời thật.
4. Nếu Lệnh 02 mâu thuẫn Lệnh 01 hoặc brief, **báo lại đội ý tưởng, KHÔNG tự sửa số liệu**.

## PHƯƠNG PHÁP — 8 CỔNG CG-1..CG-8 (bắt buộc)

Lệnh này viết theo phương pháp của agent nghiên cứu cải tiến (`agent-nghien-cuu-cai-tien.md`). Mọi mảnh, mọi số trong file này phải qua đủ 8 cổng:

| Mã | Cổng | Yêu cầu |
|---|---|---|
| CG-1 | LUẬT | Viện dẫn đúng mã luật V4 (R01, RC01, RC04, RE02/RE03/RE05, P12, P13, R02–R11, G17, R07…). Đề xuất vi phạm luật → loại ngay. |
| CG-2 | SỐ ĐO THẬT | Số nào chưa đo thì ghi **"chưa đo — phải đo thật"** + cách đo + dụng cụ + tiêu chí đạt. Không dùng số ước, số datasheet hay số từ mô hình game làm số chốt để cắt vật liệu. |
| CG-3 | CẮT ĐƯỢC | Mọi mảnh phẳng phải có bản vẽ laser (DXF/SVG) kèm tọa độ lỗ bắt ốc M3, dung sai cắt ±0,5 mm, vật liệu + độ dày. |
| CG-4 | IN ĐƯỢC | Mọi chi tiết PETG phải có file STL + danh sách (tên, số lượng, kích thước). |
| CG-5 | MUA ĐƯỢC | BOM có giá thật từng món (tên, số lượng, kích thước, vật liệu, ốc M3, đơn giá, tổng). Món chưa có giá ghi "chưa có giá" — không chốt tổng tuyệt đối khi còn món chưa có giá. |
| CG-6 | LẮP ĐƯỢC | Trình tự lắp từng bước (mảnh + ốc M3 + dụng cụ + thứ tự); lỗ bắt phải khớp nhau; không có bước "lắp không được". |
| CG-7 | CHẠY ĐƯỢC | Chuỗi hút → truyền → phân loại → thả phải chứng minh bằng phép thử vật lý với bóng thật (tiêu chí bằng số) hoặc mô phỏng tương tác chạy thật. |
| CG-8 | KIỂM ĐƯỢC | Bảng kiểm R01 ở mọi tư thế (số đo + biên an toàn, tính từ datum xấu nhất + dung sai worst-case) + bảng cổng (đúng 4 TT + 5 servo) + bảng tự kiểm tra 24 mục ở phụ lục luật V4. |

**Ba KHÔNG cứng của lệnh này:**

1. **KHÔNG vẽ chi tiết thay Studio.** Phần vẽ là của GG Studio. Lệnh này chỉ ghi hình dạng, kích thước, vật liệu, phép đo/thử và yêu cầu hồ sơ — Studio vẽ CAD theo đó.
2. **KHÔNG chấm verdict.** Phần chấm là của hội đồng thẩm định (5 mặt, thang P0/P1/P2). Lệnh này không ra verdict ĐẠT/CHƯA ĐẠT, không sửa verdict vòng 1 hay thẩm định môi trường; chỉ dùng verdict + phát hiện của hội đồng làm đầu vào.
3. **KHÔNG bịa số đo.** Số nào chưa đo thật thì ghi rõ **"chưa đo — phải đo thật"** và để kích thước ở dạng **tham số / chỉnh được** trong mô hình (parameter), không chốt số bịa để cắt vật liệu.

## NGUỒN SỐ DUY NHẤT — DÙNG SỐ §B, KHÔNG DÙNG SỐ CHUẨN BẢNG D2

- Mọi số trong mô hình vòng 2 **phải lấy từ brief §B + §0 + §7** (bảng số đóng băng §B.3, timeline §B.5, rủi ro §B.6, kiểm chứng §B.7). Mô hình vòng 1 dùng sai nguồn (thông số chuẩn Bảng D2 ThingBot + hiệu chỉnh trực tiếp) — **bỏ toàn bộ số Bảng D2** (U2-B2-P0-02).
- Số sân thật lấy từ CAD TiFa (`gia-lap-kiem-dinh-simulator.md` §4): đáy rãnh **R1/R2/R3 = 5/80/110 mm** (tâm bóng 25/100/130 mm — brief cũ lấy cao gờ 15/95/130 làm cao đặt bóng là **sai**); lỗ cờ cách mép chân **195–214 mm** khi tiếp cận vuông góc (danh nghĩa 204,5 mm), sâu **30 mm theo CAD** (luật ghi 45 mm — luật là chuẩn khi mâu thuẫn, chờ đo núi thật); xà leo cao **657,4 mm** (luật ghi 650 mm); Đất/Nước **451/887 mm**; chân núi 414×409 mm.
- Sân thật có dung sai **±25 mm (R07)** — mọi biên R01 và khe hở bóng phải tính cả dung sai này. Biên cắm cờ của Mẫu B chỉ 10–20 mm < 25 mm → xem §2.5.
- Bóng thi đấu **Ø40 mm** (cả 3 mẫu đều thiết kế theo cỡ này).

---

## PHẦN 1 — BẢNG TỪNG MẢNH GHÉP (phần chính của Lệnh 02)

Mỗi mảnh một dòng. Cột "Giá trị cũ (vòng 1)" là cái sai/chưa có trong mô hình vòng 1; cột "Giá trị đúng" là số Studio phải vẽ theo; cột "Nguồn" là nơi lấy số. Mảnh nào ghi **"chưa đo — phải đo thật"** thì Studio **để kích thước dạng tham số/chỉnh được, không chốt số bịa**, và ghi rõ phép đo/thử cần làm trước khi cắt (xem Phần 3).

Tổng cộng **24 mảnh** (B01–B24): **12 mảnh đã chốt kích thước chính** đủ để vẽ/cắt theo, **12 mảnh còn "chưa đo — phải đo thật"** hoặc còn tham số chờ đo. Học sinh chỉ được cắt vật liệu theo 12 mảnh đã chốt; 12 mảnh còn lại **không được cắt theo số ước** — phải đo thật trước (Phép thử T1–T8, Phần 3).

### 1.1. Khung thân + gầm

| Mã | Mảnh — hình dạng | Vật liệu + độ dày | Kích thước đầy đủ | Giá trị cũ (vòng 1) → Giá trị đúng | Nguồn |
|---|---|---|---|---|---|
| B01 | Tấm đáy khung thân — tấm phẳng chữ nhật | Formex 10 mm | 280 × 280 mm; lỗ M3 theo bản vẽ laser (tọa độ ghi rõ trên DXF) | Chưa có bản vẽ → **280 × 280 mm, Formex 10 mm** | §B.3 thân 280×280×450; §7.1 mục 3 |
| B02 | Vách thân / thành bao — 4 tấm phẳng đứng (trước/sau/trái/phải) | Formex 10 mm | Cao 450 mm (thu gọn); vách hông trái có lỗ/khe ôm ống vít Ø56 (xem B04); vị trí lỗ M3 theo DXF | Chưa có bản vẽ → **cao 450 mm, ôm ống vít sát hông trái, trong bao 280 mm** | §B.3; §B.2 vít sát hông trái |
| B03 | Tấm nóc / sàn đỡ tháp + khay — tấm phẳng ngang | Formex 10 mm | 280 × 280 mm ở cao độ đỡ tháp; lỗ trục tháp ở vị trí tham số (xem §2.3: tháp lùi ≥150 mm khỏi mép trước HOẶC tay hiệu dụng ≤340 mm — **chưa đo — phải đo thật**: chốt vị trí trục tháp sau khi đo V-29, vì vị trí trục quyết định tầm với cờ) | Chưa ghi vị trí trục → **vị trí trục tháp để tham số, chưa chốt** | §B.3 + §7.3 Mẫu B; G-P0-02 |

### 1.2. Cụm hút + vít tải đứng (đường thu)

| Mã | Mảnh — hình dạng | Vật liệu + độ dày | Kích thước đầy đủ | Giá trị cũ (vòng 1) → Giá trị đúng | Nguồn |
|---|---|---|---|---|---|
| B04 | Ống vít tải — ống tròn đứng | Mica 5 mm (ống trong suốt để nhìn bóng) hoặc PETG in 3D | **Ø56 mm (trong), cao 300 mm** (sàn → Z~300); đặt sát hông trái, trong bao 280 mm | Số Bảng D2 → **Ø56 × 300 mm** | §B.3 vít/ống; §B.2 |
| B05 | Vít tải — trục xoắn ốc đứng (ren xoắn nâng bóng) | PETG in 3D (hoặc nhựa tiện) | **Ø50 mm; bước vít ~45 mm; cao ~300 mm; góc nâng ren 16,0°**; khe hở vít–ống 3 mm/bên; khe hở bóng–ống ~8 mm/bên (tâm bóng đi trên quỹ đạo r=8 mm) | Số Bảng D2 → **Ø50, bước 45 mm, góc nâng 16,0°** | §B.3; F-B1 (góc nâng 16,0°); F-B4 |
| B06 | Trục vít + ổ đỡ trên/dưới — trục tròn + ổ đỡ | Thép/nhôm (trục), PETG (ổ đỡ) | Đường kính trục, chiều dài trục, vị trí ổ đỡ: **chưa đo — phải đo thật** (phụ thuộc động cơ TT thật V-3 + tỉ số đai M3, xem B23). Cách đo: đo trục TT thật + ổ đỡ có sẵn; tiêu chí: trục quay trơn, không lắc ngang >0,5 mm. Để tham số trong mô hình. | Chưa có → **chưa đo, để tham số** | V-3 (§8.1); CG-2 |
| B07 | Scoop hút hông + con lăn cao su — máng scoop cong + con lăn tròn ngang | Scoop: Formex 10 mm / mica 5 mm; con lăn: cao su Ø chưa chốt (xem dưới) | **Miệng scoop rộng ~120 mm, sát sàn, khe ~5 mm**; con lăn quay cuốn bóng vào (M3 chung đai với vít tải). Chiều dài/rộng scoop, vị trí dọc hông trái, đường kính con lăn: **chưa đo — phải đo thật** (S-P1-11: chỉ có số cửa vào; cách đo: thử scoop thật với đống bóng, đo miệng hút vừa 1 bóng/lượt; tiêu chí: 10/10 bóng vào cửa, 0 kẹt). Để tham số. | Chỉ có miệng 120 mm → **miệng 120 mm chốt; phần còn lại chưa đo, để tham số** | §B.2; S-P1-11 |
| B08 | Cửa vào vít tải + cửa xả sự cố — khe cửa chữ nhật ở chân ống + nắp xả | Mica 5 mm (nắp xả) | **Cửa vào rộng ~55 mm (chỉ vừa 1 bóng Ø40, hở 15 mm)**; cửa xả sự cố ở chân ống, mở được bằng tay để lấy bóng kẹt (kích thước nắp xả ≥60 mm để lấy bóng Ø40 ra) | Chưa thấy cửa vào/xả → **cửa vào 55 mm; cửa xả có mặt và mở được** | §B.6 R-B1; §7.3 Mẫu B; U2-B2-P1-01 |
| B23 | Đai chung M3 (con lăn hút + vít tải) — dây đai + 2 puli | Cao su (đai), PETG/nhôm (puli) | Tỉ số truyền đai: **chưa đo — phải đo thật** (tỉ số cố định theo bước vít 45 mm; phải đo tốc độ vít có tải thật K-B2 trước — xem §2.1. Nếu vít có tải <133 rpm thì báo lại đội ý tưởng, không tự sửa tỉ số). Để tham số. | Chưa có → **chưa đo, để tham số** | §B.4 M3 chung đai; P1-08 |

### 1.3. Cụm chờ + phân loại

| Mã | Mảnh — hình dạng | Vật liệu + độ dày | Kích thước đầy đủ | Giá trị cũ (vòng 1) → Giá trị đúng | Nguồn |
|---|---|---|---|---|---|
| B09 | Khay chờ 2 ngăn — hộp chữ nhật 2 ngăn, mỗi ngăn 1 bóng | Formex 10 mm / mica 5 mm | **Cao độ Z~300 mm; 2 ngăn, mỗi ngăn 1 bóng Ø40** (ngăn rộng ~44 mm — vừa bóng, hở 2 mm/bên); cửa ra vít tải → ngăn qua nắp lật S4 (B10). Tọa độ khay so với trục tháp: **chưa đo — phải đo thật** (tay 350 mm phải với tới khay; cách đo: đo trên mô hình 3D sau khi chốt vị trí trục tháp; tiêu chí: cốc Ø60 lọt vào khay gắp được bóng, khe hở cốc–vách khay ≥2 mm). Để tham số. | Chưa ghi tọa độ → **Z~300 + 2 ngăn chốt; tọa độ khay chưa đo, để tham số** | §B.3; §B.2; B-H4 |
| B10 | Nắp lật phân luồng S4 — tấm gạt 2 vị trí | PETG in 3D | Gạt bóng sang ngăn cam hoặc ngăn xanh theo kết quả đọc TCS3200; nếu đọc lỗi thì **mặc định gạt sang ngăn cam** (sai vị trí −3đ còn hơn kẹt chuỗi). Kích thước tấm gạt, góc gạt, vị trí trục lật: **chưa đo — phải đo thật** (phụ thuộc kích thước khay B09 thật; thử với bóng thật 10 lần/màu). Để tham số. | Chưa có → **chưa đo, để tham số** | §B.6 R-B2; §B.2 |
| B11 | Cảm biến màu TCS3200 + giá cảm biến ở cửa ra vít tải — mạch cảm biến + giá đỡ | Mạch TCS3200 (mua sẵn); giá: PETG in 3D | Đặt ở **cửa ra vít tải**; điểm đọc phải là **điểm bóng DỪNG thật trong khay** (không đọc trên bóng đang bị vít đẩy). Khoảng cách đọc + thời gian ổn định: **chưa đo — phải đo thật** (K-B3: đọc khi bóng dừng trong khay, ánh sáng sân; thử cả khi vít tải đang chạy; tiêu chí đúng ≥9/10 mỗi màu). Để tham số. | Chưa phải điểm dừng thật → **điểm dừng thật; khoảng cách đọc chưa đo** | §B.6 điều kiện 3; §B.7 K-B3; B-H3 |

### 1.4. Cụm tháp xoay + tay + cốc nhả (đường thả)

| Mã | Mảnh — hình dạng | Vật liệu + độ dày | Kích thước đầy đủ | Giá trị cũ (vòng 1) → Giá trị đúng | Nguồn |
|---|---|---|---|---|---|
| B12 | Tháp xoay (đế slew S1) — đế xoay tròn + vòng bi xoay | Nhôm/PETG (đế), thép (vòng bi) | **Xoay ±180° (tổng 360°)** theo §B.3/B.4; trục tháp ở tâm thân (cách mép trước ~140 mm) — nhưng xem §2.3: vị trí này làm tầm với cờ chỉ còn biên 10 mm, và tháp quét vi phạm R01 ở góc 23,6°–66,4° (S-P0-05). **Cao độ trục tháp: ≤221,8 mm mới tới được miệng lỗ (Z=160)** — xem §2.4. Loại servo S1: **chưa chốt (180° hay 360°)** — xem §2.6. | "Tháp xoay 180°" mơ hồ → **±180°; cao độ trục ≤221,8 mm; loại S1 chưa chốt** | §B.3/B.4; G-P0-02; S-P0-05; U2-B2-P1-03 |
| B13 | Tay 1 bậc (S2) — thanh tay thẳng 1 đoạn | Nhôm hộp / Formex 10 mm (tiết diện hộp, không thanh dẹt) | **Dài ~350 mm; góc làm việc 0–85° so với phương ngang**; tay hiệu dụng **≤340 mm** nếu tháp ở tâm thân (để giữ biên trường hợp xấu ≥10 mm). Tầm với ngang tối đa khỏi mép thân **≤200 mm** (cắm cờ / đặt bóng rãnh ngoài). Khối lượng tay + cốc: **chưa đo — phải đo thật** (cân thật; dùng để tính mô-men S2 theo tải làm việc, không theo stall — xem §2.6). | Tay ~350 mm (Bảng D2) → **~350 mm, hiệu dụng ≤340 mm, góc 0–85°** | §B.3; §7.3 Mẫu B; G-P1-05 |
| B14 | Cốc nhả S3 — cốc tròn hở miệng (ôm bóng Ø40) | PETG in 3D | **Ø~60 mm** (rộng hơn bóng 20 mm, tha sai số ±10 mm); gắp 1 bóng từ khay, ôm chắc không rơi khi tay nâng/hạ 0–85°. **Gắn cứng hay gimbal: phải ghi rõ** — xem §2.5 (nếu gắn cứng, ở góc cao bóng rơi khỏi cốc). Cao độ thả: **≤30 mm trên đáy rãnh** (đặt, không thả rơi — xem §2.7). | "Tay kẹp SG92R" sai tên → **cốc nhả Ø60 mm, S3** | §B.2/B.3; F-B3; U2-B2-P2-01 |
| B15 | Giá giữ cờ — giá đỡ cột cờ trên thân (xem §2.4) | Formex 10 mm / PETG in 3D | **Chưa có thiết kế — chưa đo — phải đo thật.** Cờ (cột 140 mm + vải 70–100 mm) cần chỗ **~150×45 mm** trên thân 280×280 đã có vít tải Ø56 sát hông trái + khay 2 ngăn Z~300 + tháp xoay Ø700 quét — **không còn mặt bằng nào đã định kích thước** (S-P0-06). Studio đề xuất vị trí giá + kích thước, đội ý tưởng duyệt trước khi chốt. Cách giữ cờ không rơi khi robot chạy/va chạm phải mô tả rõ. Để tham số, không chốt số bịa. | Không có giá giữ cờ → **thiết kế mới, để tham số, chờ duyệt** | §B.6 điều kiện 1; S-P0-06; U2-B2-P0-08; R-B-01 |
| B16 | Cột cờ + cờ — cột tròn + lá cờ (nạp sẵn lúc bắt đầu) | Cột: nhựa/gỗ Ø~10 mm; cờ: vải đúng Quốc kỳ tỉ lệ 2:3 | **Cột cao 120–150 mm; cờ dài 70–100 mm; đế cắm vừa lỗ Ø45; sau khi cắm đứng vững, nghiêng ≤45°**; lỗ sâu 45 mm theo luật (CAD 30 mm — chờ đo núi thật V-29). Cờ cắm ở **lượt 4** (120–160 s), tay tháp lấy cờ từ giá B15 rồi ấn thẳng đứng vào lỗ Ø45. | Chưa có bước lấy cờ → **cột 120–150 mm, cờ 70–100 mm, cắm lượt 4** | Luật Bảng 4 (§A.5 nền tảng); §B.5 lượt 4; §B.6 |

### 1.5. Cụm leo (chỉ Mẫu B giữ leo — hoặc hoãn theo phép thử T4)

| Mã | Mảnh — hình dạng | Vật liệu + độ dày | Kích thước đầy đủ | Giá trị cũ (vòng 1) → Giá trị đúng | Nguồn |
|---|---|---|---|---|---|
| B17 | Móc leo — móc thụ động gập sát thân (hình móc câu, họng ~30 mm) | Thép/nhôm (móc chịu tải ~3 kg) | **Chưa có thiết kế — chưa đo — phải đo thật.** Móc phải vươn từ đỉnh robot 450 mm lên xà **657,4 mm: tối thiểu 207,4 mm + phần qua ống Ø20** (S-P0-07). Chiều dài móc, hành trình, vị trí móc trên thân: **chưa có số nào** — Studio phải mô tả đầy đủ (móc lên tới thanh bằng gì: lò xo **bị cấm RC04**, servo thì hết cổng trừ S5 dự phòng, tay đòn cơ khí chưa vẽ). Đỉnh móc khi giơ (robot còn trên sàn) tới ~667 mm; đỉnh khi treo ~697 mm (móc qua ống Ø20 + họng ~30 mm), vẫn <850 mm (biên ~150 mm). Để tham số, không chốt số bịa. **HOẶC hoãn leo theo phép thử T4** (xem §2.4). | "Càng giữ leo chống lật SG90" sai brief → **bỏ tên đó; móc thụ động gập sát thân, chưa đo** | §B.3; S-P0-07; S-P2-06; U2-B2-P0-09 |
| B18 | Tời leo vít vô tận M4 + trống tời — vít vô tận + bánh vít + trống cuốn cáp | Thép (vít/bánh vít), nhôm (trống) | **Thông số ren đầy đủ: chưa đo — phải đo thật.** Không có góc nâng, tỉ số, mô-đun nào → không tính được tự khóa, không kết luận được (F-B0). Cửa sổ lực–tốc độ **không có nghiệm** với số hiện tại (G-P0-01): robot ~3 kg → 29,43 N; trống r=10 mm cần 3,00 kg·cm; với TT (stall datasheet 0,8 kg·cm) + vít vô tận (η giả định 0,5): tỉ số cần **≥18,8:1**, nhưng leo 650 mm trong 20 s chỉ cho phép **≤6,4:1**; ở tỉ số 7,35:1 (chạy ở stall) leo mất **22,8 s chưa kể móc + di chuyển**. Studio phải đo/tính lại và báo cáo: nếu không có tỉ số nào thỏa cả hai thì **báo lại đội ý tưởng, không tự sửa timeline** — phương án dự phòng là hoãn leo (242đ → 220đ). Tự khóa khi ngắt điện phải chứng minh bằng phép thử T4 (treo tải thật 30 s không tụt). **Không dùng chốt pawl** (đã fail 2 lần ở v3). | Chưa đo mô-men/tự khóa → **chưa đo, để tham số; báo cáo cửa sổ lực–tốc độ** | §B.6 R-B4; G-P0-01; F-B0; §B.7 K-B4/K-B6 |
| B19 | Cáp tời + ròng rọc dẫn cáp — cáp + ròng rọc | Cáp thép; ròng rọc PETG/nhôm | Đường kính ròng rọc, góc ôm cáp, vật liệu móc, hình dạng móc: **chưa đo — phải đo thật** (không tính được lực giữ cáp theo công thức capstan khi chưa có số). Tiêu chí: móc thử lên thanh thật, treo 30 s không trượt/tuột (K-B4/K-B6). Để tham số. | Chưa có → **chưa đo, để tham số** | F-B5 |

### 1.6. Điện + truyền động + bánh xe

| Mã | Mảnh — hình dạng | Vật liệu + độ dày | Kích thước đầy đủ | Giá trị cũ (vòng 1) → Giá trị đúng | Nguồn |
|---|---|---|---|---|---|
| B20 | Mạch ThingBot + gá trượt — mạch điện tử + gá giữ dạng rãnh | Gá: Formex 10 mm / PETG in 3D | **Gá mạch giữ dạng rãnh điều chỉnh (±15 mm)** vì kích thước mạch thật chưa đo (V-1) — **không khoan lỗ cố định theo số đo chưa xác minh**. Kích thước mạch thật: **chưa đo — phải đo thật** (V-1: đo mạch thật bằng thước/kẹp; tiêu chí: gá ôm chắc mạch, không rung khi chạy). Vị trí pin/mạch trên thân: ghi tọa độ vào bản vẽ (G-P2-06: khối lượng tập trung ~100 g pin + mạch đặt cao/thấp, trước/sau quyết định CoG). | Chưa ghi → **gá rãnh ±15 mm; kích thước mạch chưa đo** | §7.2; V-1 (§8.1); G-P2-06 |
| B21 | Pin 2 cell 18650 + khay/gá pin — 2 cell nối tiếp + khay chắc chắn | Pin 18650 (mua sẵn); khay PETG in 3D | **Đúng 2 cell 18650 nối tiếp (≤9 V danh định)**, trong khay/gá chắc chắn, cấm hàn dây trực tiếp vào cực pin, không thay pin trong trận. Vị trí pin: ghi tọa độ vào bản vẽ (xem B20). | Chưa ghi → **2 cell 18650 nối tiếp, khay chắc chắn** | RE03 (§A.3 nền tảng); §0 |
| B22 | Bánh xe + động cơ TT M1/M2 (+ gá động cơ) — 2 bánh + 2 TT chạy | Bánh nhựa (cấm bánh gai cứng/bám cao); TT mua từ Thing Edges | **Đúng 4 TT tối đa (M1/M2 chạy, M3 hút+vít, M4 tời)**; bánh xe: vị trí theo Y (trước/sau) **chưa đo — phải đo thật** (S-P2-02: "mặt trước tì sát chân núi, gap=0" có thể lệch vài mm do bánh chìa trước khung). Kích thước thật động cơ TT: **chưa đo — phải đo thật** (V-3: stall, RPM có tải, kích thước; tiêu chí: chốt được gá động cơ khớp lỗ bắt TT thật). Bán kính quay đầu (wheelbase/track): **chưa đo — phải đo thật** (S-P2-03). Để tham số. | Chưa ghi → **4 TT; kích thước TT + vị trí bánh chưa đo** | §B.4; V-3; S-P2-02/S-P2-03; RC01 |
| B24 | Servo S1/S2/S3/S4 (+ S5 dự phòng) — 5 servo tối đa | Servo SG90/MG996R (mua sẵn) | Bảng cổng §B.4: **S1 tháp xoay ±180°, S2 tay 1 bậc 0–85°, S3 cốc nhả, S4 nắp lật, S5 dự phòng trống**. Loại servo từng cổng (đặc biệt **S1: 180° hay 360°** — xem §2.6) và kích thước thật servo: **chưa đo — phải đo thật** (V-9: stall + kích thước thật SG90/MG996R, kiểm tra 180°/360°; tiêu chí: stall MG996R ≥9,4 kg·cm ghi số thật). **Không tự thêm cổng/cảm biến/công tắc** — S5 chỉ dùng khi đội ý tưởng đồng ý; mọi thay đổi linh kiện điện tử phải báo BTC phê duyệt (RE05). | S1 chưa chốt → **bảng cổng §B.4; loại S1 + stall chưa đo** | §B.4; V-9; RE05; U2-B2-P1-03 |

**Đếm mảnh (để hội đồng vòng 2 đối chiếu):** 24 mảnh B01–B24 (B23 nằm ở cụm vít tải, B24 là nhóm servo — giữ nguyên mã để khỏi nhầm với Lệnh 01). **12 mảnh đã chốt kích thước chính:** B01, B02, B04, B05, B07 (miệng scoop), B08, B09 (Z + 2 ngăn), B12 (góc ±180°), B13, B14, B16, B21. **12 mảnh còn "chưa đo — phải đo thật" / tham số:** B03 (vị trí trục tháp), B06, B10, B11, B15, B17, B18, B19, B20 (kích thước mạch), B22, B23 (tỉ số đai), B24 (loại S1 + stall). (Một mảnh trong nhóm chốt vẫn có thể có phần chưa đo — ví dụ B07 phần còn lại, B09 tọa độ khay, B12 loại S1 + cao độ trục, B13 khối lượng tay — phần chưa đo vẫn ghi rõ trong bảng, không giấu.)

---

## PHẦN 2 — NỘI DUNG BẮT BUỘC (lấy từ vòng 1 + thẩm định môi trường)

### 2.1. Vít tải: tốc độ ≥133 rpm + thử dừng giữa chừng (F-B1/F-B2, B-H2, K-B2)

- **Số đúng:** bước vít 45 mm → nâng 300 mm cần **6,67 vòng/bóng** → để ≤3 s/bóng (K-B2) vít phải quay **≥133,3 rpm**. TT không tải 200 rpm @6 V; có tải (bóng + ma sát ống + con lăn chung đai) thường còn 60–80% → **120–160 rpm ≈ 2,5–3,3 s/bóng — SÁT tiêu chí**; đầu dưới (120 rpm → 3,33 s/bóng) đã **TRƯỢT** tiêu chí K-B2. Ma sát ống–bóng là ẩn số quyết định — chưa đo.
- **Khẳng định "dừng vẫn giữ bóng" phải chứng minh, không được khẳng định suông:** góc nâng ren **16,0°**; gia tốc lăn ngược khi vít dừng = **1,93 m/s²** (F-B1) — khẳng định trong brief ("dừng giữa chừng vẫn giữ bóng") **nhiều khả năng sai**. Hệ quả: mỗi lần dừng vít, bóng trong ống tụt xuống đáy và phải nâng lại từ đầu.
- **Phép thử bắt buộc (T8 / K-B2 mở rộng):** ống + vít thật, 10 bóng; nâng 3 bóng lên giữa ống, **dừng 10 s**, đếm bóng tụt; bấm giờ 10 bóng. **Tiêu chí đạt: 0 bóng tụt quá 45 mm (1 bước vít) + ≤3 s/bóng → giữ thiết kế.** Tụt → thêm cửa giữ ở cửa ra hoặc chạy vít liên tục (không dừng vít khi có bóng trong ống). Chậm → giãn timeline các lượt, báo lại đội ý tưởng.
- **Kẹt:** cửa vào ~55 mm chỉ cho 1 bóng vào mỗi nhịp (2 bóng xếp dọc vẫn lọt — giảm bằng đai chung M3 đồng bộ nhịp + cửa xả sự cố chân ống, B08). Khe hở vít–ống 3 mm/bên, bóng–ống ~8 mm/bên: nếu μ thành ống cao, bóng bị mài/xước và tăng tải vít; nếu μ thấp, bóng xoay theo vít thay vì đi lên — cả hai chiều đều chưa đo (F-B4). Tiêu chí K-B2: **10 bóng, 0 kẹt**.
- **Đọc màu:** TCS3200 ở cửa ra chỉ đọc khi bóng **dừng hẳn trong khay** (B11); thử cả khi vít tải đang chạy (K-B3: đúng ≥9/10 mỗi màu). Nếu trượt thì thêm cửa dừng ở cửa ra (như Mẫu A) — không đọc trên bóng đang bị vít đẩy.

### 2.2. Tháp xoay không quét vi phạm R01 (S-P0-05, CG-1/CG-8)

- **Số đúng:** tay 350 mm, tháp ở tâm thân. Bao hình khi tay lệch góc θ (θ đo từ trục dọc thân): θ=30° → **315×443 mm**; θ=45° → **387×387 mm** — **cả 2 chiều >300 mm** trong khoảng **θ = 23,6°–66,4°** (43° của hành trình xoay). Đây là vi phạm R01 (trong trận chỉ được mở rộng **MỘT** chiều tới 500 mm, chiều còn lại ≤300 mm).
- **Cách tránh duy nhất:** **chỉ xoay khi tay dựng ≥66,4° hoặc khi tay đã thu** (tay gập sát thân, không vươn ngang). Studio phải lập trình/liên động đúng quy tắc này vào mô phỏng + ghi vào bảng R01: mọi tư thế xoay đều phải đo bao hình, không chỉ đo tư thế thu gọn và tư thế vươn thẳng.
- **Xung đột thiết kế (không chỉ thiếu thủ tục):** cốc nhả hở đựng bóng có thể làm rơi bóng khi dựng tay đứng để xoay — Studio phải giải quyết xung đột này bằng thiết kế (xem §2.5: cốc giữ thăng bằng / cốc có nắp giữ bóng khi dựng), không được ghi "lái cẩn thận" thay cho thiết kế.
- **Va chạm động:** tay 350 mm quét vòng Ø700; ống vít Ø56, Z 0–300, sát hông trái — tay ở góc thấp có thể quét qua vùng ống. Chỉ an toàn nếu trục tay cao hơn Z~300 (xem §2.4) — chốt cao độ trục tháp + kiểm tra trên mô hình 3D (quét va chạm ở vị trí lắp ráp và 3 mức phân rã trung gian 25%/50%/75%, 0 cặp xuyên nhau).

### 2.3. Tầm với cờ + cao độ trục tháp + datum cốc nhả (G-P0-02, S-P1-05, S-P1-01)

- **Tầm với cờ — thiếu 4,5 mm ngay trường hợp tốt nhất:** lỗ cách mép chân **204,5 mm** (danh nghĩa); tay vươn khỏi mép thân tối đa 200 mm → **thiếu 4,5 mm**. Tháp ở tâm thân + tay 350 mm → đầu tay vươn 210 mm ngoài mặt trước, thừa 5,5 mm; nhưng với điều kiện brief "tháp lùi ≥150 mm khỏi mép trước" thì đầu tay chỉ 200 mm, thiếu 4,5 mm so với tâm lỗ — vẫn trong sai số lỗ Ø45/cột Ø10 (17,5 mm) nên **vẫn đạt, còn 13 mm** — nhưng **chỉ đúng với tiếp cận vuông góc**. Phương án "lùi tháp ≥150 mm" làm tệ hơn nếu tính từ tâm thân: cần 354,5 mm > tay 350 mm (G-P0-02). **Studio không được áp dụng máy móc "lùi tháp ≥150 mm"** — phải tính lại từ vị trí trục tháp thật + tay thật, ghi rõ phép tính vào bảng R01.
- **Cao độ trục tháp ≤221,8 mm:** trục tháp phải ở cao **≤221,8 mm** mới tới được miệng lỗ (Z=160) với tay 350 mm. Cao độ trục **chưa ghi trong brief** — Studio chốt cao độ trục tháp trong mô hình, ghi rõ số, và kiểm tra tay không chạm ống vít (ống Z 0–300) ở mọi góc làm việc.
- **Datum cốc nhả — cửa sổ khả thi rộng chỉ 3 mm:** 2 cách đọc, 1 cách FAIL. Nếu "vươn 200/210 mm" là **tâm cốc** → mặt trước nhất = **520 mm (vượt 20)** / 510 mm (vượt 10) — **FAIL R01**. Nếu là **mép cốc** → 490/480 mm (đạt) nhưng tâm cốc chỉ ở 180/170 mm ngoài mặt trước, **cách tâm lỗ 24,5/34,5 mm > sai số cho phép 17,5 mm → cờ trượt lỗ**. Cửa sổ khả thi duy nhất: **tâm cốc ở 187–190 mm ngoài mặt trước (rộng 3 mm)** — **brief ghi 200/210 là sai, trượt khỏi cửa sổ 10–20 mm**. Studio vẽ theo **tâm cốc 187–190 mm**, ghi rõ datum là tâm cốc (không phải mép cốc), và đo R01 từ **mặt trước nhất thật** (mép cốc + dung sai).
- **Dung sai sân R07 ±25 mm ăn hết biên cắm cờ:** biên cắm cờ của Mẫu B chỉ 10–20 mm < 25 mm → vượt khi sân lệch. **Quy tắc lái bắt buộc:** phải căn **mặt trước vuông góc với mép chân núi** trước khi cắm cờ/đặt bóng — nếu tiếp cận lệch theo trục sân, lỗ có thể cách mặt trước tới **~230–262 mm**, vượt tầm với của cả 3 mẫu (G-P1-03). Ghi quy tắc này vào kế hoạch lái trong hồ sơ giao.
- **Mọi kích thước phụ thuộc V-29 để dạng tham số/chờ đo:** vị trí lỗ cờ trên núi thật chưa đo (V-29) — nếu lỗ >237 mm thì tay cờ cả 3 mẫu phải tính lại. Studio để **tầm với tay cờ, vị trí trục tháp, datum cốc nhả ở dạng tham số** trong mô hình; sau khi đội đo V-29 trên núi thật thì tính lại trước khi chốt bản vẽ tay cờ. Không chốt số tay cờ theo số CAD.

### 2.4. Giá giữ cờ + bước lấy cờ ở lượt 4 (S-P0-06, R-B-01, U2-B2-P0-08)

- **Vấn đề:** cờ cắm ở lượt 4 (120–160 s), nhưng lượt 1–3 tay tháp bận đặt bóng — cờ để ở đâu trong lượt 1–3, và bước "lấy cờ" trước lượt 4 là gì? Brief không mô tả. Đây là **thiếu cơ cấu, không phải thiếu số liệu** (P0).
- **Thiết kế giá giữ cờ (B15):** Studio thiết kế giá giữ cờ trên thân (vị trí, kích thước, cách giữ cờ không rơi khi robot chạy/va chạm). Lưu ý không gian: cờ cần chỗ ~150×45 mm trên thân 280×280 đã có vít tải Ø56 + khay 2 ngăn Z~300 + tháp xoay Ø700 quét — không còn mặt bằng nào đã định kích thước. Studio đề xuất vị trí giá, **đội ý tưởng duyệt trước khi chốt** (§B.6, §7.3 Mẫu B).
- **Bước lấy cờ vào timeline lượt 4:** trước khi cắm cờ, tay tháp lấy cờ từ giá như thế nào, mất bao nhiêu giây — ghi vào timeline lượt 4 (120–160 s) và trình diễn trong mô phỏng (từ lúc gắp cờ tới khi ấn cờ thẳng đứng vào lỗ Ø45, cờ đứng vững nghiêng ≤45° sau khi nhả).
- **Ảnh hưởng trọng tâm:** nếu giá giữ đặt cao/trước, CoG dịch lên/trước trong lúc leo; nếu cờ kẹp trong tay suốt lượt 1–3 thì tay không đặt được bóng (G-P2-07) — ghi vị trí giá + CoG vào bản vẽ.

### 2.5. Cốc nhả phải giữ thăng bằng — ghi rõ gắn cứng hay gimbal (F-B3)

- **Vấn đề:** cốc nhả Ø60 giữ bóng bằng trọng lực — nhưng cốc có nghiêng theo tay hay không thì brief không ghi. Tay 1 bậc làm việc **0–85°**; nếu cốc **gắn cứng** vào tay, ở góc cao cốc nghiêng gần thẳng đứng → **bóng rơi khỏi cốc trước khi tới rãnh**.
- **Yêu cầu:** Studio **ghi rõ** cốc gắn cứng hay tự giữ thăng bằng (gimbal). Nếu gắn cứng thì phải chứng minh bóng không rơi ở góc tay cao nhất (thử với bóng thật: tay nâng 0→85° mang bóng, 10/10 không rơi). Nếu gimbal thì vẽ rõ khớp gimbal + ghi kích thước khớp vào bảng mảnh (B14). Không được để mập mờ.
- **Cao độ thả (xem §2.7):** hạ cốc tới sát đáy rãnh rồi mới mở (đặt, không thả rơi).

### 2.6. Loại servo S1 phải chốt (U2-B2-P1-03, B-H5, G-P1-05)

- **Vấn đề:** tháp ghi ±180° (tổng 360°) nhưng chưa ghi loại servo S1. Servo positional 180° chỉ cho tổng 180° (±90°) — **±90° là ĐỦ cho nhu cầu thực** (khay trái −90° → khu phải +90° = 180° tổng). Nếu brief giữ ±180° thì S1 phải là **servo 360° liên tục hoặc bánh răng 2:1** (giảm nửa mô-men — tính lại mô-men tháp).
- **Yêu cầu:** Studio **chốt loại servo S1** (180° hay 360° hay bánh răng 2:1 + tỉ số), ghi loại + tỉ số truyền vào bảng cổng và BOM. Mô-men tháp xoay + tay 1 bậc **không tính được** nếu thiếu: loại servo S1, khối lượng tay 350 mm + tháp, cao độ trục tháp, tọa độ khay (G-P1-05) — Studio tính mô-men theo **tải làm việc, không theo stall**; vít tải đứng sát hông trái làm trọng tâm lệch trái (chưa lượng hóa — ghi CoG vào bản vẽ sau khi cân).
- **Kích thước + stall thật servo:** đo thật (V-9: servo kéo quả cân qua ròng rọc, ghi lực stall ở 6 V; tiêu chí stall MG996R ≥9,4 kg·cm, ghi số thật).

### 2.7. Leo: mô tả đầy đủ HOẶC hoãn leo theo phép thử T4 (G-P0-01, F-B0, S-P0-07, R-B-02)

- **Cơ cấu móc leo mô tả đầy đủ (B17/B18/B19):** móc vươn **≥207,4 mm** trên đỉnh robot (450 mm) lên xà **657,4 mm** (+ phần qua ống Ø20); chiều dài móc, hành trình, vị trí móc trên thân phải ghi đầy đủ. Móc lên tới thanh bằng gì phải mô tả rõ — **lò xo bị cấm (RC04)**, servo thì hết cổng trừ S5 dự phòng, tay đòn cơ khí chưa vẽ. Tời vít vô tận M4: thông số ren đầy đủ (góc nâng, tỉ số, mô-đun) — nếu chưa có thì ghi **"chưa đo — phải đo thật"**, không bịa.
- **Cửa sổ lực–tốc độ không có nghiệm (G-P0-01):** tỉ số cần ≥18,8:1 để đủ lực, nhưng leo 650 mm trong 20 s chỉ cho phép ≤6,4:1; ở 7,35:1 (chạy ở stall) leo mất **22,8 s chưa kể móc + di chuyển**. Studio phải tính lại cửa sổ này với số đo thật (khối lượng robot thật ~3 kg, trống r=10 mm, TT stall thật V-3) và báo cáo kết quả — **nếu không có tỉ số nào thỏa cả hai thì báo lại đội ý tưởng, không tự sửa timeline**.
- **Tự khóa chưa chứng minh (F-B0):** "tự khóa" của vít vô tận chưa chứng minh — không có thông số ren nào nên không tính được. Toàn bộ pha treo (giữ robot trên thanh 5 s sau hết giờ, P13) treo trên tính chất ma sát này. **Không dùng chốt pawl** (đã fail 2 lần ở v3).
- **Phép thử T4 (quyết định giữ hay hoãn leo):** treo robot (hoặc bao cát ~3 kg) lên thanh xà thật bằng tời + vít vô tận sẽ dùng; **ngắt điện 30 s; bấm giờ leo 650 mm**. **Tiêu chí: 30 s không tụt + leo ≤20 s (chưa kể di chuyển) → giữ leo. Tụt hoặc >20 s → hoãn leo như Mẫu C (điểm trận 242đ → 220đ).** Phương án hoãn leo đã có sẵn trong brief (§B.6 điều kiện 2) — không phải thất bại, chỉ là đổi hệ số ×1,10 → ×1,00.
- **Lưu ý:** 2 robot leo cùng 1 xà gần như không cùng ở Khu Nước (S-P1-07): xà brief 1300 mm thiếu 7 mm (móc1 tối đa 880 < 887); xà CAD 1400 mm vừa khít 0 mm khe hở. Một robot leo thì đủ (di chuyển Đất→Nước 436 mm). Leo bắt đầu ở Khu Đất, đi dọc xà sang Khu Nước (P13); chỉ xét vị trí cơ cấu bám.

### 2.8. Thả bóng vào rãnh: "đặt", không "thả rơi" (G-P2-03, B-H4)

- **Số đúng (CAD):** đáy rãnh **R1/R2/R3 = 5/80/110 mm**; gờ rãnh R1 cao 10 mm, R2/R3 cao 15 mm; bóng Ø40 nằm lồi khỏi mép 25–30 mm. Tốc độ chạm khi rơi tự do: h=10 mm → 0,44 m/s; 30 mm → 0,77 m/s; 100 mm → 1,40 m/s. Bóng lăn với v ≥0,44 m/s vượt được gờ R1 (R2/R3: 0,54 m/s). Cao độ thả tối đa để đỉnh nảy vẫn dưới gờ: **13,8 mm (R1) và 20,8 mm (R2/R3)**.
- **Quy trình đúng:** **hạ cốc tới sát đáy rãnh rồi mới mở** (thả ≤30 mm trên đáy rãnh). Thử thả 10 bóng/rãnh, **≥9/10 nằm lại** trong rãnh (K-B5: tay đặt 10 bóng vào R1/R2, rơi đúng rãnh ≥9/10, không bóng sai vị trí −3đ).
- **Tránh tầng trang trí:** tầng trang trí (đáy 40, gờ 50) nằm giữa R1 và R2 — bóng xanh ở đó **0đ** theo V4, bóng cam vẫn −3đ. Tay đặt bóng phải tránh thả nhầm lên tầng trang trí; ghi rõ ranh giới R1/R2 trên mô hình núi.
- **Rãnh đã có nhiều bóng:** R1 chứa ~20–25 bóng; bóng mới tới với tốc độ có thể húc bóng cũ vượt gờ (ngưỡng 0,44 m/s) — đặt bóng chậm, đặt vào khoảng trống, không thả từ cao (F-COM-4).

---

## PHẦN 3 — PHÉP ĐO / PHÉP THỬ PHẢI LÀM TRƯỚC KHI CẮT

Studio không tự cắt theo số ước. Đội ý tưởng / học sinh làm các phép đo/thử sau **trước khi cắt** vật liệu cho các mảnh "chưa đo". Mỗi phép thử có cách làm + dụng cụ + tiêu chí đạt bằng số (theo agent nghiên cứu cải tiến, bước 5).

| Mã | Phép đo/thử | Quyết định cái gì | Cách làm + dụng cụ | Tiêu chí đạt |
|---|---|---|---|---|
| T1 | Đo lỗ cờ núi thật (V-29) | Mọi tầm với cờ, mọi biên R01 cắm cờ (G-P0-02, G-P1-03) | Thước/kẹp + thước dây trên núi thi đấu thật, đo cả 4 núi: cách chân núi (4 hướng), Ø lỗ, sâu lỗ, Z miệng lỗ, độ phẳng, khoảng trống trước chân núi | Lỗ 195–214 mm vuông góc (hoặc ghi số thật để tính lại tay); sâu ≥30 mm; Ø45. Lỗ >237 mm → tính lại tay cả 3 mẫu |
| T2 | Cắm cờ 5/5 trên núi thật | G-P0-02 / S-P0-05, V-30 | Tay thật (hoặc tay cầm tay mô phỏng đúng tầm với), robot áp mặt trước tì sát chân núi, căn vuông góc; cắm 5 lần; đo tổng dài R01 lúc cắm tới mặt trước nhất thật | **5/5 cờ vào lỗ, đứng vững nghiêng ≤45°, R01 ≤500 mm → đạt.** Trượt → rút ngón kẹp / dời tháp / rút tay |
| T3 | Cân tay + đo stall servo thật (V-9) | G-P1-05 (mô-men tháp + tay) | Cân điện tử nhà bếp (±1 g) + servo kéo quả cân qua ròng rọc ở 6 V | Stall MG996R ≥9,4 kg·cm (ghi số thật). Stall <9,4 → tính lại mô-men tháp + tay |
| T4 | Treo thử tời leo với tải thật | Toàn bộ chức năng leo (G-P0-01 / F-B0 / G-P1-04) | Treo robot (hoặc bao cát ~3 kg) lên thanh xà thật bằng tời + vít vô tận sẽ dùng; ngắt điện 30 s; bấm giờ leo 650 mm | **30 s không tụt + leo ≤20 s (chưa kể di chuyển) → giữ leo. Tụt hoặc >20 s → hoãn leo như Mẫu C (242đ → 220đ)** |
| T5 | Đo mạch ThingBot + động cơ TT thật (V-1 / V-3) | Gá mạch B20, gá TT + tỉ số tời B22/B18 | Thước/kẹp đo mạch thật, TT thật (stall, RPM có tải — tachometer rẻ tiền hoặc đếm vòng/phút) | Chốt được gá rãnh ±15 mm + gá TT khớp lỗ bắt thật + tỉ số tời thỏa cả lực và 20 s; nếu không có tỉ số nào thỏa → hoãn leo |
| T6 | Đo μ EVA–bánh xe (M-μ1) | Bám đường, quay gấp (F-COM-1) | Kéo khối bánh xe trên thảm EVA thật bằng cân lò xo (~50.000đ) tới khi trượt; μ = lực kéo / trọng lượng khối; lặp 5 lần | μ_s ≥ **0,30** (vượt ngưỡng quay gấp 0,23 với biên ~30%). 0,23–0,30: hạn chế quay gấp ở tốc độ tối đa. <0,23: đổi bánh mềm hơn hoặc giảm tốc độ quay |
| T7 | Thả bóng vào rãnh mockup | Cao độ thả (G-P2-03) | Mockup rãnh bằng vật liệu núi thật (đáy 5/80/110, gờ 10/15 mm), thả bóng từ 15/30/50/100 mm, đếm số bóng lăn ra ngoài (10 lần/cao độ) | Chốt cao độ thả tối đa + quy trình "hạ sát rồi mở cốc" (đặt, không thả rơi) |
| T8 | Vít tải dừng giữa chừng (K-B2 mở rộng) | Đường bóng B (F-B1/F-B2) | Ống + vít thật, 10 bóng; nâng 3 bóng lên giữa ống, dừng 10 s, đếm bóng tụt; bấm giờ 10 bóng | **0 tụt quá 45 mm + ≤3 s/bóng → giữ.** Tụt → thêm cửa giữ ở cửa ra hoặc chạy vít liên tục. Chậm → giãn timeline lượt |

**Đo chung 1 lần, dùng chung cả 3 mẫu (§8.1 brief):** V-29, V-1, V-2 (điện áp cổng động cơ ở pin 8,4 V), V-3, V-9, V-10 (TCS3200 tĩnh: bóng đứng yên, 20 lần/màu, ánh sáng sân — làm chuẩn trước mọi phép thử đọc màu động). **Cân khối lượng thật từng robot + vị trí pin/mạch (M-m):** cân bàn; ghi tọa độ pin/mạch vào bản vẽ; dùng để tính lại lực kéo, mô-men tời, tải bánh, CoG.

---

## PHẦN 4 — YÊU CẦU HỒ SƠ CHẾ TẠO ĐỂ HỌC SINH LÀM ĐƯỢC

Hồ sơ này là **phần giao bắt buộc** của Lệnh 02 (kế thừa Lệnh 01 P0-03 → P0-07, chi tiết hóa theo từng mảnh B01–B24). Học sinh chỉ làm được ngoài đời thật khi đủ cả 5 nhóm dưới đây; thiếu nhóm nào thì ghi rõ "chưa có" trong checklist, không ghi "đã giao".

### 4.1. Bản vẽ cắt laser từng tấm (DXF/SVG)

- Một file DXF/SVG cho **mọi mảnh phẳng** (B01, B02, B03, B07 scoop, B08 nắp xả, B09 khay, B20 gá mạch — và mọi tấm phẳng khác Studio vẽ thêm).
- Mỗi tấm ghi: **mã mảnh (B01…), kích thước, tọa độ từng lỗ bắt ốc M3** (gốc tọa độ ghi rõ trên bản vẽ), **dung sai cắt ±0,5 mm**, vật liệu + độ dày (Formex 10 mm / mica 5 mm), ghi chú lắp ráp (mảnh này lắp với mảnh nào, bằng ốc nào).
- Tọa độ lỗ trên bản vẽ phải khớp với vị trí lỗ trên mô hình 3D (kiểm chứng bằng 3 số đo đối chiếu: chiều dài thân 280 mm, bóng Ø40 mm, độ dày Formex 10 mm — tỉ lệ **1 unit = 1 mm**).
- Mảnh "chưa đo" thì bản vẽ để **kích thước tham số** (không chốt số bịa); ghi rõ "chờ đo T…" trên bản vẽ.

### 4.2. Danh sách STL từng chi tiết PETG

- Một file STL cho **mọi chi tiết PETG in 3D** (B05 vít tải, B06 ổ đỡ, B10 nắp lật, B11 giá cảm biến, B12 đế tháp, B14 cốc nhả, B15 giá giữ cờ, B18 bánh vít/trống tời, B19 ròng rọc, B21 khay pin — và mọi chi tiết PETG khác).
- Danh sách STL ghi: tên, mã mảnh, số lượng, kích thước, vị trí lắp. Chi tiết nào in không được → đổi phương án, ghi rõ lý do.

### 4.3. BOM giá thật từng món

- BOM (CSV/JSON + bảng trong app): từng mảnh/vật tư + số lượng + kích thước + vật liệu + ốc M3 và phụ kiện + **đơn giá thật + tổng tiền**. Giá linh kiện mua sẵn (mạch ThingBot, động cơ TT, servo) lấy theo giá bán công khai; vật liệu tấm lấy theo giá nhà cung cấp địa phương. Không dùng giá ước đoán không nguồn.
- Món chưa có giá ghi **"chưa có giá"** — không chốt tổng tuyệt đối khi còn món chưa có giá. Tổng tiền cộng đúng; mọi mảnh trên mô hình đều có mặt trong BOM và ngược lại.
- Chỉ mua **mạch ThingBot + động cơ TT từ Thing Edges**; khung và cơ cấu học sinh tự chế, không mua kit nguyên bộ. Cấm chi tiết LEGO/VEX/REV (kể cả từng chi tiết lẻ).

### 4.4. Trình tự lắp ráp từng bước

- Liệt kê từng bước theo thứ tự: **mảnh + ốc M3 + dụng cụ + thứ tự lắp**. Lỗ bắt phải khớp nhau; không có bước "lắp không được" (khe lắp, hành trình xoay, tay chạm cụm servo, cốc chạm khay).
- Thứ tự gợi ý: khung thân (B01–B03) → bánh xe + TT (B22) → mạch + pin (B20–B21) → cụm vít tải (B04–B08, B23) → khay + phân loại (B09–B11) → tháp + tay + cốc (B12–B14) → giá giữ cờ (B15) → cụm leo (B17–B19) → kiểm tra R01 + chạy thử.
- Bấm từng mảnh trên mô hình 3D hiện: mã + vật liệu + độ dày + kích thước. Phân rã 13 mảnh (Lệnh 01 P1-05) phải liệt kê đủ 13 mảnh gồm những mảnh nào, kéo thanh trượt phân rã 0% → 50% → 100% và lắp lại được.

### 4.5. Bảng R01 mọi tư thế (kể cả lúc leo) + bảng cổng

- **Bảng R01** — đo ở mọi tư thế, ghi số đo + biên từng tư thế, đo từ **mặt trước nhất thật** (datum xấu nhất: mép ngoài bánh xe, đầu tay duỗi hết, mép cốc) + dung sai worst-case (laser ±0,5 mm, lắp ±1 mm, sân R07 ±25 mm):

| Tư thế | Kích thước đo | Giới hạn | Biên | Ghi chú |
|---|---|---|---|---|
| Thu gọn (lúc bắt đầu) | 280 × 280 × 450 mm | 300 × 300 × 850 | 20 / 20 / 400 mm | Lá cờ đặt sẵn trên robot KHÔNG tính vào kích thước (FAQ Câu 40) |
| Tay vươn cắm cờ (tâm cốc 187–190 mm ngoài mặt trước) | Dài ~467–470 mm, cao ~450 mm | 500 (một chiều) | ~30–33 mm (tính từ mặt trước nhất thật) | Chỉ đúng khi tiếp cận vuông góc; xem §2.3 |
| Tay vươn đặt bóng xa nhất (R2) | Ghi số đo thật trên mô hình | 500 (một chiều) | Ghi biên thật | Không vươn thêm, không thêm phụ kiện đầu tay |
| Tháp xoay góc 23,6°–66,4° (tay chưa dựng) | 315×443 → 387×387 mm (tính lại theo vị trí trục thật) | 300 chiều còn lại | **VI PHẠM nếu xoay khi tay chưa dựng/thu** | Chỉ xoay khi tay dựng ≥66,4° hoặc tay đã thu (§2.2) |
| Đang leo (treo dưới thanh 657,4 mm) | Cao ~620 mm (thân) / đỉnh móc ~697 mm | 850 cao | ~150–230 mm | Ghi cả tư thế móc đang giơ khi robot còn trên sàn (móc tới ~667 mm) |
| Trường hợp xấu (tháp tâm thân, tay 350 mm) | Dài 490 mm | 500 | 10 mm | Điều kiện: tháp lùi ≥150 mm khỏi mép trước HOẶC tay hiệu dụng ≤340 mm |

- **Bảng cổng 4 TT + 5 servo (§B.4):** M1/M2 chạy; M3 con lăn + vít tải chung đai; M4 tời leo vít vô tận tự khóa; S1 slew ±180° (chốt loại — §2.6); S2 tay 0–85°; S3 cốc nhả; S4 nắp lật; **S5 dự phòng trống**. Không tự thêm cổng, cảm biến hay công tắc khi chưa họp (RE05).

---

## PHẦN 5 — LƯU Ý RIÊNG (không lặp lại Lệnh 01)

- **Tên cơ cấu tay:** dùng "tay 1 bậc + cốc nhả S3 (Ø~60 mm)" theo §B.2/B.3 — bỏ tên "tay kẹp SG92R" (U2-B2-P2-01). Loại servo SG92R không có trong brief thì bỏ khỏi mô tả.
- **Không súng lò xo:** cả 3 mẫu đều bỏ súng — Studio KHÔNG vẽ lại bất kỳ chi tiết súng nào (nòng, piston, lò xo, cò) (§7.2).
- **Không leo lên núi (P12):** leo là treo vào thanh xà, không trèo lên núi; bóng cam không được giữ trên núi để chặn rãnh.
- **Timeline §B.5 (180 s):** lượt 1: 0–35 s (4 cam → Khu Chữa Cháy, 20đ); lượt 2: 35–75 s (3 cam + 1 xanh R1, 20đ); lượt 3: 75–120 s (như lượt 2, 20đ); lượt 4: 120–160 s (2 xanh R2 + cắm cờ, 40đ); leo: 160–180 s (hệ số +0,10). Tổng robot **100đ** (10 cam + 4 xanh: 2 R1, 2 R2 + cờ); điểm trận **⌈220 × 1,10⌉ = 242đ** (hoãn leo → 220đ). Mỗi bóng ~8–11 s — các lượt vừa đủ, đệm mỏng; vít chậm (>3 s/bóng) thì timeline giãn ra, báo lại đội ý tưởng.
- **Mô phỏng tương tác:** chạy đủ chuỗi hút → vít tải → phân loại → tay/tháp → vào khu → cắm cờ → leo, bóng di chuyển liên tục không kẹt, có **đồng hồ 180 s**, nút chạy/tạm dừng/chạy chậm; chuyên viên mặt 4 chạy trực tiếp trên preview và xem bóng đi qua đủ 13 điểm kiểm tra tương tác (B-THU-01…05, B-THA-01…06, B-TIME-01/02 — báo cáo vòng 1 §7).
- **Sau khi sửa xong:** `commit + push` toàn bộ code app + file giao (bản vẽ laser, STL, BOM, bảng R01, bảng cổng, video) lên repo `fanroc-bot2`. Hội đồng vòng 2 đọc code từ repo (U2-B2-P1-04).

---

## CHECKLIST GIAO NỘP — 10 MỤC (đánh dấu từng mục khi xong)

- [ ] 1. Preview chạy được (≤10 s), mô hình 3D đúng Mẫu B, số liệu đồng bộ §B + §7 (không còn số Bảng D2) — kế thừa Lệnh 01.
- [ ] 2. Bảng từng mảnh B01–B24 đầy đủ trong app + repo: mỗi mảnh có hình dạng + vật liệu + độ dày + kích thước; bấm từng mảnh hiện đủ 4 thông tin; 12 mảnh "chưa đo" để dạng tham số/chỉnh được, không chốt số bịa.
- [ ] 3. Vít tải chứng minh được: K-B2 (10 bóng, 0 kẹt, ≤3 s/bóng) + thử dừng giữa chừng T8 (0 bóng tụt quá 45 mm); đọc màu K-B3 (đúng ≥9/10 mỗi màu, cả khi vít đang chạy).
- [ ] 4. Tháp xoay + tay chứng minh được: chỉ xoay khi tay dựng ≥66,4° hoặc tay đã thu (không quét vi phạm R01); cao độ trục tháp ≤221,8 mm ghi rõ số; loại servo S1 đã chốt (180°/360°/bánh răng 2:1) ghi vào bảng cổng + BOM; cốc nhả ghi rõ gắn cứng hay gimbal + thử mang bóng 0→85° không rơi.
- [ ] 5. Cắm cờ chứng minh được: giá giữ cờ (B15) hiện trên mô hình 3D + trong bản vẽ; bước lấy cờ trong timeline lượt 4 + trình diễn trong mô phỏng (cắm 5/5, R01 ≤500 mm); tâm cốc ở 187–190 mm ngoài mặt trước (datum ghi rõ là tâm cốc).
- [ ] 6. Leo chứng minh được HOẶC hoãn leo có quyết định: móc (B17) + tời (B18) mô tả đầy đủ (chiều dài móc, hành trình, vị trí móc, thông số ren) + phép thử T4 (30 s không tụt + leo ≤20 s) → giữ leo; hoặc T4 trượt → hoãn leo như Mẫu C (242đ → 220đ), bỏ móc/tời khỏi mô hình.
- [ ] 7. Bản vẽ laser DXF/SVG mọi mảnh phẳng + tọa độ lỗ M3 + dung sai ±0,5 mm + ghi chú lắp ráp từng tấm.
- [ ] 8. File STL mọi chi tiết PETG + danh sách STL (tên, mã, số lượng, kích thước, vị trí lắp); BOM có giá thật từng món (CSV/JSON + bảng trong app), tổng tiền cộng đúng, món chưa có giá ghi "chưa có giá".
- [ ] 9. Trình tự lắp ráp từng bước (mảnh + ốc M3 + dụng cụ + thứ tự); bảng R01 mọi tư thế kể cả đang leo (số đo + biên, đo từ mặt trước nhất thật) + bảng cổng 4 TT + 5 servo (S5 dự phòng trống); phân rã 13 mảnh 0→50→100% + lắp lại đúng, quét xuyên nhau = 0 cặp (lắp ráp + 25/50/75%).
- [ ] 10. Mô phỏng tương tác chạy đủ chuỗi + video quay màn hình, đồng hồ 180 s; toàn bộ code + file giao đã `commit + push` lên repo `fanroc-bot2`.

### Tiêu chí nghiệm thu từng mảnh (áp dụng cho cả 24 mảnh B01–B24)

- **Kích thước đo lại khớp brief ±0,5 mm** (dung sai cắt laser ±0,5 mm; lắp ±1 mm tính vào biên R01 worst-case).
- Vật liệu + độ dày trên mô hình khớp với bản vẽ laser / danh sách STL / BOM (không mảnh nào "chưa rõ vật liệu").
- Lỗ M3 trên bản vẽ khớp vị trí lỗ trên mô hình 3D; ráp thử (phân rã → lắp lại) không có bước lắp không được.
- Mảnh "chưa đo": nghiệm thu bằng **phép đo/thử T1–T8 tương ứng** (không nghiệm thu bằng số ước); sau khi đo thật, cập nhật số tham số thành số chốt và ghi ngày đo + dụng cụ đo vào hồ sơ.

---

## LỆNH NGẮN — ÔNG CHỦ DÁN VÀO PHIÊN STUDIO BOT 2

> **LƯU Ý CHO ÔNG CHỦ:** workspace của Studio hiện KHÔNG có thư mục `docs/` — phải **đính kèm 3 file** vào phiên Studio thì studio mới đọc được: file lệnh này (`docs/lenh-cai-tien-02.md`) + `docs/concepts_3_mau.md` + `docs/HUONG_DAN_GG_STUDIO.md`. Chỉ đẩy lên git là không đủ. **Áp dụng Lệnh 01 trước, rồi mới Lệnh 02 này** — nếu Lệnh 01 chưa áp dụng thì làm Lệnh 01 trước.

```
Đọc file lệnh cải tiến tôi đính kèm (docs/lenh-cai-tien-02.md) và 2 file brief
đính kèm (docs/concepts_3_mau.md §B + §0 + §7, docs/HUONG_DAN_GG_STUDIO.md) rồi
làm theo từng mục — Lệnh 01 áp dụng TRƯỚC, Lệnh 02 này áp dụng SAU.
Trọng tâm Lệnh 02: TĂNG ĐỘ CHÍNH XÁC TỪNG MẢNH — mỗi mảnh trong bảng B01–B24
phải có hình dạng + vật liệu + độ dày + kích thước đầy đủ, học sinh làm được
ngoài đời thật. Mảnh nào ghi "chưa đo — phải đo thật" thì để kích thước dạng
tham số/chỉnh được, KHÔNG bịa số để cắt.
Ưu tiên: vít tải ≥133 rpm + thử dừng giữa chừng (0 bóng tụt quá 45 mm);
tháp chỉ xoay khi tay dựng ≥66,4° hoặc tay đã thu; tâm cốc nhả ở 187–190 mm
ngoài mặt trước; cao độ trục tháp ≤221,8 mm; cốc nhả ghi rõ gắn cứng hay
gimbal; chốt loại servo S1; giá giữ cờ + bước lấy cờ lượt 4; móc leo
≥207,4 mm lên xà 657,4 mm HOẶC hoãn leo theo phép thử T4 (treo 30 s không
tụt + leo ≤20 s, trượt thì hoãn leo như mẫu C, 242đ → 220đ).
Kèm đủ hồ sơ chế tạo (bản vẽ laser DXF/SVG + tọa độ lỗ M3, file STL,
BOM có giá thật, trình tự lắp ráp, bảng R01 mọi tư thế kể cả lúc leo,
bảng cổng 4 TT + 5 servo) và mô phỏng tương tác chạy đủ chuỗi trong 180 s.
Sửa xong commit + push lên repo fanroc-bot2.
```
