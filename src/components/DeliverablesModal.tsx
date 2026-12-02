import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Boxes,
  Check,
  Download,
  FileCode,
  FlaskConical,
  Layers,
  ShieldCheck,
  Table2,
  X,
} from 'lucide-react';
import {
  ARM_MASS_ROWS,
  ARM_MASS_SUMMARY,
  BENCH_TEST_ROWS,
  BOM_ITEMS,
  BOM_PRICED_SUBTOTAL_VND,
  BOM_UNPRICED_COUNT,
  CHANGELOG_V2,
  DRIVING_RULES,
  ELECTRONICS_COG_ROWS,
  LASER_PLATE_DRAWINGS,
  PART_STATUS_SUMMARY,
  PORT_BUDGET_ROWS,
  R01_AUDIT_ROWS,
  ROBOT_PARTS,
} from '../data/robotSpec';
import type { CollisionAndScaleReport } from '../three/buildRobot';
import {
  downloadTextFile,
  generateAuditBundleJSON,
  generateBomCSV,
  generatePlateDXF,
  generatePlateSVG,
} from '../utils/exporters';

type ModalTab = 'parts24' | 'audit' | 'laser' | 'stl' | 'bom' | 'tests';

interface DeliverablesModalProps {
  open: boolean;
  onClose: () => void;
  auditReport: CollisionAndScaleReport | null;
  onExportSTL: (partId: string) => void;
  onFocusPart?: (partId: string) => void;
}

const VND = new Intl.NumberFormat('vi-VN');

