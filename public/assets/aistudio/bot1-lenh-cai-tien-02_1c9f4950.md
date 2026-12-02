# LỆNH CẢI TIẾN 02 — BOT 1 (MẪU A) — VÒNG 2: TĂNG ĐỘ CHÍNH XÁC TỪNG MẢNH

- **Bot:** Bot 1 "ThingBot 01" — repo `ltliem89/fanroc-botclb` — tài khoản Studio: `ltliem89@gmail.com`
- **Mẫu:** Mẫu A — Băng nghiêng + tay 2 bậc, KHÔNG leo (`concepts_3_mau.md` §A + §7)
- **Ngày lệnh:** 02/12/2026 (sau thẩm định vòng 1 ngày 01/12/2026 và thẩm định môi trường Bot 1 ngày 02/12/2026)
- **Verdict vòng 1: CHƯA ĐẠT — 9 P0 / 9 P1 / 4 P2** (hợp nhất từ 49 phát hiện thô của 5 mặt độc lập)
- **Thẩm định môi trường Bot 1: CHƯA ĐẠT — 4 P0** (trọng lực 2 P0, không gian 2 P0, ma sát ĐẠT CÓ ĐIỀU KIỆN)
- **Báo cáo vòng 1:** `danh-gia-bot1-bot2-vong1.md` (§3 Bot 1: bảng U1-B1-…)
- **Thẩm định môi trường:** `tham-dinh-moi-truong-bot1-mau-a.md` (G-P0-03, G-P0-04, S-P0-03, S-P0-04)
- **Nền tảng nghiên cứu:** `nghien-cuu-cai-tien-nen-tang.md` (R-A-01..R-A-05)
- **Số liệu sân thật:** `gia-lap-kiem-dinh-simulator.md` (§4–§5.1: đáy rãnh 5/80/110, lỗ cờ 195–214 mm, sâu 30 mm)

> **ĐIỀU KHOẢN TÊN BOT — DỪNG LẠI NẾU KHÔNG KHỚP (điều lệ hội đồng, ông chủ dặn 01/12/2026):**
> File này chỉ đúng cho **Bot 1 — app Studio "ThingBot 01" — repo `ltliem89/fanroc-botclb` — tài khoản Studio `ltliem89@gmail.com` — Mẫu A (băng nghiêng + tay 2 bậc, không leo)**.
> Trước khi làm bất cứ việc gì, Studio đối chiếu đủ 4 yếu tố trên với phiên đang mở.
> **Nếu bất kỳ yếu tố nào không khớp, hoặc nghi nhầm bot (ví dụ phiên đang mở là Bot 2 / Bot 3, hoặc mẫu khác A), thì DỪNG LẠI NGAY, không sửa gì thêm, phản hồi xin phép ông chủ trước khi cải tiến.**
> Không được áp dụng file này cho Bot 2 (fanroc-bot2, Mẫu B) hay Bot 3 (fanroc-bot3, Mẫu C).

## THỨ TỰ ÁP DỤNG — ĐỌC KỸ TRƯỚC KHI SỬA

1. **Áp dụng LỆNH 01 TRƯỚC, rồi mới áp dụng LỆNH 02.** Lệnh 01 vẽ lại toàn bộ robot theo đúng Mẫu A và dựng đủ hồ sơ chế tạo; Lệnh 02 siết độ chính xác từng mảnh trên nền mô hình đúng mẫu đó.
2. **Nếu Lệnh 01 chưa áp dụng thì LÀM LỆNH 01 TRƯỚC, chưa làm Lệnh 02.** Không được siết kích thước từng mảnh trên mô hình v1 "Maker Hút – Súng" sai mẫu — mọi số trong Lệnh 02 đều vô nghĩa nếu mẫu vẫn sai.
3. **Lệnh 02 SỬA 2 số của Lệnh 01 / brief §A.3 (đã tính lại, có nguồn — không phải Studio tự sửa):**
   - Tư thế cắm cờ: Lệnh 01 và brief §A.3 ghi **~430 mm (biên ~70 mm) là SAI**. Tính lại từ số CAD TiFa: mặt sau robot → lỗ cờ = **484,5 mm, biên R01 chỉ 15,5 mm** (G-P0-03 / S-P0-03). Lệnh 02 lấy **484,5 mm** làm số đúng; nút "Vươn tay cờ (500 mm)" của vòng 1 bị xóa (xem §2.1).
   - Vị trí vai: Lệnh 01 ghi khoảng **~55–95 mm** từ mặt trước. Tính lại: vai chỉ được lùi tối đa **s ≤ 60,8 mm** từ mặt trước (tay dài tối đa 300 mm; vai → miệng lỗ = √((s + 204,5)² + 140²) ≤ 300 mm). Lệnh 02 siết thành **s = 55–60,8 mm** — khoảng 61–95 mm trong Lệnh 01 KHÔNG còn dùng được.
   - Mọi số khác của Lệnh 01 giữ nguyên; chỗ nào Lệnh 01 và Lệnh 02 mâu thuẫn thì **Lệnh 02 thắng**, và Studio ghi rõ chỗ đã đổi trong nhật ký sửa.
4. **Ba KHÔNG cứng của agent nghiên cứu cải tiến (áp dụng cho cả Studio khi làm lệnh này):** KHÔNG vẽ chi tiết thay Studio — Studio vẽ; KHÔNG chấm verdict — verdict là của hội đồng; KHÔNG bịa số đo — số nào ghi "chưa đo — phải đo thật" thì Studio để kích thước dạng tham số/chỉnh được, không tự chốt số bịa để cắt vật liệu.

## PHƯƠNG PHÁP — 8 CỔNG CG-1..CG-8 (mọi mảnh trong §1 đều phải qua đủ 8 cổng)

| Mã | Cổng | Yêu cầu trong Lệnh 02 |
|---|---|---|
| CG-1 | LUẬT | Mọi số viện dẫn đúng luật V4: R01 (cất 300×300×850, mở rộng 1 chiều tối đa 500, chiều còn lại ≤300, cao ≤850; cờ nạp sẵn KHÔNG tính vào kích thước lúc cất — FAQ Câu 40), RC01 (vật liệu cho/cấm, cấm LEGO/VEX/REV), RE02 (tối đa 4 TT + 5 servo), P12 (không leo/đứng trên núi), R07 (sân/vật phẩm lệch ±25 mm). Đề xuất nào vi phạm luật thì loại ngay. |
| CG-2 | SỐ ĐO THẬT | Số nào chưa đo thật thì ghi "chưa đo — phải đo thật" + cách đo + dụng cụ + tiêu chí đạt (§4). Không dùng số ước, số datasheet hay số từ mô hình game làm số chốt để cắt. |
| CG-3 | CẮT ĐƯỢC | Mọi mảnh phẳng phải có bản vẽ laser (DXF/SVG) kèm tọa độ lỗ bắt ốc M3, dung sai cắt ±0,5 mm, vật liệu + độ dày. |
| CG-4 | IN ĐƯỢC | Mọi chi tiết PETG phải có file STL + danh sách (tên, số lượng, kích thước). |
| CG-5 | MUA ĐƯỢC | BOM có giá thật từng món (tên, số lượng, kích thước, vật liệu, ốc M3, đơn giá, tổng). Món chưa có giá ghi "chưa có giá" — không chốt tổng tuyệt đối khi còn món chưa có giá. |
| CG-6 | LẮP ĐƯỢC | Trình tự lắp từng bước (mảnh + ốc M3 + dụng cụ + thứ tự); lỗ bắt phải khớp nhau; không có bước "lắp không được" (khe lắp, hành trình xoay, khuỷu tay chạm khung băng/khay). |
| CG-7 | CHẠY ĐƯỢC | Chuỗi hút → truyền → phân loại → thả phải chứng minh bằng mô phỏng tương tác chạy thật trên preview (bóng di chuyển thật qua từng khâu trong 180 s) hoặc phép thử vật lý với bóng thật (tiêu chí bằng số, §4). Video quay sẵn không thay thế phép thử. |
| CG-8 | KIỂM ĐƯỢC | Bảng kiểm R01 ở mọi tư thế (số đo + biên an toàn, tính từ datum xấu nhất + dung sai worst-case) + bảng cổng (đúng 4 TT + 5 servo) + bảng tự kiểm tra theo phụ lục luật V4. |

