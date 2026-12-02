# LỆNH CẢI TIẾN 01 — BOT 1 (MẪU A) — VÒNG 1

- **Bot:** Bot 1 "ThingBot 01" — repo `ltliem89/fanroc-botclb` — tài khoản Studio: ltliem89@gmail.com
- **Mẫu:** Mẫu A — Băng nghiêng + tay 2 bậc (`concepts_3_mau.md` §A + §7)
- **Ngày lệnh:** 01/12/2026 (sau thẩm định vòng 1 ngày 01/12/2026)
- **Verdict vòng 1: CHƯA ĐẠT — 9 P0 / 9 P1 / 4 P2** (hợp nhất từ 49 phát hiện thô của 5 mặt độc lập)
- **Báo cáo vòng 1:** `danh-gia-bot1-bot2-vong1.md` (§3: bảng U1-B1-…)

## NGUYÊN NHÂN GỐC (sửa trước mọi thứ khác)

Workspace của Studio **không có 2 file brief** (`docs/concepts_3_mau.md`, `docs/HUONG_DAN_GG_STUDIO.md`) nên mô hình hiện tại dựng theo file đặc tả cũ của bản v1 — giao nhầm con "Maker Hút – Súng". **Ông chủ sẽ đính kèm 2 file brief + chính file lệnh này vào phiên Studio.** Studio không tự đọc được file trong repo (workspace thiếu thư mục `docs/`).

## BƯỚC 0 — NẠP BRIEF (bắt buộc, làm trước)

1. Đọc `docs/concepts_3_mau.md` §A (toàn bộ: nguyên lý, chuỗi cơ cấu, bao hình, cổng, điểm, rủi ro, kiểm chứng) và §7 (sản phẩm phải giao + ràng buộc chung).
2. Đọc `docs/HUONG_DAN_GG_STUDIO.md` toàn bộ (đặc biệt mục 2 sản phẩm phải giao, mục 3 ràng buộc, mục 4 bài học v1–v3, mục 5 hồ sơ giao kèm).
3. Xác nhận trong chat: đã đọc đủ 2 file + file lệnh này. Nếu có mâu thuẫn giữa các file, báo lại đội ý tưởng, KHÔNG tự sửa số liệu.

---

## PHẦN 1 — LỖI P0 (chặn: sửa hết mới qua vòng 2)

### P0-01 — Giao sai mẫu hoàn toàn (U1-B1-P0-01)

- **Lỗi:** mô hình hiện tại là con v1 "Maker Hút – Súng" (nòng súng, tư thế NẠP/BẮN), không phải Mẫu A.
- **Cách sửa:** vẽ lại từ đầu theo Mẫu A, §A.1–A.3:
  - Con lăn hút phía trước, đường kính ~60 mm, tâm ở Z~45 mm, miệng hút ~120 mm, khe hút ~5 mm sát sàn.
  - Băng tải nghiêng **chốt góc 35°** (dài ~420 mm, rộng ~120 mm, chân băng Z~40 → đỉnh băng Z~280); gờ băng ≥15 mm, thành dẫn hướng 2 bên.
  - Khay chờ ở Z~280, dài ~150 mm, chứa 2–3 bóng; có liên động dừng băng khi khay đầy.
  - Tay 2 bậc: vai–khuỷu 160 mm, khuỷu–kẹp 140 mm, vai ở Z~300, **chốt vị trí vai trong khoảng ~55–95 mm từ mặt trước thân**.
  - Cờ: cắm bằng tay 2 bậc (không ray cờ riêng).
- **Kiểm chứng xong khi:** tên + mô tả trong app ghi đúng "Mẫu A — băng nghiêng + tay 2 bậc"; preview mở lên thấy đủ con lăn, băng nghiêng, khay chờ, tay 2 bậc; không còn tư thế NẠP/BẮN.

### P0-02 — Vi phạm cấm súng (U1-B1-P0-02)

