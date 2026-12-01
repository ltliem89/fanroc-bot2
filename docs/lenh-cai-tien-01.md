# LỆNH CẢI TIẾN 01 — BOT 2 (MẪU B) — VÒNG 1

- **Bot:** Bot 2 "ThingBot 02" — repo `ltliem89/fanroc-bot2` — tài khoản Studio: clbkhkthimlam@gmail.com
- **Mẫu:** Mẫu B — Vít tải đứng + tháp xoay (`concepts_3_mau.md` §B + §7)
- **Ngày lệnh:** 01/12/2026 (sau thẩm định vòng 1 ngày 01/12/2026)
- **Verdict vòng 1: CHƯA ĐẠT — 9 P0 / 8 P1 / 5 P2** (hợp nhất từ 51 phát hiện thô của 5 mặt độc lập)
- **Báo cáo vòng 1:** `danh-gia-bot1-bot2-vong1.md` (§4: bảng U2-B2-…)

## NGUYÊN NHÂN GỐC (sửa trước mọi thứ khác)

Workspace của Studio **không có 2 file brief** (`docs/concepts_3_mau.md`, `docs/HUONG_DAN_GG_STUDIO.md`) nên mô hình đang dùng thông số chuẩn Bảng D2 ThingBot + hiệu chỉnh trực tiếp — chưa đồng bộ §B + §7. **Ông chủ sẽ đính kèm 2 file brief + chính file lệnh này vào phiên Studio.** Studio không tự đọc được file trong repo (workspace thiếu thư mục `docs/`).

## BƯỚC 0 — NẠP BRIEF (bắt buộc, làm trước)

1. Đọc `docs/concepts_3_mau.md` §B (toàn bộ: nguyên lý, chuỗi cơ cấu, bao hình, cổng, điểm, rủi ro, kiểm chứng) và §7 (sản phẩm phải giao + ràng buộc chung).
2. Đọc `docs/HUONG_DAN_GG_STUDIO.md` toàn bộ (đặc biệt mục 2 sản phẩm phải giao, mục 3 ràng buộc, mục 4 bài học v1–v3, mục 5 hồ sơ giao kèm).
3. Xác nhận trong chat: đã đọc đủ 2 file + file lệnh này. Nếu có mâu thuẫn giữa các file, báo lại đội ý tưởng, KHÔNG tự sửa số liệu.

---

## PHẦN 1 — LỖI P0 (chặn: sửa hết mới qua vòng 2)

### P0-01 — Preview kẹt ở "App is loading" (U2-B2-P0-01)

- **Lỗi:** khung Preview chỉ hiển thị vòng xoay tải + "App is loading", chờ 60 s vẫn vậy; không có mô hình 3D hay giao diện app nào để thẩm định.
- **Cách sửa:** sửa build cho preview chạy được — cài lại **Three.js + GenAI SDK** (lịch sử ghi "Failed: installing Three.js and latest GenAI SDK"), xử lý lỗi "service temporarily unavailable / request timed out" nếu còn lặp lại. Preview phải hiện mô hình 3D trong **≤10 s** sau khi tải lại trang, không lỗi console chặn hiển thị.
- **Kiểm chứng xong khi:** mở link app là thấy mô hình 3D ngay; tải lại trang vẫn chạy ổn định.

### P0-02 — Sai nguồn số liệu, chưa đồng bộ §B + §7 (U2-B2-P0-02)

- **Lỗi:** mô hình dùng thông số chuẩn Bảng D2 ThingBot + hiệu chỉnh trực tiếp — vi phạm "một nguồn sự thật duy nhất" (§7.2). Toàn bộ bao hình §B.3, bảng cổng §B.4, timeline §B.5 đều chưa xác định được.
- **Cách sửa:** bỏ thông số Bảng D2; đồng bộ **toàn bộ** số theo §B + §7 (một nguồn sự thật duy nhất):
  - Thân 280×280×450; vít tải Ø50 trong ống Ø56, bước vít ~45 mm, cao ~300, nâng bóng sàn → Z~300; khay chờ 2 ngăn Z~300; tháp xoay ±180°, trục ở tâm thân, tay ~350 mm; tầm với ≤200 mm; móc leo + tời; cao khi leo ≤~620 mm.
  - R01 3 tư thế: thu gọn 280×280×450 (biên 20/20/400 mm); tay vươn cắm cờ 280+200 = 480 mm (biên 20 mm); trường hợp xấu (tháp ở tâm thân, tay ~350 mm) dài 490 mm, biên chỉ còn 10 mm — **lùi tháp ≥150 mm khỏi mép trước hoặc tay hiệu dụng ≤340 mm** để giữ biên trường hợp xấu ≥10 mm.
  - Cổng theo §B.4; timeline theo §B.5 (4 lượt + leo = 180 s; robot 100đ; điểm trận ⌈220×1,10⌉ = 242đ).