---

## §1 — BẢNG TỪNG MẢNH GHÉP (PHẦN CHÍNH): HÌNH DẠNG + KÍCH THƯỚC ĐẦY ĐỦ

**Cách đọc bảng:** mỗi dòng là 1 mảnh (mã mảnh dùng chung cho mô hình 3D, bản vẽ laser, STL, BOM và trình tự lắp — 1 mã, 1 nguồn sự thật duy nhất).
Cột "Giá trị cũ (vòng 1)" ghi cái sai / cái thiếu trong mô hình vòng 1; cột "Giá trị đúng + nguồn" là số Studio phải vẽ theo.
Cột "Trạng thái": **CHỐT** = đủ kích thước theo brief §A / luật V4 / số CAD TiFa để Studio vẽ (vẫn phải đo thật xác nhận trước khi cắt — CG-2);
**CHƯA ĐO** = kích thước để dạng tham số/chỉnh được trong mô hình, KHÔNG chốt số bịa — phải đo thật theo §4 rồi mới điền số cắt.
**Tổng: 23 mảnh — 12 mảnh CHỐT, 11 mảnh CHƯA ĐO** (xem tổng kết cuối §1).

### 1.1. Khung thân + tấm đáy / nắp (nhóm A)

| Mã | Mảnh — hình dạng | Vật liệu + độ dày | Kích thước đầy đủ (mm) | Giá trị cũ (vòng 1) → Giá trị đúng + nguồn | Trạng thái |
|---|---|---|---|---|---|
| A01 | Tấm đáy khung — tấm phẳng chữ nhật, 4 lỗ M3 ở 4 góc + lỗ bắt gá TT | Formex 10 mm, cắt laser, bo cạnh (không cạnh sắc — RC01) | Dài × rộng **280 × 280**; dày 10; lỗ M3: tọa độ ghi trên bản vẽ DXF, gốc tọa độ tại góc trước-trái tấm; dung sai ±0,5 | Chưa có bản vẽ, chưa có tọa độ lỗ (U1-B1-P0-05) → 280 × 280 theo brief §A.3 (khung gầm 280 × 280, cao sàn Z~40) | CHỐT |
| A02 | Tấm nắp trên khung — tấm phẳng chữ nhật, khoét lỗ cho băng đi qua + lỗ bắt đế vai | Formex 10 mm, cắt laser | Dài × rộng **280 × 280**; dày 10; lỗ khoét băng rộng 120 (khớp băng C01) + khe hở 2 mm/bên; lỗ M3 bắt đế vai E04 tại vị trí vai s = 55–60,8 mm từ mặt trước | Chưa có (mô hình vòng 1 là v1 sai mẫu) → 280 × 280 theo §A.3; vị trí lỗ vai theo G-P0-03/S-P0-03 (s ≤ 60,8 mm) | CHỐT |
| A03 | Tấm hông trái + phải — tấm phẳng đứng, 2 chiếc đối xứng, lỗ bắt đáy/nắp + lỗ trục băng + lỗ trục con lăn | Formex 10 mm, cắt laser | Dài × cao: dài 280 (theo thân); cao **chưa đo — phải đo thật**: cao tới mép băng đỉnh Z~280 + vai Z~300, trừ đi cao sàn Z~40; vị trí lỗ trục băng/con lăn theo C03/B02 sau khi đo; để tham số trong mô hình | Không có số — brief §A không ghi chiều cao hông → KHÔNG bịa; đo theo §4 (đo Z thực tế trên khung ráp thử) | CHƯA ĐO |
| A04 | Thanh giằng góc — thanh hộp / thanh dẹt đứng ở 4 góc, nối đáy–nắp, chống võng khung | PETG in 3D (STL) hoặc nhôm hộp; tiết diện **chưa đo — phải đo thật** | Dài = chiều cao khung (theo A03 sau khi đo); tiết diện + vị trí lỗ M3 để tham số; yêu cầu: khung không võng >5 mm khi đặt đủ tải (tay + pin + mạch) | Không có trong vòng 1 → thiết kế mới; không chốt tiết diện khi chưa cân tải thật (G-P2-06) | CHƯA ĐO |

### 1.2. Con lăn hút trước (nhóm B)

| Mã | Mảnh — hình dạng | Vật liệu + độ dày | Kích thước đầy đủ (mm) | Giá trị cũ (vòng 1) → Giá trị đúng + nguồn | Trạng thái |
|---|---|---|---|---|---|
| B01 | Con lăn hút — hình trụ tròn, bọc cao su, rãnh/ gai bám nhẹ | Lõi PETG in 3D (STL) + bọc cao su; Ø lõi + độ dày lớp cao su **chưa đo — phải đo thật** | Ø ngoài **~60** (số bao brief §A.2); tâm Z **~45**; chiều dài con lăn = miệng hút **~120**, để tham số (chưa chốt dung sai dài); khe hút sát sàn **~5** | Không có con lăn trong vòng 1 (U1-B1-P0-04: thiếu toàn bộ chuỗi) → Ø~60 / tâm Z~45 theo §A.2; chiều dài + độ dày cao su chưa đo (ảnh hưởng μ hút — đo theo K-A2, §4) | CHƯA ĐO |
| B02 | Trục con lăn + giá đỡ 2 bên — trục tròn + 2 tấm gá hình chữ L | Trục thép Ø **chưa đo**; gá Formex 10 mm cắt laser | Trục: dài = chiều dài B01 + 2 × chiều dày gá; Ø trục + Ø lỗ gá **chưa đo — phải đo thật** (theo ổ bi / khớp nối M3 có sẵn); vị trí tâm trục Z~45, Y tại mặt trước khung | Không có → thiết kế mới; không khoan lỗ gá theo Ø bịa; đo ổ bi/khớp thật trước khi chốt (CG-2, CG-6) | CHƯA ĐO |

### 1.3. Băng nghiêng + gờ đẩy + puli / dây đai (nhóm C)

