# -*- coding: utf-8 -*-
"""
⚠️ ĐÃ LỖI THỜI (lát 13, 02/12/2026) — KHÔNG CHẠY LẠI FILE NÀY.
Dữ liệu trong file này còn số cũ Lệnh 02 (băng 420 mm @ 35°, 14 gờ, A03 khung
280×260 placeholder, D01 tấm gấp) và KHÔNG khớp LASER_PLATES hiện tại.
Nguồn duy nhất của bản vẽ laser là LASER_PLATES trong
src/data/bot1ModelASpecs.ts — sinh bằng scripts/generateDeliverables.ts ra
public/deliverables/laser/*.svg + *.dxf, rồi copy sang fabrication/laser/.
File này chỉ giữ lại làm bản lưu lịch sử Lệnh 02, không xóa.

Sinh bản vẽ cắt laser (SVG) cho Bot 1 / Mẫu A — Hồ sơ chế tạo, Lệnh 02 §3.1 (CG-3).
Bot: Bot 1 "ThingBot 01" — repo ltliem89/fanroc-bot2 — Mẫu A (băng nghiêng + tay 2 bậc, KHÔNG leo).

QUY ƯỚC:
- 1 đơn vị SVG = 1 mm. In tỉ lệ 1:1 để cắt.
- Gốc tọa độ: góc trước-trái của tấm (nhìn từ trên xuống, mặt ngoài hướng lên).
  X -> phải, Y -> về sau (xa mặt trước robot).
- Dung sai cắt laser ±0,5 mm mọi bản vẽ. Bo cạnh, không cạnh sắc (RC01).
- Số CHỐT (Lệnh 02 §1): lấy đúng số chốt. Số THIẾT KẾ (do hồ sơ này chọn, ví dụ
  lỗ góc cách mép 15 mm, rộng tay 30 mm) được ghi rõ là "thiết kế" — kiểm tra khớp
  với mảnh đối tác trước khi cắt, không phải số đo thật.
- Mảnh CHƯA ĐO (A03, E04): chỉ vẽ khung tham số + ghi "CHỜ ĐO — CHƯA CẮT", KHÔNG
  chốt số bịa. C05: rộng 120 CHỐT, cung đáy chờ đo C03 (R_puli).

Chạy:  python3 gen_laser_svg.py   (ghi 11 file SVG ra cùng thư mục)
"""
import math
import os

OUT = os.path.dirname(os.path.abspath(__file__))
DATE = "02/12/2026"
HEADER = "BOT 1 — Mẫu A — ThingBot 01 — repo ltliem89/fanroc-bot2"
SRC = "Nguồn: Lệnh 02 §1 + §3.1 (CG-3) — ngày " + DATE

STATUS = {
    "CHOT": ("CẮT ĐƯỢC — SỐ CHỐT", "#1a7f37"),
    "PHAN": ("CHỐT MỘT PHẦN — XEM GHI CHÚ, CHƯA CẮT PHẦN CHỜ ĐO", "#b26a00"),
    "CHODO": ("CHỜ ĐO — CHƯA CẮT", "#b3261e"),
}