- **Lỗi:** mô hình có nòng súng — chi tiết bị cấm tuyệt đối.
- **Cách sửa:** xóa mọi chi tiết súng (nòng, piston, lò xo, cò, tư thế NẠP/BẮN) theo §7.2. Không vẽ lại bất kỳ chi tiết súng nào dưới bất kỳ tên gọi nào.
- **Kiểm chứng xong khi:** trong toàn bộ mô hình + code + tên tư thế không còn từ "súng / nòng / NẠP / BẮN".

### P0-03 — Tay cờ vươn 500 mm, biên R01 = 0 (U1-B1-P0-03)

- **Lỗi:** nút "Vươn tay cờ (500 mm)" đúng giới hạn R01, không còn biên an toàn; brief yêu cầu ~430 mm (biên ~70 mm).
- **Cách sửa:** tư thế cắm cờ giữ ở **~430 mm** (tính từ mặt sau thân robot tới đầu cờ, đo từ datum xấu nhất). Chốt vị trí vai trong ~55–95 mm từ mặt trước (xem P0-01) để tầm với cờ thực ~485 mm trở xuống. **Không để bất kỳ tư thế nào chạm 500 mm.** Ghi số đo + biên vào bảng kiểm R01 (xem P0-09).
- **Kiểm chứng xong khi:** bảng R01 ghi rõ "tay vươn cắm cờ: … mm, biên … mm (≥20 mm)" và số đo khớp với mô hình đo được trên preview.

### P0-04 — Thiếu toàn bộ chuỗi cơ cấu Mẫu A (U1-B1-P0-04)

- **Lỗi:** không có con lăn, băng nghiêng, khay chờ, cửa đọc, cửa phân luồng — khâu thu và khâu thả đều không kiểm chứng được.
- **Cách sửa:** đủ 7 khâu theo §A.2:
  1. Con lăn hút (M3) cuốn bóng sàn vào miệng băng.
  2. Băng nghiêng (M4) nâng bóng Z40→280.
  3. Cửa đọc S5 chặn bóng, dừng ~0,5 s, TCS3200 đọc màu khi bóng đứng yên.
  4. Cửa phân luồng S4 xoay ~45° gạt cam/xanh đúng hướng.
  5. Tay 2 bậc (vai/khuỷu MG996R, kẹp SG90) gắp 1 bóng từ khay chờ.
  6. Xanh vào rãnh núi / cam vào Khu Chữa Cháy; cùng tay cắm cờ.
  7. Băng DỪNG khi khay chờ đầy 2–3 bóng (liên động dừng-khi-đầy).
- **Kiểm chứng xong khi:** mô phỏng tương tác chạy được trên preview cho thấy bóng đi qua đủ 7 khâu, không kẹt, không lăn ngược khi băng dừng (xem thêm P0-08 và checklist tương tác ở báo cáo vòng 1).

### P0-05 — Không có bản vẽ cắt laser (U1-B1-P0-05)

- **Lỗi:** không có bản vẽ nào cho mảnh phẳng Formex/mica.
- **Cách sửa:** xuất **file DXF/SVG cho mọi mảnh phẳng** (Formex 10 mm / mica 5 mm) theo §7.1 mục 3: mỗi tấm ghi mã mảnh, kích thước, **tọa độ từng lỗ bắt ốc M3** (gốc tọa độ ghi rõ trên bản vẽ), dung sai cắt **±0,5 mm**, ghi chú lắp ráp từng tấm (mảnh này lắp với mảnh nào, bằng ốc nào).
- **Kiểm chứng xong khi:** có file DXF/SVG trong repo, mở được, đủ số tấm để ráp thành robot (không thiếu tấm nào); tọa độ lỗ trên bản vẽ khớp với vị trí lỗ trên mô hình 3D.

### P0-06 — Không có file in 3D (U1-B1-P0-06)

- **Lỗi:** không có file STL hay danh sách chi tiết PETG.
- **Cách sửa:** xuất **file STL cho mọi chi tiết PETG in 3D** + danh sách chi tiết PETG (tên, mã, số lượng, kích thước, vị trí lắp) theo §7.1 mục 2 và HUONG_DAN §2.
- **Kiểm chứng xong khi:** có file STL trong repo, mở được; danh sách PETG khớp với các chi tiết PETG bấm được trên mô hình 3D.

