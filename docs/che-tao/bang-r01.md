# BẢNG KIỂM R01 MỌI TƯ THẾ — BOT 2 / MẪU B

- **Bot:** Bot 2 "ThingBot 02" — repo `ltliem89/fanroc-bot2` — tài khoản Studio: `clbkhkthimlam@gmail.com` — Mẫu B.
- **Ngày lập:** 02/12/2026. **Người lập:** Agent Hồ sơ chế tạo (Đội Bot 2).
- **Nguồn:** luật V4 (R01); `concepts_3_mau.md` §0 + §B.3 + §7.2; `docs/lenh-cai-tien-02.md` §2.2/§2.3/§4.5; `tham-dinh-moi-truong-bot2-mau-b.md` (G-P0-02, S-P0-05, S-P1-01, S-P1-05, S-P1-06, S-P2-06); số sân thật CAD TiFa (`gia-lap-kiem-dinh-simulator.md` §4).
- **Luật R01:** cất 300×300×850 mm; trong trận mở rộng tối đa **500 mm MỘT chiều**, chiều còn lại ≤300 mm, cao ≤850 mm.
- **Quy ước đo:** đo từ **mặt trước nhất thật** (datum xấu nhất: mép ngoài bánh xe, đầu tay duỗi hết, mép cốc nhả) + dung sai worst-case: cắt laser ±0,5 mm, lắp ráp ±1 mm, sân R07 **±25 mm**. Biên nào <5 mm worst-case thì không chốt.

## 1. Số liệu sân thật dùng làm chuẩn (CAD TiFa — chờ đo núi thật V-29)

| Hạng mục | Luật V4 ghi | CAD TiFa đo được | Dùng số nào |
|---|---|---|---|
| Đáy rãnh R1/R2/R3 | (cao gờ 15/95/130 trong brief cũ — **sai**) | Đáy **5/80/110 mm**; tâm bóng 25/100/130 mm; gờ R1 cao 10 mm, R2/R3 cao 15 mm | CAD (đáy 5/80/110) |
| Lỗ cờ | Ø45, sâu 45 mm | Cách mép chân **195–214 mm** (danh nghĩa 204,5 mm) khi tiếp cận vuông góc; tới ~262 mm khi tiếp cận lệch; sâu **30 mm** | Luật là chuẩn khi mâu thuẫn (sâu 45 mm); khoảng cách chờ V-29 |
| Xà leo | Cao 650 mm; thanh 1300 mm | Cao **657,4 mm**; thanh 1400 mm (CAD) | Luật 650 mm cho timeline; 657,4 mm cho tính móc (B17) |
| Đất / Nước | — | **451 / 887 mm** | CAD |
| Chân núi | ~400×400 mm | **414×409 mm** | CAD |

## 2. Bảng R01 mọi tư thế