| Mã | Mảnh — hình dạng | Vật liệu + độ dày | Kích thước đầy đủ (mm) | Giá trị cũ (vòng 1) → Giá trị đúng + nguồn | Trạng thái |
|---|---|---|---|---|---|
| C01 | Băng tải nghiêng — dây đai phẳng (dây đai / vải bố phủ cao su), chạy quanh 2 puli | Dây đai cao su/vải, dày **chưa đo** (ghi rõ loại đai + độ dày sau khi mua mẫu); rộng **~120** | Dài **~420**; rộng ~120; **góc chốt 35°** (không phải "35–40°"); chân băng Z~40 → đỉnh băng Z~280 (nâng 240 mm: 420 × sin35° = 240,9 mm — khớp khay) | Vòng 1: không có băng; brief ghi "35–40°" mâu thuẫn (ở 40° nâng 270 mm, lệch khay 30 mm — S-P1-12 / GL-P2-01) → chốt **35°** duy nhất | CHỐT |
| C02 | Gờ đẩy trên băng — thanh gờ ngang, nhiều chiếc đều nhau trên mặt băng | Cao su / PETG dán–bắt vít lên đai; cao **≥15** | Cao gờ **≥15**; **khoảng cách gờ ≤30** (tâm–tâm); số gờ = dài băng 420 / khoảng gờ (Studio tính và ghi rõ số lượng trên bản vẽ) | Vòng 1: không có; brief §A.6 chỉ ghi "gờ ≥15 mm", chưa ghi khoảng cách → bổ sung **≤30 mm** (F-A2: bóng lăn ngược đạt vận tốc vượt gờ sau 32,7 mm) | CHỐT |
| C03 | Puli chủ động + puli bị động + trục băng — 2 puli hình trụ tròn có rãnh đai + 2 trục | Puli PETG in 3D (STL); trục thép | Ø puli + chiều dài trục + Ø lỗ trục **chưa đo — phải đo thật** (theo đai C01 mua thật + động cơ TT M4); khoảng cách tâm 2 puli = dài băng ~420 (theo góc 35°); để tham số | Không có → thiết kế mới; Ø puli quyết định tốc độ băng (chưa ghi trong brief) nên không bịa — đo đai + TT thật rồi tính (CG-2) | CHƯA ĐO |
| C04 | Thành dẫn hướng băng — 2 tấm phẳng đứng 2 bên băng, dẫn bóng không rơi khỏi băng | Formex 10 mm / mica 5 mm, cắt laser | Dài **~420** (theo băng); cao: cao hơn mặt băng ít nhất **40** (bằng Ø bóng) + che kín khe chân băng; dày 10 (Formex) hoặc 5 (mica); khe giữa thành và mép băng ≤2 mm | Không có trong vòng 1 → theo §A.6 R-A1 ("thành dẫn kín"); chiều cao thành chưa ghi trong brief nên Studio ghi rõ số đã chọn + lý do (≥ Ø bóng) | CHỐT |
| C05 | Tấm chặn cong ở chân băng — tấm cong (cung tròn) ôm chân băng, chặn bóng lọt khe | Formex 10 mm uốn cong / PETG in 3D | Cung ôm chân băng; **khe hở giữa tấm chặn và băng ≤5**; rộng ~120 (khớp băng); cao đủ che khe chân băng | Không có trong vòng 1 → theo §A.6 R-A1 (tấm chặn cong, khe ≤5 mm); khe 5 mm < bóng Ø40 nên bóng không lọt (A-H1) | CHỐT |

### 1.4. Khay chờ + cửa đọc + cửa phân luồng (nhóm D)

| Mã | Mảnh — hình dạng | Vật liệu + độ dày | Kích thước đầy đủ (mm) | Giá trị cũ (vòng 1) → Giá trị đúng + nguồn | Trạng thái |
|---|---|---|---|---|---|
| D01 | Khay chờ — máng phẳng chữ U (đáy + 2 thành), chứa bóng chờ tay gắp | Formex 10 mm / mica 5 mm, cắt laser | Cao độ **Z~280**; dài **~150**; rộng trong lòng vừa bóng Ø40 + khe hở 2 mm/bên (≈44 mm — khe hở bóng theo luật: 44 mm vs Ø40); chứa **2–3 bóng** | Không có trong vòng 1 (U1-B1-P0-04) → Z~280 / dài ~150 theo §A.3; rộng lòng theo Ø bóng 40 + khe 2 mm/bên | CHỐT |
| D02 | Cửa đọc S5 + gá TCS3200 — tấm chặn xoay 90° (đóng/mở) + gá giữ cảm biến trên cửa đọc | Tấm chặn Formex 5–10 mm; gá PETG in 3D (STL); servo S5 (loại **chưa đo** — theo V-9) | Tấm chặn: rộng ~44 (khớp khay), cao đủ chặn bóng Ø40; góc đóng/mở **90°**; TCS3200 đặt trên cửa đọc, bóng dừng **~0,5 s** mới đọc (K-A3: ≥19/20 đúng mỗi màu) | Không có trong vòng 1 → theo §A.2 khâu 3 (S5 đóng → bóng dừng ~0,5 s → đọc → S5 mở); TCS3200 chỉ đọc khi bóng DỪNG (bài học v2) | CHỐT |
| D03 | Cửa phân luồng S4 — tấm gạt xoay 2 vị trí sau cửa đọc | Formex 10 mm / PETG; servo S4 (loại **chưa đo** — theo V-9) | Tấm gạt: dài đủ gạt bóng Ø40 sang 2 lối; góc xoay **~45°** theo kết quả đọc; 2 lối ra: lối A (cam → Khu Chữa Cháy) / lối B (xanh → tay gắp) | Không có trong vòng 1 → theo §A.2 khâu 4 (S4 xoay ~45°); nếu đọc không chắc chắn thì mặc định thả cam (R-A5) | CHỐT |

### 1.5. Tay 2 bậc — vai + khuỷu + kẹp (nhóm E)

| Mã | Mảnh — hình dạng | Vật liệu + độ dày | Kích thước đầy đủ (mm) | Giá trị cũ (vòng 1) → Giá trị đúng + nguồn | Trạng thái |
|---|---|---|---|---|---|
| E01 | Đoạn tay vai — thanh thẳng vai → khuỷu | Formex 10 mm / nhôm hộp nhẹ; tiết diện ghi rõ trên mô hình (Studio chọn tiết diện đủ cứng, võng ≤5 mm khi mang bóng) | Dài vai–khuỷu **160**; vai ở **Z~300**, vị trí vai **s = 55–60,8 mm** từ mặt trước (tâm trục vai); góc vai S1 **0–120°** (cắm cờ ~100–110°, đặt R3 ~70–90°) | Vòng 1: tay cờ vươn 500 mm biên 0 (U1-B1-P0-03) + vị trí vai thiếu trong brief → s ≤ 60,8 mm (G-P0-03/S-P0-03); dài 160 theo §A.3 | CHỐT |
| E02 | Đoạn tay khuỷu — thanh thẳng khuỷu → kẹp | Formex 10 mm / nhôm hộp nhẹ; tiết diện ghi rõ trên mô hình | Dài khuỷu–kẹp **140**; tổng tầm với tay **~300** (160 + 140); góc khuỷu S2 **0–135°** | Vòng 1: không có tay đúng mẫu → dài 140 theo §A.3; tổng tầm với 300 là giới hạn cứng để tính R01 cờ (484,5 mm) | CHỐT |
| E03 | Kẹp 2 ngón S3 — 2 ngón kẹp đối xứng, đầu ngón bo tròn, lót cao su (nếu chọn phương án lót) | Ngón PETG in 3D (STL) + lót cao su (nếu dùng); servo SG90 S3 (chỉ kẹp, không chịu tải nâng) | Độ mở kẹp **≥40** (hoặc lót cao su để μ ngón–bóng **≥0,55** — chỉ chọn 1 trong 2 phương án, ghi rõ phương án đã chọn); chiều dài ngón + hình dạng đầu ngón **chưa đo — phải đo thật** (thử K-A5); kẹp phải khép được tới **Ø10** để giữ cột cờ (F-A4) | Vòng 1: kẹp mở ~35 mm < bóng Ø40 (U1-B1-P1-09 / F-A1: chạm bóng ở cao 9,7 mm trên tâm, góc 29°, cần μ ≥ 0,55; siết mạnh hơn KHÔNG cứu được) → mở **≥40 mm** hoặc lót cao su μ ≥ 0,55 | CHƯA ĐO |
| E04 | Đế vai + gá servo S1/S2 — đế phẳng bắt lên nắp A02 + 2 gá giữ servo MG996R (vai + khuỷu) | Đế Formex 10 mm; gá PETG in 3D (STL) hoặc nhôm | Vị trí đế: tâm trục vai s = 55–60,8 mm từ mặt trước, Z~300; kích thước đế + lỗ bắt servo **chưa đo — phải đo thật** (theo kích thước thật servo MG996R — V-9, chưa đo) | Không có → thiết kế mới; KHÔNG khoan lỗ gá theo số datasheet — đo servo thật rồi mới chốt lỗ (CG-2) | CHƯA ĐO |