### P0-07 — Không có BOM có giá thật (U1-B1-P0-07)

- **Lỗi:** chỉ có chú giải vật liệu chung chung, không có danh sách mua sắm.
- **Cách sửa:** làm **BOM có giá thật** (CSV/JSON + bảng trong app): từng mảnh/vật tư + số lượng + kích thước + vật liệu + ốc M3 và phụ kiện + **đơn giá thật + tổng tiền**. Không dùng giá ước đoán không nguồn. Giá linh kiện mua sẵn (mạch ThingBot, động cơ TT, servo) lấy theo giá bán công khai; vật liệu tấm lấy theo giá nhà cung cấp địa phương.
- **Kiểm chứng xong khi:** BOM mở được trong app và trong repo; tổng tiền cộng đúng; mọi mảnh trên mô hình đều có mặt trong BOM và ngược lại.

### P0-08 — Không có video mô phỏng cơ cấu chạy (U1-B1-P0-08)

- **Lỗi:** chỉ có tư thế tĩnh, không chứng minh được đường cấp bóng liên tục, không kẹt.
- **Cách sửa:** làm **mô phỏng tương tác chạy được trên preview** (bắt buộc) + video quay màn hình (bản ghi bổ sung) theo §7.1 mục 4: chạy đủ chuỗi hút → truyền → phân loại → tay vào khu → cắm cờ, bóng di chuyển liên tục không kẹt, có **đồng hồ 180 s** hiển thị, có nút chạy/tạm dừng/chạy chậm. Video chỉ là bản ghi — mặt vận hành chấm bằng mô phỏng tương tác, không chấm bằng video.
- **Kiểm chứng xong khi:** chuyên viên mặt 4 chạy trực tiếp trên preview và xem bóng đi qua đủ 13 điểm kiểm tra tương tác (A-THU-01…05, A-THA-01…06, A-TIME-01/02 — xem báo cáo vòng 1 §7, file mat4-van-hanh.md).

### P0-09 — Không có bảng kiểm R01 + bảng cổng (U1-B1-P0-09)

- **Lỗi:** không có số đo bao hình + biên an toàn; không có bảng phân bổ cổng.
- **Cách sửa:**
  - **Bảng kiểm R01** (§7.1 mục 5, HUONG_DAN §5): đo ở mọi tư thế — thu gọn (tay gập + cờ dọc ≤295 mm, biên ≥5 mm), tay vươn cắm cờ (~430 mm, biên ~70 mm), tay vươn đặt bóng xa nhất R3 (~470 mm, biên ~30 mm), cao mọi tư thế ≤~650 mm. Ghi số đo + biên từng tư thế, đo từ datum xấu nhất (kể dung sai chế tạo).
  - **Bảng cổng** (§7.1 mục 6, §A.4): đúng 4 TT + 5 servo đã phân bổ — M1/M2 chạy, M3 con lăn, M4 băng tải; S1/S2 MG996R vai/khuỷu, S3 SG90 kẹp, S4 phân luồng, S5 cửa đọc (dùng hết, không thừa).
- **Kiểm chứng xong khi:** 2 bảng có trong app và trong repo; số đo trong bảng khớp với số đo trực tiếp trên mô hình 3D.

---

## PHẦN 2 — LỖI P1 (nặng: sửa hết trong vòng này)

### P1-01 — Phân rã/lắp lại chưa chứng minh bằng thao tác thật (U1-B1-P1-01)

- **Cách sửa:** kéo thanh trượt phân rã qua 3 mức 0% → 50% → 100% và bấm "Lắp ráp" để lắp lại; quay video màn hình ghi lại các cụm tách rời và lắp lại đúng vị trí. Nút "Lắp ráp 12 bước" phải mở được nội dung từng bước (mỗi bước gắn với mảnh + ốc M3 cụ thể, theo thứ tự lắp: khung → truyền động → cơ cấu hút/truyền → tay → cảm biến → cờ).
- **Tham chiếu:** §7.1 mục 1; HUONG_DAN §2.

