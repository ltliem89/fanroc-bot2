# LỆNH CẢI TIẾN 03 — Đội Bot 1 / Mẫu A: sửa lỗi vòng 2 theo hướng TỐI ƯU VÀ HIỆN THỰC ĐƯỢC

- **Bot:** Bot 1 / Mẫu A (băng nghiêng + tay 2 bậc, KHÔNG leo, KHÔNG súng) — repo `ltliem89/fanroc-bot2`, app "ThingBot 01", TK `ltliem89@gmail.com`.
- **Ngày:** 02/12/2026. **Căn cứ:** báo cáo kiểm chứng độc lập vòng 2 `research_notes/fanroc-robot-design/vong2-bot1/kiem-chung-doc-lap-baseline.md` (440 dòng) — verdict **CHƯA ĐẠT 10 P0 / 11 P1 / 6 P2**, điểm thật **90đ/110đ** (4 bóng R1 = 0đ, tay không tới R1).
- **Quyết định của ông chủ (đã chốt 02/12, không hỏi lại):** làm theo hướng **TỐI ƯU VÀ HIỆN THỰC ĐƯỢC** — sửa cái gì đo được, giữ cái gì chưa đo ở dạng tham số, không bịa số, không chấp nhận điểm thấp khi có cách xếp lại.
- **Phạm vi:** sửa trên code local `~/workspace/fanroc-botclb/` (đã đúng Mẫu A, build pass). **KHÔNG push git** — Mi na kiểm chứng rồi đẩy. Lệnh 03 xây tiếp trên Lệnh 01 + Lệnh 02, không sửa 2 lệnh đó.

## §1. QUYẾT ĐỊNH ĐÃ CHỐT (ông chủ quyết, đội không tự đổi)

| # | Quyết định | Nội dung chốt |
|---|---|---|
| Q1 | Băng phương án (b) | **Băng 45°, dài ~339 mm, vừa hộp cất 300 mm, GIỮ khay Z~280.** Sửa §A.3 + code + hồ sơ theo 45°. Thử lại K-A2 ở 45° (bóng có lăn lên được không, có tụt khi dừng không — gia tốc lăn ngược ở 45° là 6,31 m/s² so với 5,63 ở 35°). |
| Q2 | R1: xếp lại timeline | **Bóng xanh vào R2/R3 (tay với tới), không đặt R1 nữa** (tay cần 316,8 mm > 300 mm). Không chấp nhận 90đ khi có cách xếp lại. Tổng điểm mới tính lại từ bảng điểm V4 trong code (`SCORING_TABLE`), mục tiêu giữ 110đ — không tự bịa tổng điểm mới trong lệnh này. |
| Q3 | Cờ vừa R01 | Cơ cấu cất/cắm cờ phải vừa R01 (cất ≤295 mm, cắm ≤500 mm **có biên**) và cắm đúng tâm lỗ. Đội tự thiết kế cách làm (gập lá cờ khi cất, kẹp tiếp cận lỗ từ trên/xiên khi cắm...) rồi đo lại bằng code. Số đo cũ để tham chiếu: cờ/tay lúc cất vươn trước khung 79 mm; kẹp vươn quá tâm lỗ 90 mm khi cắm — cả hai đều phải giảm. |
| Q4 | STL double-transform | Sửa `exportModuleStl` rồi xuất lại 9 STL đúng hình học, kiểm bằng bbox sau khi xuất (xem §2.6). |
| Q5 | A03 một nguồn duy nhất | SVG và DXF cùng một nguồn: cùng kích thước, cùng lỗ, **CÓ bay bánh xe Ø80**. Cấm bịa lỗ. |
| Q6 | Kẹp + sim thật | Kẹp phải **MỞ ≥40 mm TRONG MÔ HÌNH** (S3 cử động thật). Sim phải tương tác/vật lý thật (chứng minh được K-A2/K-A3), không dùng animation kịch bản gán màu. |
| Q7 | Hết xuyên nhau | Xóa **21 cặp xuyên nhau về 0** (con lăn–puli, băng–sàn, băng–mạch, gờ–khay...). |
| Q8 | server.ts Mẫu A | Viết lại `server.ts` bản Mẫu A (prompt AI Engineer Bot 1). Bản hiện tại trên remote là của Bot 2, Mi na sẽ xóa — Vercel build không cần file này. |
| Q9 | Chưa đo thì giữ tham số | V-29 / V-9 / V-3 / V-1 / M-m vẫn **CHƯA ĐO** — giữ "chưa đo — phải đo thật", không bịa số. |