### 1.6. Cột cờ + kẹp cờ (nhóm F)

| Mã | Mảnh — hình dạng | Vật liệu + độ dày | Kích thước đầy đủ (mm) | Giá trị cũ (vòng 1) → Giá trị đúng + nguồn | Trạng thái |
|---|---|---|---|---|---|
| F01 | Cột cờ + lá cờ + đế cờ — cột tròn thẳng, lá cờ hình chữ nhật, đế tròn vừa lỗ | Cột: nhựa/gỗ Ø **10** (theo F-A4: kẹp phải khép tới Ø10); lá cờ đúng Quốc kỳ tỉ lệ 2:3, dài 70–100; đế vừa lỗ Ø45 | Cột cao **120–150** (luật V4 Bảng 4); lá cờ dài **70–100**; đế cắm vừa lỗ **Ø45**; cờ dài tổng khi nạp sẵn **~300**, đặt dọc theo thân, đầu cờ **Z~450** (brief §A.3); lỗ cờ sâu **30 mm theo CAD** (luật ghi 45 mm — lấy 30 mm làm số tính, chờ đo thật V-29) | Vòng 1: cờ gắn trên mô hình súng sai mẫu; tư thế cờ 430 mm sai → tư thế cờ thực **484,5 mm** (mặt sau robot → lỗ, biên R01 15,5 mm); điểm kẹp trên cột cờ (giữa cột hay gần đầu cột) **chưa đo — phải đo thật** (ảnh hưởng s = 55–95 mm trong R-A-01) | CHỐT (trừ điểm kẹp trên cột — CHƯA ĐO) |

### 1.7. Mạch ThingBot + gá trượt, pin 2S (nhóm G)

| Mã | Mảnh — hình dạng | Vật liệu + độ dày | Kích thước đầy đủ (mm) | Giá trị cũ (vòng 1) → Giá trị đúng + nguồn | Trạng thái |
|---|---|---|---|---|---|
| G01 | Mạch ThingBot + gá trượt — mạch hình chữ nhật đặt trong gá dạng rãnh trượt điều chỉnh | Gá PETG in 3D / Formex; mạch ThingBot (chỉ mua, không chế) | Gá rãnh điều chỉnh **±15 mm** (theo §7.2 — vì kích thước mạch thật chưa đo, V-1); kích thước mạch + vị trí lỗ gá **chưa đo — phải đo thật**; KHÔNG khoan lỗ cố định theo số chưa xác minh; tọa độ mạch trên bản vẽ phải ghi rõ (quyết định CoG — G-P2-06) | Không có tọa độ mạch trong vòng 1 → gá rãnh ±15 mm theo §7.2; đo mạch thật (V-1) rồi mới chốt | CHƯA ĐO |
| G02 | Pin 2S (2 cell 18650 nối tiếp) + khay pin — 2 cell hình trụ đặt trong khay chắc chắn | Khay PETG in 3D (STL); pin 18650 mua sẵn; đúng 2 cell, ≤9 V danh định, cấm hàn dây trực tiếp vào cực pin (RE03) | Cell 18650: Ø18 × dài 65 (chuẩn cell — ghi rõ là số chuẩn, đo lại cell thật trước khi cắt khay); vị trí khay pin **chưa đo — phải đo thật** (đặt thấp, gần tâm để CoG Z thấp — G-P2-06); tọa độ khay ghi trên bản vẽ | Không có vị trí pin trong vòng 1 → thiết kế mới; khối lượng pin + mạch ~100 g đặt cao hay thấp quyết định CoG | CHƯA ĐO |

### 1.8. Bánh xe + động cơ TT, bánh phụ (nhóm H)

| Mã | Mảnh — hình dạng | Vật liệu + độ dày | Kích thước đầy đủ (mm) | Giá trị cũ (vòng 1) → Giá trị đúng + nguồn | Trạng thái |
|---|---|---|---|---|---|
| H01 | Bánh xe dẫn động + động cơ TT + gá TT — 2 bộ (trái/phải), bánh tròn + TT + gá giữ TT | Bánh nhựa (cấm bánh gai cứng/bám cao — RC01); TT mua từ Thing Edges (chỉ mua mạch + TT); gá PETG/Formex | Số lượng **2 bộ** (M1/M2); kích thước TT + Ø bánh + vị trí bánh theo Y **chưa đo — phải đo thật** (V-3: kích thước thật TT; S-P2-02: vị trí bánh theo Y chưa ghi — "mặt trước tì sát chân núi, gap = 0" có thể lệch vài mm do bánh chìa trước khung); số đo TT chuẩn 70×22×18 mm, trục Ø5,4 mm trong hồ sơ cũ là số CHƯA đo lại — đo lại trên TT thật trước khi cắt gá | Không có số TT thật trong vòng 1 → đo V-3 rồi mới chốt gá; không cắt gá theo số chuẩn chưa đo lại | CHƯA ĐO |
| H02 | Bánh phụ / bi cầu sau — bánh phụ tròn hoặc bi cầu giữ thăng bằng khung | Nhựa / bi cầu mua sẵn | Ø + vị trí **chưa đo — phải đo thật** (theo chiều cao gầm Z~40 và tải sau khi cân robot — M-m); để tham số; yêu cầu: robot đứng vững khi tay vươn xa nhất, không lật về trước | Không có trong vòng 1 → thiết kế mới sau khi cân tải thật | CHƯA ĐO |

**Tổng kết §1: 23 mảnh — 12 mảnh CHỐT (A01, A02, C01, C02, C04, C05, D01, D02, D03, E01, E02, F01) và 11 mảnh CHƯA ĐO (A03, A04, B01, B02, C03, E03, E04, G01, G02, H01, H02).**
Mảnh CHƯA ĐO không có nghĩa là Studio được bỏ trống: Studio vẽ mảnh đó ở dạng tham số/chỉnh được (ghi rõ tham số nào, khoảng chỉnh nào), kèm phép đo phải làm ở §4. Mảnh nào Studio tự chốt số bịa để "cho đủ bảng" thì vòng 2 tính là lỗi CG-2.

---

## §2 — NỘI DUNG BẮT BUỘC (từ vòng 1 + thẩm định môi trường)

### 2.1. Đúng Mẫu A — KHÔNG súng

