# TRÌNH TỰ LẮP RÁP — BOT 1 / MẪU A

- **Bot:** Bot 1 "ThingBot 01" — repo `ltliem89/fanroc-bot2` — Mẫu A (băng nghiêng + tay 2 bậc, KHÔNG leo)
- **Nguồn:** Lệnh 02 §3.4 (CG-6) — ngày 02/12/2026
- **Nguyên tắc:** lắp theo đúng thứ tự 6 giai đoạn dưới đây. **Không cắt mảnh CHƯA ĐO
  (A04, B01, B02, C03, E03, E04, G01, G02, H01, H02) trước khi đo xong theo §4
  Lệnh 02** — các bước liên quan đến mảnh CHƯA ĐO được đánh dấu ⏳ và chỉ làm sau khi
  đã điền số thật vào bản vẽ/STL. A03 đã CHỐT lát 12 (280×240) — được cắt. Trước mỗi bước: soi tọa độ lỗ bắt trên bản vẽ —
  lỗ của 2 mảnh lắp với nhau phải khớp nhau (CG-6). Không có bước nào "lắp không được":
  nếu lỗ lệch thì dừng lại, đo lại, không khoan bừa.
- **Đồng bộ Lệnh 04 (02/12/2026):** băng 45°/335,2 mm (puli đỉnh trượt 4,2 mm dọc băng về −127, mép sau −141), 10 gờ, nắp A02 6 hộp,
  khay D01 vách 96 mm (sàn là nắp A02), D02/D03 vị trí mới, A03 mirror tấm phải,
  mạch G01 góc sau-trái, kẹp E03 mở 44,0 mm; ốc M3×6 còn 20 (tổng ốc 84).

**Dụng cụ chung cả quá trình:** tua vít đầu Bake (+), tua vít đầu dẹt (−), kìm nhọn,
kìm cắt, thước lá / thước kẹp (±0,5 mm), bút dấu, khăn lau, khay đựng ốc M3.
**Ốc dùng chung:** toàn bộ ốc M3 theo bảng cuối file (tổng 84 ốc + 60 đai ốc + 60 vòng đệm).

---

## Giai đoạn 1 — Khung thân: A01 → A04 → A02

| Bước | Việc làm | Mã mảnh + ốc M3 | Dụng cụ | Lưu ý kẹt |
|---|---|---|---|---|
| 1.1 | Đặt tấm đáy A01 lên bàn phẳng, mặt có chữ hướng xuống sàn. Kiểm tra 4 lỗ góc M3 (cách mép 15 mm) thông suốt, không ba-vớ. | A01 ×1 | Thước lá, mũi khoan tay 3 mm (doa lỗ nếu cần) | Lỗ laser có thể còn ba-vớ — doa nhẹ, không nong rộng quá Ø3,5 mm |
| 1.2 | Dựng 4 giằng góc A04 vào 4 góc đáy, mỗi giằng 1 ốc đáy. ⏳ A04 CHƯA ĐO — làm bước này sau khi đo chiều cao khung + cân tải (G-P2-06). | A04 ×4; M3×16 ×4 | Tua vít Bake | Giằng phải đứng thẳng góc 90° với đáy — kê ê-ke kiểm tra trước khi siết chặt |
| 1.3 | Dựng 2 tấm hông A03 (trái/phải) lên đáy, bắt mỗi hông 2 ốc đáy. A03 CHỐT (280×240, lát 12) — được cắt. ⏳ Lỗ bắt vít CHỜ ĐO — chưa khoan lỗ bắt trên hông, chỉ bắt tạm 2 ốc đáy theo vị trí đo trên khung ráp thử. | A03 ×2; M3×10 ×4 | Tua vít Bake, ê-ke | **Tấm phải mirror qua u=140 khi cắt** (không cắt 2 tấm giống hệt — lỗ trục puli chân sẽ lệch đối xứng). Bay bánh Ø80 là khấc bán nguyệt ở mép đáy (tâm bay đúng mép đáy). Lỗ trục puli chân Ø10,5 (u 69,6; v 12,5) hướng vào trong khung, không lắp ngược mặt |
| 1.4 | Đặt tấm nắp A02 lên trên hông + giằng: bắt 4 ốc góc nắp vào giằng (M3×16) + 4 ốc nắp vào hông (M3×10). Kiểm tra khung không võng > 5 mm khi ấn tay xuống nắp. | A02 ×1; M3×16 ×4; M3×10 ×4 | Tua vít Bake | **Thứ tự:** bắt ốc chéo góc (góc 1 → góc 3 → góc 2 → góc 4) để khung không lệch; siết vừa tay rồi mới siết chặt lượt 2. Nắp có 6 hộp (Z 270–280): rãnh băng X −140..−109, Y −71..71 + 2 rãnh hẹp X −109..−59, Y ±(59..71) phải nằm đúng phía trên đường băng — đo lại trước khi siết chặt. **Mặt trên nắp làm đáy khay D01** (phần trước) — giữ mặt nắp phẳng, không bắt ốc lồi vào vùng khay |