export function DeliverablesModal({
  open,
  onClose,
  auditReport,
  onExportSTL,
  onFocusPart,
}: DeliverablesModalProps) {
  const [tab, setTab] = useState<ModalTab>('parts24');
  const [partFilter, setPartFilter] = useState<'ALL' | 'CHỐT' | 'CHƯA ĐO'>('ALL');
  const [selectedPlateCode, setSelectedPlateCode] = useState<string>(LASER_PLATE_DRAWINGS[0].code);

  const selectedPlate = useMemo(
    () =>
      LASER_PLATE_DRAWINGS.find((p) => p.code === selectedPlateCode) ?? LASER_PLATE_DRAWINGS[0],
    [selectedPlateCode]
  );

  const svgDataUri = useMemo(() => {
    const svg = generatePlateSVG(selectedPlate);
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }, [selectedPlate]);

  const filteredParts = useMemo(() => {
    if (partFilter === 'ALL') return ROBOT_PARTS;
    return ROBOT_PARTS.filter((p) => p.status === partFilter);
  }, [partFilter]);

  const petgParts = useMemo(() => ROBOT_PARTS.filter((p) => p.isPetg3d), []);

  if (!open) return null;

  const tabs: { id: ModalTab; label: string; icon: typeof ShieldCheck }[] = [
    { id: 'parts24', label: `24 mảnh (§1)`, icon: Boxes },
    { id: 'audit', label: 'R01, Tay & Cổng', icon: ShieldCheck },
    { id: 'laser', label: `Laser DXF/SVG (${LASER_PLATE_DRAWINGS.length})`, icon: Layers },
    { id: 'stl', label: `PETG STL (${petgParts.length})`, icon: FileCode },
    { id: 'bom', label: 'BOM (CG-5)', icon: Table2 },
    { id: 'tests', label: `${BENCH_TEST_ROWS.length} Phép đo (§4)`, icon: FlaskConical },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Hồ sơ chế tạo Lệnh 02 Bot 2 Mẫu B"
    >
      <div className="flex max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Hồ sơ chế tạo Vòng 2 (Lệnh 02) · Bot 2 "ThingBot 02" — Mẫu B
            </h2>
            <p className="text-xs text-slate-500">
              24 mảnh thống nhất ({PART_STATUS_SUMMARY.chot} CHỐT + {PART_STATUS_SUMMARY.chuaDo}{' '}
              CHƯA ĐO tham số) · Trục tháp Z=321 mm · Cờ 498,5 mm (biên 1,5 mm) · Tỉ lệ 1:1 mm
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                downloadTextFile(
                  'bot2-mau-b-vong2-ho-so-kiem-dinh.json',
                  generateAuditBundleJSON(),
                  'application/json'
                )
              }
              className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <Download className="h-3.5 w-3.5" />
              Xuất JSON Vòng 2
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              aria-label="Đóng hồ sơ"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Navigation tabs */}
        <div className="flex flex-wrap gap-1 border-b border-slate-200 bg-slate-50 px-5 pt-2">
          {tabs.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`flex items-center gap-1.5 border-b-2 px-3 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-slate-900 bg-white text-slate-900'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Tab body */}
        <div className="flex-1 overflow-y-auto p-5">
          {/* === TAB 1: BẢNG 24 MẢNH §1 === */}
          {tab === 'parts24' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Bảng 24 mảnh ghép thống nhất (§1 — 1 mã dùng chung 3D, Laser, STL, BOM, Lắp ráp)
                  </h3>
                  <p className="text-xs text-slate-500">
                    Mảnh CHƯA ĐO để dạng tham số chờ đo thật theo §4 (CG-2), không tự chốt số bịa.
                  </p>
                </div>
                <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs">
                  {(['ALL', 'CHỐT', 'CHƯA ĐO'] as const).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setPartFilter(f)}
                      className={`rounded-md px-2.5 py-1 font-semibold ${
                        partFilter === f
                          ? 'bg-slate-900 text-white'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {f === 'ALL'
                        ? `Tất cả (${PART_STATUS_SUMMARY.total})`
                        : f === 'CHỐT'
                          ? `CHỐT (${PART_STATUS_SUMMARY.chot})`
                          : `CHƯA ĐO (${PART_STATUS_SUMMARY.chuaDo})`}
                    </button>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-600">
                    <tr className="border-b border-slate-200">
                      <th className="px-3 py-2 font-semibold">Mã</th>
                      <th className="px-3 py-2 font-semibold">Mảnh & Hình dạng</th>
                      <th className="px-3 py-2 font-semibold">Vật liệu / Độ dày</th>
                      <th className="px-3 py-2 font-semibold">Kích thước đầy đủ (mm)</th>
                      <th className="px-3 py-2 font-semibold">Trạng thái</th>
                      <th className="px-3 py-2 font-semibold">Phép đo §4</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredParts.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50/70">
                        <td className="px-3 py-2 font-mono font-bold text-slate-900">
                          {onFocusPart ? (
                            <button
                              type="button"
                              onClick={() => {
                                onFocusPart(p.id);
                                onClose();
                              }}
                              className="underline decoration-slate-300 hover:text-orange-700"
                            >
                              {p.code}
                            </button>
                          ) : (
                            p.code
                          )}
                        </td>
                        <td className="px-3 py-2">
                          <div className="font-semibold text-slate-900">{p.name}</div>
                          <div className="text-[11px] text-slate-500">{p.shapeDesc}</div>
                        </td>
                        <td className="px-3 py-2 text-slate-700">{p.material}</td>
                        <td className="px-3 py-2 font-mono text-[11px] tabular-nums text-slate-800">
                          {p.dimensionsMm}
                          {p.parametricNote && (
                            <div className="mt-0.5 font-sans text-[11px] text-amber-800">
                              {p.parametricNote}
                            </div>
                          )}
                        </td>
                        <td className="px-3 py-2 font-mono text-[11px] font-bold">
                          <span
                            className={
                              p.status === 'CHỐT' ? 'text-emerald-700' : 'text-amber-700'
                            }
                          >
                            {p.status}
                          </span>
                        </td>
                        <td className="px-3 py-2 font-mono text-[11px] text-slate-600">
                          {p.blockingTests.join(', ')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* === TAB 2: R01, VA CHẠM, KHỐI LƯỢNG TAY, CỔNG & QUY TẮC LÁI === */}
          {tab === 'audit' && (
            <div className="space-y-6">
              {/* R01 Bounding Box Table */}
              <section>
                <h3 className="text-sm font-bold text-slate-900">
                  1. Bảng kiểm chứng R01 mọi tư thế (đo từ datum xấu nhất + dung sai worst-case)
                </h3>
                <div className="mt-2 overflow-x-auto rounded-lg border border-slate-200">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-600">
                      <tr className="border-b border-slate-200">
                        <th className="px-3 py-2 font-semibold">Tư thế & Datum đo</th>
                        <th className="px-3 py-2 font-semibold">Rộng X</th>
                        <th className="px-3 py-2 font-semibold">Dài danh nghĩa</th>
                        <th className="px-3 py-2 font-semibold">Dài worst-case</th>
                        <th className="px-3 py-2 font-semibold">Cao Z</th>
                        <th className="px-3 py-2 font-semibold">Biên (worst)</th>
                        <th className="px-3 py-2 font-semibold">Trạng thái</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {R01_AUDIT_ROWS.map((row) => (
                        <tr key={row.poseId}>
                          <td className="px-3 py-2">
                            <div className="font-semibold text-slate-900">{row.poseName}</div>
                            <div className="text-[11px] text-slate-500">Datum: {row.datum}</div>
                            <div className="mt-0.5 text-[11px] text-slate-700">{row.note}</div>
                          </td>
                          <td className="px-3 py-2 font-mono tabular-nums">{row.widthX}</td>
                          <td className="px-3 py-2 font-mono tabular-nums font-semibold">
                            {row.lengthY} mm
                          </td>
                          <td className="px-3 py-2 font-mono tabular-nums">
                            {row.worstCaseLenY} mm
                          </td>
                          <td className="px-3 py-2 font-mono tabular-nums">{row.heightZ} mm</td>
                          <td
                            className={`px-3 py-2 font-mono tabular-nums font-bold ${
                              row.status === 'VI PHẠM'
                                ? 'text-red-700'
                                : row.status === 'CÓ ĐIỀU KIỆN'
                                  ? 'text-amber-700'
                                  : 'text-emerald-700'
                            }`}
                          >
                            {row.marginMm >= 0 ? '+' : ''}
                            {row.marginMm} ({row.worstMarginMm})
                          </td>
                          <td
                            className={`px-3 py-2 font-mono font-bold ${
                              row.status === 'VI PHẠM'
                                ? 'text-red-700'
                                : row.status === 'CÓ ĐIỀU KIỆN'
                                  ? 'text-amber-700'
                                  : 'text-emerald-700'
                            }`}
                          >
                            {row.status}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Scale 1:1, 5-level Collision & A-H5 Elbow Trajectory Sweep */}
              {auditReport && (
                <section className="grid gap-4 md:grid-cols-3">
                  <div className="rounded-lg border border-slate-200 p-4">
                    <h3 className="text-xs font-bold text-slate-900">
                      2a. Tỉ lệ thật ({auditReport.scaleRatio})
                    </h3>
                    <div className="mt-2.5 space-y-2">
                      {auditReport.scaleChecks.map((item) => (
                        <div
                          key={item.label}
                          className="flex items-center justify-between border-b border-slate-100 pb-1.5 text-xs last:border-0 last:pb-0"
                        >
                          <span className="text-slate-700">{item.label}</span>
                          <span className="font-mono tabular-nums font-semibold">
                            {item.measuredUnits}/{item.expectedMm}{' '}
                            <span className={item.pass ? 'text-emerald-700' : 'text-red-600'}>
                              [{item.pass ? 'ĐẠT' : 'LỆCH'}]
                            </span>
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-lg border border-slate-200 p-4">
                    <h3 className="text-xs font-bold text-slate-900">
                      2b. Quét xuyên nhau 24 mảnh (0%–100%)
                    </h3>
                    <div className="mt-2.5 grid grid-cols-5 gap-1.5">
                      {auditReport.levels.map((lvl) => (
                        <div
                          key={lvl.explodePct}
                          className={`rounded border p-1.5 text-center ${
                            lvl.overlappingPairs === 0
                              ? 'border-emerald-200 bg-emerald-50/70'
                              : 'border-red-200 bg-red-50'
                          }`}
                        >
                          <div className="font-mono text-[10px] text-slate-600">
                            {lvl.explodePct}%
                          </div>
                          <div
                            className={`font-mono text-xs font-bold tabular-nums ${
                              lvl.overlappingPairs === 0 ? 'text-emerald-700' : 'text-red-700'
                            }`}
                          >
                            {lvl.overlappingPairs}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-lg border border-slate-200 p-4">
                    <h3 className="text-xs font-bold text-slate-900">
                      2c. Quét quỹ đạo tháp xoay R01 (S-P0-05)
                    </h3>
                    <p className="mt-1 text-[11px] text-slate-600">
                      Quét {auditReport.turretSweep.samplesChecked} góc yaw 0–180° ở elev làm
                      việc thấp nhất (−20,2°, tư thế chờ/cắm cờ): vi phạm khi CẢ 2 chiều bao hình
                      &gt;300 mm (luật cho mở rộng MỘT chiều tới 500 mm).
                    </p>
                    <div className="mt-2 space-y-1 font-mono text-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-700">
                          Tay duỗi ngang —{' '}
                          {auditReport.turretSweep.violationRangeDeg
                            ? `${auditReport.turretSweep.violationRangeDeg[0].toFixed(1)}°–${auditReport.turretSweep.violationRangeDeg[1].toFixed(1)}°`
                            : 'không vi phạm'}
                        </span>
                        <span className="font-bold text-red-700">
                          {auditReport.turretSweep.lowElevViolations} vi phạm [CẤM — liên động
                          DR-3]
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-700">Tay dựng ≥66,4° (được xoay)</span>
                        <span
                          className={`font-bold ${
                            auditReport.turretSweep.raisedElevViolations === 0
                              ? 'text-emerald-700'
                              : 'text-red-700'
                          }`}
                        >
                          {auditReport.turretSweep.raisedElevViolations} vi phạm [
                          {auditReport.turretSweep.raisedElevViolations === 0 ? 'ĐẠT' : 'KẸT'}]
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-700">Tay gập chéo −58° (được xoay)</span>
                        <span
                          className={`font-bold ${
                            auditReport.turretSweep.foldedViolations === 0
                              ? 'text-emerald-700'
                              : 'text-red-700'
                          }`}
                        >
                          {auditReport.turretSweep.foldedViolations} vi phạm [
                          {auditReport.turretSweep.foldedViolations === 0 ? 'ĐẠT' : 'KẸT'}]
                        </span>
                      </div>
                    </div>
                  </div>
                </section>
              )}

              {/* Arm Mass & CoG Table (§2.7) + Pin/PCB CoG (§3.6) */}
              <section className="grid gap-4 lg:grid-cols-2">
                <div className="rounded-lg border border-slate-200 p-4">
                  <h3 className="text-sm font-bold text-slate-900">
                    3. Bảng khối lượng tháp + tay & CoG (ngưỡng ≤ 0,50 kg)
                  </h3>
                  <table className="mt-2 w-full text-left text-xs">
                    <thead className="border-b border-slate-200 text-slate-500">
                      <tr>
                        <th className="py-1.5 font-semibold">Mã</th>
                        <th className="py-1.5 font-semibold">Chi tiết</th>
                        <th className="py-1.5 text-right font-semibold">Khối lượng</th>
                        <th className="py-1.5 text-right font-semibold">CoG từ vai</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {ARM_MASS_ROWS.map((r) => (
                        <tr key={r.partCode}>
                          <td className="py-1.5 font-mono font-bold text-slate-800">
                            {r.partCode}
                          </td>
                          <td className="py-1.5 text-slate-700">{r.name}</td>
                          <td className="py-1.5 text-right font-mono tabular-nums font-semibold">
                            {r.estMassG} g
                          </td>
                          <td className="py-1.5 text-right font-mono tabular-nums text-slate-600">
                            {r.cogFromShoulderMm} mm
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot className="border-t-2 border-slate-200 font-bold">
                      <tr>
                        <td colSpan={2} className="py-2 text-slate-900">
                          Tổng ước tính (phải cân thật M-m)
                        </td>
                        <td className="py-2 text-right font-mono tabular-nums text-emerald-700">
                          {ARM_MASS_SUMMARY.totalEstMassG} / {ARM_MASS_SUMMARY.limitMassG} g
                        </td>
                        <td className="py-2 text-right font-mono text-[11px] text-slate-500">
                          ≤0,50 kg
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                  <p className="mt-2 rounded bg-amber-50 p-2 text-[11px] leading-relaxed text-amber-900">
                    {ARM_MASS_SUMMARY.note}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="rounded-lg border border-slate-200 p-4">
                    <h3 className="text-sm font-bold text-slate-900">
                      4. Tọa độ Pin 2S (B21) & Mạch ThingBot (B20) theo CoG
                    </h3>
                    <div className="mt-2 space-y-2.5 text-xs">
                      {ELECTRONICS_COG_ROWS.map((e) => (
                        <div
                          key={e.partCode}
                          className="rounded border border-slate-100 bg-slate-50 p-2.5"
                        >
                          <div className="flex items-center justify-between font-semibold text-slate-900">
                            <span>
                              <span className="font-mono text-emerald-800">{e.partCode}</span> —{' '}
                              {e.name}
                            </span>
                            <span className="font-mono text-[11px] text-amber-700">
                              [{e.status}]
                            </span>
                          </div>
                          <div className="mt-1 font-mono text-[11px] text-slate-700">
                            Tọa độ: {e.coordMm} · Ước tính ~{e.estMassG} g
                          </div>
                          <div className="mt-0.5 text-[11px] text-slate-600">{e.purpose}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-lg border border-slate-200 p-4">
                    <h3 className="text-sm font-bold text-slate-900">
                      5. Quy tắc lái bắt buộc (§2.2, §2.4, §2.6)
                    </h3>
                    <div className="mt-2 space-y-2 text-xs">
                      {DRIVING_RULES.map((dr) => (
                        <div key={dr.id} className="text-slate-700">
                          <strong className="text-slate-900">
                            {dr.id} · {dr.title}:
                          </strong>{' '}
                          {dr.rule}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* Port Budget Table */}
              <section>
                <h3 className="text-sm font-bold text-slate-900">
                  6. Ngân sách cổng mạch ThingBot (4 TT + 4 Servo · S5 dự phòng trống)
                </h3>
                <div className="mt-2 overflow-x-auto rounded-lg border border-slate-200">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-600">
                      <tr className="border-b border-slate-200">
                        <th className="px-3 py-2 font-semibold">Cổng</th>
                        <th className="px-3 py-2 font-semibold">Mã mảnh</th>
                        <th className="px-3 py-2 font-semibold">Thiết bị</th>
                        <th className="px-3 py-2 font-semibold">Thông số</th>
                        <th className="px-3 py-2 font-semibold">Nhiệm vụ</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {PORT_BUDGET_ROWS.map((p) => (
                        <tr key={p.port}>
                          <td className="px-3 py-2 font-mono font-bold text-slate-900">{p.port}</td>
                          <td className="px-3 py-2 font-mono text-slate-600">{p.partRef}</td>
                          <td className="px-3 py-2 font-medium text-slate-800">{p.device}</td>
                          <td className="px-3 py-2 font-mono text-[11px] text-slate-600">
                            {p.modelType}
                          </td>
                          <td className="px-3 py-2 text-slate-700">{p.task}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Change Log Lệnh 01 -> Lệnh 02 */}
              <section>
                <h3 className="text-sm font-bold text-slate-900">
                  7. Nhật ký hiệu chỉnh từ Lệnh 01 sang Lệnh 02
                </h3>
                <div className="mt-2 overflow-x-auto rounded-lg border border-slate-200">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-600">
                      <tr className="border-b border-slate-200">
                        <th className="px-3 py-2 font-semibold">Hạng mục</th>
                        <th className="px-3 py-2 font-semibold">Vòng 1 / Lệnh 01</th>
                        <th className="px-3 py-2 font-semibold">Vòng 2 / Lệnh 02 (Thắng)</th>
                        <th className="px-3 py-2 font-semibold">Nguồn tính toán</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {CHANGELOG_V2.map((c) => (
                        <tr key={c.item}>
                          <td className="px-3 py-2 font-semibold text-slate-900">{c.item}</td>
                          <td className="px-3 py-2 text-slate-500">{c.v1Value}</td>
                          <td className="px-3 py-2 font-semibold text-emerald-800">{c.v2Value}</td>
                          <td className="px-3 py-2 text-slate-600">{c.reason}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {/* === TAB 3: LASER DXF / SVG (8 TẤM PHẲNG) === */}
          {tab === 'laser' && (
            <div className="grid gap-5 lg:grid-cols-[270px_1fr]">
              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-slate-500">
                  12 bản vẽ tấm phẳng Formex & Mica (§3.1)
                </div>
                {LASER_PLATE_DRAWINGS.map((plate) => {
                  const active = plate.code === selectedPlate.code;
                  return (
                    <button
                      key={plate.code}
                      type="button"
                      onClick={() => setSelectedPlateCode(plate.code)}
                      className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
                        active
                          ? 'border-slate-900 bg-slate-900 text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 font-mono font-bold">
                          <span>{plate.code}</span>
                          <span
                            className={`text-[10px] ${
                              plate.status === 'CHƯA ĐO'
                                ? active
                                  ? 'text-amber-300'
                                  : 'text-amber-700'
                                : active
                                  ? 'text-emerald-300'
                                  : 'text-emerald-700'
                            }`}
                          >
                            [{plate.status}]
                          </span>
                        </div>
                        <div
                          className={`truncate text-[11px] ${active ? 'text-slate-200' : 'text-slate-500'}`}
                        >
                          {plate.name}
                        </div>
                      </div>
                      <span
                        className={`font-mono text-[10px] ${active ? 'text-slate-300' : 'text-slate-400'}`}
                      >
                        {plate.widthMm}×{plate.heightMm}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      {selectedPlate.code} [{selectedPlate.status}] — {selectedPlate.name}
                    </h3>
                    <p className="font-mono text-xs text-slate-600">
                      {selectedPlate.material} · {selectedPlate.widthMm} × {selectedPlate.heightMm}{' '}
                      × {selectedPlate.thicknessMm} mm · Dung sai {selectedPlate.toleranceMm}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        downloadTextFile(
                          `${selectedPlate.code}.dxf`,
                          generatePlateDXF(selectedPlate),
                          'application/dxf'
                        )
                      }
                      className="flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Tải DXF
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        downloadTextFile(
                          `${selectedPlate.code}.svg`,
                          generatePlateSVG(selectedPlate),
                          'image/svg+xml'
                        )
                      }
                      className="flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Tải SVG
                    </button>
                  </div>
                </div>

                {selectedPlate.parametricWarning && (
                  <div className="flex items-start gap-2 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                    <span>{selectedPlate.parametricWarning}</span>
                  </div>
                )}

                <div className="overflow-hidden rounded-lg border border-slate-200 bg-white p-3">
                  <img
                    src={svgDataUri}
                    alt={`Bản vẽ cắt laser ${selectedPlate.code}`}
                    className="mx-auto max-h-72 w-auto object-contain"
                  />
                </div>

                <div className="rounded-lg border border-slate-200 p-3">
                  <div className="text-xs font-semibold text-slate-800">
                    Tọa độ lỗ M3 & lỗ trục ({selectedPlate.originNote})
                  </div>
                  <p className="mt-1 text-xs text-slate-600">{selectedPlate.matingNote}</p>
                  <div className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                    {selectedPlate.holes.map((h) => (
                      <div
                        key={h.label}
                        className="flex items-center justify-between rounded border border-slate-100 bg-slate-50 px-2 py-1 font-mono text-[11px] tabular-nums"
                      >
                        <span className="font-semibold text-slate-700">{h.label}</span>
                        <span className="text-slate-600">
                          ({h.x}, {h.y}) Ø{h.diameter}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* === TAB 4: PETG STL (CG-4) === */}
          {tab === 'stl' && (
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Danh mục {petgParts.length} cụm chi tiết in 3D PETG (§3.2 · xuất STL tỉ lệ 1 mm)
                </h3>
                <p className="text-xs text-slate-500">
                  Mảnh ghi CHƯA ĐO phải đo linh kiện thật theo §4 trước khi chốt file in cuối cùng.
                </p>
              </div>
              <div className="overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-600">
                    <tr className="border-b border-slate-200">
                      <th className="px-3 py-2 font-semibold">Mã</th>
                      <th className="px-3 py-2 font-semibold">Chi tiết & Quy cách in</th>
                      <th className="px-3 py-2 font-semibold">Trạng thái</th>
                      <th className="px-3 py-2 font-semibold">Liên kết lắp ghép</th>
                      <th className="px-3 py-2 text-right font-semibold">Xuất STL</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {petgParts.map((part) => (
                      <tr key={part.id} className="hover:bg-slate-50/70">
                        <td className="px-3 py-2 font-mono font-bold text-orange-700">
                          {part.code}
                        </td>
                        <td className="px-3 py-2">
                          <div className="font-semibold text-slate-900">{part.name}</div>
                          <div className="text-[11px] text-slate-500">
                            {part.stlPrintSpec ?? part.dimensionsMm}
                          </div>
                        </td>
                        <td className="px-3 py-2 font-mono text-[11px] font-bold">
                          <span
                            className={
                              part.status === 'CHỐT' ? 'text-emerald-700' : 'text-amber-700'
                            }
                          >
                            {part.status}
                          </span>
                        </td>
                        <td className="px-3 py-2 text-slate-600">{part.fasteners}</td>
                        <td className="px-3 py-2 text-right">
                          <button
                            type="button"
                            onClick={() => onExportSTL(part.id)}
                            className="inline-flex items-center gap-1 rounded-lg border border-orange-200 bg-orange-50 px-2.5 py-1.5 text-xs font-semibold text-orange-800 hover:bg-orange-100"
                          >
                            <Download className="h-3.5 w-3.5" />
                            {part.code}.stl
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* === TAB 5: BOM GIÁ THẬT (CG-5) === */}
          {tab === 'bom' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Bảng vật tư BOM ánh xạ đủ 24 mã + ốc M3 (§3.3 · CG-5)
                  </h3>
                  <p className="text-xs text-slate-500">
                    Món phụ thuộc phép đo thật ghi rõ &quot;chưa có giá&quot; — KHÔNG chốt tổng tuyệt
                    đối khi còn món chưa có giá.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    downloadTextFile(
                      'bom-bot2-mau-b-vong2.csv',
                      generateBomCSV(),
                      'text/csv;charset=utf-8'
                    )
                  }
                  className="flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  <Download className="h-3.5 w-3.5" />
                  Tải BOM (.csv)
                </button>
              </div>

              <div className="overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-600">
                    <tr className="border-b border-slate-200">
                      <th className="px-3 py-2 font-semibold">Mã BOM</th>
                      <th className="px-3 py-2 font-semibold">Ánh xạ 24 mã</th>
                      <th className="px-3 py-2 font-semibold">Hạng mục & Quy cách</th>
                      <th className="px-3 py-2 text-right font-semibold">SL</th>
                      <th className="px-3 py-2 text-right font-semibold">Đơn giá</th>
                      <th className="px-3 py-2 text-right font-semibold">Thành tiền</th>
                      <th className="px-3 py-2 font-semibold">Nguồn giá</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {BOM_ITEMS.map((item) => (
                      <tr key={item.code}>
                        <td className="px-3 py-2 font-mono font-semibold text-slate-700">
                          {item.code}
                        </td>
                        <td className="px-3 py-2 font-mono text-[11px] text-slate-600">
                          {item.partRefs}
                        </td>
                        <td className="px-3 py-2">
                          <div className="font-medium text-slate-900">{item.name}</div>
                          <div className="text-[11px] text-slate-500">{item.spec}</div>
                        </td>
                        <td className="px-3 py-2 text-right font-mono tabular-nums">
                          {item.qty} {item.unit}
                        </td>
                        <td className="px-3 py-2 text-right font-mono tabular-nums">
                          {item.unitPriceVnd === null ? (
                            <span className="font-sans font-semibold text-amber-700">
                              chưa có giá
                            </span>
                          ) : (
                            `${VND.format(item.unitPriceVnd)} đ`
                          )}
                        </td>
                        <td className="px-3 py-2 text-right font-mono tabular-nums font-semibold">
                          {item.unitPriceVnd === null ? (
                            <span className="font-sans text-amber-700">chưa có giá</span>
                          ) : (
                            `${VND.format(item.qty * item.unitPriceVnd)} đ`
                          )}
                        </td>
                        <td className="px-3 py-2 text-[11px] text-slate-500">{item.source}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-slate-50 text-slate-900">
                    <tr className="border-t-2 border-slate-200 font-bold">
                      <td colSpan={5} className="px-3 py-2.5 text-right">
                        TẠM TÍNH CÁC MÓN ĐÃ CÓ GIÁ ({BOM_ITEMS.length - BOM_UNPRICED_COUNT}/
                        {BOM_ITEMS.length} món)
                      </td>
                      <td className="px-3 py-2.5 text-right font-mono tabular-nums text-sm text-emerald-700">
                        {VND.format(BOM_PRICED_SUBTOTAL_VND)} đ
                      </td>
                      <td className="px-3 py-2.5 text-[11px] font-medium text-amber-800">
                        Chưa chốt tổng tuyệt đối (còn {BOM_UNPRICED_COUNT} món chờ đo V-3/M-m)
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          )}

          {/* === TAB 6: 15 PHÉP ĐO & THỬ §4 === */}
          {tab === 'tests' && (
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  {BENCH_TEST_ROWS.length} Phép đo & Phép thử vật lý bắt buộc trước khi cắt hàng loạt (§4 · CG-2, CG-7)
                </h3>
                <p className="text-xs text-slate-500">
                  Mọi hạng mục phụ thuộc phần cứng & sân thật đều ghi trung thực &quot;Chưa xác định
                  được&quot; cho tới khi học sinh thực hiện đo/thử theo bảng dưới đây.
                </p>
              </div>
              <div className="overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-600">
                    <tr className="border-b border-slate-200">
                      <th className="px-3 py-2 font-semibold">Mã</th>
                      <th className="px-3 py-2 font-semibold">Phép đo / Cách làm & Dụng cụ</th>
                      <th className="px-3 py-2 font-semibold">Tiêu chí đạt (bằng số)</th>
                      <th className="px-3 py-2 font-semibold">Chặn mảnh</th>
                      <th className="px-3 py-2 font-semibold">Trạng thái CAD / Thực tế</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {BENCH_TEST_ROWS.map((row) => (
                      <tr key={row.code}>
                        <td className="px-3 py-2.5 font-mono font-bold text-slate-900">
                          {row.code}
                        </td>
                        <td className="px-3 py-2.5">
                          <div className="font-semibold text-slate-900">{row.title}</div>
                          <div className="text-[11px] text-slate-500">{row.methodAndTool}</div>
                        </td>
                        <td className="px-3 py-2.5 text-slate-800">{row.passCriterion}</td>
                        <td className="px-3 py-2.5 font-mono text-[11px] text-slate-700">
                          {row.blockedParts}
                        </td>
                        <td className="px-3 py-2.5">
                          <div className="flex items-start gap-1 text-[11px] text-emerald-700">
                            <Check className="mt-0.5 h-3 w-3 shrink-0" />
                            <span>{row.cadStatus}</span>
                          </div>
                          <div className="mt-1 text-[11px] font-semibold text-amber-800">
                            {row.benchStatus}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