## §2. DANH SÁCH SỬA (theo mã D trong báo cáo kiểm chứng vòng 2)

### 2.1. Băng 45° — D-P0-01, D-P1-12 (Mặt 1 + Mặt 6)

- Đổi băng: góc **45°**, dài **339,4 mm** (= 240/sin45°), chạy ngang 240,0 mm, nâng 240,0 mm (chân Z~40 → đỉnh Z~280, **giữ khay Z~280**), rộng 120 mm. Footprint 240×120 mm → vuông nhỏ nhất (240+120)/√2 = **254,6 mm < 300 ✓ vừa hộp cất**.
- Mục tiêu kiểm sau khi sửa (đo bằng code, không khẳng định trước): puli đỉnh vươn sau khung ≤ ~10 mm (cũ 126,6 mm); cất ≤295 mm; cắm cờ và đặt bóng ≤500 mm có biên.
- Đổi theo trong code: `BOT1_CONSTANTS` (góc, dài, tọa độ chân/đỉnh băng, `BELT_FIT_CONFLICT` cập nhật trạng thái mới), vị trí khay/cửa đọc/cửa phân luồng nếu băng mới làm đổi điểm rơi bóng, `gen_laser_svg.py` + `exportLaserDxf` nếu hình dạng tấm đổi theo.
- Cập nhật §A.3 + §A.2 + K-A2 trong **bản copy** `docs/concepts_3_mau.md` của repo Bot 1 (xem §5). **KHÔNG sửa bản master trong `research_notes/`** — Mi na đối chiếu sau.
- K-A2 ở 45°: mô phỏng phải thể hiện được bóng lăn ngược khi dừng băng (a = 6,31 m/s²) và gờ giữ bóng; ghi rõ trong sim: dừng băng giữa chừng có tụt không, khoảng cách gờ ≤30 mm còn đủ không. Thử bóng thật (20 bóng, 0 kẹt) vẫn là việc đo thật, làm khi có băng thật — sim chỉ chứng minh cơ chế, không thay thế thử thật.

### 2.2. Timeline mới (không R1) — D-P0-02 (Mặt 1)

- Timeline mới: **0 bóng R1**; 8 bóng xanh chia vào **R2/R3** (tay tới R2 biên 17,3 mm, R3 biên 10,2 mm — đã tính lại, khớp builder). 4 bóng cam vào Khu Chữa Cháy như cũ. Tổng 12 bóng + cờ trong 180 s (setup 10 s + cắm cờ ~20 s + 4 lượt × ~30 s + dự phòng).
- Sức chứa rãnh: mỗi rãnh chứa ~20–25 bóng theo thẩm định môi trường — đủ cho 4 bóng xanh/rãnh, nhưng **xác nhận lại từ luật V4** (mỗi rãnh tính điểm tối đa bao nhiêu bóng) trước khi chốt phân bổ R2/R3. Nếu luật giới hạn bóng tính điểm/rãnh thì báo lại Mi na, không tự chốt phân bổ vượt luật.
- Tổng điểm mới: tính từ `SCORING_TABLE` trong code, ghi rõ trong sim + báo cáo; mục tiêu giữ 110đ. **Không ghi tổng điểm mới vào brief nếu chưa tính từ bảng điểm.**
- Sửa trong code: timeline sim, `simulateMatch`, bảng điểm hiển thị trong app (ControlDock/BottomControlDock) phải theo timeline mới (không để "/110đ" với phân bổ cũ).

### 2.3. R01 mọi tư thế — D-P0-03, D-P0-04, D-P0-05, D-P1-03 (Mặt 2)