- Mô hình vòng 1 giao sai thành con v1 "Maker Hút – Súng" (U1-B1-P0-01) — Lệnh 01 đã yêu cầu vẽ lại; Lệnh 02 nhắc lại vì đây là lỗi chặn: **xóa mọi chi tiết súng (nòng, piston, lò xo, cò, tư thế NẠP/BẮN)**, không vẽ lại dưới bất kỳ tên gọi nào (§7.2, U1-B1-P0-02). Kiểm chứng: trong toàn bộ mô hình + code + tên tư thế không còn từ "súng / nòng / NẠP / BẮN".
- Đủ 7 khâu chuỗi Mẫu A (§A.2): con lăn hút (M3) → băng nghiêng (M4) → cửa đọc S5 (dừng ~0,5 s, TCS3200 đọc khi bóng đứng yên) → cửa phân luồng S4 (~45°) → tay 2 bậc gắp từ khay chờ → xanh vào rãnh / cam vào Khu Chữa Cháy → cùng tay cắm cờ. Thiếu bất kỳ khâu nào thì thu/thả đều CHƯA ĐẠT (U1-B1-P0-04).

### 2.2. Vị trí vai + tư thế cắm cờ (R-A-01; G-P0-03; S-P0-03)

- **Vị trí vai: s = 55–60,8 mm từ mặt trước** (tâm trục vai). Đây là khoảng đã siết từ 55–95 mm của Lệnh 01: s > 60,8 mm thì vai → miệng lỗ = √((s + 204,5)² + 140²) > 300 mm = tầm với tối đa của tay → tay KHÔNG tới lỗ.
- **Tư thế cắm cờ thực: 484,5 mm** (mặt sau robot → lỗ cờ), **biên R01 chỉ 15,5 mm** — không phải 430 mm / biên 70 mm như brief §A.3 ghi. Số 484,5 mm = 280 (thân) + 204,5 (lỗ cách mép chân núi, danh nghĩa CAD TiFa §4.1).
- **V-29 là phép đo chặn:** lỗ cờ trên núi thật chưa đo. Mọi kích thước tay cắm cờ trong Lệnh 02 đều CÓ ĐIỀU KIỆN theo V-29. Nếu đo thật lỗ > 237 mm thì tính lại tay cờ trước khi chốt bản vẽ (brief §7.2, §8.1). Nếu lỗ ≤ 237 mm thì tay hiện tại còn dùng được (tính lại theo số thật).
- **Quy tắc lái (đưa vào hướng dẫn vận hành trong app):** phải căn mặt trước robot vuông góc với mép chân núi trước khi cắm cờ — tiếp cận lệch theo trục sân thì lỗ có thể cách mặt trước tới ~230–262 mm, vượt tầm với của tay (S-P1-01 / §5.1 kết luận; GL-P1-07).
- **Dung sai sân R07 ±25 mm ăn hết biên cờ:** biên cờ 15,5 mm < 25 mm — lỗ xa thêm 25 mm thì tổng dài 509,5 mm, vượt R01 9,5 mm (S-P1-01). Studio phải ghi rõ rủi ro này trong bảng R01 (không giấu biên mỏng), và không được "làm tròn" biên lên cho đẹp.

### 2.3. R01 lúc cất ≤295 mm — KHÔNG phải 300 mm biên 0 (S-P0-04)

- Bảng §A.3 ghi thu gọn 300 mm đúng giới hạn, biên 0, rồi dặn "giữ ≤295 mm" — tức bảng tự nhận số của mình không giữ được. Bất kỳ dung sai nào >0 (laser ±0,5 / lắp ±1 mm) cũng vượt.
- **Lệnh 02 chốt: tư thế cất (tay gập + cờ dọc) ≤295 mm, biên ≥5 mm** (đo từ datum xấu nhất: mép ngoài bánh xe / đầu tay gập / đầu cờ). Chiều cao mọi tư thế ≤~650 mm (biên ~200 mm dưới giới hạn 850 mm).
- Bảng R01 phải đo ở mọi tư thế: thu gọn (≤295 mm) / tay vươn cắm cờ (484,5 mm, biên 15,5 mm) / tay vươn đặt bóng R3 (~470 mm, biên ~30 mm — xem §2.6) / cao mọi tư thế (≤~650 mm). Mỗi tư thế ghi số đo + biên + datum đo (CG-8).

### 2.4. Góc băng chốt 35° — KHÔNG phải "35–40°" (S-P1-12; R-A-03)

- Băng dài ~420 mm, nâng 240 mm chỉ khớp ở **35°** (arcsin(240/420) = 34,8°; ở 40° nâng 270 mm, đỉnh Z=310 mm, lệch khay 30 mm).
- **Chốt góc làm việc 35° duy nhất** trên mô hình, bản vẽ và trong app. Xóa mọi chỗ còn ghi "35–40°".
- **Khoảng cách gờ ≤30 mm** (F-A2) + gờ cao ≥15 mm (R-A1) + tấm chặn cong khe ≤5 mm (C05) + không dừng băng khi có bóng trên băng (bóng lăn ngược hết 420 mm chỉ trong 0,39 s ở 35° nếu băng dừng — G-P1-06).
- **Liên động dừng băng khi khay đầy:** khay chỉ chứa 2–3 bóng — băng phải DỪNG khi khay đầy, bằng kỷ luật lái + cữ cơ khí (đã hết cổng servo, không thêm cảm biến tự ý — §A.6). Studio thiết kế cữ cơ khí + ghi rõ quy tắc lái trong app; thử với khay đầy (K-A2 mở rộng, §4).

### 2.5. Kẹp S3: mở ≥40 mm hoặc lót cao su μ ≥0,55 (F-A1; R-A-02)

- Kẹp mở ~35 mm < bóng Ø40: hai ngón chỉ chạm bóng ở cao 9,7 mm trên tâm bóng (góc 29°) → cần μ ngón–bóng ≥0,55. **Siết mạnh hơn không cứu được** (lực pháp tuyến và ma sát đều tỉ lệ với lực siết).
- **Cách sửa (chọn 1, ghi rõ phương án đã chọn):** (a) mở kẹp **≥40 mm** (tiếp xúc tại/dưới xích đạo → tự khóa hình học); hoặc (b) lót cao su ngón kẹp để μ **≥0,55** (phải đo μ thật — M-μ3, §4).
- Kẹp phải khép được tới **Ø10** để giữ cột cờ (F-A4: giữ cột cờ 50–80 g cần μ·N ≥ 0,78 N — với N≈12 N (SG90) chỉ cần μ ≥ 0,065, dễ — miễn là kẹp khép đủ tới Ø10).
- Kiểm chứng: K-A5 — kẹp bóng, di chuyển tay theo quỹ đạo thật 20 lần, 0 lần tuột (§4).

### 2.6. Thả bóng "đặt", không "thả rơi" + tọa độ R3 đầy đủ (G-P2-03; S-P1-09; R-A-05)

