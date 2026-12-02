import {
  ChevronDown,
  ChevronUp,
  Eye,
  Grid3X3,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Ruler,
  SlidersHorizontal,
  Video,
} from 'lucide-react';
import type { RobotPose } from '../data/robotSpec';
import type { SimTelemetry } from './RobotViewport';

interface ControlDockProps {
  collapsed: boolean;
  onToggleCollapsed: () => void;
  pose: RobotPose;
  onSelectPose: (pose: RobotPose) => void;
  explodePercent: number;
  onExplodeChange: (pct: number) => void;
  showDimensions: boolean;
  onToggleDimensions: () => void;
  showGrid: boolean;
  onToggleGrid: () => void;
  micaWireframe: boolean;
  onToggleMicaWireframe: () => void;
  autoRotate: boolean;
  onToggleAutoRotate: () => void;
  // 180s Match Simulation controls
  simMode: boolean;
  simPlaying: boolean;
  simSpeed: 0.5 | 1 | 2;
  simTelemetry: SimTelemetry | null;
  onToggleSimPlaying: () => void;
  onChangeSimSpeed: (speed: 0.5 | 1 | 2) => void;
  onResetSim: () => void;
  // Video recording
  isRecording: boolean;
  onToggleRecording: () => void;
}

const POSES: { id: RobotPose; label: string; sub: string }[] = [
  { id: 'stowed', label: 'Thu gọn', sub: '295,6 mm' },
  { id: 'exploded', label: 'Phân rã', sub: '100%' },
  { id: 'flag', label: 'Cắm cờ', sub: '498,5 mm' },
  { id: 'reach_r2', label: 'Đặt R2', sub: '436,7 mm' },
];