- **Cất (D-P0-03, cũ 485,6 mm):** sửa cả hai đầu — (a) băng 45° bỏ vươn sau puli 126,6 mm; (b) đổi cách cất cờ: gập lá cờ sát thân / dời điểm kẹp trên cột cờ xuống thấp sao cho cờ/tay lúc cất **không vươn trước khung quá ~5 mm**. Mục tiêu đo bằng code: **cất ≤295 mm** (biên ≥5 mm).
- **Cắm cờ (D-P0-04, cũ 701,1 mm):** kẹp tiếp cận lỗ từ trên/xiên, **không đẩy kẹp 90 mm quá tâm lỗ** như hiện tại. Mục tiêu: **cắm cờ ≤500 mm có biên** (đo bằng code từ điểm trước nhất thật, kể cả kẹp + lá cờ). Ghi rõ biên còn lại sau khi sửa.
- **Đặt bóng R2/R3 (D-P0-05, cũ 576,6 / 606,6 mm):** sau khi sửa băng + cách cầm bóng, đo lại bằng code; mục tiêu **≤500 mm có biên**. Không đặt R1 nữa nên không còn số R1.
- **Sai số sân R07 ±25 mm (D-P1-03):** biên cắm cờ phải còn dương cả khi lỗ xa thêm 25 mm (mục tiêu cũ 484,5 mm → 509,5 mm là vượt). Ghi rõ trong `bang-R01-cong.md`: biên danh nghĩa + biên khi lỗ +25 mm + quy tắc lái bắt buộc (áp mặt trước vuông góc chân núi trước khi cắm).
- Cập nhật `fabrication/bang-R01-cong.md` + bảng R01 trong app theo số đo MỚI bằng code (không giữ số cũ 485,6/701,1/536,7–606,6 sau khi sửa — các số đó chỉ còn giá trị lịch sử trong báo cáo vòng 2).

### 2.4. Hết va chạm — D-P0-05a, D-P1-10, D-P1-07 (Mặt 5 + Mặt 3)

- Dời vị trí các cụm để **0 cặp xuyên nhau ở trạng thái lắp ráp (explode 0%) VÀ ở các mức explode trung gian (25/50/75%)** — quét lại bằng scanner của app + quét độc lập. Các cặp bắt buộc sửa: B01↔C05 (31,7 mm), B01↔C01 (30 mm), B01↔C03 (30 mm — con lăn tâm (110,45) r=30 chồng puli chân tâm (97,4,26) r=20, khoảng cách tâm chỉ 22,8 mm), A01↔C01 (28,5 mm — băng về xuyên sàn X 31,6–45,9), C01↔G01 (24 mm — băng về xuyên mạch X 8,8–20,2; mạch có thể phải dời khỏi đường băng về, chờ V-1 để chốt gá), C02↔D01 (10,5 mm — gờ quét qua đáy khay), A01↔C04 (4,8 mm), E04↔F01 (3–4 mm — dời điểm kẹp/dĩa đế cờ), A01↔C03 (1,6 mm) + 12 cặp nhỏ còn lại.
- Hướng phân rã (D-P1-10): sửa hướng A02 (nắp bay lên 60p trong khi cụm vai chỉ lên 30p → A02↔E01 tăng tới 22,6 mm khi explode) — thiết kế lại hướng/tốc độ phân rã sao cho va chạm không tăng theo mức explode.
- **Không được** đưa va chạm thật vào danh sách cho phép `EXPECTED_CONTACT_PAIRS` để "giấu" số — danh sách này chỉ chứa tiếp xúc có chủ đích (vd tiếp xúc tiếp tuyến 0 mm).

### 2.5. Kẹp S3 mở ≥40 mm trong mô hình — D-P0-09, D-P1-17, D-P1-09 (Mặt 4)

- Ngón kẹp E03 phải **cử động thật theo tham số S3** trong mô hình (mở/khép có biên độ đo được), khe mở tối đa **≥40 mm** (hiện 38 mm < bóng Ø40), khép tới Ø10 để giữ cột cờ. Tiếp xúc bóng tại/dưới xích đạo để tự khóa hình học; nếu không mở đủ thì lót cao su ngón kẹp (μ ≥ 0,55) là phương án dự phòng — ghi rõ đã chọn phương án nào và đo lại.
- Cao độ thả (D-P1-09): mô hình hoá đúng quy trình **"đặt, không thả rơi"** — thả ≤20,8 mm trên đáy R2/R3 (R1 không dùng nữa); sim phải hạ cốc tới sát đáy rãnh rồi mới mở kẹp.
- Vùng lửa (D-P1-17): sau khi sửa kẹp + timeline, đo lại tầm với vùng lửa (cũ 299,2 mm, biên chỉ 0,8 mm < dung sai ±1,5 mm). Nếu biên vẫn < dung sai thì **báo lại Mi na** (không tự nới tay, không giấu biên) — đây là điểm cần quyết thêm, không phải lỗi sửa âm thầm.

### 2.6. STL đúng hình học — D-P0-06 (Mặt 3)

