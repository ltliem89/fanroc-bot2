import { X, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { ASSEMBLY_STEPS } from '../data/robotSpec';

interface AssemblyGuideDrawerProps {
  open: boolean;
  activeStep: number | null;
  onSelectStep: (step: number | null) => void;
  onClose: () => void;
}

export function AssemblyGuideDrawer({
  open,
  activeStep,
  onSelectStep,
  onClose,
}: AssemblyGuideDrawerProps) {
  if (!open) return null;

  const current = activeStep ?? 12;
  const currentSpec = ASSEMBLY_STEPS[current - 1];

  return (
    <aside
      aria-label="Trình tự lắp ráp 12 bước"
      className="fixed top-16 left-4 z-20 flex w-[350px] max-w-[calc(100vw-2rem)] max-h-[calc(100vh-11rem)] flex-col rounded-xl border border-slate-200 bg-white/96 shadow-lg text-slate-900"
    >
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">Trình tự lắp ráp chuẩn</h2>
          <p className="text-xs text-slate-500">
            Bước {current} / 12 · Nhấn từng bước để xem mô hình lắp ghép
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng trình tự lắp ráp"
          className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Active step quick playback controls */}
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/90 px-4 py-2.5">
        <button
          type="button"
          onClick={() => onSelectStep(Math.max(1, current - 1))}
          disabled={current <= 1}
          className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer whitespace-nowrap"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Bước trước
        </button>
        <button
          type="button"
          onClick={() => onSelectStep(null)}
          className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-200/70 hover:text-slate-900 cursor-pointer whitespace-nowrap"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Hiện đủ 12 bước
        </button>
        <button
          type="button"
          onClick={() => onSelectStep(Math.min(12, current + 1))}
          disabled={current >= 12}
          className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer whitespace-nowrap"
        >
          Bước tiếp
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Highlighted inspection checklist for current step */}
      {currentSpec && (
        <div className="border-b border-slate-100 bg-sky-50/70 px-5 py-3 text-xs">
          <div className="font-semibold text-slate-900">
            Bước {currentSpec.step}: {currentSpec.title}
          </div>
          <div className="mt-1.5 text-slate-600">
            <span className="font-medium text-slate-700">Dụng cụ:</span> {currentSpec.tool}
          </div>
          <div className="mt-1 text-slate-600">
            <span className="font-medium text-slate-700">Kiểm tra:</span> {currentSpec.check}
          </div>
        </div>
      )}

      {/* Scrollable 12-step list */}
      <div className="flex-1 overflow-y-auto divide-y divide-slate-100 px-2 py-1.5">
        {ASSEMBLY_STEPS.map((item) => {
          const isCurrent = activeStep === item.step;
          const isInstalled = activeStep === null || item.step <= activeStep;
          return (
            <button
              key={item.step}
              type="button"
              onClick={() => onSelectStep(item.step)}
              className={`flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left text-xs transition-colors cursor-pointer ${
                isCurrent
                  ? 'bg-slate-900 text-white'
                  : isInstalled
                  ? 'text-slate-800 hover:bg-slate-100'
                  : 'text-slate-400 hover:bg-slate-50'
              }`}
            >
              <span
                className={`mt-0.5 font-mono tabular-nums font-semibold ${
                  isCurrent ? 'text-sky-300' : 'text-slate-400'
                }`}
              >
                {String(item.step).padStart(2, '0')}
              </span>
              <span className="leading-snug">{item.title}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