| # | Tư thế | Kích thước đo (danh nghĩa) | Worst-case (datum xấu nhất + dung sai) | Giới hạn | Biên | Kết luận |
|---|---|---|---|---|---|---|
| 1 | **Thu gọn (lúc bắt đầu)** — tháp gập, tay thu, cờ trên giá (lá cờ nạp sẵn KHÔNG tính vào kích thước — FAQ Câu 40) | 280 × 280 × 450 mm | 281,5 × 281,5 × 451,5 mm (laser ±0,5 + lắp ±1) | 300 × 300 × 850 | **18,5 / 18,5 / 398,5 mm** | **ĐẠT** |
| 2 | **Tay vươn cắm cờ** — tháp ở tâm thân, tay ~350 mm, tâm cốc ở 187–190 mm ngoài mặt trước (xem §3) | Dài 498,5 mm (đo trong code từ mặt trước nhất thật), cao ~450 mm | Dài 520 mm (tay duỗi hết, mép cốc + dung sai) | 500 (một chiều) | **0–1,5 mm** (danh nghĩa 1,5 mm) | **ĐẠT CÓ ĐIỀU KIỆN, biên gần như 0** — chỉ đúng khi tiếp cận vuông góc với mép chân núi (xem §3). Số cũ 467–470 mm / biên 28–33 mm là **sai datum** (Lệnh 02 §4.5) — đã sửa theo kiểm chứng độc lập + đo trong code (02/12/2026) |
| 3 | **Trường hợp xấu — tháp ở tâm thân, tay 350 mm duỗi hết, không lùi tháp** | Dài 520 mm | ~522 mm | 500 | **ÂM 20 mm** | **FAIL R01** — điều kiện bắt buộc: tháp lùi ≥150 mm khỏi mép trước HOẶC tay hiệu dụng ≤340 mm (§B.3). **Lưu ý G-P0-02:** phương án "lùi tháp ≥150 mm" tính từ tâm thân cần 354,5 mm > tay 350 mm — Studio KHÔNG áp dụng máy móc, phải tính lại từ vị trí trục tháp thật + tay thật |
| 4 | **Tay vươn đặt bóng xa nhất (R2)** — tay 350 mm, góc 0–85° | Ghi số đo thật trên mô hình (chưa có — mô hình vòng 1 CHƯA ĐẠT) | Chưa tính được | 500 (một chiều) | Chưa tính được | **CHƯA ĐO ĐƯỢC** — đo sau khi Studio giao mô hình vòng 2; không vươn thêm, không thêm phụ kiện đầu tay |
| 5 | **Tháp xoay góc θ = 23,6°–66,4° (tay chưa dựng/thu)** | θ=30° → **315×443 mm**; θ=45° → **387×387 mm** | Như danh nghĩa (đã vượt) | 300 chiều còn lại | **VI PHẠM** (cả 2 chiều >300 mm) | **FAIL R01 nếu xoay ở góc này** (S-P0-05). **Cách tránh duy nhất:** chỉ xoay khi tay dựng ≥66,4° hoặc tay đã thu. Xung đột: cốc nhả hở đựng bóng có thể làm rơi bóng khi dựng tay đứng — Studio phải giải quyết bằng thiết kế (cốc giữ thăng bằng/gimbal hoặc nắp giữ bóng), không ghi "lái cẩn thận" thay cho thiết kế |
| 6 | **Tháp xoay khi tay đã dựng ≥66,4° hoặc tay đã thu** | Bao hình trong 300 mm chiều còn lại (tính lại theo vị trí trục thật) | Chưa tính được (chờ mô hình vòng 2) | 300 chiều còn lại / 500 một chiều | Chưa tính được | **CHƯA ĐO ĐƯỢC** — mọi tư thế xoay đều phải đo bao hình, không chỉ đo tư thế thu gọn và vươn thẳng |
| 7 | **Đang leo — treo dưới thanh 657,4 mm** | Thân cao ~620 mm; đỉnh móc ~697 mm (móc qua ống Ø20 + họng ~30 mm) | ~699 mm | 850 cao | **~150 mm** (thân: ~230 mm) | **ĐẠT (về chiều cao)** — nhưng leo **chưa chứng minh được** (xem §5): móc/tời chưa có thiết kế, T4 chưa làm |
| 8 | **Móc đang giơ khi robot còn trên sàn** (trước khi treo) | Móc tới ~667 mm (đỉnh robot 450 + móc vươn ≥207,4 mm + phần qua ống) | ~669 mm | 850 cao | ~181 mm | **ĐẠT (về chiều cao)** — nhưng cơ cấu đưa móc lên thanh chưa mô tả (S-P0-07): lò xo bị cấm (RC04), servo hết cổng trừ S5 dự phòng, tay đòn cơ khí chưa vẽ |
| 9 | **Cắm cờ khi sân lệch R07 ±25 mm** | Lỗ cách mặt trước 204,5 mm danh nghĩa → có thể tới ~230–262 mm khi tiếp cận lệch | Vượt tầm với | 500 / tầm với tay | **ÂM** (thiếu tới ~60 mm) | **FAIL trong trường hợp xấu** (S-P1-01, G-P1-03): biên cắm cờ chỉ 10–20 mm < dung sai sân 25 mm. **Quy tắc lái bắt buộc:** phải căn mặt trước vuông góc với mép chân núi trước khi cắm cờ/đặt bóng; nếu tiếp cận lệch theo trục sân thì lỗ có thể cách mặt trước tới ~230–262 mm, vượt tầm với của cả 3 mẫu |