- **Sửa gốc lỗi trong `exportModuleStl` (`bot1ModelABuilder.ts`):** clone mesh rồi `applyMatrix4(mesh.matrixWorld)` trong khi clone vẫn giữ transform local → transform local bị áp 2 lần (vị trí ×2, góc quay nhân đôi). Cách sửa đúng: **reset transform của clone về identity trước khi áp `matrixWorld`** (hoặc gán trực tiếp `clone.matrix.copy(mesh.matrixWorld)`). Kiểm tra lại hàm bằng unit-check: xuất 1 mesh đã biết vị trí, đo bbox, đối chiếu với vị trí thật trong mô hình.
- **Xuất lại toàn bộ 9 STL** (B1_A04, B1_B01, B1_C03, B1_D02, B1_E03, B1_E04, B1_G01, B1_G02, B1_H01) **sau khi sửa va chạm + băng 45°** (hình học đổi thì STL cũ hết hiệu lực). Mỗi file kiểm bằng **bbox đo trực tiếp sau khi xuất** (đối chiếu kích thước mô hình): ghi bảng bbox vào `fabrication/stl/stl-list.md`.
- Sửa mâu thuẫn hồ sơ: `stl-list.md` ghi "chưa có file STL nào" trong khi báo cáo R01 liệt kê 9 file "đã xuất" — danh sách đúng sau Lệnh 03: **số file STL dùng được = số file đã xuất lại đúng + đo bbox khớp**; file nào chưa xuất lại thì ghi rõ "chưa xuất lại", không ghi "đã xuất".
- Lưu ý CG-2: STL chỉ xuất từ mảnh đã chốt kích thước; mảnh "chưa đo" không xuất STL (giữ "chưa đo — phải đo thật").

### 2.7. Bản vẽ A03 một nguồn — D-P0-07, D-P2-02 (Mặt 3)

- **Một nguồn duy nhất** sinh cả SVG và DXF cho A03: cùng kích thước **280×240 mm** (sửa SVG đang sai 280×260), cùng tập lỗ, **CÓ bay bánh xe Ø80** (vùng X −80..0, Z 0..80 — bánh chìm vào hông nếu không có bay). Sửa `gen_laser_svg.py` và `exportLaserDxf` để cùng đọc một định nghĩa tấm (hoặc một trong hai sinh ra cái còn lại) — sau Lệnh 03, SVG và DXF của cùng một tấm **không được lệch nhau** (kích thước, lỗ, bay).
- **Cấm bịa lỗ:** 4 lỗ Ø3 trong SVG cũ là tự bịa (spec ghi `holes: []` — chưa đo). Lỗ bắt trên A03 giữ "chưa đo — chưa cắt" cho tới khi đo thật vị trí lỗ trục băng/con lăn. Bay bánh xe là hình học từ mô hình (bánh Ø80 tại vị trí đã biết trong code), không phải lỗ bịa — được phép vẽ.
- A01 (D-P2-02): sửa vị trí đánh dấu bay con lăn trong SVG (đang ở giữa tấm, phải ở mép trước X=80) — nét đứt tham chiếu, sửa chú giải trước khi giao học sinh.
- Đối chiếu chéo CG-3: sau khi sửa, đối chiếu tọa độ lỗ bắt giữa các mảnh lắp chung (A01/A02/C04/D01...) trong hồ sơ — lỗ nào chưa đối chiếu được thì ghi rõ, không ghi "đã khớp" khi chưa kiểm.

### 2.8. Sim tương tác thật — D-P0-10, D-P1-08 (Mặt 4)

- **Bỏ animation kịch bản gán màu:** màu bóng trong sim chỉ được xác định bởi **TCS3200 đọc bóng đã dừng** tại cửa đọc (K-A3: bóng dừng ~0,5 s rồi mới đọc; đọc sai thì mặc định thả cam). S5/S4 chỉ chuyển trạng thái theo trạng thái sim (bóng đã dừng + đã đọc), không theo timeline cố định.
- **Vật lý thật trong sim:** bóng lăn trên băng theo góc 45° (gia tốc lăn ngược 6,31 m/s² khi dừng băng), gờ giữ bóng (khoảng cách gờ ≤30 mm), bóng rơi/lăn vào khay theo trọng lực, kẹp giữ bóng bằng tiếp xúc (không parent cứng bóng vào kẹp — bóng tuột nếu kẹp mở sớm hoặc khe < Ø40). Tay mang bóng theo IK 2 bậc thật (không gắn cứng).
- **Chạy đủ 180 s theo timeline mới** (không R1): setup 10 s + cắm cờ ~20 s + 4 lượt × ~30 s + dự phòng; ghi lại được video/WebM hoặc log từng lượt (bóng nào, đọc màu gì, vào rãnh nào, điểm nào). Sim phải **chứng minh được K-A2** (băng 45° không kẹt/lăn ngược trong 20 bóng liên tục, kể cả dừng băng giữa chừng) **và K-A3** (đọc màu khi bóng dừng, ≥19/20 đúng mỗi màu) ở mức mô phỏng — thử bóng thật vẫn là việc đo thật khi có băng thật, sim không thay thế.
- Giữ nguyên: build `tsc --noEmit` + `vite build` phải pass; quét va chạm chạy lúc mở app; phân rã/lắp lại 12 bước; scanner báo 0 cặp xuyên mới được tính là xong §2.4.