- **Cao độ thả tối đa: ≤13,8 mm trên đáy rãnh R1 / ≤20,8 mm trên đáy rãnh R2/R3** (tính với hệ số nảy e=0,85 — ghi rõ đây là giả định minh họa chưa đo; cao độ thả chốt sau phép thử T7, §4). Gờ rãnh thật thấp: R1 chỉ cao 10 mm trên đáy, R2/R3 15 mm; bóng Ø40 nằm lồi khỏi mép 25–30 mm nên chỉ cần nảy lệch ngang là rơi khỏi rãnh.
- **Quy trình đúng: hạ kẹp tới sát đáy rãnh rồi mới mở** (đặt, không thả rơi). Thử thả 10 bóng/rãnh, ≥9/10 nằm lại trong rãnh.
- **Tọa độ đặt R3 phải ghi đầy đủ:** brief chỉ ghi tổng dài ~470 mm (biên 30 mm) mà không cho Y/Z tâm bóng R3 so với robot; ngón kẹp cũng không ghi độ dài → không tính lại được tầm với đặt R3. Studio bổ sung vào bảng R01 + bảng tầm với: **Y/Z tâm bóng R3 (đáy rãnh R3 = 110 mm, tâm bóng = 130 mm — số CAD TiFa §4.2) so với mặt trước robot + chiều dài ngón kẹp E03**, rồi tính lại tổng dài đặt R3 và biên. Nếu tính lại vượt 500 mm thì báo lại đội ý tưởng, không tự rút ngắn tay.
- **Cao độ đặt bóng đúng theo đáy rãnh CAD (không lấy cao gờ làm đáy):** R1 tâm bóng **25 mm** (đáy 5 + 20), R2 tâm bóng **100 mm** (đáy 80 + 20), R3 tâm bóng **130 mm** (đáy 110 + 20). Brief cũ dùng 35/115/150 mm là SAI (lấy cao gờ 15/95/130 làm đáy — §4.2). Studio sửa mọi cao độ đặt bóng theo đáy rãnh; tránh thả nhầm lên tầng trang trí (đáy 40, gờ 50 — V4 = 0đ, bóng cam ở đó vẫn −3đ).
- **Quỹ đạo khuỷu tay:** khay Z~280, vai Z~300 — khuỷu tay khi gắp bóng ở khay có thể quét qua khung băng/khay (A-H5). Studio quét va chạm quỹ đạo khuỷu trên mô hình 3D ở mọi góc làm việc và ghi kết quả (0 va chạm); điểm lấy cờ (cờ dọc thân, đầu Z~450) và quỹ đạo tay khi mang cờ phải mô tả rõ, không để trống.

### 2.7. Tay + khối lượng từng đoạn tay phải cân thật (G-P0-04)

- Brief không ghi khối lượng từng đoạn tay, vị trí trọng tâm, hay có giảm tốc ở vai/khuỷu không → mô-men tay không tính được.
- **Ngưỡng tính được:** vai trực tiếp MG996R (giới hạn làm việc 40% stall = 3,76 kg·cm), CoG tay ở ~150 mm khi vươn ngang → **tay chỉ được nặng tối đa ~0,25 kg** (cả 2 đoạn + kẹp + bóng 2,7 g).
- **Lệnh 02 yêu cầu:** Studio ghi khối lượng từng đoạn tay (E01, E02, E03 riêng) + vị trí trọng tâm từng đoạn vào bảng khối lượng trong app và BOM; học sinh cân tay thật bằng cân điện tử nhà bếp (±1 g) và đối chiếu (T3, §4). **Nếu tay thật > ~0,25 kg thì vai phải thêm giảm tốc** (báo lại đội ý tưởng — không tự đổi servo, vì đã hết cổng và RE05 yêu cầu báo BTC khi đổi linh kiện điện tử).
- Số stall MG996R 9,4 kg·cm @6 V là số datasheet, chưa đo trên linh kiện thật (V-9) — ghi rõ là số datasheet, đo thật rồi mới chốt (CG-2).

### 2.8. Mọi kích thước phụ thuộc V-29 để dạng tham số / chờ đo, không chốt số

- Các kích thước sau đây **phụ thuộc V-29 (lỗ cờ núi thật chưa đo)** và phải để dạng tham số trong mô hình, chờ đo thật rồi mới điền số cắt: vị trí vai s (55–60,8 mm là khoảng tính từ CAD 204,5 mm — nếu V-29 đo khác thì tính lại), tư thế cờ 484,5 mm, điểm kẹp trên cột cờ F01, chiều dài tay E01/E02 (nếu V-29 > 237 mm thì tính lại toàn bộ).
- Các kích thước phụ thuộc phép đo khác cũng để tham số: kích thước mạch ThingBot (V-1), kích thước TT (V-3), kích thước servo (V-9), μ EVA–bánh xe (M-μ1), μ ngón kẹp–bóng (M-μ3), khối lượng tay thật (M-m). Danh sách đầy đủ ở §4.

---

## §3 — YÊU CẦU HỒ SƠ CHẾ TẠO ĐỂ HỌC SINH LÀM ĐƯỢC (CG-3..CG-6)

### 3.1. Bản vẽ cắt laser từng tấm (DXF/SVG)

- Đủ file cho mọi mảnh phẳng: A01, A02, A03, C04, C05, D01, D02 (tấm chặn), D03 (tấm gạt), E01, E02 (nếu làm bằng tấm phẳng), E04 (đế vai).
- Mỗi file ghi: mã mảnh (khớp §1), vật liệu + độ dày, kích thước dài × rộng, **tọa độ từng lỗ bắt ốc M3** (gốc tọa độ ghi rõ trên bản vẽ), dung sai cắt **±0,5 mm**, ghi chú lắp ráp (mảnh này lắp với mảnh nào, bằng ốc nào, mặt nào hướng ra ngoài).
- Mảnh CHƯA ĐO trong §1 thì bản vẽ để kích thước tham số (ghi rõ "chờ đo — chưa cắt"), không xuất bản vẽ chốt với số bịa.

### 3.2. Danh sách STL từng chi tiết PETG

- Đủ file STL cho mọi chi tiết PETG: A04 (giằng góc, nếu in 3D), B01 (lõi con lăn), C03 (puli), D02 (gá TCS3200), E03 (ngón kẹp), E04 (gá servo), G01 (gá mạch), G02 (khay pin), H01 (gá TT).
- Danh sách STL ghi: tên + mã mảnh + số lượng + kích thước + vị trí lắp. Chi tiết nào in không được (quá khổ in, không có mặt đáy ổn định) thì đổi phương án và ghi rõ lý do (CG-4).

### 3.3. BOM giá thật từng món

- BOM (CSV/JSON + bảng trong app): từng mảnh/vật tư + số lượng + kích thước + vật liệu + ốc M3 và phụ kiện + **đơn giá thật + tổng tiền** (CG-5).
- Giá linh kiện mua sẵn (mạch ThingBot, động cơ TT, servo MG996R/SG90, TCS3200, pin 18650) lấy theo giá bán công khai; vật liệu tấm (Formex 10 mm, mica 5 mm, PETG) lấy theo giá nhà cung cấp địa phương; ốc M3 + đai ốc + vòng đệm liệt kê riêng từng loại, đủ số lượng theo trình tự lắp §3.4.
- Món chưa có giá ghi **"chưa có giá"** — không chốt tổng tuyệt đối khi còn món chưa có giá. Mọi mảnh trên mô hình đều có mặt trong BOM và ngược lại (đối chiếu 23 mã §1).

### 3.4. Trình tự lắp ráp từng bước

- Trình tự lắp theo thứ tự: (1) khung thân A01 → A04 → A02; (2) truyền động H01 (TT + bánh xe) → G02 (pin) → G01 (mạch); (3) cơ cấu hút/truyền B02 → B01 → C03 → C01 → C02 → C04 → C05; (4) khay + cửa D01 → D02 → D03; (5) tay E04 → E01 → E02 → E03; (6) cờ F01 (nạp sẵn lên tay/thân, vị trí ghi rõ).
- Mỗi bước ghi: mã mảnh + số lượng ốc M3 (loại/dài) + dụng cụ (tua vít, kìm, thước) + thứ tự trước/sau + lưu ý kẹt (khe lắp, hành trình xoay, khuỷu tay chạm khung băng/khay — P1-08 Lệnh 01).
- Lỗ bắt trên các mảnh lắp với nhau phải khớp tọa độ (soi trên bản vẽ trước khi cắt — CG-6). Không có bước nào "lắp không được".