**Kiểm tra cuối giai đoạn 1:** khung 280 × 280 đứng vững; nắp song song đáy (đo 4 góc, chênh ≤ 1 mm); không ốc nào lồi quá mặt trong khung (ốc lồi sẽ chạm băng/tay).

## Giai đoạn 2 — Truyền động: H01 → G02 → G01

| Bước | Việc làm | Mã mảnh + ốc M3 | Dụng cụ | Lưu ý kẹt |
|---|---|---|---|---|
| 2.1 | Lắp 2 gá TT H01 vào 2 hông khung (mỗi gá 4 ốc), gắn động cơ TT M1/M2 + bánh xe. ⏳ H01 CHƯA ĐO — làm sau khi đo TT thật (V-3). | H01 ×2; M3×10 ×8 | Tua vít Bake | Bánh xe chìa trước khung bao nhiêu quyết định gap tì núi (S-P2-02) — đo vị trí bánh theo Y và ghi lại; 2 bánh phải đồng trục, quay trơn không cạ hông |
| 2.2 | Lắp bánh phụ/bi cầu sau H02. ⏳ H02 CHƯA ĐO — làm sau khi cân robot (M-m). | H02 ×1 | Tua vít Bake | Robot phải đứng vững khi tay vươn xa nhất, không lật về trước — thử nghiêng khung 15° sau khi lắp |
| 2.3 | Đặt khay pin G02 (2 cell 18650) vào khung, bắt 4 ốc. ⏳ G02 CHƯA ĐO — vị trí khay đo sau (đặt thấp, gần tâm để CoG Z thấp). | G02 ×1; M3×10 ×4 | Tua vít Bake | **Cấm hàn dây trực tiếp vào cực pin (RE03).** Pin đúng 2 cell, ≤ 9 V danh định. Dây pin đi gọn, không chạm trục băng/puli |
| 2.4 | Lắp gá mạch G01 (rãnh trượt ±15 mm) + mạch ThingBot, bắt 4 ốc vào rãnh. ⏳ G01 CHƯA ĐO — làm sau khi đo mạch thật (V-1). **Vị trí mới (lát 9): góc sau-trái, tâm (−90, −79), X −140..−40, Y −114..−44, Z 58–68 (mạch)** — KHÔNG đặt ở vị trí cũ X −20..80 (nhánh về băng 45° xuyên qua đó). | G01 ×1; M3×8 ×4 | Tua vít Bake, thước kẹp | Gá rãnh cho phép trượt ±15 mm — **không khoan lỗ cố định** theo số chưa xác minh; trượt mạch về vị trí cân bằng CoG rồi mới siết; ghi tọa độ mạch lên bản vẽ (G-P2-06) |

**Kiểm tra cuối giai đoạn 2:** xe chạy thử bằng tay (đẩy nhẹ): 2 bánh chủ động + bánh phụ lăn đều, không kẹt; mạch + pin không chạm nhau, không chạm hông.

## Giai đoạn 3 — Cơ cấu hút/truyền: B02 → B01 → C03 → C01 → C02 → C04 → C05

