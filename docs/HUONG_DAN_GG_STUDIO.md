# Hướng dẫn cho GG Studio — Thiết kế robot FANROC (bảng Robotics, luật V4)

## 1. Bối cảnh

- Giải FANROC 2026–2027, bảng Robotics, luật thi đấu V4, chủ đề CYAN FLAMES
  (THANH HỎA). Sân 2.400×2.400 mm, 4 đội/trận hợp tác, 180 s/trận.
- Repo này chứa MÔ PHỎNG hiện tại (`index.html` — mô hình 3D bản v3) và tài
  liệu thiết kế v2/v3. **Bản v3 ĐANG KIỂM CHỨNG, CHƯA ĐẠT — không được cắt
  laser/CNC hay in 3D theo bản này.** V3 chỉ là tài liệu tham khảo để studio
  hiểu robot hiện tại trông ra sao và vì sao nó chưa đạt.

## 2. Nhiệm vụ của studio

- Vẽ / mô hình 3D 3 mẫu thiết kế mới. Brief từng mẫu sẽ được bổ sung trong
  `docs/concepts_3_mau.md` khi đội ý tưởng chốt. Hướng chung cho cả 3 mẫu:
  lấy bóng bằng hệ thống truyền (băng tải) + cánh tay servo đưa bóng vào khu
  (Khu Chữa Cháy cho bóng cam, rãnh núi cho bóng xanh).
- Mỗi mẫu giao: mô hình 3D phân rã được (Three.js/GLTF hoặc tương đương),
  từng mảnh có vật liệu + độ dày + kích thước thật, bản vẽ cắt laser
  (DXF/SVG), file in 3D (STL) cho chi tiết PETG, video mô phỏng cơ cấu chạy
  đủ chuỗi hút → truyền → tay servo → vào khu.
- Không tự ý đổi các ràng buộc ở mục 3.

## 3. Ràng buộc không được vi phạm

- R01: 300×300×850 mm lúc xuất phát; mở rộng tối đa 500 mm một chiều.
- Mạch ThingBot bắt buộc (chung kết quốc gia); tối đa 4 động cơ TT + 5 servo
  SG90/MG996R; 2 cell 18650.
- Khung học sinh tự chế: Formex 10 mm / mica 5 mm cắt laser, chi tiết PETG
  in 3D, ốc M3. Không dùng linh kiện kit LEGO/VEX/REV.
- Bóng bàn Ø40 mm; không làm hư bóng; không leo/trèo lên núi (luật P12).
- Điểm: bóng cam vào Khu Chữa Cháy 5đ, bóng xanh lên rãnh 5/10/15đ, cờ
  20đ/40đ. Mục tiêu thực tế ~242đ/trận — không dùng 340/544 (đã bị bác).

## 4. Bài học từ v1–v3 (đừng lặp lại)

- Đường cấp bóng phải liên tục, không kẹt (v1: không có đường cấp; v3: bóng
  nằm sau pít-tông nên không nạp/bắn được).
- Nòng / cánh tay không được kẹt vào cụm servo khi xoay (v2: nòng chỉ xoay
  được 0–12° nên mọi số liệu đạn đạo theo góc 30°/75° đều vô hiệu).
- Cờ phải có TRUYỀN ĐỘNG thật (v2: ray cờ không có động cơ nên không bao giờ
  tới được lỗ; chạm robot trong trận là phạm luật G17).
- Tời leo phải tính theo mô-men LÀM VIỆC, có chốt khóa suốt hành trình.
- Kiểm chứng hộp bao phải quét cả vị trí trung gian của thanh phân rã,
  không miễn trừ blanket, và kiểm tra R01 cả ở tư thế vươn ra.

## 5. Cách làm việc với repo này

- Lấy file từ repo này (`index.html` là mô phỏng hiện tại; `docs/` là tài
  liệu thiết kế).
- Gửi lại sản phẩm qua GitHub (pull request, hoặc theo hướng dẫn của
  ông chủ).
- Mỗi lần giao: kèm bảng kiểm tra R01 (cả lúc vươn ra), ngân sách cổng,
  và video mô phỏng cơ cấu chạy.

## 6. Tài liệu trong repo

- `index.html` — mô phỏng 3D bản v3 (đang kiểm chứng, CHƯA ĐẠT).
- `docs/report_v2.md`, `docs/3d-model-spec_v2.md` — thiết kế v2 (CHƯA ĐẠT).
- `docs/report_v3.md`, `docs/3d-model-spec_v3.md` — thiết kế v3 (CHƯA ĐẠT,
  bbcheck FAIL 59 vi phạm).
- `docs/concepts_3_mau.md` — 3 mẫu ý tưởng + brief từng mẫu (đã chốt 1/12).
- `vercel.json` — cấu hình triển khai tĩnh (Vercel, thư mục gốc).
