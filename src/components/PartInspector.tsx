import { AlertTriangle, Download, MessageSquare, X } from 'lucide-react';
import { LASER_PLATE_DRAWINGS, type RobotPartSpec } from '../data/robotSpec';
import { downloadTextFile, generatePlateDXF, generatePlateSVG } from '../utils/exporters';

interface PartInspectorProps {
  part: RobotPartSpec | null;
  onClose: () => void;
  onAskEngineer: (part: RobotPartSpec) => void;
  onDownloadSTL: (part: RobotPartSpec) => void;
}

export function PartInspector({
  part,
  onClose,
  onAskEngineer,
  onDownloadSTL,
}: PartInspectorProps) {
  if (!part) return null;

  const laserDrawing = part.isLaserFlat
    ? LASER_PLATE_DRAWINGS.find((p) => p.partId === part.id) ?? null
    : null;

  return (
    <aside className="fixed right-4 top-16 z-30 w-86 max-w-[calc(100vw-2rem)] max-h-[calc(100vh-11rem)] overflow-y-auto rounded-xl border border-slate-200 bg-white p-4 shadow-lg">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span
              className="inline-block h-2.5 w-2.5 shrink-0 rounded-sm border border-slate-300"
              style={{ backgroundColor: part.colorSwatch }}
            />
            <span className="font-mono text-xs font-bold text-slate-900">{part.code}</span>
            <span
              className={`font-mono text-[11px] font-bold ${
                part.status === 'CHỐT' ? 'text-emerald-700' : 'text-amber-700'
              }`}
            >
              [{part.status}]
            </span>
            <span className="text-[11px] text-slate-400">· Bước {part.assemblyStep}/12</span>
          </div>
          <h2 className="mt-1 text-sm font-bold text-slate-900 leading-snug">{part.name}</h2>
          <p className="mt-0.5 text-[11px] text-slate-500">{part.shapeDesc}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          aria-label="Đóng chi tiết"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {part.parametricNote && (
        <div className="mt-2.5 flex items-start gap-1.5 rounded-lg border border-amber-200 bg-amber-50 p-2.5 text-[11px] leading-relaxed text-amber-900">
          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700" />
          <span>{part.parametricNote}</span>
        </div>
      )}

      <dl className="mt-3 grid grid-cols-[94px_1fr] gap-x-2 gap-y-1.5 border-y border-slate-100 py-3 text-xs">
        <dt className="text-slate-500">Vật liệu</dt>
        <dd className="font-medium text-slate-800">{part.material}</dd>

        {part.thicknessMm !== undefined && (
          <>
            <dt className="text-slate-500">Độ dày</dt>
            <dd className="font-mono tabular-nums text-slate-800">{part.thicknessMm} mm</dd>
          </>
        )}

        <dt className="text-slate-500">Kích thước</dt>
        <dd className="font-mono text-[11px] tabular-nums text-slate-800">{part.dimensionsMm}</dd>

        <dt className="text-slate-500">Tâm lắp (mm)</dt>
        <dd className="font-mono tabular-nums text-slate-800">
          ({part.assembledCenter[0]}, {part.assembledCenter[1]}, {part.assembledCenter[2]})
        </dd>

        <dt className="text-slate-500">Ốc / liên kết</dt>
        <dd className="text-slate-800">{part.fasteners}</dd>

        <dt className="text-slate-500">Phép đo §4</dt>
        <dd className="font-mono text-[11px] font-semibold text-slate-700">
          {part.blockingTests.join(', ')}
        </dd>
      </dl>

      <p className="mt-3 text-xs leading-relaxed text-slate-600">{part.notes}</p>

      <div className="mt-4 flex flex-col gap-2">
        {laserDrawing && (
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() =>
                downloadTextFile(
                  `${laserDrawing.code}.dxf`,
                  generatePlateDXF(laserDrawing),
                  'application/dxf'
                )
              }
              className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <Download className="h-3.5 w-3.5" />
              Tải DXF
            </button>
            <button
              type="button"
              onClick={() =>
                downloadTextFile(
                  `${laserDrawing.code}.svg`,
                  generatePlateSVG(laserDrawing),
                  'image/svg+xml'
                )
              }
              className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <Download className="h-3.5 w-3.5" />
              Tải SVG 2D
            </button>
          </div>
        )}

        {part.isPetg3d && (
          <button
            type="button"
            onClick={() => onDownloadSTL(part)}
            className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-orange-200 bg-orange-50 px-3 py-2 text-xs font-semibold text-orange-800 hover:bg-orange-100"
          >
            <Download className="h-3.5 w-3.5" />
            Xuất file in 3D PETG ({part.code}.stl)
          </button>
        )}

        <button
          type="button"
          onClick={() => onAskEngineer(part)}
          className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800"
        >
          <MessageSquare className="h-3.5 w-3.5" />
          Hỏi Kỹ sư AI về mảnh {part.code}
        </button>
      </div>
    </aside>
  );
}