| Bước | Việc làm | Mã mảnh + ốc M3 | Dụng cụ | Lưu ý kẹt |
|---|---|---|---|---|
| 3.1 | Lắp 2 gá trục con lăn B02 vào 2 hông (mỗi gá 2 ốc), tâm trục Z=22, tại mặt trước khung. ⏳ B02 CHƯA ĐO — Ø trục/lỗ theo ổ bi/khớp nối M3 có sẵn. (SỬA số cũ Z~45 — con lăn Ø34 tâm Z=22, khe hút 5 mm.) | B02 ×1 bộ; M3×8 ×4 | Tua vít Bake | Gá 2 bên phải đồng tâm — luồn trục qua cả 2 gá kiểm tra trước khi siết; trục quay trơn |
| 3.2 | Lắp con lăn B01 vào trục, nối động cơ TT M3. ⏳ B01 CHƯA ĐO — Ø lõi + dày cao su đo theo K-A2. | B01 ×1 | Tua vít, kìm | Khe hút sát sàn ~5 mm — kê thước lá 5 mm dưới con lăn kiểm tra; con lăn không chạm sàn, không chạm hông |
| 3.3 | Lắp 2 puli + 2 trục băng C03: puli chân Ø40 tâm (70,4; 52,5), puli đỉnh Ø28 tâm đỉnh băng (−127, 281); khoảng cách tâm 2 puli ~302,0; **góc băng 45°, dài 335,2 mm**. ⏳ C03 CHƯA ĐO — Ø puli theo đai C01 mua thật + TT thật (V-3). **Lệnh 04 N-P0-02:** puli đỉnh trượt 4,2 mm dọc băng về phía chân (từ (−130, 284)) để mép sau về −141 — đai cần **căng lại ~8,5 mm vòng** (chỉnh bằng giá đỡ puli chân hoặc con lăn căng) trước khi chạy thử. | C03 ×1 bộ | Tua vít Bake | **Góc băng chốt 45° duy nhất** (không phải 35° cũ, không phải 35–40°). Puli 2 đầu phải song song — đai chạy lệch sẽ tuột khỏi puli; kiểm tra bằng cách quay puli tay 10 vòng. **CHỜ QUYẾT: trục puli đỉnh KHÔNG được A03 đỡ** (tâm Z=281, cao hơn mép tấm A03 280 đúng 1 mm) — chưa lắp giá đỡ tạm, chưa tự thêm giá đỡ; chờ quyết phương án giá đỡ riêng |
| 3.4 | Luồn dây đai C01 quanh 2 puli, căng vừa (ấn giữa đai lõm ~5 mm). | C01 ×1 | Tay, thước lá | Đai không quá căng (nặng tải M4) và không quá chùng (trượt puli). **Quy tắc vận hành (Lệnh 04): KHÔNG dừng băng khi có bóng dưới s=30** — bóng ở chân băng có thể rơi khỏi băng (sim: rơi ở 7/12 pha lên băng); bóng ở s≥30 an toàn (gờ chặn lăn ngược tối đa 30 mm; sim rollback tối đa 4,0 mm khi dừng băng; gia tốc lăn ngược 4,16 m/s² — bóng rỗng lăn không trượt, số cũ 6,93 đã bỏ; chưa hiệu chuẩn — chờ K-A2) |
| 3.5 | Bắt 10 gờ đẩy C02 lên mặt đai, khoảng cách tâm–tâm 30 mm, mỗi gờ 2 ốc. | C02 ×10; M3×6 ×20 | Tua vít Bake | Gờ cao ≥ 15 mm; gờ phải thẳng góc với đai — gờ lệch sẽ gạt bóng lệch sang thành dẫn; kiểm tra từng gờ sau khi bắt |
| 3.6 | Lắp 2 thành dẫn hướng C04 hai bên băng (mỗi tấm 5 ốc). C04 dài 247,3 mm (tới X≈73). | C04 ×2; M3×10 ×10 | Tua vít Bake | Khe giữa thành và mép băng ≤ 2 mm; thành cao 40 mm trên mặt băng. **Lắp thành SAU khi luồn đai** — lắp trước sẽ không luồn được đai qua |
| 3.7 | Lắp tấm chặn cong C05 ở chân băng (2 ốc vào mỗi thành dẫn, tổng 4 ốc). ⏳ Cung đáy C05 chờ đo C03 — cắt cung sau khi đo puli thật. | C05 ×1; M3×10 ×4 | Tua vít Bake, thước lá | Khe hở tấm chặn–băng ≤ 5 mm (kiểm tra bằng thước lá 5 mm); khe > 5 mm thì bóng Ø40 có thể lọt — chỉnh lại vị trí tấm chặn, không chêm vật lạ |

**Kiểm tra cuối giai đoạn 3:** quay băng tay 10 vòng: đai chạy thẳng, gờ không chạm
thành dẫn, con lăn cuốn được bóng thử Ø40 từ sàn lên (thử khô, chưa cấp điện).

## Giai đoạn 4 — Khay + cửa: D01 → D02 → D03

