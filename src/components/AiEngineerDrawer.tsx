// Cố vấn kỹ thuật (tĩnh) — Bot 1 Mẫu A: brief, điểm chặn, hướng dẫn đo.
// Không gọi mạng: mọi số đều từ docs/lenh-cai-tien-01.md + 02 + concepts §A.
import { Sparkles, X } from "lucide-react";
import { BELT_FIT_CONFLICT, BOT1_PARTS, CHAIN_7_STEPS } from "../data/bot1ModelASpecs";

interface AiEngineerDrawerProps {
  open: boolean;
  onClose: () => void;
  selectedModuleId: string | null;
}

export function AiEngineerDrawer(props: AiEngineerDrawerProps) {
  if (!props.open) return null;
  const selected = props.selectedModuleId
    ? BOT1_PARTS.find((p) => p.id === props.selectedModuleId) ?? null
    : null;

  return (
    <div className="absolute bottom-0 right-0 top-0 z-30 flex w-full max-w-md flex-col border-l border-slate-300 bg-white shadow-xl">
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-2.5">
        <h2 className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
          <Sparkles className="h-4 w-4 text-cyan-700" />
          Cố vấn — Bot 1 · Mẫu A
        </h2>
        <button onClick={props.onClose} className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100" aria-label="Đóng">
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto px-4 py-3 text-sm">
        {selected && (
          <div className="rounded-lg border border-cyan-700 bg-cyan-50 p-3 text-xs">
            <p className="font-mono font-bold text-cyan-900">{selected.code} · {selected.name}</p>
            <p className="mt-1 text-slate-700">{selected.shape}</p>
            <p className="mt-1"><b>Vật liệu:</b> {selected.material}</p>
            <p><b>Kích thước:</b> {selected.dims}</p>
            {selected.measureNote && (
              <p className="mt-1 rounded bg-amber-100 px-2 py-1 font-semibold text-amber-900">{selected.measureNote}</p>
            )}
          </div>
        )}

        <section>
          <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">Chuỗi 7 khâu (§A.2)</h3>
          <ol className="mt-1 space-y-1.5">
            {CHAIN_7_STEPS.map((s) => (
              <li key={s.n} className="text-xs text-slate-700">
                <b>{s.n}. {s.name}</b> <span className="text-slate-500">({s.by})</span>
                <span className="block text-slate-600">{s.desc}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="rounded-lg border border-red-300 bg-red-50 p-3">
          <h3 className="text-xs font-bold uppercase tracking-wide text-red-800">Điểm chặn lớn nhất</h3>
          <p className="mt-1 text-xs text-red-900">{BELT_FIT_CONFLICT.title}.</p>
          <ul className="mt-1 list-disc pl-4 text-xs text-red-900">
            {BELT_FIT_CONFLICT.options.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-red-900">
            <b>V-29 (lỗ cờ núi thật) là phép đo chặn:</b> mọi kích thước cắm cờ đều có điều kiện theo V-29.
            Nếu lỗ &gt; 237 mm thì tính lại toàn bộ tay cờ. Biên cắm cờ chỉ 15,5 mm — dung sai sân R07 ±25 mm ăn hết biên.
          </p>
          <p className="mt-1 text-xs text-red-900">
            <b>Tay ≤ ~0,25 kg:</b> chưa cân thật (M-m). Nếu tay thật nặng hơn thì vai MG996R trực tiếp không đủ mô-men — phải thêm giảm tốc, báo đội ý tưởng.
          </p>
        </section>

        <section>
          <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">Quy tắc lái (đưa vào hướng dẫn vận hành)</h3>
          <ul className="mt-1 list-disc space-y-1 pl-4 text-xs text-slate-700">
            <li>Căn mặt trước robot vuông góc với mép chân núi trước khi cắm cờ — tiếp cận lệch thì lỗ có thể cách mặt trước tới ~230–262 mm, vượt tầm với của tay.</li>
            <li>Không dừng băng khi có bóng trên băng (bóng lăn ngược hết 420 mm chỉ trong 0,39 s ở 35° nếu băng dừng).</li>
            <li>Băng DỪNG khi khay chờ đầy (2–3 bóng) — bằng kỷ luật lái + cữ cơ khí (đã hết cổng, không thêm cảm biến).</li>
            <li>Thả bóng kiểu “đặt”: hạ kẹp sát đáy rãnh rồi mới mở kẹp (cao thả ≤13,8 mm R1 / ≤20,8 mm R2/R3).</li>
            <li>Đọc màu không chắc chắn → mặc định thả cam vào Khu Chữa Cháy (tránh −3đ/bóng sai vị trí).</li>
            <li>Kẹp mở ≥40 mm (phương án đã chọn) — không dùng phương án lót cao su μ ≥0,55.</li>
          </ul>
        </section>

        <section>
          <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">Số đã sửa (Lệnh 02 thắng brief cũ)</h3>
          <ul className="mt-1 list-disc space-y-1 pl-4 text-xs text-slate-700">
            <li>Vị trí vai s = 55–60,8 mm từ mặt trước (Lệnh 01 ghi 55–95 mm là sai).</li>
            <li>Tư thế cắm cờ thực 484,5 mm, biên R01 15,5 mm (brief ghi ~430 mm / biên 70 mm là sai).</li>
            <li>Cất ≤295 mm, biên ≥5 mm (brief ghi 300 mm biên 0 là không giữ được).</li>
            <li>Góc băng chốt 35° duy nhất (xóa mọi chỗ “35–40°”).</li>
            <li>Khoảng cách gờ ≤30 mm, cao gờ ≥15 mm; kẹp mở ≥40 mm.</li>
            <li>Tâm bóng R1/R2/R3 = 25/100/130 mm (đáy rãnh 5/80/110 — brief cũ dùng 35/115/150 là sai).</li>
            <li>Cờ: cột Ø10, cao 120–150, lá 70–100 tỉ lệ 2:3, lỗ sâu 30 mm theo CAD (luật ghi 45 mm).</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