- **Kiểm chứng xong khi:** mọi số trong mô hình + bảng R01 + bảng cổng đều khớp đúng 1 bộ số §B + §7; không còn số nào lấy từ Bảng D2.

### P0-03 — Không có bản vẽ cắt laser (U2-B2-P0-03)

- **Lỗi:** không có bản vẽ nào cho mảnh phẳng Formex/mica.
- **Cách sửa:** xuất **file DXF/SVG cho mọi mảnh phẳng** (Formex 10 mm / mica 5 mm) theo §7.1 mục 3: mỗi tấm ghi mã mảnh, kích thước, **tọa độ từng lỗ bắt ốc M3** (gốc tọa độ ghi rõ trên bản vẽ), dung sai cắt **±0,5 mm**, ghi chú lắp ráp từng tấm (mảnh này lắp với mảnh nào, bằng ốc nào).
- **Kiểm chứng xong khi:** có file DXF/SVG trong repo, mở được, đủ số tấm để ráp thành robot (không thiếu tấm nào); tọa độ lỗ trên bản vẽ khớp với vị trí lỗ trên mô hình 3D.

### P0-04 — Không có file in 3D (U2-B2-P0-04)

- **Lỗi:** không có file STL hay danh sách chi tiết PETG.
- **Cách sửa:** xuất **file STL cho mọi chi tiết PETG in 3D** + danh sách chi tiết PETG (tên, mã, số lượng, kích thước, vị trí lắp) theo §7.1 mục 2 và HUONG_DAN §2.
- **Kiểm chứng xong khi:** có file STL trong repo, mở được; danh sách PETG khớp với các chi tiết PETG bấm được trên mô hình 3D.

### P0-05 — Không có BOM có giá thật (U2-B2-P0-05)

- **Lỗi:** "xuất BOM CSV/JSON" chỉ là mô tả trong panel, chưa thấy file hay nội dung nào.
- **Cách sửa:** làm **BOM có giá thật** (CSV/JSON + bảng trong app): từng mảnh/vật tư + số lượng + kích thước + vật liệu + ốc M3 và phụ kiện + **đơn giá thật + tổng tiền**. Không dùng giá ước đoán không nguồn. Giá linh kiện mua sẵn (mạch ThingBot, động cơ TT, servo) lấy theo giá bán công khai; vật liệu tấm lấy theo giá nhà cung cấp địa phương. BOM trong app phải mở được và khớp với số liệu bấm từng mảnh.
- **Kiểm chứng xong khi:** BOM mở được trong app và trong repo; tổng tiền cộng đúng; mọi mảnh trên mô hình đều có mặt trong BOM và ngược lại.

### P0-06 — Không có video mô phỏng cơ cấu chạy (U2-B2-P0-06)

- **Lỗi:** không chứng minh được vít tải không kẹt, bóng di chuyển liên tục, tháp xoay không lệch, leo thành công.
- **Cách sửa:** làm **mô phỏng tương tác chạy được trên preview** (bắt buộc) + video quay màn hình (bản ghi bổ sung) theo §7.1 mục 4: chạy đủ chuỗi hút → vít tải → phân loại → tay/tháp → vào khu → cắm cờ → leo, bóng di chuyển liên tục không kẹt, có **đồng hồ 180 s** hiển thị, có nút chạy/tạm dừng/chạy chậm. Video chỉ là bản ghi — mặt vận hành chấm bằng mô phỏng tương tác, không chấm bằng video.
- **Kiểm chứng xong khi:** chuyên viên mặt 4 chạy trực tiếp trên preview và xem bóng đi qua đủ 13 điểm kiểm tra tương tác (B-THU-01…05, B-THA-01…06, B-TIME-01/02 — xem báo cáo vòng 1 §7, file mat4-van-hanh.md).

### P0-07 — Không có bảng kiểm R01 + bảng cổng (U2-B2-P0-07)

