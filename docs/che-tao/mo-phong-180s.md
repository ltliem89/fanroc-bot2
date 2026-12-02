# MÔ PHỎNG TƯƠNG TÁC 180 S — BOT 2 / MẪU B

- **Bot:** Bot 2 "ThingBot 02" — repo `ltliem89/fanroc-bot2` — tài khoản Studio: `clbkhkthimlam@gmail.com` — Mẫu B.
- **Ngày lập:** 02/12/2026. **Người lập:** Agent Hồ sơ chế tạo (Đội Bot 2).
- **Nguồn:** `concepts_3_mau.md` §B.5 (timeline) + §B.2 (chuỗi cơ cấu) + §B.6 (rủi ro); `docs/lenh-cai-tien-01.md` P0-06 (13 điểm kiểm tra tương tác B-THU-01…05, B-THA-01…06, B-TIME-01/02); `docs/lenh-cai-tien-02.md` §5.
- **Mục đích:** kịch bản để **agent xây dựng** làm mô phỏng tương tác chạy thật trên preview và để **hội đồng (chuyên viên mặt 4)** đối chiếu khi chạy mô phỏng — bóng phải di chuyển liên tục, không kẹt, có đồng hồ 180 s, nút chạy/tạm dừng/chạy chậm. Video quay màn hình chỉ là bản ghi bổ sung — mặt vận hành chấm bằng mô phỏng tương tác, không chấm bằng video.
- **Trạng thái:** đây là **kịch bản trên giấy** — mô phỏng tương tác thật do agent xây dựng/Studio làm theo kịch bản này; hồ sơ chế tạo không tự chạy mô phỏng.

## 1. Timeline tổng (180 s — §B.5, đã kiểm chứng: 35+40+45+40+20 = 180 s)

| Lượt | Thời gian | Việc làm | Điểm | Ghi chú |
|---|---|---|---|---|
| Setup | −10–0 s | Nạp cờ sẵn vào giá giữ cờ B15 (không mang bóng lúc bắt đầu — luật); robot ở tư thế thu gọn 280×280×450 | — | Cờ để ở giá B15 trong lượt 1–3 (R-B-01); tay tháp bận đặt bóng nên không kẹp cờ trong tay |
| 1 | 0–35 s | Hút 4 cam → thả Khu Chữa Cháy | 4×5 = 20 | Hút hông trái, vít tải nâng lên khay, nắp lật S4 gạt ngăn cam, tay đặt vào Khu Chữa Cháy |
| 2 | 35–75 s | Hút 3 cam + 1 xanh → 3 cam vào Khu CC, 1 xanh R1 | 15 + 5 = 20 | Bóng xanh đầu tiên — kiểm tra đọc màu + phân luồng lần đầu |
| 3 | 75–120 s | Như lượt 2 (3 cam + 1 xanh R1) | 15 + 5 = 20 | Lượt dài nhất (45 s) — đệm mỏng nhất |
| 4 | 120–160 s | Hút 2 xanh → R2; **tay lấy cờ từ giá B15 rồi cắm cờ** | 2×10 + 20 = 40 | Bước lấy cờ (mất bao nhiêu giây — ghi vào timeline lượt 4) + cắm cờ vào lỗ Ø45, cờ đứng vững nghiêng ≤45° sau khi nhả |
| Leo | 160–180 s | Móc + tời treo hoàn toàn trong Khu Đất | Hệ số +0,10 | Móc lên thanh 657,4 mm, tời kéo robot lên, treo hoàn toàn trong Khu Đất (P13). **Chưa chứng minh được** — xem §4 nhánh leo |
| **Tổng robot** | | **10 cam + 4 xanh (2 R1, 2 R2) + cờ** | **100đ** | Điểm trận: nhiệm vụ = robot 100 + 2 đồng đội mỗi lượt ~60đ = 220đ; hệ số leo 1,10 → **⌈220 × 1,10⌉ = 242đ** (hoãn leo → 220đ). Cờ chỉ 20đ vì chỉ R1/R2 có bóng xanh (R3 trống), không đủ điều kiện 40đ |

