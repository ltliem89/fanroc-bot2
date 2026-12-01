import { ChevronDown, ChevronUp } from 'lucide-react';
import type { RobotPose } from '../data/robotSpec';

export interface ControlDockProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  explodePercent: number;
  onExplodeChange: (pct: number) => void;
  pose: RobotPose;
  onSelectPose: (pose: RobotPose) => void;
  barrelAngleDeg: number;
  onBarrelAngleChange: (deg: number) => void;
  showDimensions: boolean;
  onToggleDimensions: () => void;
  showGrid: boolean;
  onToggleGrid: () => void;
  micaWireframe: boolean;
  onToggleMicaWireframe: () => void;
  autoRotate: boolean;
  onToggleAutoRotate: () => void;
}

const POSES: { id: RobotPose; label: string }[] = [
  { id: 'assembled', label: 'Lắp ráp' },
  { id: 'exploded', label: 'Phân rã' },
  { id: 'load', label: 'Vị trí NẠP' },
  { id: 'fire', label: 'Vị trí BẮN' },
];

export function ControlDock({
  collapsed,
  onToggleCollapse,
  explodePercent,
  onExplodeChange,
  pose,
  onSelectPose,
  barrelAngleDeg,
  onBarrelAngleChange,
  showDimensions,
  onToggleDimensions,
  showGrid,
  onToggleGrid,
  micaWireframe,
  onToggleMicaWireframe,
  autoRotate,
  onToggleAutoRotate,
}: ControlDockProps) {
  return (
    <div
      className="fixed bottom-4 left-1/2 z-20 -translate-x-1/2 flex flex-col items-center max-w-[min(920px,95vw)] transition-transform duration-200 ease-out"
      style={{
        transform: collapsed ? 'translate(-50%, calc(100% - 28px))' : 'translate(-50%, 0)',
      }}
    >
      {/* Collapse / Expand tab attached to top edge of dock */}
      <button
        type="button"
        onClick={onToggleCollapse}
        aria-expanded={!collapsed}
        title="Phím tắt H"
        className="inline-flex items-center gap-1.5 rounded-t-lg border border-b-0 border-slate-200 bg-white/95 px-3 py-1 text-[11px] font-medium text-slate-600 hover:text-slate-900 shadow-xs cursor-pointer whitespace-nowrap"
      >
        {collapsed ? (
          <>
            <ChevronUp className="h-3.5 w-3.5" />
            Mở bảng điều khiển
          </>
        ) : (
          <>
            <ChevronDown className="h-3.5 w-3.5" />
            Thu gọn
          </>
        )}
      </button>

      {/* Main Dock Surface (solid rgba, zero backdrop-filter over WebGL) */}
      <div className="w-full rounded-xl border border-slate-200 bg-white/96 px-4 py-3 shadow-lg">
        {/* Row 1: 4 Pose Buttons + Explode Slider */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Exactly 4 Pose Buttons (§6) */}
          <div
            role="group"
            aria-label="4 tư thế robot"
            className="flex items-center gap-1 rounded-lg bg-slate-100 p-1"
          >
            {POSES.map((p) => {
              const active = pose === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onSelectPose(p.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>

          {/* Explode 0-100% slider */}
          <div className="flex flex-1 min-w-[200px] items-center gap-3 px-1">
            <label
              htmlFor="explode-slider"
              className="text-xs font-medium text-slate-600 whitespace-nowrap shrink-0"
            >
              Phân rã
            </label>
            <input
              id="explode-slider"
              type="range"
              min={0}
              max={100}
              step={1}
              value={explodePercent}
              onChange={(e) => onExplodeChange(Number(e.target.value))}
              className="cad-slider flex-1"
            />
            <span className="w-10 text-right font-mono text-xs font-semibold tabular-nums text-slate-900">
              {explodePercent}%
            </span>
          </div>
        </div>

        {/* Contextual Barrel Angle bar when in FIRE pose (§3.3: -5°..+45°) */}
        {pose === 'fire' && explodePercent === 0 && (
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-2.5">
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <span className="font-medium text-slate-800 whitespace-nowrap">Góc nòng bắn</span>
              <span className="font-mono tabular-nums font-semibold text-sky-700">
                {barrelAngleDeg > 0 ? `+${barrelAngleDeg}°` : `${barrelAngleDeg}°`}
              </span>
            </div>
            <input
              type="range"
              min={-5}
              max={45}
              step={1}
              value={barrelAngleDeg}
              onChange={(e) => onBarrelAngleChange(Number(e.target.value))}
              aria-label="Điều chỉnh góc nòng súng"
              className="cad-slider flex-1 min-w-[140px]"
            />
            <div className="flex items-center gap-1.5 text-[11px]">
              {[
                { label: 'Rãnh −5°', deg: -5 },
                { label: 'Xa 10°', deg: 10 },
                { label: 'Chuẩn 25°', deg: 25 },
                { label: 'Cất 45°', deg: 45 },
              ].map((preset) => (
                <button
                  key={preset.deg}
                  type="button"
                  onClick={() => onBarrelAngleChange(preset.deg)}
                  className={`rounded px-2 py-1 font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    barrelAngleDeg === preset.deg
                      ? 'bg-sky-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Row 2: Maximum 4 Toggle Switches (§6) */}
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <label className="inline-flex items-center gap-2 text-slate-700 cursor-pointer whitespace-nowrap">
              <input
                type="checkbox"
                checked={showDimensions}
                onChange={onToggleDimensions}
                className="h-3.5 w-3.5 rounded border-slate-300 accent-slate-900 cursor-pointer"
              />
              <span>Kích thước tổng</span>
            </label>

            <label className="inline-flex items-center gap-2 text-slate-700 cursor-pointer whitespace-nowrap">
              <input
                type="checkbox"
                checked={showGrid}
                onChange={onToggleGrid}
                className="h-3.5 w-3.5 rounded border-slate-300 accent-slate-900 cursor-pointer"
              />
              <span>Lưới sàn</span>
            </label>

            <label className="inline-flex items-center gap-2 text-slate-700 cursor-pointer whitespace-nowrap">
              <input
                type="checkbox"
                checked={micaWireframe}
                onChange={onToggleMicaWireframe}
                className="h-3.5 w-3.5 rounded border-slate-300 accent-slate-900 cursor-pointer"
              />
              <span>Mica khung dây</span>
            </label>

            <label className="inline-flex items-center gap-2 text-slate-700 cursor-pointer whitespace-nowrap">
              <input
                type="checkbox"
                checked={autoRotate}
                onChange={onToggleAutoRotate}
                className="h-3.5 w-3.5 rounded border-slate-300 accent-slate-900 cursor-pointer"
              />
              <span>Tự xoay</span>
            </label>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-[11px] text-slate-400 whitespace-nowrap">
            <span>Kéo xoay · Cuộn thu phóng · Nhấn chi tiết để xem thông số</span>
          </div>
        </div>
      </div>
    </div>
  );
}