### 2.9. Hồ sơ chế tạo đồng bộ — D-P1-04, D-P1-05, D-P1-06, D-P2-04, D-P2-03, D-P2-07 (Mặt 3 + Mặt 6)

- **BOM có tổng (D-P1-04):** thống nhất MỘT tuyến mua — mạch ThingBot lẻ + động cơ TT lẻ (KIT 2.999.000₫ chỉ tham khảo, KHÔNG tính vào tổng); `PRICED_BOM` trong app và `bom.md`/`bom.csv` phải khớp nhau (cùng tuyến, cùng tổng phần đã có giá). Tổng tuyệt đối chỉ chốt khi đủ giá thật; phần chưa có giá ghi rõ "chưa có giá", không cộng tạm.
- **11 mảnh chưa đo (D-P1-05):** giữ nguyên "chưa đo — phải đo thật" trong mọi file (spec, BOM, bản vẽ, lap-rap). Không xuất STL/bản vẽ cắt từ số chưa đo.
- **Danh sách "cắt được ngay" (D-P1-06):** chỉ A01 + D03 cho tới khi băng 45° + R01 mới được đo xong; C04/D01 chỉ cắt sau khi băng mới chốt vị trí khay/thành dẫn.
- **lap-rap.md (D-P2-04):** bổ sung cảnh báo va chạm cụ thể từng bước (B01↔C03, C01↔G01, C02↔D01, bánh xe–A03) và thứ tự lắp tránh kẹt; sau khi sửa xong va chạm thì cập nhật cảnh báo theo trạng thái mới (không để cảnh báo cũ về lỗi đã sửa).
- **Tối ưu vật liệu (D-P2-03, Mặt 6):** băng 45° ngắn hơn 80,6 mm đã gọn hơn (D-P1-12 được sửa theo Q1). Thêm: ghi rõ chứng minh chọn Formex 10 mm (vì sao không 5 mm) HOẶC khoét lỗ giảm nhẹ ở tấm không chịu lực — chọn 1 trong 2, có số (khối lượng tiết kiệm được), không ghi chung chung.
- **Vị trí pin/mạch (D-P2-07):** chốt vị trí G01/G02 trên bản vẽ sau khi dời mạch khỏi đường băng về (chờ V-1 để chốt gá rãnh ±15 mm); CoG Z ghi rõ "chưa biết" cho tới khi cân (M-m).

### 2.10. server.ts bản Mẫu A — Q8

- Viết lại `server.ts` (prompt AI Engineer) cho **Bot 1 / Mẫu A**: cơ cấu băng nghiêng 45° + tay 2 bậc, 23 mảnh A01..H02, Lệnh 03, không súng, không leo, không vít tải/tháp xoay. Kiểm tra bằng grep: 0 chuỗi "Mẫu B"/"vít tải"/"tháp xoay"/"Bot 2" trong file mới.
- Lưu ý: file hiện tại trên remote là của Bot 2 — **Mi na sẽ xóa** (không nằm trong phạm vi Lệnh 03). Agent xây dựng chỉ cần viết file mới đúng danh tính trong local.

## §3. CÁCH KIỂM (builder tự kiểm trước, verifier kiểm lại độc lập)