| Bước | Việc làm | Mã mảnh + ốc M3 | Dụng cụ | Lưu ý kẹt |
|---|---|---|---|---|
| 4.1 | Lắp khay chờ D01 tại Z~280, nối tiếp đỉnh băng (4 ốc vào khung). Vách khay 96 mm (X −105..−9); **sàn khay là mặt nắp A02 — không còn tấm đáy rời**. | D01 ×1; M3×10 ×4 | Tua vít Bake | Mép khay phải ngang bằng đỉnh băng (chênh ≤ 2 mm) — bóng lăn từ băng vào khay không vấp mép; **khay chỉ chứa 1 bóng** (trạm đọc + gắp đơn; bóng tiếp theo chờ ở đỉnh băng, băng dừng). **Dốc trọng lực 8°** trong khay (tấm Formex X −110..−75, mặt Z 284,9…280,0): bóng tự lăn tới cổng đọc rồi tới vị trí gắp — không cần cơ cấu đẩy; 2 tab chặn cuối khay X=−55 (chưa hiệu chuẩn — chờ K-A2). **⚠️ BẢN VẼ D01.svg CHƯA VẼ RÃNH S4 (Lệnh 04 — ghi vào hồ sơ, chưa sửa được trong file này vì nguồn vẽ là code): bản vẽ chỉ có 2 vách nguyên 96×45 — vách −Y phải cắt thành 2 đoạn (X −105…−91 dài 14 + X −30…−9 dài 21, chừa rãnh X −91…−30 cho tấm gạt S4 đỗ), KHÔNG cắt nguyên tấm; tấm dốc 35,4×44×2 + 2 tai chặn 4×6×6 cắt riêng theo số trong bước này (chưa có bản vẽ laser riêng).** |
| 4.2 | Lắp cửa đọc D02 kiểu nắp treo: tấm 4×44×40 treo trên chốt ngang trục Y tại (−98, Z=328), 2 trụ đỡ Y=±24 (Z 280…328, mặt trong ±22 — khe 2 mm với bóng Ø40, N-P2-09); TCS3200 dời lên Z=334; servo S5 lên đỉnh vách +Y. Cổng đọc X=−98. ⏳ Gá TCS3200 chờ đo module thật (khoảng đọc ~8 mm — kiểm tra ở K-A3). | D02 ×1 bộ; M3×8 ×2 (trụ đỡ) + M3×8 ×2 (gá TCS) | Tua vít Bake | Cửa đóng treo thẳng (Z 288…328), mở lật ngang trên khay (X −98…−58, Z 326…330) không chạm bóng (đỉnh bóng 323,4); TCS3200 chỉ đọc khi bóng DỪNG (~0,5 s) — mắt cảm biến nhìn đúng tâm bóng dừng |
| 4.3 | Lắp tấm gạt D03 + servo S4: trụ xoay dời sang vách −Y tại (−91, −26) — KHÔNG đứng giữa đường bóng; tấm gạt 61×4×33 đậu trong rãnh vách −Y (X −91…−30, Y −28…−24). **S4 ĐẬU (s4Deg=0 luôn)** — phân luồng bằng tay gắp theo màu đọc; không còn lối vòng (bóng Ø40 không lọt khe ~20 mm). | D03 ×1; M3×8 ×2 | Tua vít Bake | Tấm gạt đậu trong rãnh không chạm bóng đi thẳng; kiểm tra tay: bóng Ø40 lăn thẳng qua khay không vấp tấm gạt |

**Kiểm tra cuối giai đoạn 4:** cho 1 bóng lăn từ băng → khay → dốc 8° → cửa đọc (đóng, dừng 0,5 s đọc màu) → mở → lăn tới vị trí gắp (−75): bóng đi thẳng, không kẹt ở mép khay/cửa, không chạm tấm gạt D03 đậu trong rãnh.

## Giai đoạn 5 — Tay 2 bậc: E04 → E01 → E02 → E03

| Bước | Việc làm | Mã mảnh + ốc M3 | Dụng cụ | Lưu ý kẹt |
|---|---|---|---|---|
| 5.1 | Lắp đế vai E04 lên nắp A02 (4 ốc M3×12), tâm trục vai tại s = 58 mm từ mặt trước (trong khoảng 55–60,8). ⏳ E04 CHƯA ĐO — làm sau khi đo servo V-9. | E04 ×1; M3×12 ×4 | Tua vít Bake, thước lá | **Vị trí vai là số chặn (G-P0-03/S-P0-03):** s > 60,8 mm thì tay không tới lỗ cờ. Đo s từ mặt trước khung tới tâm trục vai, ghi lại; sai số ≤ 1 mm |
| 5.2 | Lắp gá servo vai S1 (MG996R) lên đế E04, gắn đoạn tay vai E01 vào trục S1. | E01 ×1 (gá S1 thuộc E04) | Tua vít Bake | Trục vai Z~300; tay vai (servo S1 0–180°, a1 −60°..120° — SỬA số cũ 0–120°) phải xoay không chạm nắp A02 và không chạm thành khay D01 |
| 5.3 | Lắp gá servo khuỷu S2 lên đầu E01, gắn đoạn tay khuỷu E02 vào trục S2. | E02 ×1 (gá S2 thuộc E04) | Tua vít Bake | **Lưu ý kẹt (A-H5, P1-08 Lệnh 01): khuỷu tay khi gắp bóng ở khay Z~280 có thể quét qua khung băng/khay.** Quay tay qua toàn bộ góc S1 0–180° × S2 0–135° bằng tay (SỬA số cũ S1 0–120°), kiểm tra 0 va chạm với băng C01/khay D01/nắp A02 trước khi cấp điện |
| 5.4 | Lắp kẹp 2 ngón E03 (servo SG90 S3) vào đầu E02. ⏳ E03 CHƯA ĐO — dài ngón/đầu ngón đo theo K-A5. | E03 ×1 bộ | Tua vít Bake | Kẹp mở 44,0 mm / khép 10,0 mm (đo thật trên mô hình, lát 13); ôm bóng 39,9 mm. Khép được tới Ø10 để giữ cột cờ. Thử kẹp bóng Ø40: kẹp–giữ–lắc nhẹ, không tuột mới đạt (K-A5: 20 lần, 0 tuột) |