**Ngân sách thời gian mỗi bóng: ~8–11 s** (hút + nâng + đọc + phân luồng + tay đặt). Vít chậm (>3 s/bóng, K-B2) thì timeline giãn ra — báo lại đội ý tưởng, không tự sửa timeline. Các lượt vừa đủ, đệm mỏng — không có thời gian cho kẹt vít hay đọc màu sai phải làm lại.

## 2. Kịch bản từng khâu (chuỗi hút → truyền → phân loại → thả → cắm cờ → leo)

### 2.1. Hút (hông trái — con lăn + scoop B07, M3)

| Thời điểm trong lượt | Hành động | Điểm kiểm tra |
|---|---|---|
| Đầu lượt | Robot quay/áp hông trái vào đống bóng (dẫn động vi sai không đi ngang được — phải có thao tác quay/áp hông trong kế hoạch lái, S-P1-11) | B-THU-01: miệng scoop ~120 mm áp sát đống, khe ~5 mm sát sàn |
| Hút | Con lăn quay (M3) cuốn bóng vào miệng; bóng vào cửa vít ~55 mm, 1 bóng/nhịp | B-THU-02: chỉ 1 bóng vào mỗi nhịp; 2 bóng xếp dọc vẫn lọt — đai chung M3 đồng bộ nhịp phải thấy rõ (quay chậm tại cửa vào để thấy) |
| Kẹt | Nếu 2 bóng chui cùng lúc → mở cửa xả sự cố B08 ở chân ống, lấy bóng kẹt ra bằng tay | B-THU-03: cửa xả có mặt và mở được; sau khi xả, chuỗi chạy tiếp không kẹt lại |

### 2.2. Truyền (vít tải đứng B05 trong ống B04, M3 chung đai)

| Hành động | Điểm kiểm tra |
|---|---|
| Bóng xoắn ốc đi lên trong vít Ø50/ống Ø56 (khe hở 3 mm/bên), sàn → Z~300 | B-THU-04: bóng đi lên liên tục, không kẹt, vít không làm xước bóng; nâng 1 bóng ≤3 s (vít ≥133,3 rpm — K-B2: 10 bóng, 0 kẹt) |
| Vít dừng giữa chừng (khay đầy / đổi lượt) | B-THU-05: **bóng không tụt quá 45 mm (1 bước vít)** sau khi dừng 10 s (T8). Nếu tụt → thêm cửa giữ ở cửa ra hoặc chạy vít liên tục (không dừng vít khi có bóng trong ống) — khẳng định "dừng vẫn giữ bóng" nhiều khả năng sai (F-B1: góc nâng 16,0°, gia tốc lăn ngược 1,93 m/s²) |
| Bóng tới cửa ra vít tải, vào khay chờ | B-THA-01: bóng dừng hẳn trong khay (điểm đọc là điểm DỪNG thật) rồi mới đọc màu |

### 2.3. Phân loại (TCS3200 B11 + nắp lật S4 + khay 2 ngăn B09)

| Hành động | Điểm kiểm tra |
|---|---|
| TCS3200 đọc màu khi bóng dừng trong khay; thử cả khi vít tải đang chạy | B-THA-02: đọc đúng ≥9/10 mỗi màu (K-B3). Đọc lỗi → S4 mặc định gạt sang ngăn cam |
| Nắp lật S4 gạt bóng sang ngăn cam hoặc ngăn xanh | B-THA-03: gạt đúng ngăn 10 lần/màu; bóng không kẹt ở nắp lật |
| Tay lấy bóng từ khay | B-THA-04: cốc Ø60 lọt vào khay, gắp được bóng, khe hở cốc–vách khay ≥2 mm |

### 2.4. Thả (tháp xoay S1 + tay 1 bậc S2 + cốc nhả S3)