## 3. Cắm cờ — datum cốc nhả (S-P1-05, G-P0-02) — ĐỌC KỸ TRƯỚC KHI VẼ TAY CỜ

- **Tầm với thiếu 4,5 mm ngay trường hợp tốt nhất:** lỗ cách mép chân 204,5 mm (danh nghĩa); tay vươn khỏi mép thân tối đa 200 mm → thiếu 4,5 mm. Tháp ở tâm thân + tay 350 mm → đầu tay vươn 210 mm ngoài mặt trước, thừa 5,5 mm — nhưng với điều kiện "tháp lùi ≥150 mm" thì đầu tay chỉ 200 mm, thiếu 4,5 mm so với tâm lỗ; vẫn trong sai số lỗ Ø45/cột Ø10 (17,5 mm) nên vẫn đạt, còn 13 mm — **chỉ đúng với tiếp cận vuông góc**.
- **Datum cốc nhả — cửa sổ khả thi rộng chỉ 3 mm:** nếu "vươn 200/210 mm" là **tâm cốc** → mặt trước nhất = 520 mm (vượt 20) / 510 mm (vượt 10) — **FAIL R01**. Nếu là **mép cốc** → 490/480 mm (đạt) nhưng tâm cốc chỉ ở 180/170 mm ngoài mặt trước, cách tâm lỗ 24,5/34,5 mm > sai số cho phép 17,5 mm → **cờ trượt lỗ**. Cửa sổ khả thi duy nhất: **tâm cốc ở 187–190 mm ngoài mặt trước**. Studio vẽ theo **tâm cốc 187–190 mm**, ghi rõ datum là tâm cốc (không phải mép cốc), đo R01 từ mặt trước nhất thật (mép cốc + dung sai).
- **Cao độ trục tháp ≤221,8 mm** mới tới được miệng lỗ (Z=160) với tay 350 mm. Cao độ trục chưa ghi trong brief — Studio chốt cao độ trục tháp trong mô hình, ghi rõ số, kiểm tra tay không chạm ống vít (ống Z 0–300) ở mọi góc làm việc.
- **V-29 là phép đo chặn:** vị trí lỗ cờ trên núi thật chưa đo. Nếu lỗ >237 mm thì tay cờ cả 3 mẫu phải tính lại. Mọi kích thước tay cờ để dạng tham số cho tới khi có V-29.

## 4. Thả bóng vào rãnh — cao độ thả (G-P2-03)

Đáy rãnh R1/R2/R3 = 5/80/110 mm; gờ R1 cao 10 mm, R2/R3 cao 15 mm; bóng Ø40 nằm lồi khỏi mép 25–30 mm. Tốc độ chạm khi rơi tự do: h=10 mm → 0,44 m/s; 30 mm → 0,77 m/s; 100 mm → 1,40 m/s. Bóng lăn với v ≥0,44 m/s vượt được gờ R1 (R2/R3: 0,54 m/s). Cao độ thả tối đa để đỉnh nảy vẫn dưới gờ: **13,8 mm (R1) và 20,8 mm (R2/R3)**. **Quy trình đúng: hạ cốc tới sát đáy rãnh rồi mới mở — ĐẶT, không thả rơi (≤30 mm trên đáy rãnh).** Thử thả 10 bóng/rãnh, ≥9/10 nằm lại (K-B5). Tránh tầng trang trí (đáy 40, gờ 50) giữa R1 và R2 — bóng xanh ở đó 0đ, bóng cam vẫn −3đ. Rãnh đã có nhiều bóng (R1 ~20–25 bóng): đặt bóng chậm, đặt vào khoảng trống, không thả từ cao (F-COM-4).

## 5. Leo — 2 nhánh (ông chủ quyết, hồ sơ không tự chốt)