| Hạng mục | Builder chứng minh bằng | Verifier kiểm lại bằng |
|---|---|---|
| Băng 45° vừa hộp | Số đo footprint + cất trong code (`measureR01`), K-A2 mô phỏng 20 bóng | Tính lại Python độc lập từ code (góc/dài/chạy ngang/nâng) |
| Timeline mới, điểm mới | Sim 180 s chạy hết + log từng lượt + tổng điểm từ `SCORING_TABLE` | Tính lại điểm từ luật/bảng điểm, đối chiếu log sim |
| R01 mọi tư thế | Bảng đo bằng code ở mọi tư thế (cất/cắm/đặt R2/R3), kể cả lỗ +25 mm | Đo lại độc lập bằng Python từ tọa độ mô hình |
| 0 va chạm | Scanner của app: 0 cặp ở 0% + 25/50/75% explode | Script OBB+SAT độc lập |
| Kẹp ≥40 mm + S3 cử động | Đo khe kẹp trong mô hình ở mở tối đa + video/log S3 đóng/mở | Đo lại từ code + chạy sim gắp/thả 20 lần |
| Sim tương tác | Sim chạy 180 s, bóng di chuyển theo vật lý/cơ cấu, K-A2/K-A3 có số liệu mô phỏng | Chạy lại sim, kiểm màu bóng chỉ đổi sau khi đọc |
| STL đúng | Bảng bbox đo sau xuất của cả 9 file | Đọc trực tiếp file STL, đo bbox độc lập |
| A03 một nguồn | SVG ↔ DXF đối chiếu (kích thước/lỗ/bay khớp nhau) | Đếm thực thể DXF + element SVG độc lập |
| Build + danh tính | `tsc --noEmit` 0 lỗi, `vite build` pass, 5 dấu danh tính PASS | Chạy lại build, grep 5 dấu |

## §4. GIỮ NGUYÊN (không sửa, không bịa)

- V-29 (lỗ cờ núi thật), V-9 (stall servo), V-3 (TT thật), V-1 (mạch thật), M-m (cân tay/robot + CoG): **CHƯA ĐO** — mọi số phụ thuộc chúng giữ dạng tham số + "chưa đo — phải đo thật". Riêng V-29 chặn mọi số cắm cờ: nếu lỗ >237 mm thì tính lại tay cờ, báo Mi na.
- K-A2/K-A3/K-A5/T7/T2 (thử bóng thật, cắm cờ thật): làm khi có phần cứng thật — không thay bằng số mô phỏng trong hồ sơ chế tạo.
- 5 dấu danh tính (`phan-dinh-danh-tinh-bot.md`): kiểm trước mọi lần giao file; 1 dấu lệch là DỪNG.
- Không súng, không leo, không linh kiện cấm; đúng 1 mạch ThingBot, tối đa 4 TT, tối đa 5 servo, 2×18650; bóng Ø40.

## §5. TÀI LIỆU ĐI KÈM LỆNH 03

1. File này: `docs/lenh-cai-tien-03.md` (repo Bot 1).
2. `docs/concepts_3_mau.md` (**bản copy của repo Bot 1**) — §A đã cập nhật theo Q1/Q2/Q3: băng 45° dài ~339 mm, giữ khay Z~280; timeline không R1; R01 đo lại bằng code. **Bản master trong `research_notes/` KHÔNG sửa** — Mi na đối chiếu sau.
3. Báo cáo kiểm chứng vòng 2 (440 dòng) — nguồn của mọi mã D trong §2.
4. Sau Lệnh 03: đội Bot 1 giao lại → kiểm chứng độc lập chấm lại 7 mặt → Mi na kiểm chứng rồi đẩy git → hội đồng thẩm định vòng 2 chính thức (7 mặt) trên bản đã đẩy.

## §6. ĐIỀU KIỆN VÀO VÒNG THẨM ĐỊNH LẠI (cập nhật từ §11 báo cáo vòng 2)

1. Băng 45° + cách cất/cắm cờ đã sửa xong trong mô hình; R01 đo bằng code: cất ≤295 mm, cắm ≤500 mm có biên, đặt R2/R3 ≤500 mm có biên.
2. 0 cặp xuyên nhau ở 0% và các mức explode trung gian; kẹp mở ≥40 mm có cử động S3 thật.
3. `exportModuleStl` đã sửa + 9 STL xuất lại đúng (bbox khớp); A03 một nguồn (SVG ↔ DXF khớp, có bay bánh xe).
4. Sim tương tác thật chạy đủ 180 s theo timeline mới (K-A2/K-A3 có số liệu mô phỏng).
5. Đo xong V-29 (chặn) + V-9/V-3/V-1/M-m; BOM có tổng chi phí (phần đã có giá).
6. Push code lên repo sau khi Mi na kiểm chứng lại (không push khi còn P0).

