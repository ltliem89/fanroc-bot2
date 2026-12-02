import { AlertTriangle, CheckCircle2, ChevronLeft, ChevronRight, Wrench, X } from 'lucide-react';
import { ASSEMBLY_STEPS, PARTS_BY_ID } from '../data/robotSpec';

interface AssemblyGuideDrawerProps {
  open: boolean;
  activeStep: number;
  onSelectStep: (step: number) => void;
  onClose: () => void;
}

export function AssemblyGuideDrawer({
  open,
  activeStep,
  onSelectStep,
  onClose,
}: AssemblyGuideDrawerProps) {
  if (!open) return null;

  const current = ASSEMBLY_STEPS.find((s) => s.step === activeStep) ?? ASSEMBLY_STEPS[0];

  return (
    <aside className="fixed left-4 top-16 bottom-24 z-30 flex w-88 max-w-[calc(100vw-2rem)] flex-col rounded-xl border border-slate-200 bg-white shadow-lg">
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
        <div>
          <h2 className="text-sm font-bold text-slate-900">Trình tự lắp ráp (§3.4 · 12 bước)</h2>
          <p className="text-xs text-slate-500">Khung → Truyền động → Băng → Khay → Tay → Cờ</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          aria-label="Đóng hướng dẫn lắp ráp"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="border-b border-slate-200 bg-slate-50 px-4 py-3">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs font-semibold text-orange-700">
            BƯỚC {current.step}/{ASSEMBLY_STEPS.length} · {current.stage}
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={current.step <= 1}
              onClick={() => onSelectStep(Math.max(1, current.step - 1))}
              className="rounded border border-slate-200 bg-white p-1 text-slate-700 disabled:opacity-40 hover:bg-slate-100"
              aria-label="Bước trước"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              disabled={current.step >= ASSEMBLY_STEPS.length}
              onClick={() => onSelectStep(Math.min(ASSEMBLY_STEPS.length, current.step + 1))}
              className="rounded border border-slate-200 bg-white p-1 text-slate-700 disabled:opacity-40 hover:bg-slate-100"
              aria-label="Bước tiếp"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
        <h3 className="mt-1 text-xs font-bold text-slate-900 leading-snug">{current.title}</h3>
        <div className="mt-2 space-y-1.5 text-xs text-slate-600">
          <p className="flex items-start gap-1.5">
            <Wrench className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500" />
            <span>
              <strong className="text-slate-800">Ốc & dụng cụ:</strong> {current.fasteners} ·{' '}
              {current.tool}
            </span>
          </p>
          <p className="flex items-start gap-1.5">
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
            <span>
              <strong className="text-slate-800">Kiểm tra:</strong> {current.check}
            </span>
          </p>
          <p className="flex items-start gap-1.5 rounded bg-amber-50 p-1.5 text-[11px] text-amber-900">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700" />
            <span>
              <strong>Lưu ý kẹt/đo:</strong> {current.jamWarning}
            </span>
          </p>
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5 border-t border-slate-200 pt-2">
          {current.partIds.map((id) => {
            const p = PARTS_BY_ID[id];
            return (
              <span
                key={id}
                className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[11px] font-semibold text-slate-700"
              >
                {p ? `${p.code} [${p.status}]` : id}
              </span>
            );
          })}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
        {ASSEMBLY_STEPS.map((s) => {
          const active = s.step === current.step;
          return (
            <button
              key={s.step}
              type="button"
              onClick={() => onSelectStep(s.step)}
              className={`flex w-full items-start gap-2.5 px-4 py-2.5 text-left transition-colors ${
                active ? 'bg-orange-50' : 'hover:bg-slate-50'
              }`}
            >
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded font-mono text-[11px] font-bold ${
                  active ? 'bg-orange-600 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {s.step}
              </span>
              <div className="min-w-0">
                <p
                  className={`text-xs leading-snug ${
                    active ? 'font-semibold text-slate-900' : 'text-slate-700'
                  }`}
                >
                  {s.title}
                </p>
                <p className="mt-0.5 font-mono text-[10px] text-slate-500">
                  {s.stage} · {s.partIds.join(', ')}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