**Nhánh A — GIỮ LEO (mục tiêu 242đ, hệ số ×1,10):** chỉ giữ khi **T4 ĐẠT**: treo robot (hoặc bao cát ~3 kg) lên thanh xà thật bằng tời + vít vô tận sẽ dùng; **ngắt điện 30 s không tụt + leo 650 mm ≤20 s (chưa kể di chuyển)**. Hiện trạng chặn giữ leo: (1) cửa sổ lực–tốc độ **không có nghiệm** — robot ~3 kg → 29,43 N; trống r=10 mm cần 3,00 kg·cm; với TT (stall datasheet 0,8 kg·cm) + vít vô tận (η giả định 0,5): tỉ số cần ≥18,8:1, nhưng leo 650 mm trong 20 s chỉ cho phép ≤6,4:1; ở 7,35:1 (chạy ở stall) leo mất 22,8 s chưa kể móc + di chuyển (G-P0-01); (2) "tự khóa" chưa chứng minh — không có thông số ren nào (F-B0); (3) móc phải vươn ≥207,4 mm, cơ cấu đưa móc lên thanh chưa mô tả (S-P0-07); (4) v3 cần ~76 s cho pha leo, timeline B chỉ cho 20 s và chưa tính thời gian chạy từ khu bóng tới thanh thang. Studio phải tính lại cửa sổ này với số đo thật (khối lượng robot thật ~3 kg, trống r=10 mm, TT stall thật V-3) và báo cáo — **nếu không có tỉ số nào thỏa cả hai thì báo lại đội ý tưởng, không tự sửa timeline**. Lưu ý: 2 robot leo cùng 1 xà gần như không cùng ở Khu Nước (S-P1-07: xà brief 1300 mm thiếu 7 mm; xà CAD 1400 mm vừa khít 0 mm khe hở) — một robot leo thì đủ (di chuyển Đất→Nước 436 mm). Leo bắt đầu ở Khu Đất, đi dọc xà sang Khu Nước (P13); không leo lên núi (P12).

**Nhánh B — HOÃN LEO (điểm trận 242đ → 220đ, hệ số ×1,00):** nếu T4 trượt (tụt hoặc >20 s) thì hoãn leo như Mẫu C — **đây là phương án đã có sẵn trong brief (§B.6 điều kiện 2), không phải thất bại**. Khi hoãn: bỏ móc (B17) + tời (B18) + cáp/ròng rọc (B19) khỏi mô hình và khỏi BOM; M4 không còn việc (hoặc giữ trống); thời gian 20 s leo dùng cho lượt bóng; điểm robot vẫn 100đ, điểm trận = ⌈220 × 1,00⌉ = **220đ**. **Quyết định giữ/hoãn do ông chủ chốt sau kết quả T4 — hồ sơ này không tự chốt.**

## 6. Cổng CG — tự đánh giá

| Cổng | Trạng thái | Ghi chú |
|---|---|---|
| CG-8 KIỂM ĐƯỢC | **CHƯA QUA** | Bảng R01 đủ 9 tư thế kể cả lúc leo, số đo + biên + datum xấu nhất + dung sai worst-case; nhưng 3 tư thế (đặt R2, tháp xoay khi tay dựng, trường hợp xấu chi tiết) **chưa đo được** vì mô hình vòng 1 CHƯA ĐẠT; tư thế xoay 23,6°–66,4° là **FAIL R01** nếu không tuân quy tắc xoay; cắm cờ FAIL trong trường hợp sân lệch R07. Bảng tự kiểm tra 24 mục (phụ lục luật V4) chưa lập — chờ Studio giao mô hình vòng 2 |
| CG-1 LUẬT | QUA | R01, P12 (không leo lên núi), P13 (leo Đất→Nước), RC04 (cấm lò xo), R07 (±25 mm) được viện dẫn đầy đủ |
| CG-2 SỐ ĐO THẬT | **CHƯA QUA** | V-29 chưa đo — chặn mọi số cắm cờ; khối lượng robot thật (~3 kg là số ước, chưa cân — M-m) |