### P1-02 — Bấm từng mảnh chưa ra mã/vật liệu/độ dày/kích thước (U1-B1-P1-02)

- **Cách sửa:** bấm vào **từng mảnh** (tất cả các mảnh, không chọn mẫu) phải hiện: mã mảnh, vật liệu, độ dày, kích thước thật (mm). Không mảnh nào "chưa rõ vật liệu". Chú giải vật liệu chung hiện tại không thay thế được.
- **Tham chiếu:** §7.1 mục 2; HUONG_DAN §2.

### P1-03 — Tỉ lệ và xuyên nhau chưa kiểm chứng (U1-B1-P1-03)

- **Cách sửa:** (a) kiểm chứng tỉ lệ **1 unit = 1 mm** bằng 3 số đo đã biết trên mô hình (ví dụ: chiều dài khung 280 mm, bóng Ø40 mm, độ dày Formex 10 mm) và ghi số đo đối chiếu; (b) quét va chạm ở vị trí lắp ráp và 3 mức phân rã trung gian 25%/50%/75%, liệt kê số cặp kiểm tra và số cặp xuyên nhau = 0. Bài học v2: 43 cặp xuyên nhau chỉ lộ ở vị trí trung gian.
- **Tham chiếu:** §7.1 mục 1–2, 5; HUONG_DAN §4.

### P1-04 — Timeline 180 s + điểm robot 110đ chưa kiểm chứng (U1-B1-P1-04)

- **Cách sửa:** mô phỏng 1 lượt thi đấu đủ theo §A.5 (setup 10 s + cắm cờ ~20 s + 4 lượt × ~30 s, 3 bóng/lượt + ~30 s dự phòng = 180 s; tổng robot 110đ = 12 bóng + cờ), có đồng hồ hiển thị trong mô phỏng.
- **Tham chiếu:** §A.5; §7.1 mục 4.

### P1-05 — Code chưa push lên repo (U1-B1-P1-05)

- **Cách sửa:** sau khi sửa xong, `commit + push` toàn bộ code app + file giao (bản vẽ laser, STL, BOM, bảng R01, bảng cổng, video) lên repo `fanroc-botclb`. Hội đồng vòng 2 đọc code từ repo.
- **Tham chiếu:** §7.1; quy trình vòng thẩm định.

### P1-06 — Cờ chưa xác định có truyền động thật không (U1-B1-P1-06)

- **Cách sửa:** tay 2 bậc (S1/S2 MG996R) tự đưa cờ tới lỗ — chứng minh trong mô phỏng: tay giữ thân cờ, vươn + hạ thẳng đứng vào lỗ Ø45, cờ đứng vững sau khi nhả kẹp. Không dùng ray cờ không động cơ (bài học v2).
- **Tham chiếu:** HUONG_DAN §4; §A.6 R-A3.

### P1-07 — Kiểm chứng khả thi §A.7 chưa có số liệu (U1-B1-P1-07)

- **Cách sửa:** chạy và ghi kết quả: K-A2 băng nghiêng với bóng thật 20 bóng (0 kẹt, 0 lăn ngược); K-A4 mô-men tay MG996R ở tư thế vươn xa giữ bóng 5 s không sụt góc; K-A5 kẹp SG90 giữ bóng 20 lần (0 tuột); K-A6 R01 3 tư thế (biên ≥20 mm; tư thế cất tay gập + cờ ≤295 mm). Chưa làm được bằng bóng thật thì ghi rõ "chưa xác định được", không ghi số ước.
- **Tham chiếu:** §A.7.

### P1-08 — Chi tiết kẹt cụm servo / không cắt-lắp được chưa soi (U1-B1-P1-08)

- **Cách sửa:** trên bản vẽ + mô hình đúng mẫu, soi từng lỗ bắt, khe lắp, hành trình xoay của tay và băng: cơ cấu không kẹt cụm servo khi xoay (bài học v2: nòng chỉ xoay 0–12°); ghi chú chi tiết nào lắp trước/sau để không bị kẹt.
- **Tham chiếu:** HUONG_DAN §4.

### P1-09 — Kẹp S3 mở ~35 mm < bóng Ø40; góc băng chưa chốt (U1-B1-P1-09)