- **Lỗi:** không có số đo bao hình + biên an toàn (kể cả đang leo); không có bảng phân bổ cổng.
- **Cách sửa:**
  - **Bảng kiểm R01** (§7.1 mục 5, HUONG_DAN §5): đo ở mọi tư thế — thu gọn 280×280×450; tay vươn cắm cờ 480 mm (biên 20 mm); trường hợp xấu 490 mm (biên 10 mm, kèm điều kiện tháp lùi ≥150 mm hoặc tay ≤340 mm); đang leo cao ~620 mm (biên 230 mm dưới 850 mm). Ghi số đo + biên từng tư thế, đo từ datum xấu nhất (kể dung sai chế tạo).
  - **Bảng cổng** (§7.1 mục 6, §B.4): đúng 4 TT + 5 servo đã phân bổ — M1/M2 chạy; M3 con lăn + vít tải chung đai; M4 tời leo vít vô tận tự khóa; S1 slew ±180°, S2 tay 0–85°, S3 cốc nhả, S4 nắp lật, **S5 dự phòng trống**.
- **Kiểm chứng xong khi:** 2 bảng có trong app và trong repo; số đo trong bảng khớp với số đo trực tiếp trên mô hình 3D.

### P0-08 — Thiếu giá giữ cờ + bước lấy cờ (U2-B2-P0-08)

- **Lỗi:** panel mô tả tay tháp cắm cờ ở lượt 4 nhưng không có giá giữ cờ trên thân hay bước lấy cờ trong lượt 1–3 (khi tay bận đặt bóng). Đây là lỗ hổng P0 đã biết từ §B.6, studio vẫn chưa có lời giải.
- **Cách sửa:** **thiết kế giá giữ cờ trên thân** (ghi rõ vị trí, kích thước, cách giữ cờ không rơi khi robot chạy/va chạm) + **bước lấy cờ vào timeline lượt 4** (trước khi cắm cờ, tay tháp lấy cờ từ giá như thế nào, mất bao nhiêu giây) — theo §B.6 điều kiện bổ sung 1 và §7.3 Mẫu B (studio đề xuất vị trí giá, đội ý tưởng duyệt trước khi chốt).
- **Kiểm chứng xong khi:** giá giữ cờ hiện trên mô hình 3D và trong bản vẽ; bước lấy cờ trình diễn được trong mô phỏng (từ lúc gắp cờ tới khi ấn cờ thẳng đứng vào lỗ Ø45, cờ đứng vững sau khi nhả).

### P0-09 — Cơ cấu leo chưa chứng minh được, thiếu thiết kế móc (U2-B2-P0-09)

- **Lỗi:** ngân sách leo 20 s chưa đo (bản v3 cần ~76 s); cơ cấu đưa móc lên thanh cao 650 mm chưa được mô tả; tời chưa đo mô-men làm việc / tự khóa. Panel ghi "càng giữ leo chống lật SG90" — brief không có càng giữ leo mà có móc thụ động gập sát thân + tời vít vô tận M4 tự khóa.
- **Cách sửa:**
  1. Thiết kế **móc thụ động gập sát thân** + cơ cấu đưa móc lên thanh thang cao 650 mm (ghi rõ hành trình, điểm tựa, cách móc bám thanh) — bỏ tên "càng giữ leo chống lật SG90".
  2. **Đo/chứng minh thời gian leo** (móc + tời + di chuyển tới thang) trong mô phỏng có đồng hồ: mục tiêu ≤20 s (lượt leo 160–180 s theo §B.5).
  3. Tời leo **vít vô tận M4, tự khóa, tính theo mô-men làm việc** với tải thật (nâng toàn bộ khối lượng robot + biên ≥30%, tự khóa khi ngắt điện; thử móc treo 30 s không trượt/tuột — K-B4/K-B6).
  4. **Nếu không chứng minh được 20 s thì báo lại đội ý tưởng** (phương án dự phòng §B.6: bắt đầu leo sớm hơn, hoặc hoãn leo như Mẫu C) — không tự sửa timeline.
- **Kiểm chứng xong khi:** mô phỏng trình diễn đủ móc → tời → treo hoàn toàn trong Khu Đất, có đồng hồ đo thời gian leo; số đo mô-men tời + kết quả thử treo 30 s ghi trong hồ sơ giao.

---

## PHẦN 2 — LỖI P1 (nặng: sửa hết trong vòng này)

### P1-01 — Khâu thu (vít tải) chưa kiểm chứng (U2-B2-P1-01)