### 3.5. Bảng R01 mọi tư thế (đo từ mặt trước nhất thật)

- Bảng R01 (§7.1 mục 5): đo ở mọi tư thế — thu gọn / cắm cờ / đặt bóng R3 / đặt bóng R1-R2 / cao mọi tư thế — ghi số đo + biên an toàn từng tư thế, **đo từ mặt trước nhất thật** (mép ngoài bánh xe, đầu tay duỗi hết, đầu cờ) + dung sai worst-case (laser ±0,5 mm, lắp ±1 mm, sân R07 ±25 mm ghi riêng dòng rủi ro).
- Số R01 trong bảng phải khớp số đo trực tiếp trên mô hình 3D (hội đồng vòng 2 đo lại trên preview).

### 3.6. Bảng cổng 4 TT + 5 servo

- Bảng cổng (§A.4, §7.1 mục 6): đúng 4 TT + 5 servo, dùng hết, không thừa — M1/M2 TT chạy, M3 TT con lăn, M4 TT băng tải; S1/S2 MG996R vai/khuỷu, S3 SG90 kẹp, S4 cửa phân luồng, S5 cửa đọc. Không tự thêm cổng, cảm biến hay công tắc (RE05; §7.2).
- Kèm bảng khối lượng từng đoạn tay (§2.7) và bảng tọa độ pin/mạch (G01/G02) trong cùng file giao.

---

## §4 — PHÉP ĐO / PHÉP THỬ PHẢI LÀM TRƯỚC KHI CẮT (CG-2, CG-7)

Studio không đo được bóng/núi/linh kiện thật thì ghi rõ "chưa xác định được" trong file giao và để kích thước tham số — không ghi số ước thay số đo. Đội ý tưởng / học sinh đo theo bảng dưới đây, điền số thật vào bản vẽ rồi mới cắt.

| Mã | Phép đo / thử | Cách làm + dụng cụ | Tiêu chí đạt (bằng số) | Chặn mảnh nào |
|---|---|---|---|---|
| V-29 | Lỗ cờ núi thật | Thước/kẹp + thước dây trên núi thi đấu thật, đo cả 4 núi: khoảng cách lỗ Ø45 tới chân núi (4 hướng), Ø lỗ, sâu lỗ, Z miệng lỗ, độ phẳng | Lỗ 195–214 mm vuông góc (danh nghĩa 204,5 mm) hoặc ghi số thật để tính lại tay; sâu ≥30 mm; Ø45 | E01, E02, F01, s vai, tư thế cờ 484,5 mm |
| V-1 | Kích thước mạch ThingBot thật | Thước/kẹp đo mạch thật | Có số đo thật ±0,5 mm; gá rãnh ±15 mm khớp mạch | G01 |
| V-3 | Kích thước TT thật | Thước/kẹp đo TT thật (dài × rộng × cao, Ø trục) | Có số đo thật; gá H01 cắt theo số này | H01, C03 |
| V-9 | Stall + kích thước servo thật | Servo kéo quả cân qua ròng rọc ở 6 V, ghi lực stall; thước/kẹp đo kích thước SG90/MG996R | Stall MG996R ≥9,4 kg·cm (ghi số thật; nếu <9,4 thì báo lại — tay A có thể phải thêm giảm tốc) | E03, E04, D02, D03 |
| M-m | Cân tay + robot thật | Cân điện tử nhà bếp (±1 g): cân từng đoạn tay E01/E02/E03 + robot + vị trí pin/mạch | Tay ≤~0,25 kg (vai trực tiếp MG996R); ghi CoG từng đoạn | E01, E02, E03, G01, G02 |
| M-μ1 | μ EVA–bánh xe | Kéo khối bánh xe trên thảm EVA thật bằng cân lò xo tới khi trượt; μ = lực kéo / trọng lượng; lặp 5 lần | μ_s ≥0,30 (vượt ngưỡng quay gấp 0,23 với biên ~30%); 0,23–0,30: hạn chế quay gấp tốc độ tối đa; <0,23: đổi bánh mềm hơn hoặc giảm tốc độ quay | H01 |
| M-μ3 | μ ngón kẹp–bóng | Mặt phẳng nghiêng với ngón kẹp thật + bóng Ø40 | μ ≥0,55 nếu chọn phương án lót cao su (E03); nếu mở kẹp ≥40 mm thì không cần μ này | E03 |
| K-A2 | Băng nghiêng với bóng thật | Chạy thử băng nghiêng 35° + con lăn với bóng thi đấu thật, 20 bóng liên tục, thử cả dừng băng giữa chừng + khay đầy | 0 kẹt, 0 lăn ngược trong 20 bóng | B01, C01, C02, C05, D01 |
| K-A3 | Đọc màu tại cửa dừng | TCS3200 đọc bóng cam/xanh đã dừng tại cửa đọc, mỗi màu 20 lần, ánh sáng sân | ≥19/20 đúng mỗi màu; xác định thời gian dừng tối thiểu (~0,5 s) | D02 |
| K-A4 | Mô-men tay ở tư thế vươn xa | Tính + thử tải: tay cầm bóng ở tư thế đặt R3 (vai ~80°, khuỷu duỗi), giữ 5 s | MG996R giữ được bóng + tay không sụt góc trong 5 s | E01, E02, E04 |
| K-A5 | Kẹp giữ bóng | Kẹp bóng, xe chạy 2 m + phanh + quay 180°, di chuyển tay theo quỹ đạo thật 20 lần | 0 lần tuột / 20 lần | E03 |
| T7 | Thả bóng vào rãnh mockup | Mockup rãnh bằng vật liệu núi thật (đáy 5/80/110, gờ 10/15 mm), thả bóng từ 15/30/50/100 mm, 10 lần/cao độ | Chốt cao độ thả tối đa (mục tiêu ≤13,8 mm R1 / ≤20,8 mm R2/R3); ≥9/10 bóng nằm lại trong rãnh | E03, §2.6 |
| T2 | Cắm cờ 5/5 trên núi thật | Tay thật (hoặc tay cầm tay mô phỏng đúng tầm với), robot áp mặt trước tì sát chân núi, căn vuông góc; cắm 5 lần; đo tổng dài R01 lúc cắm tới mặt trước nhất thật | 5/5 cờ vào lỗ, đứng vững nghiêng ≤45°, R01 ≤500 mm | E01, E02, F01 |
| K-A6 | R01 3 tư thế trên mô hình thật | Đo bao hình bằng thước khi tay ở thu gọn / cắm cờ / đặt R3 | Cả 3 tư thế ≤500 mm một chiều, ≤850 mm cao; biên ≥20 mm (riêng tư thế cất: tay gập + cờ ≤295 mm) | Toàn robot (§3.5) |

---

## §5 — CÁC LỖI P1/P2 CÒN LẠI TỪ VÒNG 1 (áp dụng cùng đợt, theo Lệnh 01)