**Cấm cắt laser / in 3D loạt cho tới khi đủ 6 điều kiện trên.** Chỉ A01 + D03 được cắt trước.

## §7. KẾT QUẢ LỆNH 03 (02/12/2026 — sau kiểm chứng độc lập, xem `research_notes/.../vong2-bot1/kiem-chung-lenh03.md`)

**Verdict kiểm chứng độc lập: CHƯA ĐẠT — 4 P0 / 6 P1 / 7 P2. Điểm thật mới: 0đ / 140đ** (vòng 2: 90đ/110đ — điểm thật GIẢM vì kiểm sâu lộ 3 chặn mới mà vòng 2 chưa thấy). Trần sau khi sửa 4 P0 là 140đ. **KHÔNG push git** — còn P0.

### Đã sửa xong và kiểm chứng khớp (đội báo = đo lại độc lập)
- Băng 45°/339,4 mm vừa hộp cất (vuông nhỏ nhất 254,6 < 300); R2 454 / R3 484 ĐẠT; timeline không R1, tổng robot 140đ (cờ 20 + R2 40 + R3 60 + cam 20), luật V4 cho phép 4+4 xanh (không giới hạn bóng tính điểm/rãnh).
- Va chạm: 0 cặp >1 mm ở cả 4 mức explode 0/25/50/75 (253 cặp/mức, scanner app + SAT độc lập không allowlist — trừ 2 cặp allowlist giấu lỗi thật, xem P0/P1 dưới).
- Kẹp E03 mở 44,0 / khép 10,0 mm, ngón cử động thật 17,0 mm/bên (lỗi gốc: khe đo theo tâm, khe trong chỉ 38 mm).
- STL 9/9 khớp mô hình (lệch ≤0,015 mm do làm tròn); A03 một nguồn SVG↔DXF khớp (280×240, lỗ Ø10,5, bay Ø80); D01 laser tái sinh; server.ts đúng Mẫu A (đã sửa nốt 3 số cũ Ø60/110đ sau kiểm chứng); hồ sơ đồng bộ 13 CHỐT + 10 CHƯA ĐO; sim vật lý mới 11 PASS/0 FAIL chạy lại được.
- Phân xử R07 (kiểm chứng): R3 484+25=509 **không phải vi phạm** (robot tự lái tới gần rãnh; R07 là sai số vị trí cả cụm sân) — hồ sơ cũ cộng sai; cờ xấu nhất **520,0** (lỗ +9,5 theo TiFa), không phải 535,5. `bang-R01-cong.md` CHƯA sửa theo phân xử này — để Lệnh 04 sửa (N-P1-02).

### 4 P0 còn lại (mỗi cái một mình đủ đưa điểm về 0) — sang Lệnh 04
| Mã | Nội dung | Số đo |
|---|---|---|
| N-P0-01 | Tư thế cất cần gập khuỷu **149,1° > S2 0–135°** (định nghĩa `elbowBendDeg` trong code ghi rõ giới hạn 0–135°; `setArm` không chặn giới hạn nên mô hình âm thầm vẽ tư thế servo không đạt được) | Cất khả thi gần nhất (chặn khuỷu 135°): **308,9 mm > 300** |
| N-P0-02 | Cắm cờ **510,5 mm > 500**; sàn cứng 506,5 (đế cờ Ø44 + tâm lỗ 344,5); lỗ xa nhất → 520,0 | Vượt 10,5 (danh nghĩa) / 6,5 (sàn cứng) |
| N-P0-03 | **Tấm đáy A01: bản vẽ laser ≠ mô hình** — bản vẽ 1 tấm đặc 280×280 (1 bay 60×120 + 4 lỗ Ø3); mô hình 3 mảnh với giếng hở X 40..140. Bánh + mô-tơ TT xuyên tấm đáy (OBB 21,0 mm, allowlist giấu nên vòng 2 ghi A01 "ĐẠT"); nhánh về băng bị tấm theo bản vẽ chặn tại X≈43..55 | A01↔H01 21,0 mm (SAT không allowlist) |
| N-P0-04 | **Khâu băng→khay đứt:** bóng rời băng chồng puli đỉnh 14,0 mm (sửa đúng hình học vẫn 6,1 mm), cấn sàn khay 1,9 mm, dừng cách cổng đọc ~19 mm **không có cơ chế đẩy**; sim dùng `FEED_SPEED_MM_S = 60` bịa (chính code ghi "CHƯA CÓ trong spec/code") nên 11 PASS không chứng minh được chuỗi thật | Bóng dừng X≈−117, cổng đọc −98, vị trí gắp −75 |