- **Cách sửa:** chứng minh trong mô phỏng + thử với bóng thật theo §B.6 R-B1/R-B2 và §B.7 K-B2/K-B3:
  - Cửa vào vít tải ~55 mm, chỉ 1 bóng vào mỗi nhịp, không có 2 bóng chui cùng lúc (quay chậm tại cửa vào để thấy rõ).
  - Bóng xoắn ốc đi lên trong vít Ø50/ống Ø56 (khe hở 3 mm/bên): không kẹt, vít không làm xước bóng, bóng không lăn ngược khi vít dừng (K-B2: 10 bóng, 0 kẹt, nâng 1 bóng ≤3 s).
  - Cửa xả sự cố ở chân ống có mặt và mở được.
  - TCS3200 ở cửa ra đọc màu khi bóng **dừng hẳn** trong khay chờ 2 ngăn; nắp lật S4 gạt đúng ngăn cam/xanh (K-B3: đọc cả khi vít tải đang chạy, ≥9/10 mỗi màu).
- **Tham chiếu:** §B.2, §B.6 R-B1/R-B2, §B.7 K-B2/K-B3.

### P1-02 — Khâu thả chưa kiểm chứng (U2-B2-P1-02)

- **Cách sửa:** chứng minh trong mô phỏng: tháp xoay ±180° (S1) xoay đủ góc, không va khung/thân/vít tải khi chạy, phanh giữ vị trí khi dừng; tay 1 bậc (S2) + cốc nhả Ø~60 mm (S3) gắp 1 bóng từ khay, cốc ôm chắc không rơi khi tay nâng/hạ 0–85°; cốc nhả bóng xanh đúng rãnh R1/R2 (tha sai số ±10 mm), bóng cam đúng Khu Chữa Cháy, không lăn ra ngoài (K-B5: ≥9/10 đúng rãnh).
- **Tham chiếu:** §B.2, §B.7 K-B5.

### P1-03 — "Tháp xoay 180°" mơ hồ; loại servo S1 chưa chốt (U2-B2-P1-03)

- **Cách sửa:** ghi rõ tháp xoay **±180°** (tổng 360°) theo §B.3/B.4; chốt loại servo S1: servo 180° chỉ cho ±90° — cần ±180° thì dùng servo 360° hoặc bánh răng 2:1. Ghi loại servo + tỉ số truyền vào bảng cổng và BOM.
- **Tham chiếu:** §B.3/B.4.

### P1-04 — Code chưa push lên repo (U2-B2-P1-04)

- **Cách sửa:** sau khi sửa xong, `commit + push` toàn bộ code app + file giao (bản vẽ laser, STL, BOM, bảng R01, bảng cổng, video) lên repo `fanroc-bot2`. Hội đồng vòng 2 đọc code từ repo.
- **Tham chiếu:** §7.1; quy trình vòng thẩm định.

### P1-05 — "Phân rã 13 mảnh" chỉ là mô tả panel, chưa chứng minh (U2-B2-P1-05)

- **Cách sửa:** liệt kê 13 mảnh gồm những mảnh nào; kéo thanh trượt phân rã qua 3 mức 0% → 50% → 100% và lắp lại (video màn hình); bấm từng mảnh hiện mã + vật liệu + độ dày + kích thước; chứng minh 13 mảnh đủ ráp thành robot hoàn chỉnh (không thiếu cụm nào).
- **Tham chiếu:** §7.1 mục 1–2; HUONG_DAN §2.

### P1-06 — Tỉ lệ và xuyên nhau chưa kiểm chứng (U2-B2-P1-06)

- **Cách sửa:** (a) kiểm chứng tỉ lệ **1 unit = 1 mm** bằng 3 số đo đã biết trên mô hình (ví dụ: chiều dài thân 280 mm, bóng Ø40 mm, độ dày Formex 10 mm) và ghi số đo đối chiếu; (b) quét va chạm ở vị trí lắp ráp và 3 mức phân rã trung gian 25%/50%/75%, liệt kê số cặp kiểm tra và số cặp xuyên nhau = 0. Bài học v2: 43 cặp xuyên nhau chỉ lộ ở vị trí trung gian.
- **Tham chiếu:** §7.1 mục 1–2, 5; HUONG_DAN §4.

### P1-07 — Lỗi cài đặt Three.js (U2-B2-P1-07)

- **Cách sửa:** xem P0-01 — cài lại Three.js + GenAI SDK cho build thành công; lỗi này là nguyên nhân nghi ngờ của preview kẹt.
- **Tham chiếu:** §7.1 mục 1.

### P1-08 — Vít tải cần ≥133 vòng/phút, có tải ước 120–160 — sát tiêu chí (U2-B2-P1-08)