- **P1-01..P1-09 (Lệnh 01 §PHẦN 2):** giữ nguyên toàn bộ — phân rã/lắp lại bằng thao tác thật (0% → 50% → 100%); bấm từng mảnh ra đủ mã/vật liệu/độ dày/kích thước (nay là 23 mã §1, không mảnh nào "chưa rõ vật liệu" trừ mảnh CHƯA ĐO ghi rõ lý do); tỉ lệ 1 unit = 1 mm (3 số đo đối chiếu: khung 280 mm, bóng Ø40 mm, Formex 10 mm); quét xuyên nhau = 0 cặp (lắp ráp + 25/50/75% phân rã — bài học v2: 43 cặp chỉ lộ ở vị trí trung gian); timeline 180 s + điểm robot 110đ (§A.5: setup 10 s + cắm cờ ~20 s + 4 lượt × ~30 s + ~30 s dự phòng); code push lên repo; cờ có truyền động thật (tay S1/S2 đưa cờ tới lỗ, không ray cờ không động cơ); kiểm chứng §A.7 (K-A2/K-A4/K-A5/K-A6 — nay cụ thể hóa ở §4); soi kẹt cụm servo / khe lắp / hành trình xoay; kẹp + góc băng (nay chốt ở §2.4–§2.5).
- **P2-01..P2-04 (Lệnh 01 §PHẦN 3):** giữ nguyên — khung nhìn ban đầu thấy đủ robot; build Vite sạch (không lỗi websocket/`__dirname`); bóng Ø40 không hư, robot không leo lên núi (P12 — Mẫu A không leo).

---

## DANH MỤC GIAO LẠI — CHECKLIST 10 MỤC (kiểm tra trước khi báo xong)

- [ ] **1. Mô hình đúng Mẫu A:** preview chạy được (≤10 s), thấy đủ con lăn + băng nghiêng 35° + khay chờ + cửa đọc/phân luồng + tay 2 bậc; không còn bất kỳ chi tiết/tư thế súng nào.
- [ ] **2. Bảng 23 mảnh (§1):** bấm từng mảnh ra đủ mã + hình dạng + vật liệu/độ dày + kích thước; 12 mảnh CHỐT có đủ số, 11 mảnh CHƯA ĐO ghi rõ "chưa đo — phải đo thật" + phép đo tương ứng (§4), không mảnh nào chốt số bịa.
- [ ] **3. Bản vẽ laser DXF/SVG:** đủ mọi mảnh phẳng + tọa độ lỗ M3 + dung sai ±0,5 mm + ghi chú lắp ráp (§3.1).
- [ ] **4. File STL + danh sách PETG:** đủ mọi chi tiết PETG + tên/số lượng/kích thước/vị trí lắp (§3.2).
- [ ] **5. BOM giá thật:** đủ 23 mã + ốc M3 + phụ kiện, đơn giá thật từng món, tổng tiền cộng đúng; món chưa có giá ghi "chưa có giá" (§3.3).
- [ ] **6. Trình tự lắp ráp:** đủ bước theo §3.4 (mảnh + ốc M3 + dụng cụ + thứ tự), lỗ bắt khớp nhau, không bước "lắp không được".
- [ ] **7. Bảng R01 mọi tư thế + bảng cổng:** R01 thu gọn ≤295 mm / cắm cờ 484,5 mm biên 15,5 mm / đặt R3 ~470 mm (tính lại theo tọa độ R3 đầy đủ) / cao ≤~650 mm, đo từ datum xấu nhất; bảng cổng đúng 4 TT + 5 servo (§3.5–§3.6).
- [ ] **8. Bảng khối lượng tay + tọa độ pin/mạch:** khối lượng từng đoạn tay E01/E02/E03 + trọng tâm, tay ≤~0,25 kg; tọa độ pin G02 + mạch G01 ghi trên bản vẽ.
- [ ] **9. Mô phỏng tương tác + video:** chạy đủ chuỗi hút → truyền → phân loại → tay vào khu → cắm cờ trong 180 s, bóng di chuyển thật không kẹt, có đồng hồ 180 s; video quay màn hình là bản ghi bổ sung.
- [ ] **10. Code + toàn bộ file giao đã commit + push lên repo `fanroc-botclb`** (bản vẽ, STL, BOM, bảng R01, bảng cổng, video) — hội đồng vòng 2 đọc code từ repo.

**Tiêu chí nghiệm thu từng mảnh (áp dụng cho cả 23 mảnh §1):** kích thước đo lại trên mô hình 3D / bản vẽ / chi tiết thật khớp brief §A hoặc số CAD TiFa với dung sai **±0,5 mm** (laser) / **±1 mm** (lắp ráp); mảnh CHỐT mà đo lệch quá dung sai thì sửa lại mô hình, không sửa brief; mảnh CHƯA ĐO chỉ nghiệm thu sau khi đã đo thật và điền số vào bản vẽ.

---

## LỆNH NGẮN — ÔNG CHỦ DÁN VÀO PHIÊN STUDIO BOT 1

> **LƯU Ý CHO ÔNG CHỦ:** workspace của Studio hiện KHÔNG có thư mục `docs/` — phải **đính kèm 3 file** vào phiên Studio thì studio mới đọc được: file lệnh này (`docs/lenh-cai-tien-02.md`) + `docs/concepts_3_mau.md` + `docs/HUONG_DAN_GG_STUDIO.md`. Chỉ đẩy lên git là không đủ.
> **Thứ tự:** studio áp dụng **Lệnh 01 TRƯỚC, rồi mới Lệnh 02**. Nếu Lệnh 01 chưa áp dụng thì làm Lệnh 01 trước, chưa làm Lệnh 02.

```
Đọc file lệnh cải tiến tôi đính kèm (docs/lenh-cai-tien-02.md) và 2 file brief
đính kèm (docs/concepts_3_mau.md §A + §7, docs/HUONG_DAN_GG_STUDIO.md) rồi
làm theo từng mục — Lệnh 02 làm SAU Lệnh 01 (nếu Lệnh 01 chưa áp dụng thì
làm Lệnh 01 trước). Trọng tâm Lệnh 02: TĂNG ĐỘ CHÍNH XÁC TỪNG MẢNH cho
Bot 1 "ThingBot 01" (Mẫu A, băng nghiêng + tay 2 bậc, KHÔNG súng, không leo).
Siết đủ 23 mảnh trong bảng §1 (mã + hình dạng + vật liệu/độ dày + kích thước
đầy đủ, 12 mảnh chốt + 11 mảnh "chưa đo — phải đo thật" để tham số, không bịa
số): vai s = 55–60,8 mm từ mặt trước, tư thế cắm cờ 484,5 mm (biên R01
15,5 mm), cất ≤295 mm, góc băng chốt 35°, khoảng cách gờ ≤30 mm, kẹp mở
≥40 mm hoặc lót cao su μ ≥0,55, thả bóng "đặt" không "thả rơi" (≤13,8 mm
R1 / ≤20,8 mm R2/R3), tọa độ đặt R3 đầy đủ (tâm bóng R1/R2/R3 = 25/100/
130 mm theo đáy rãnh CAD), tay ≤~0,25 kg (cân thật từng đoạn). Giao đủ hồ
sơ chế tạo (bản vẽ laser DXF/SVG + tọa độ lỗ M3, file STL, BOM giá thật,
trình tự lắp từng bước, bảng R01 mọi tư thế, bảng cổng 4 TT + 5 servo) và
mô phỏng tương tác chạy đủ chuỗi trong 180 s. Sửa xong commit + push lên
repo fanroc-botclb. Nếu tên bot (app / repo / tài khoản / mẫu A) không khớp
với phiên đang mở thì DỪNG LẠI và hỏi ông chủ trước.
```