| Hành động | Điểm kiểm tra |
|---|---|
| Tháp xoay tới góc làm việc — **CHỈ xoay khi tay dựng ≥66,4° hoặc tay đã thu** | B-THA-05: không xoay khi tay vươn ngang ở góc 23,6°–66,4° (vi phạm R01 — S-P0-05); tay không chạm ống vít Ø56 (Z 0–300) ở mọi góc; S1 phanh giữ vị trí khi dừng |
| Tay nâng/hạ 0–85° mang bóng; cốc ôm chắc không rơi | B-THA-06: cốc giữ bóng 10/10 khi tay nâng 0→85° (gắn cứng hay gimbal phải ghi rõ — F-B3); đặt bóng chậm, dừng 1 s cho hết rung mới mở cốc |
| Hạ cốc tới sát đáy rãnh rồi mở (ĐẶT, không thả rơi — ≤30 mm trên đáy) | B-TIME-01: bóng xanh đúng rãnh R1/R2 ≥9/10 (K-B5), không bóng sai vị trí (−3đ); bóng cam đúng Khu Chữa Cháy; không thả nhầm lên tầng trang trí (bóng xanh ở đó 0đ) |

### 2.5. Cắm cờ (lượt 4 — giá giữ cờ B15 + tay tháp)

| Hành động | Điểm kiểm tra |
|---|---|
| Tay tháp lấy cờ từ giá B15 (bước lấy cờ — ghi rõ mất bao nhiêu giây trong lượt 4) | B-TIME-02 (một phần): bước lấy cờ trình diễn được, cờ không rơi khi lấy |
| Robot căn mặt trước **vuông góc** với mép chân núi, mặt trước tì sát chân núi (gap=0) | Quy tắc lái bắt buộc (G-P1-03): tiếp cận lệch → lỗ có thể cách mặt trước tới ~230–262 mm, vượt tầm với |
| Tay vươn tới lỗ, tâm cốc ở 187–190 mm ngoài mặt trước (datum = tâm cốc); ấn cờ thẳng đứng vào lỗ Ø45 | Cắm 5/5 trên núi thật (T2): cờ vào lỗ, đứng vững nghiêng ≤45° sau khi nhả, R01 ≤500 mm lúc cắm |
| Cờ đứng vững sau khi nhả | Cờ nghiêng ≤45°; không đổ trong 5 s sau khi nhả |

### 2.6. Leo (160–180 s — nhánh giữ leo, xem §4)

| Hành động | Điểm kiểm tra |
|---|---|
| Robot chạy từ khu bóng tới thanh thang (thời gian di chuyển CHƯA tính trong ngân sách 20 s — phải đo) | Di chuyển Đất→Nước 436 mm; thời gian di chuyển + móc + tời phải đo toàn trình |
| Móc thụ động gập sát thân vươn lên thanh 657,4 mm (≥207,4 mm trên đỉnh robot 450 mm) | Móc bám chắc thanh Ø20; cơ cấu đưa móc lên thanh phải mô tả rõ (S-P0-07) |
| Tời vít vô tận M4 kéo robot lên; tự khóa khi ngắt điện | Treo tải thật 30 s không tụt (T4); leo 650 mm ≤20 s (chưa kể di chuyển); đỉnh móc khi treo ~697 mm <850 mm |

## 3. Kiểm tra kẹt / rơi / va chạm (chạy trong mô phỏng, ghi kết quả từng lượt)