- **Cách sửa:** đo **tốc độ vít có tải thật** (K-B2: nâng 1 bóng ≤3 s) — không dùng số ước. Nếu có tải <133 vòng/phút thì báo lại đội ý tưởng (đổi tỉ số truyền đai M3 hoặc tăng điện áp trong giới hạn cho phép), không tự sửa số trong brief.
- **Tham chiếu:** §B.7 K-B2.

---

## PHẦN 3 — LỖI P2 (nhỏ: sửa cùng đợt)

- **P2-01** Tên cơ cấu tay khác brief ("tay kẹp SG92R") → đổi thành "tay 1 bậc + cốc nhả S3 (Ø~60 mm)" theo §B.2/B.3; loại servo SG92R không có trong brief thì bỏ khỏi mô tả.
- **P2-02** Trang quan sát được không nhắc tới "FANROC" → ghi rõ tên cuộc thi/mẫu trong app.
- **P2-03** Lịch sử có lỗi dịch vụ/timeout cũ → không cần sửa, chỉ ghi nhận; nếu lỗi lặp lại khi giao thì báo.
- **P2-04** Tính năng "Kỹ sư AI" cần khóa API trả phí, đã từ chối → không sửa; không đổ lỗi cho mặt 3D.
- **P2-05** Vật liệu, cổng, bóng Ø40, P12/cờ/leo chưa xác định → sau khi preview chạy được, xác nhận bằng danh mục vật liệu/độ dày từng mảnh + bảng cổng + mô phỏng (bóng Ø40 không hư, không leo lên núi — leo là treo vào thanh, không trèo lên núi, theo P12).

---

## DANH MỤC GIAO LẠI (kiểm tra trước khi báo xong)

- [ ] Preview chạy được (≤10 s), mô hình 3D đúng Mẫu B, số liệu đồng bộ §B + §7 (không còn số Bảng D2).
- [ ] Giá giữ cờ + bước lấy cờ đã thiết kế và trình diễn được; cơ cấu leo (móc + tời tự khóa) đã đo thời gian + mô-men.
- [ ] Phân rã 13 mảnh 0→50→100% + lắp lại đúng (video màn hình); bấm từng mảnh ra đủ 4 thông tin; tỉ lệ 1 unit = 1 mm (3 số đo đối chiếu); quét xuyên nhau = 0 cặp (lắp ráp + 25/50/75%).
- [ ] Bản vẽ laser DXF/SVG mọi mảnh phẳng + tọa độ lỗ M3 + dung sai ±0,5 mm.
- [ ] File STL mọi chi tiết PETG + danh sách PETG.
- [ ] BOM có giá thật (CSV/JSON + bảng trong app), tổng tiền cộng đúng.
- [ ] Bảng kiểm R01 mọi tư thế kể cả đang leo (số đo + biên) + bảng cổng 4 TT + 5 servo (S5 dự phòng trống).
- [ ] Trình tự lắp theo thứ tự từng bước (mảnh + ốc M3 + dụng cụ).
- [ ] Mô phỏng tương tác chạy được đủ chuỗi + video quay màn hình, đồng hồ 180 s.
- [ ] Toàn bộ code + file giao đã `commit + push` lên repo `fanroc-bot2`.

---

## LỆNH NGẮN — ÔNG CHỦ DÁN VÀO PHIÊN STUDIO BOT 2

> **LƯU Ý CHO ÔNG CHỦ:** workspace của Studio hiện KHÔNG có thư mục `docs/` — phải **đính kèm 3 file** vào phiên Studio thì studio mới đọc được: file lệnh này (`docs/lenh-cai-tien-01.md`) + `docs/concepts_3_mau.md` + `docs/HUONG_DAN_GG_STUDIO.md`. Chỉ đẩy lên git là không đủ.

```
Đọc file lệnh cải tiến tôi đính kèm (docs/lenh-cai-tien-01.md) và 2 file brief
đính kèm (docs/concepts_3_mau.md §B + §7, docs/HUONG_DAN_GG_STUDIO.md) rồi
làm theo từng mục: sửa preview cho chạy được, đồng bộ TOÀN BỘ số theo §B
(bỏ thông số chuẩn Bảng D2), thiết kế giá giữ cờ + bước lấy cờ, chứng minh
thời gian leo, kèm đủ hồ sơ chế tạo (bản vẽ laser DXF/SVG, file STL, BOM
có giá thật, bảng R01, bảng cổng) và mô phỏng tương tác chạy đủ chuỗi
hút → vít tải → tay → vào khu → cắm cờ → leo trong 180 s.
Sửa xong commit + push lên repo fanroc-bot2.
```