**Kiểm tra cuối giai đoạn 5:** tay gập gọn (cất **281 mm** — SỬA số cũ 291 mm của tư thế cất cũ, xem `bang-R01-cong.md`);
tay vươn tới khay lấy bóng, tới R2/R3 và Khu Chữa Cháy, tới lỗ cờ theo đúng góc S1/S2 đã ghi
(R1 không đặt nữa — tay không tới); không va chạm ở bất kỳ góc nào.

## Giai đoạn 6 — Cờ: F01 (nạp sẵn lên tay/thân)

| Bước | Việc làm | Mã mảnh + ốc M3 | Dụng cụ | Lưu ý kẹt |
|---|---|---|---|---|
| 6.1 | Lắp cột cờ F01 (Ø10 × 150, lá 90 × 60, **đế chữ D Ø44** vát phẳng 20 mm phía trước, mép trước cách cột +2 mm) vào kẹp E03 — **cột đặt +8 mm trước tâm kẹp** (lòng bàn tay E03 dừng cùng mức với mép đế), đặt dọc theo thân, đầu cờ Z~495. | F01 ×1 bộ; không ốc | Tay | Cờ nạp sẵn lúc bắt đầu (chỉ cờ được nạp sẵn; robot KHÔNG mang bóng lúc bắt đầu). Điểm kẹp trên cột cờ CHƯA ĐO (V-29) — thử kẹp ở giữa cột, ghi lại điểm kẹp sau thử T2. **Lệnh 04 N-P0-02:** R01 cắm cờ 490,5 mm (danh nghĩa) / 500,0 mm (lỗ xa nhất 214 mm — đúng giới hạn, phụ thuộc V-29) |
| 6.2 | Kiểm tra tư thế cất: tay gập + cờ dọc ≤ 295 mm; cờ không chạm nắp A02/khay D01 khi tay gập. | — | Thước dây | Nếu cờ chạm khay khi gập: dời điểm kẹp trên cột xuống thấp, không bẻ cong cột cờ |

**Kiểm tra cuối toàn bộ:** đo R01 3 tư thế (thu gọn / cắm cờ / đặt R3) theo
`bang-R01-cong.md`; chạy thử chuỗi hút → truyền → đọc → phân luồng → tay gắp →
đặt bóng → cắm cờ với bóng thật (K-A2/K-A3/K-A5/T2).

---

## Bảng tổng ốc M3 (khớp `bom.csv`)

| Loại | Số lượng | Dùng ở bước |
|---|---|---|
| M3×6 | 20 | 3.5 (gờ C02) |
| M3×8 | 14 | 3.1 (B02 4) + 4.2 (D02 2 + gá TCS 2) + 4.3 (D03 2) + 2.4 (G01 4) |
| M3×10 | 38 | 1.3 (A03 8) + 3.6 (C04 10) + 3.7 (C05 4) + 4.1 (D01 4) + 2.1 (H01 8) + 2.3 (G02 4) |
| M3×12 | 4 | 5.1 (E04) |
| M3×16 | 8 | 1.2 (A04 4) + 1.4 (A02 4) |
| **Tổng** | **84** | + 60 đai ốc M3 + 60 vòng đệm M3 (dự kiến, chốt lại sau ráp thử) |

## Thứ tự tháo (khi sửa chữa — ngược lại thứ tự lắp)

Cờ F01 → kẹp E03 → tay E02 → tay E01 → đế vai E04 → cửa D03 → cửa D02 → khay D01
→ tấm chặn C05 → thành dẫn C04 → gờ C02 → đai C01 → puli C03 → con lăn B01 →
gá B02 → mạch G01 → pin G02 → bánh H01/H02 → nắp A02 → hông A03 → giằng A04 → đáy A01.