| Loại | Điểm kiểm tra trong mô phỏng | Tiêu chí đạt |
|---|---|---|
| Kẹt | Vít tải (2 bóng cùng lúc, bóng xoay theo vít, bóng mài/xước thành ống — F-B4); nắp lật S4; cốc kẹt khay; tháp quét chạm ống vít | 0 kẹt trong 14 bóng/lượt đấu (10 cam + 4 xanh); cửa xả sự cố mở được khi cần |
| Rơi | Bóng rơi khỏi cốc khi tay nâng 0→85° (F-B3); bóng rơi khi tháp xoay lúc tay dựng; cờ rơi khỏi giá khi robot chạy/va chạm | 0 rơi trong 14 bóng; cờ giữ 5/5 khi xe chạy 2 m + phanh gấp + quay 180° ×5 (chuẩn V-C7 mẫu C, áp dụng tương tự) |
| Va chạm | Tay 350 mm quét vòng Ø700 chạm ống Ø56/khay/thân; bánh xe chạm chân núi khi tì sát (gap=0); 2 robot cùng làm 1 núi (chân núi 414 mm < 600 mm cần cho 2 mặt — làm tuần tự, S-P2-07) | 0 cặp xuyên nhau ở vị trí lắp ráp + 3 mức phân rã trung gian 25%/50%/75% (Lệnh 01 P1-06); tay–ống va chạm = 0 ở mọi góc làm việc |
| R01 | Mọi tư thế trong mô phỏng (xem `bang-r01.md`) | Không tư thế nào vượt 500 mm một chiều / 300 mm chiều còn lại / 850 mm cao; riêng góc xoay 23,6°–66,4° khi tay vươn ngang là FAIL — mô phỏng phải khóa liên động L1 |

## 4. Hai nhánh leo trong mô phỏng

**Nhánh A — giữ leo (mặc định trong kịch bản trên):** mô phỏng chạy đủ móc → tời → treo hoàn toàn trong Khu Đất, có đồng hồ đo thời gian leo; nếu leo ≤20 s (chưa kể di chuyển) + treo 30 s không tụt (T4) thì giữ leo, điểm trận 242đ.

**Nhánh B — hoãn leo:** nếu T4 trượt (tụt hoặc >20 s) thì mô phỏng chạy phiên bản không leo: bỏ móc/tời khỏi mô hình, 20 s cuối dùng cho lượt bóng (hoặc kết thúc sớm); điểm trận 220đ (×1,00). Mô phỏng phải có công tắc chọn nhánh A/B để hội đồng đối chiếu cả hai — không giấu nhánh nào.

## 5. Yêu cầu kỹ thuật của mô phỏng (để agent xây dựng đối chiếu)

- Chạy được trên preview trong ≤10 s; có **đồng hồ 180 s** hiển thị; nút chạy/tạm dừng/chạy chậm; bóng di chuyển liên tục không kẹt qua đủ chuỗi hút → vít tải → phân loại → tay/tháp → vào khu → cắm cờ → leo.
- Chuyên viên mặt 4 chạy trực tiếp trên preview và xem bóng đi qua đủ 13 điểm kiểm tra tương tác: B-THU-01…05, B-THA-01…06, B-TIME-01/02 (báo cáo vòng 1 §7).
- Phân rã 13 mảnh 0% → 50% → 100% + lắp lại đúng (video màn hình); bấm từng mảnh hiện mã + vật liệu + độ dày + kích thước; tỉ lệ 1 unit = 1 mm (3 số đo đối chiếu); quét xuyên nhau = 0 cặp.
- Sau khi sửa xong: `commit + push` toàn bộ code app + file giao lên repo `fanroc-bot2` (việc của Studio/agent xây dựng — **agent hồ sơ chế tạo không push git**).

## 6. Cổng CG — tự đánh giá

| Cổng | Trạng thái | Ghi chú |
|---|---|---|
| CG-7 CHẠY ĐƯỢC | **CHƯA QUA** | Kịch bản mô phỏng đầy đủ (timeline, từng khâu, 13 điểm kiểm tra, kiểm tra kẹt/rơi/va chạm, 2 nhánh leo); nhưng **mô phỏng tương tác thật chưa có** — do agent xây dựng/Studio làm theo kịch bản này. Các phép thử vật lý K-B2/K-B3/K-B5/T4/T8 cũng chưa làm (chưa có bóng/vít/tời thật) |
| CG-1/CG-8 | QUA (một phần) | Timeline + điểm khớp §B.5; R01 mọi tư thế viện dẫn trong `bang-r01.md` |