def esc(t):
    return (t.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;"))


class Sheet:
    """Một tờ bản vẽ: vùng vẽ + khung tên. Đơn vị = mm."""

    def __init__(self, code, title, material, size_note, status, part_w, part_h,
                 holes, notes, extra_draw=None):
        self.code = code
        self.title = title
        self.material = material
        self.size_note = size_note
        self.status, self.color = STATUS[status]
        self.pw, self.ph = part_w, part_h
        self.holes = holes          # list (x, y, label)
        self.notes = notes          # list str
        self.extra_draw = extra_draw  # fn(svg_parts, ox, oy)
        self.ox, self.oy = 22, 30   # gốc tấm trong tờ
        self.parts = []

    # ---- primitives (tọa độ tờ) ----
    def line(self, x1, y1, x2, y2, cls="ln", dash=None):
        d = f' stroke-dasharray="{dash}"' if dash else ""
        self.parts.append(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" class="{cls}"{d}/>')
    def rect(self, x, y, w, h, cls="ln", dash=None):
        d = f' stroke-dasharray="{dash}"' if dash else ""
        self.parts.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" class="{cls}"{d}/>')
    def circle(self, x, y, r, cls="ln", dash=None):
        d = f' stroke-dasharray="{dash}"' if dash else ""
        self.parts.append(f'<circle cx="{x}" cy="{y}" r="{r}" class="{cls}"{d}/>')
    def text(self, x, y, s, size=4.5, anchor="start", bold=False, cls="tx"):
        b = ' font-weight="bold"' if bold else ""
        self.parts.append(
            f'<text x="{x}" y="{y}" font-size="{size}" text-anchor="{anchor}" class="{cls}"{b}>{esc(s)}</text>')
    def path(self, d, cls="ln", dash=None):
        dd = f' stroke-dasharray="{dash}"' if dash else ""
        self.parts.append(f'<path d="{d}" class="{cls}"{dd}/>')

    # ---- tọa độ tấm -> tờ ----
    def X(self, x):
        return self.ox + x
    def Y(self, y):
        return self.oy + y

    def hole(self, x, y, label):
        px, py = self.X(x), self.Y(y)
        self.circle(px, py, 1.5, "hole")
        self.line(px - 3, py, px + 3, py, "ctr")
        self.line(px, py - 3, px, py + 3, "ctr")
        self.text(px + 3.5, py - 2.5, label, size=3.8)

    def dim_h(self, x1, x2, y, label):
        self.line(self.X(x1), y, self.X(x2), y, "dim")
        self.line(self.X(x1), y - 1.5, self.X(x1), y + 1.5, "dim")
        self.line(self.X(x2), y - 1.5, self.X(x2), y + 1.5, "dim")
        self.text((self.X(x1) + self.X(x2)) / 2, y - 2, label, size=4.2, anchor="middle", bold=True)

    def dim_v(self, y1, y2, x, label):
        self.line(x, self.Y(y1), x, self.Y(y2), "dim")
        self.line(x - 1.5, self.Y(y1), x + 1.5, self.Y(y1), "dim")
        self.line(x - 1.5, self.Y(y2), x + 1.5, self.Y(y2), "dim")
        self.text(x - 2, (self.Y(y1) + self.Y(y2)) / 2, label, size=4.2,
                  anchor="middle", bold=True)

    def build(self):
        # kích thước tờ: vẽ + lề + khung tên
        title_h = 8 + 6 * (len(self.notes) + 5)
        cw = self.ox + self.pw + 30
        ch = self.oy + self.ph + 14 + title_h
        s = self
        s.parts = []
        s.parts.append(
            '<defs><marker id="ar" markerWidth="6" markerHeight="6" refX="3" refY="3" '
            'orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#333"/></marker></defs>')
        # banner trạng thái
        s.rect(4, 4, cw - 8, 12, "banner")
        s.parts.append(f'<rect x="4" y="4" width="{cw-8}" height="12" fill="{s.color}"/>')
        s.text(8, 12.5, f"{s.code} — {s.status}", size=5.5, bold=True, cls="txw")
        s.text(cw - 8, 12.5, HEADER, size=3.8, anchor="end", cls="txw")
        # kích thước ngoài
        s.dim_h(0, s.pw, s.oy - 8, f"{s.pw} mm")
        s.dim_v(0, s.ph, s.ox - 8, f"{s.ph} mm")
        # đường bao tấm
        s.rect(s.ox, s.oy, s.pw, s.ph, "plate")
        # gốc tọa độ
        s.text(s.ox - 2, s.oy - 2, "Gốc (0,0): góc trước-trái  •  X→phải, Y→về sau", size=3.8)
        s.circle(s.ox, s.oy, 1.2, "hole")
        # chi tiết riêng
        if s.extra_draw:
            s.extra_draw(s, s.ox, s.oy)
        # lỗ
        for (x, y, lab) in s.holes:
            s.hole(x, y, lab)
        # khung tên + ghi chú
        ty = s.oy + s.ph + 12
        s.line(4, ty, cw - 4, ty, "ln")
        s.text(6, ty + 6, f"{s.code} — {s.title}", size=5.5, bold=True)
        s.text(6, ty + 12, f"Vật liệu: {s.material}   •   {s.size_note}", size=4.2)
        s.text(6, ty + 18, "Dung sai cắt laser ±0,5 mm  •  Bo cạnh, không cạnh sắc (RC01)  •  1 đơn vị SVG = 1 mm — in 1:1", size=4.2)
        s.text(6, ty + 24, SRC + "  •  Kiểm tra khớp lỗ với mảnh đối tác trước khi cắt.", size=3.8)
        yy = ty + 30
        s.text(6, yy, "Ghi chú lắp ráp:", size=4.2, bold=True)
        for n in s.notes:
            yy += 5.5
            s.text(8, yy, "• " + n, size=4.0)
        if s.holes:
            yy += 8
            s.text(6, yy, "Bảng lỗ M3 (gốc tại góc trước-trái tấm):", size=4.2, bold=True)
            for (x, y, lab) in s.holes:
                yy += 5
                s.text(8, yy, f"— ({x}, {y})  {lab}", size=3.9)
        return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{cw}mm" height="{ch}mm" '
                f'viewBox="0 0 {cw} {ch}">\n<style>'
                '.ln{stroke:#111;stroke-width:0.7;fill:none}'
                '.plate{stroke:#111;stroke-width:1.1;fill:#f4f8ff}'
                '.hole{stroke:#b3261e;stroke-width:0.8;fill:#fff}'
                '.ctr{stroke:#b3261e;stroke-width:0.4}'
                '.dim{stroke:#333;stroke-width:0.4}'
                '.tx{fill:#111;font-family:sans-serif}'
                '.txw{fill:#fff;font-family:sans-serif}'
                '.banner{stroke:none}'
                '.hl{stroke:#b26a00;stroke-width:0.6;fill:none}'
                '.param{stroke:#b3261e;stroke-width:0.7;fill:none}'
                '</style>\n' + "\n".join(s.parts) + "\n</svg>\n"), cw, ch

    def save(self):
        svg, _, _ = self.build()
        fn = os.path.join(OUT, f"{self.code}.svg")
        with open(fn, "w", encoding="utf-8") as f:
            f.write(svg)
        return fn


def extra_a01(s, ox, oy):
    # vùng gá TT: chưa đo V-3 — chỉ ghi chú, không khoan lỗ
    s.rect(ox + 90, oy + 110, 100, 60, "hl", dash="4,3")
    s.text(ox + 140, oy + 135, "VÙNG GÁ TT (H01)", size=4.2, anchor="middle", bold=True)
    s.text(ox + 140, oy + 142, "chờ đo V-3 — chưa khoan lỗ", size=3.8, anchor="middle")
    s.text(ox + 140, oy + 150, "(kích thước TT thật chưa đo)", size=3.8, anchor="middle")


def extra_a02(s, ox, oy):
    # khe băng: rộng 124 CHỐT, dài chờ đo -> nét đứt
    s.rect(ox + 78, oy + 40, 124, 200, "hl", dash="5,3")
    s.text(ox + 140, oy + 135, "KHE BĂNG", size=4.5, anchor="middle", bold=True)
    s.text(ox + 140, oy + 142, "rộng 124 CHỐT (120 + 2×2)", size=3.8, anchor="middle")
    s.text(ox + 140, oy + 149, "dài L_khe: CHỜ ĐO theo vị trí", size=3.8, anchor="middle")
    s.text(ox + 140, oy + 156, "băng thực tế trên khung ráp thử", size=3.8, anchor="middle")
    # trục vai: s = 58 trong khoảng 55–60,8
    s.line(ox + 120, oy + 58, ox + 160, oy + 58, "ctr")
    s.line(ox + 140, oy + 38, ox + 140, oy + 78, "ctr")
    s.circle(ox + 140, oy + 58, 3, "hole")
    s.text(ox + 146, oy + 56, "tâm trục vai (140, 58)", size=3.8)
    s.text(ox + 146, oy + 62, "s = 58 (trong 55–60,8)", size=3.8)
    # vùng đế vai E04
    s.rect(ox + 100, oy + 28, 80, 60, "hl", dash="4,3")
    s.text(ox + 140, oy + 24, "VÙNG ĐẾ VAI E04 — lỗ bắt theo E04 sau đo V-9, chưa khoan", size=3.8, anchor="middle")


def extra_a03(s, ox, oy):
    s.text(ox + 140, oy + 110, "H = THAM SỐ", size=9, anchor="middle", bold=True)
    s.text(ox + 140, oy + 125, "H = Z_nắp − Z_sàn  (đo trên khung ráp thử, §4)", size=4.2, anchor="middle")
    s.text(ox + 140, oy + 135, "Khung placeholder 280 × 260 — KHÔNG dùng để cắt", size=4.2, anchor="middle")
    s.text(ox + 140, oy + 150, "Lỗ trục băng (C03) / trục con lăn (B02):", size=4.0, anchor="middle")
    s.text(ox + 140, oy + 158, "vị trí theo C03/B02 sau khi đo — chưa khoan", size=4.0, anchor="middle")


def extra_c04(s, ox, oy):
    # mặt băng tham chiếu: y=20 từ mép dưới; thành cao 40 trên mặt băng
    s.line(ox, oy + 20, ox + 420, oy + 20, "hl", dash="6,3")
    s.text(ox + 210, oy + 16, "mặt băng (tham chiếu) — thành cao 40 mm trên mặt băng", size=4.0, anchor="middle")
    s.text(ox + 210, oy + 34, "20 mm dưới mặt băng: che khe chân băng", size=3.8, anchor="middle")


def extra_c05(s, ox, oy):
    # cung đáy placeholder: R=150, dây cung 120 -> võng ~12,5 mm; nét đứt, chờ đo C03
    r = 150.0
    sag = r - math.sqrt(r * r - 60.0 * 60.0)
    d = (f"M {ox} {oy+60} A {r} {r} 0 0 1 {ox+120} {oy+60}")
    s.path(d, "param", dash="5,3")
    s.text(ox + 60, oy + 52, "cung đáy: R = R_puli + 5", size=4.0, anchor="middle")
    s.text(ox + 60, oy + 44, "(R_puli chờ đo C03 — cung này", size=3.8, anchor="middle")
    s.text(ox + 60, oy + 38, "chỉ là placeholder, chưa cắt)", size=3.8, anchor="middle")
    s.text(ox + 60, oy + 14, "khe hở tấm chặn–băng ≤ 5 mm", size=4.0, anchor="middle")


def extra_d01(s, ox, oy):
    # đường gấp
    s.line(ox, oy + 30, ox + 150, oy + 30, "hl", dash="6,3")
    s.line(ox, oy + 74, ox + 150, oy + 74, "hl", dash="6,3")
    s.text(ox + 75, oy + 26, "đường gấp 90° lên", size=3.8, anchor="middle")
    s.text(ox + 75, oy + 70, "đường gấp 90° lên", size=3.8, anchor="middle")
    s.text(ox + 75, oy + 52, "ĐÁY MÁNG — lòng rộng 44", size=4.2, anchor="middle", bold=True)
    s.text(ox + 75, oy + 14, "thành 30", size=3.8, anchor="middle")
    s.text(ox + 75, oy + 92, "thành 30", size=3.8, anchor="middle")


def extra_d02(s, ox, oy):
    s.text(ox + 22, oy + 30, "chặn bóng Ø40", size=4.0, anchor="middle")
    s.text(ox + 22, oy + 40, "xoay 90° (S5)", size=4.0, anchor="middle")


def extra_d03(s, ox, oy):
    s.text(ox + 30, oy + 14, "gạt bóng Ø40 sang 2 lối", size=4.0, anchor="middle")
    s.text(ox + 30, oy + 30, "xoay ~45° (S4)", size=4.0, anchor="middle")


def extra_e01_e02(s, ox, oy):
    # trục vai/khuỷu: lỗ Ø theo servo — chờ đo V-9: vòng tròn nét đứt + dấu +
    for (cx, lab) in ((15, "trục vai/khuỷu"), (s.pw - 15, "trục khuỷu/kẹp")):
        s.circle(ox + cx, oy + 15, 5, "param", dash="4,2")
        s.line(ox + cx - 8, oy + 15, ox + cx + 8, oy + 15, "ctr")
        s.line(ox + cx, oy + 7, ox + cx, oy + 23, "ctr")
        s.text(ox + cx, oy + 26, "Ø theo servo — chờ đo V-9", size=3.4, anchor="middle")


def extra_e04(s, ox, oy):
    s.text(ox + 40, oy + 22, "W × D = THAM SỐ", size=6, anchor="middle", bold=True)
    s.text(ox + 40, oy + 32, "theo kích thước MG996R thật (V-9)", size=3.8, anchor="middle")
    s.text(ox + 40, oy + 40, "tâm trục vai: s = 55–60,8, Z~300", size=3.8, anchor="middle")
    s.line(ox + 30, oy + 48, ox + 50, oy + 48, "ctr")
    s.line(ox + 40, oy + 38, ox + 40, oy + 58, "ctr")


SHEETS = [
    Sheet("A01", "Tấm đáy khung", "Formex 10 mm, cắt laser", "280 × 280 × 10 mm",
          "CHOT", 280, 280,
          [(15, 15, "M3×16 — góc, dùng chung đáy–hông–giằng"),
           (265, 15, "M3×16 — góc"),
           (15, 265, "M3×16 — góc"),
           (265, 265, "M3×16 — góc")],
          ["Lắp dưới cùng: đáy → giằng góc A04 (4 góc) → tấm hông A03 đứng lên 4 lỗ góc.",
           "Mặt ngoài (mặt có chữ) hướng xuống sàn. 4 lỗ góc cách mép 15 mm — giá trị thiết kế,",
           "khớp đúng 4 lỗ góc của A02/A03 (cùng inset 15 mm); kiểm tra lại trước khi cắt.",
           "Vị trí gá TT (H01) CHƯA khoan — chờ đo V-3 (kích thước TT thật)."],
          extra_a01),
    Sheet("A02", "Tấm nắp trên khung", "Formex 10 mm, cắt laser", "280 × 280 × 10 mm",
          "PHAN", 280, 280,
          [(15, 15, "M3×16 — góc, dùng chung nắp–hông–giằng"),
           (265, 15, "M3×16 — góc"),
           (15, 265, "M3×16 — góc"),
           (265, 265, "M3×16 — góc")],
          ["Lắp trên cùng sau khi dựng hông A03 + giằng A04. Khe băng rộng 124 CHỐT;",
           "chiều dài khe CHỜ ĐO theo vị trí băng thực tế — đo trên khung ráp thử rồi mới cắt khe.",
           "Tâm trục vai tại (140, 58): s = 58 mm từ mặt trước, trong khoảng chốt 55–60,8 mm.",
           "Lỗ bắt đế vai E04 CHƯA khoan — theo E04 sau khi đo servo V-9."],
          extra_a02),
    Sheet("A03", "Tấm hông trái / phải (×2, đối xứng)", "Formex 10 mm, cắt laser",
          "280 × H mm — H THAM SỐ, xem ghi chú", "CHODO", 280, 260,
          [(15, 15, "M3×10 — góc dưới (khớp A01) — vị trí tương đối, chờ H"),
           (265, 15, "M3×10 — góc dưới"),
           (15, 245, "M3×10 — góc trên (khớp A02) — chờ H"),
           (265, 245, "M3×10 — góc trên")],
          ["CHƯA CẮT. Chiều cao H chưa đo: H = Z_nắp − Z_sàn, đo trên khung ráp thử (§4).",
           "Lỗ trục băng (C03) + lỗ trục con lăn (B02): vị trí theo C03/B02 sau khi đo — chưa khoan.",
           "Cắt 2 tấm đối xứng; lỗ góc inset 15 mm khớp A01/A02. Phép đo chặn: đo Z thực tế,",
           "không lấy H placeholder 260 mm trên bản vẽ này để cắt."],
          extra_a03),
    Sheet("C04", "Thành dẫn hướng băng (×2, 2 bên băng)", "Formex 10 mm (hoặc mica 5 mm), cắt laser",
          "420 × 60 × 10 mm (mỗi tấm)", "CHOT", 420, 60,
          [(15, 10, "M3×10 — bắt vào hông A03 / khung"),
           (120, 10, "M3×10"),
           (225, 10, "M3×10"),
           (330, 10, "M3×10"),
           (405, 10, "M3×10")],
          ["Lắp 2 bên băng C01, khe giữa thành và mép băng ≤ 2 mm; thành cao 40 mm trên mặt băng.",
           "5 lỗ M3 mỗi tấm, cách mép dưới 10 mm, bước ~105 mm — giá trị thiết kế, kiểm tra",
           "khớp vị trí hông A03 sau khi đo A03 rồi mới khoan/cắt lỗ. Mép trên bo tròn.",
           "Chiều dài 420 theo băng C01; góc lắp 35° theo khung (không phải 35–40°)."],
          extra_c04),
    Sheet("C05", "Tấm chặn cong ở chân băng", "Formex 10 mm uốn cong (hoặc PETG in 3D)",
          "rộng 120 mm — cao 60 mm, cung đáy chờ đo", "PHAN", 120, 60,
          [(15, 12, "M3×10 — bắt vào thành dẫn C04"),
           (105, 12, "M3×10 — bắt vào thành dẫn C04")],
          ["Rộng 120 CHỐT (khớp băng C01). Cung đáy ôm chân băng: R = R_puli + 5 mm,",
           "khe hở tấm chặn–băng ≤ 5 mm (< bóng Ø40 nên bóng không lọt). R_puli chờ đo C03",
           "nên CUNG ĐÁY CHƯA CẮT — cắt phần thẳng trước, đo puli thật rồi mới cắt cung.",
           "Lắp sau băng C01 + puli C03; kiểm tra khe ≤ 5 mm bằng thước lá."],
          extra_c05),
    Sheet("D01", "Khay chờ (máng chữ U — 1 tấm gấp)", "Formex 10 mm (hoặc mica 5 mm), cắt laser",
          "tấm phẳng 150 × 104 mm, gấp thành máng 150 × 44", "CHOT", 150, 104,
          [(20, 40, "M3×10 — bắt khay vào khung"),
           (130, 40, "M3×10"),
           (20, 64, "M3×10"),
           (130, 64, "M3×10")],
          ["Cắt 1 tấm 150 × 104, gấp 2 mép lên 90° theo đường gấp (khía laser nhẹ) thành máng U.",
           "Lòng rộng 44 mm (bóng Ø40 + khe 2 mm/bên); cao thành 30 mm — giá trị thiết kế.",
           "Khay chứa 2–3 bóng; cao độ lắp Z~280, nối tiếp đỉnh băng C01 (Z~280).",
           "Lắp sau băng C01; kiểm tra bóng lăn từ băng vào khay không vấp mép gấp."],
          extra_d01),
    Sheet("D02", "Cửa đọc S5 — tấm chặn xoay 90°", "Formex 10 mm (5–10 mm), cắt laser",
          "44 × 50 × 10 mm", "PHAN", 44, 50,
          [(22, 8, "Ø3 — trục xoay S5 (vị trí thiết kế, kiểm tra theo gá servo V-9)")],
          ["Rộng 44 CHỐT (khớp khay D01); cao 50 đủ chặn bóng Ø40 — giá trị thiết kế.",
           "Lắp tại đầu khay D01, sau cửa đọc; TCS3200 đặt trên cửa (gá PETG riêng, xem STL).",
           "Góc đóng/mở 90°; bóng dừng ~0,5 s mới đọc (K-A3). Lỗ trục Ø3 là vị trí thiết kế —",
           "đo gá servo S5 thật (V-9) rồi mới khoan chốt."],
          extra_d02),
    Sheet("D03", "Cửa phân luồng S4 — tấm gạt xoay", "Formex 10 mm (hoặc PETG), cắt laser",
          "60 × 40 × 10 mm", "CHOT", 60, 40,
          [(10, 20, "Ø3 — trục xoay S4 (vị trí thiết kế, kiểm tra theo gá servo V-9)"),
           (50, 20, "Ø3 — lỗ liên kết còi servo S4")],
          ["Lắp sau cửa đọc D02; gạt bóng Ø40 sang 2 lối: A (cam → Khu Chữa Cháy) / B (xanh → tay).",
           "Góc xoay ~45° theo kết quả đọc; đọc không chắc chắn thì mặc định thả cam (R-A5).",
           "Dài 60 mm — giá trị thiết kế, kiểm tra gạt đủ bóng Ø40 sau thử K-A3 rồi mới cắt loạt.",
           "Lắp sau D02; kiểm tra hành trình xoay không chạm thành khay D01."],
          extra_d03),
    Sheet("E01", "Đoạn tay vai (vai → khuỷu)", "Formex 10 mm (hoặc nhôm hộp nhẹ), cắt laser",
          "160 × 30 × 10 mm — dài vai–khuỷu 160 CHỐT", "PHAN", 160, 30,
          [(60, 15, "M3 — lỗ nhẹ / buộc dây (không bắt buộc)"),
           (100, 15, "M3 — lỗ nhẹ / buộc dây (không bắt buộc)")],
          ["Dài vai–khuỷu 160 CHỐT; rộng 30 mm là giá trị thiết kế — kiểm tra võng ≤ 5 mm",
           "khi mang bóng (K-A4); nếu võng quá thì tăng rộng hoặc đổi nhôm hộp.",
           "Trục vai tại x=15 (tâm trục vai s = 55–60,8, Z~300); trục khuỷu tại x=145.",
           "Đường kính lỗ trục theo servo MG996R thật — CHỜ ĐO V-9, chưa khoan lỗ trục.",
           "Góc vai S1 0–120° (cắm cờ ~100–110°, đặt R3 ~70–90°)."],
          extra_e01_e02),
    Sheet("E02", "Đoạn tay khuỷu (khuỷu → kẹp)", "Formex 10 mm (hoặc nhôm hộp nhẹ), cắt laser",
          "140 × 30 × 10 mm — dài khuỷu–kẹp 140 CHỐT", "PHAN", 140, 30,
          [(55, 15, "M3 — lỗ nhẹ / buộc dây (không bắt buộc)"),
           (85, 15, "M3 — lỗ nhẹ / buộc dây (không bắt buộc)")],
          ["Dài khuỷu–kẹp 140 CHỐT; tổng tầm với tay ~300 mm (160 + 140) — giới hạn cứng R01 cờ.",
           "Rộng 30 mm là giá trị thiết kế; kiểm tra võng ≤ 5 mm (K-A4).",
           "Trục khuỷu tại x=15; trục kẹp tại x=125. Đường kính lỗ trục theo servo thật —",
           "CHỜ ĐO V-9, chưa khoan lỗ trục. Góc khuỷu S2 0–135°.",
           "Lưu ý kẹt: khuỷu quét qua khung băng/khay khi gắp ở khay Z~280 — kiểm tra va chạm (A-H5)."],
          extra_e01_e02),
    Sheet("E04", "Đế vai + gá servo S1/S2 (đế phẳng)", "Đế Formex 10 mm; gá PETG in 3D (hoặc nhôm)",
          "W × D THAM SỐ — chờ đo servo V-9", "CHODO", 80, 60,
          [],
          ["CHƯA CẮT. Kích thước đế + lỗ bắt servo theo kích thước thật servo MG996R (V-9).",
           "Vị trí đế: tâm trục vai s = 55–60,8 mm từ mặt trước, Z~300 (theo A02).",
           "KHÔNG khoan lỗ gá theo số datasheet — đo servo thật rồi mới chốt lỗ (CG-2).",
           "Đế bắt lên nắp A02 bằng 4× M3×12 (vị trí theo đế thật sau khi đo)."],
          extra_e04),
]

if __name__ == "__main__":
    for sh in SHEETS:
        fn = sh.save()
        print("ghi:", fn)
    print(f"Tổng: {len(SHEETS)} bản vẽ SVG.")
