import { X, Sparkles, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { PARTS_BY_ID } from '../data/robotSpec';

interface PartInspectorProps {
  partId: string | null;
  onClose: () => void;
  onAskEngineer: (partId: string) => void;
}

export function PartInspector({ partId, onClose, onAskEngineer }: PartInspectorProps) {
  if (!partId) return null;
  const part = PARTS_BY_ID[partId];
  if (!part) return null;

  const [cx, cy, cz] = part.assembledCenter;
  const [dx, dy, dz] = part.explodeVector;

  return (
    <aside
      aria-label="Thông số chi tiết đã chọn"
      className="fixed top-16 right-4 z-20 w-[330px] max-w-[calc(100vw-2rem)] max-h-[calc(100vh-11rem)] overflow-y-auto rounded-xl border border-slate-200 bg-white/96 p-5 shadow-lg text-slate-900"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span
              className="inline-block h-2.5 w-2.5 rounded-sm border border-slate-300 shrink-0"
              style={{ backgroundColor: part.colorSwatch }}
            />
            <span className="font-mono font-semibold text-slate-800">{part.code}</span>
            <span aria-hidden="true">·</span>
            <span>Bước lắp {part.assemblyStep}/12</span>
          </div>
          <h2 className="mt-1 text-base font-semibold tracking-tight text-slate-900 leading-snug">
            {part.name}
          </h2>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng bảng thông số"
          className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-4 divide-y divide-slate-100 border-t border-slate-100 text-xs">
        <div className="flex justify-between gap-3 py-2">
          <span className="text-slate-500">Vật liệu</span>
          <span className="text-right font-medium text-slate-800">{part.material}</span>
        </div>

        {part.thicknessMm !== undefined && (
          <div className="flex justify-between gap-3 py-2">
            <span className="text-slate-500">Độ dày tấm</span>
            <span className="font-mono tabular-nums font-medium text-slate-800">
              {part.thicknessMm} mm
            </span>
          </div>
        )}

        <div className="flex justify-between gap-3 py-2">
          <span className="text-slate-500">Kích thước (mm)</span>
          <span className="text-right font-mono tabular-nums font-medium text-slate-800">
            {part.dimensionsMm}
          </span>
        </div>

        <div className="flex justify-between gap-3 py-2">
          <span className="text-slate-500">Tâm lắp ráp (X,Y,Z)</span>
          <span className="font-mono tabular-nums text-slate-800">
            ({cx}, {cy}, {cz})
          </span>
        </div>

        <div className="flex justify-between gap-3 py-2">
          <span className="text-slate-500">Vector phân rã 100%</span>
          <span className="font-mono tabular-nums text-slate-800">
            ({dx >= 0 ? `+${dx}` : dx}, {dy >= 0 ? `+${dy}` : dy}, {dz >= 0 ? `+${dz}` : dz}) mm
          </span>
        </div>
      </div>

      <div className="mt-3.5 border-t border-slate-100 pt-3">
        <p className="text-xs leading-relaxed text-slate-600">{part.notes}</p>
      </div>

      {part.p0Fixes && part.p0Fixes.length > 0 && (
        <div className="mt-3 space-y-1.5 border-t border-slate-100 pt-3">
          {part.p0Fixes.map((fix) => (
            <div key={fix} className="flex items-start gap-2 text-xs text-emerald-800">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
              <span>{fix}</span>
            </div>
          ))}
        </div>
      )}

      {part.pendingV2 && (
        <div className="mt-3 flex items-start gap-2 rounded-lg bg-amber-50 p-2.5 text-xs text-amber-900 border border-amber-200/80">
          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
          <span>Hạng mục chờ chốt V2 — cần đo kiểm chi tiết thật trước khi cắt/in hàng loạt.</span>
        </div>
      )}

      <div className="mt-4 pt-3 border-t border-slate-100">
        <button
          type="button"
          onClick={() => onAskEngineer(part.id)}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Phân tích chi tiết này với Kỹ sư AI
        </button>
      </div>
    </aside>
  );
}