export function ControlDock({
  collapsed,
  onToggleCollapsed,
  pose,
  onSelectPose,
  explodePercent,
  onExplodeChange,
  showDimensions,
  onToggleDimensions,
  showGrid,
  onToggleGrid,
  micaWireframe,
  onToggleMicaWireframe,
  autoRotate,
  onToggleAutoRotate,
  simMode,
  simPlaying,
  simSpeed,
  simTelemetry,
  onToggleSimPlaying,
  onChangeSimSpeed,
  onResetSim,
  isRecording,
  onToggleRecording,
}: ControlDockProps) {
  if (collapsed) {
    return (
      <div className="fixed bottom-4 left-1/2 z-30 -translate-x-1/2">
        <button
          type="button"
          onClick={onToggleCollapsed}
          className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 shadow-lg hover:bg-slate-50"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Mở điều khiển (H)
          <ChevronUp className="h-3.5 w-3.5 text-slate-400" />
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 left-1/2 z-30 w-[min(920px,calc(100vw-2rem))] -translate-x-1/2 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-lg">
      {simMode ? (
        /* === 180-SECOND MATCH SIMULATION BAR === */
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleSimPlaying}
                className="flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
              >
                {simPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {simPlaying ? 'Tạm dừng' : 'Chạy mô phỏng'}
              </button>
              <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs">
                {([0.5, 1, 2] as const).map((sp) => (
                  <button
                    key={sp}
                    type="button"
                    onClick={() => onChangeSimSpeed(sp)}
                    className={`rounded-md px-2 py-1 font-mono text-[11px] font-semibold ${
                      simSpeed === sp
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    {sp}×
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={onResetSim}
                className="flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Chạy lại
              </button>
              <button
                type="button"
                onClick={onToggleRecording}
                className={`flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold ${
                  isRecording
                    ? 'border-red-300 bg-red-600 text-white hover:bg-red-700'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Video className="h-3.5 w-3.5" />
                {isRecording ? 'Dừng ghi WebM' : 'Ghi video WebM'}
              </button>
            </div>

            <div className="flex items-center gap-4 font-mono text-xs tabular-nums">
              <div>
                <span className="text-slate-400">Thời gian </span>
                <strong className="text-slate-900">
                  {Math.floor(simTelemetry?.timeSec ?? 0)} / 180 s
                </strong>
              </div>
              <div>
                <span className="text-slate-400">Điểm robot </span>
                <strong className="text-emerald-700">{simTelemetry?.score ?? 0} / 100 đ</strong>
              </div>
              <div>
                <span className="text-slate-400">Điểm trận </span>
                <strong className="text-slate-900">{simTelemetry?.matchScore ?? 0} / 242 đ</strong>
              </div>
              <div>
                <span className="text-slate-400">Khay chờ </span>
                <strong
                  className={
                    simTelemetry?.screwStoppedByFullTray ? 'text-amber-700' : 'text-slate-900'
                  }
                >
                  {simTelemetry?.trayCount ?? 0}/2
                  {simTelemetry?.screwStoppedByFullTray ? ' (DỪNG VÍT)' : ''}
                </strong>
              </div>
              <button
                type="button"
                onClick={onToggleCollapsed}
                className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                aria-label="Thu gọn thanh điều khiển"
              >
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Progress track */}
          <div className="h-1.5 w-full overflow-hidden rounded bg-slate-100">
            <div
              className="h-full bg-slate-900 transition-all duration-150"
              style={{ width: `${Math.min(100, ((simTelemetry?.timeSec ?? 0) / 180) * 100)}%` }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <div>
              <strong className="text-slate-900">
                {simTelemetry?.phaseLabel ?? 'Thiết lập (0–10 s)'}:
              </strong>{' '}
              {simTelemetry?.activeStepLabel ?? 'Nhấn Chạy mô phỏng để xem đủ 7 khâu chạy 180 s.'}
            </div>
            <div className="font-mono text-[11px] tabular-nums text-slate-500">
              Cờ: {simTelemetry?.flagPlanted ? '+20đ' : '0đ'} · R1:{simTelemetry?.r1Count ?? 0} ·
              R2:{simTelemetry?.r2Count ?? 0} · Chữa cháy:
              {simTelemetry?.fireCount ?? 0} · TCS: {simTelemetry?.tcsReading ?? '—'} · Nắp S4:{' '}
              {simTelemetry?.flapDir ?? '—'} · Leo: {simTelemetry?.climbState ?? 'chưa leo'}
              {simTelemetry?.climbState === 'đang leo (mô phỏng)' ? ' (CHƯA CHỨNG MINH)' : ''}
            </div>
          </div>
        </div>
      ) : (
        /* === CAD INSPECTION & EXPLODE DOCK === */
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* 4 tư thế Mẫu B */}
          <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1">
            {POSES.map((p) => {
              const active = pose === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onSelectPose(p.id)}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-white hover:text-slate-900'
                  }`}
                >
                  <span>{p.label}</span>
                  <span
                    className={`ml-1 font-mono text-[10px] tabular-nums ${
                      active ? 'text-slate-300' : 'text-slate-400'
                    }`}
                  >
                    {p.sub}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Explode Slider */}
          <div className="flex min-w-[180px] flex-1 items-center gap-2.5">
            <label htmlFor="explode-slider" className="text-xs font-medium text-slate-600">
              Phân rã
            </label>
            <input
              id="explode-slider"
              type="range"
              min={0}
              max={100}
              value={explodePercent}
              onChange={(e) => onExplodeChange(Number(e.target.value))}
              className="h-1.5 flex-1 cursor-pointer accent-slate-900"
            />
            <span className="w-10 text-right font-mono text-xs font-semibold tabular-nums text-slate-900">
              {explodePercent}%
            </span>
          </div>

          {/* 4 Viewport Toggles + Record + Collapse */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onToggleDimensions}
              title="Bật/tắt kích thước bao R01"
              className={`rounded-lg border p-1.5 transition-colors ${
                showDimensions
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Ruler className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onToggleGrid}
              title="Bật/tắt lưới sàn 50 mm"
              className={`rounded-lg border p-1.5 transition-colors ${
                showGrid
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Grid3X3 className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onToggleMicaWireframe}
              title="Chế độ khung dây Mica"
              className={`rounded-lg border p-1.5 transition-colors ${
                micaWireframe
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onToggleAutoRotate}
              title="Tự xoay mô hình"
              className={`rounded-lg border p-1.5 transition-colors ${
                autoRotate
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <RotateCw className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onToggleRecording}
              title={isRecording ? 'Dừng ghi WebM' : 'Ghi video WebM khung nhìn 3D'}
              className={`rounded-lg border p-1.5 transition-colors ${
                isRecording
                  ? 'border-red-300 bg-red-600 text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Video className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onToggleCollapsed}
              title="Thu gọn thanh điều khiển (H)"
              className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-500 hover:bg-slate-50 hover:text-slate-900"
            >
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