### P1/P2 còn lại (tóm tắt — chi tiết xem báo cáo kiểm chứng §3)
- N-P1-01 vùng lửa biên 0,83 mm (đổi tư thế đặt trong ô 600×600 là xong, không cần sửa tay).
- N-P1-02 hồ sơ phân xử R07 sai (R3 509, cờ 535,5) — sửa `bang-R01-cong.md` theo §7 phân xử trên.
- N-P1-03 BOM trong app ≠ BOM trên giấy: `PRICED_BOM` trong code vẫn tính KIT TT 2.999M = 3.958M, trái một tuyến mua duy nhất (mạch + TT lẻ); `bom.md` đã đúng (1.269–1.348M, TỔNG KHÔNG CHỐT).
- N-P1-04 trục puli đỉnh không có giá đỡ (tâm Z=284, cao hơn mép A03 280 đúng 4 mm) — cần thiết kế giá đỡ riêng.
- N-P1-05 cột cờ xuyên đầu đoạn tay E02 5,0 mm ở tư thế cất (allowlist ghi sai "không xuyên thật") — dời điểm kẹp cờ khỏi cổ tay 10–15 mm hoặc khoét lõm đầu E02.
- N-P1-06 puli đỉnh Ø28 chưa chứng minh đai uốn được (V-3 chặn).
- P2: N-P2-01 khe quanh mạch G01 chỉ 1–4 mm (A04 1 mm, TT 1 mm, lốp 4 mm); N-P2-02 8/9 STL từ mảnh CHƯA ĐO (bản nháp, cấm in loạt); N-P2-03 cặp ≤1 mm còn lại chấp nhận được + C03↔C04 3,5 mm (cắt ngắn C04 5 mm) + D01↔D02 6,0 mm (chốt bản lề S5 — ghi lỗ Ø6 vào bản vẽ D01); N-P2-04 chưa chứng minh Formex 10 mm (vs 5 mm); N-P2-05 đồng bộ chữ (đã sửa nốt sau kiểm chứng: server.ts Ø60/110đ, index.html og:description 35°/110đ, bom.csv B01 Ø60, concepts §A.5 110đ→140đ); N-P2-06 Vite cảnh báo chunk-size; N-P2-07 sim chưa kiểm đủ (5 bóng/1 lần đọc/1 lần đặt, chưa chạy đủ 180 s); N-P2-08 số lăn ngược không nhất quán: 6,31 (sim/spec) ↔ 6,93 (lap-rap) ↔ 4,16 (bóng rỗng lăn thật) — phải hiệu chuẩn bằng K-A2 thật; bóng ở chân băng s<30 khi dừng băng không có gờ đỡ (2 gờ đầu đã bỏ) → có thể lăn ngược hết về chân và rơi.

### Điều kiện vào vòng thẩm định lại (cập nhật từ §6)
1. Sửa xong 4 P0 + P1 puli Ø28/giá đỡ; R01 đo bằng code: cất ≤295 (trên tư thế servo đạt được), cắm cờ ≤500 có biên, R2/R3 ≤500 có biên.
2. 0 cặp xuyên nhau ở 0% và các mức explode trung gian **kể cả khi bỏ allowlist kiểm lại** (A01↔H01, E02↔F01 đã xử lý); kẹp mở ≥40 mm giữ nguyên.
3. `PRICED_BOM` trong code khớp `bom.md` (một tuyến mua, không tính KIT); concepts §A.5 + server.ts + index.html + bom.csv đồng bộ 140đ / băng 45° / con lăn Ø34 / kẹp 44 mm (đã xong phần chữ).
4. Sim chạy đủ 180 s theo timeline mới với cơ chế đẩy khay thật (không hằng số bịa); K-A2/K-A3 có số liệu thử bóng thật.
5. Đo xong V-29 (chặn) + V-9/V-3/V-1/M-m; BOM có tổng chi phí phần đã có giá.
6. Push code lên repo sau khi Mi na kiểm chứng lại (không push khi còn P0).

**Cấm cắt laser / in 3D loạt cho tới khi đủ 6 điều kiện trên.** Danh sách "cắt được ngay" hiện chỉ còn **D03** (A01 đã bị loại cho tới khi sửa xong bản vẽ).