- **Cách sửa:** (a) chứng minh kẹp 2 ngón SG90 giữ được bóng Ø40 (K-A5: 20 lần, 0 tuột) hoặc mở kẹp ≥40 mm; (b) chốt góc băng **35°** (số 35–40° + dài ~420 mm + nâng 240 mm chỉ khớp ở ~35°).
- **Tham chiếu:** §A.3; §A.7 K-A2/K-A5.

---

## PHẦN 3 — LỖI P2 (nhỏ: sửa cùng đợt)

- **P2-01** Khung nhìn ban đầu cắt mất phần trên robot → chỉnh camera mặc định sao cho toàn bộ robot nằm trong khung nhìn lúc mở lên; nút "Đặt lại góc nhìn" phải hoạt động.
- **P2-02** 2 lỗi websocket Vite + cảnh báo build `__dirname` → sửa cấu hình Vite, build log sạch, preview ổn định sau khi tải lại trang.
- **P2-03** Lịch sử Gemini có lỗi dịch vụ cũ → không cần sửa, chỉ ghi nhận; nếu lỗi lặp lại khi giao thì báo.
- **P2-04** Bóng Ø40 / P12 / cờ / leo chưa xác định → sau khi có mô phỏng, xác nhận bóng Ø40 không hư và robot không leo lên núi (Mẫu A hoãn leo).

---

## DANH MỤC GIAO LẠI (kiểm tra trước khi báo xong)

- [ ] Mô hình 3D đúng Mẫu A, preview chạy được (≤10 s), khung nhìn thấy đủ robot.
- [ ] Phân rã 0→50→100% + lắp lại đúng (video màn hình); bấm từng mảnh ra đủ 4 thông tin; tỉ lệ 1 unit = 1 mm (3 số đo đối chiếu); quét xuyên nhau = 0 cặp (lắp ráp + 25/50/75%).
- [ ] Bản vẽ laser DXF/SVG mọi mảnh phẳng + tọa độ lỗ M3 + dung sai ±0,5 mm.
- [ ] File STL mọi chi tiết PETG + danh sách PETG.
- [ ] BOM có giá thật (CSV/JSON + bảng trong app), tổng tiền cộng đúng.
- [ ] Bảng kiểm R01 mọi tư thế (số đo + biên) + bảng cổng 4 TT + 5 servo.
- [ ] Trình tự lắp theo thứ tự từng bước (mảnh + ốc M3 + dụng cụ).
- [ ] Mô phỏng tương tác chạy được đủ chuỗi + video quay màn hình, đồng hồ 180 s.
- [ ] Toàn bộ code + file giao đã `commit + push` lên repo `fanroc-botclb`.

---

## LỆNH NGẮN — ÔNG CHỦ DÁN VÀO PHIÊN STUDIO BOT 1

> **LƯU Ý CHO ÔNG CHỦ:** workspace của Studio hiện KHÔNG có thư mục `docs/` — phải **đính kèm 3 file** vào phiên Studio thì studio mới đọc được: file lệnh này (`docs/lenh-cai-tien-01.md`) + `docs/concepts_3_mau.md` + `docs/HUONG_DAN_GG_STUDIO.md`. Chỉ đẩy lên git là không đủ.

```
Đọc file lệnh cải tiến tôi đính kèm (docs/lenh-cai-tien-01.md) và 2 file brief
đính kèm (docs/concepts_3_mau.md §A + §7, docs/HUONG_DAN_GG_STUDIO.md) rồi
làm theo từng mục: XÓA hẳn mô hình "Maker Hút – Súng" cũ, vẽ LẠI Mẫu A
(băng nghiêng + tay 2 bậc, KHÔNG súng) đúng bộ số §A, kèm đủ hồ sơ chế tạo
(bản vẽ laser DXF/SVG, file STL, BOM có giá thật, bảng R01, bảng cổng) và
mô phỏng tương tác chạy đủ chuỗi hút → truyền → tay → vào khu → cắm cờ
trong 180 s. Sửa xong commit + push lên repo fanroc-botclb.
```
