// Drawer hồ sơ kỹ thuật — Bot 1 Mẫu A: 23 mảnh · DXF/STL · BOM · R01/Cổng · Lắp ráp · Phép đo.
import { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Download,
  FileCode2,
  Layers,
  Package,
  Ruler,
  ShieldCheck,
  Wrench,
  X,
} from "lucide-react";
import {
  ASSEMBLY_STEPS,
  BELT_FIT_CONFLICT,
  BOT1_CONSTANTS,
  BOT1_PART_COUNTS,
  BOT1_PARTS,
  BOT1_POSES,
  LASER_PLATES,
  MATCH_SCORE,
  MATCH_TIMELINE,
  MEASUREMENTS,
  PETG_STL_PARTS,
  PORT_BUDGET,
  PRICED_BOM,
  R01_ROWS,
  bomHasUnpriced,
  computeBomPricedTotalVnd,
  type ModuleId,
} from "../data/bot1ModelASpecs";
import {
  solveArmIK,
  type CollisionScanResult,
  type R01Measured,
  type ScaleCheckResult,
} from "../three/bot1ModelABuilder";
import {
  generateFullBlueprintJson,
  generatePlateDxf,
  generatePlateSvg,
  generatePricedBomCsv,
  triggerTextDownload,
} from "../utils/cadExporters";

export type EngineeringTab =
  | "modules"
  | "cad-files"
  | "bom"
  | "verification"
  | "assembly"
  | "measurements";

interface EngineeringDrawerProps {
  open: boolean;
  activeTab: EngineeringTab;
  onTabChange: (tab: EngineeringTab) => void;
  onClose: () => void;
  selectedModuleId: ModuleId | null;
  isolateSelected: boolean;
  onSelectModule: (id: ModuleId | null) => void;
  onToggleIsolate: () => void;
  assemblyStage: number;
  onAssemblyStageChange: (stage: number) => void;
  scaleChecks: ScaleCheckResult[];
  collisionScans: CollisionScanResult[];
  r01Measured: R01Measured[];
  onRescanCollisions: () => void;
  onExportStl: (id: ModuleId) => void;
}

const TABS: Array<{ id: EngineeringTab; label: string; icon: typeof Layers }> = [
  { id: "modules", label: "23 Mảnh", icon: Layers },
  { id: "cad-files", label: "DXF / STL", icon: FileCode2 },
  { id: "bom", label: "BOM Giá", icon: Package },
  { id: "verification", label: "R01 · Cổng", icon: ShieldCheck },
  { id: "assembly", label: "Lắp ráp", icon: Wrench },
  { id: "measurements", label: "Phép đo", icon: Ruler },
];

function fmtVnd(n: number): string {
  return n.toLocaleString("vi-VN") + " ₫";
}

export function EngineeringDrawer(props: EngineeringDrawerProps) {
  const [partFilter, setPartFilter] = useState<"all" | "locked" | "unmeasured">("all");
  if (!props.open) return null;

  const selected = props.selectedModuleId
    ? BOT1_PARTS.find((p) => p.id === props.selectedModuleId) ?? null
    : null;

  const visibleParts =
    partFilter === "all"
      ? BOT1_PARTS
      : BOT1_PARTS.filter((p) => (partFilter === "locked" ? p.status === "CHỐT" : p.status === "CHƯA ĐO"));

  const measuredByPose = new Map(props.r01Measured.map((r) => [r.pose, r]));

  return (
    <div className="absolute bottom-0 right-0 top-0 z-30 flex w-full max-w-xl flex-col border-l border-slate-300 bg-white shadow-xl">
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-2.5">
        <div>
          <h2 className="text-sm font-bold text-slate-900">Hồ sơ kỹ thuật — Bot 1 · Mẫu A</h2>
          <p className="font-mono text-[10px] text-slate-500">
            23 mảnh · 13 CHỐT + 10 CHƯA ĐO · 4 TT + 5 servo · 140đ / 180 s
          </p>
        </div>
        <button onClick={props.onClose} className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100" aria-label="Đóng">
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-wrap gap-1 border-b border-slate-200 px-3 py-2">
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = props.activeTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => props.onTabChange(t.id)}
              className={`flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold ${
                active ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-3 text-sm">
        {/* ============ TAB 23 MẢNH ============ */}
        {props.activeTab === "modules" && (
          <div className="space-y-3">
            <div className="flex gap-1.5">
              {(
                [
                  ["all", `Tất cả (${BOT1_PART_COUNTS.total})`],
                  ["locked", `CHỐT (${BOT1_PART_COUNTS.locked})`],
                  ["unmeasured", `CHƯA ĐO (${BOT1_PART_COUNTS.unmeasured})`],
                ] as const
              ).map(([f, label]) => (
                <button
                  key={f}
                  onClick={() => setPartFilter(f)}
                  className={`rounded-md px-2 py-1 text-xs font-semibold ${
                    partFilter === f ? "bg-cyan-800 text-white" : "bg-slate-100 text-slate-700"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {selected && (
              <div className="rounded-lg border border-cyan-700 bg-cyan-50 p-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-mono text-xs font-bold text-cyan-900">
                      {selected.code} · {selected.name}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-700">{selected.shape}</p>
                    <p className="mt-1 text-xs"><b>Vật liệu:</b> {selected.material}</p>
                    <p className="text-xs"><b>Kích thước:</b> {selected.dims}</p>
                    <p className="text-xs"><b>Nguồn:</b> {selected.source}</p>
                    {selected.measureNote && (
                      <p className="mt-1 rounded bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-900">
                        {selected.measureNote}
                      </p>
                    )}
                    <p className="mt-1 text-xs text-slate-600">
                      <b>Khối lượng:</b> {selected.massG === null ? "chưa cân (M-m)" : `${selected.massG} g`} — {selected.massNote}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded px-2 py-0.5 text-[11px] font-bold ${
                      selected.status === "CHỐT" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {selected.status}
                  </span>
                </div>
                <div className="mt-2 flex gap-2">
                  <button
                    onClick={props.onToggleIsolate}
                    className="rounded-md bg-slate-900 px-2 py-1 text-xs font-semibold text-white"
                  >
                    {props.isolateSelected ? "Hiện tất cả" : "Cô lập mảnh này"}
                  </button>
                  {selected.isPetgStl && (
                    <button
                      onClick={() => props.onExportStl(selected.id)}
                      className="flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2 py-1 text-xs font-semibold text-slate-700"
                    >
                      <Download className="h-3 w-3" /> Tải STL
                    </button>
                  )}
                  <button
                    onClick={() => props.onSelectModule(null)}
                    className="rounded-md px-2 py-1 text-xs font-semibold text-slate-500"
                  >
                    Bỏ chọn
                  </button>
                </div>
              </div>
            )}

            <div className="divide-y divide-slate-100">
              {visibleParts.map((p) => (
                <button
                  key={p.id}
                  onClick={() => props.onSelectModule(p.id)}
                  className={`flex w-full items-start justify-between gap-2 py-2 text-left ${
                    props.selectedModuleId === p.id ? "bg-slate-50" : ""
                  }`}
                >
                  <span>
                    <span className="font-mono text-xs font-bold text-slate-900">{p.code}</span>
                    <span className="ml-2 text-xs font-semibold text-slate-800">{p.name}</span>
                    <span className="block text-[11px] text-slate-500">
                      {p.group} · {p.material} · SL {p.qty}
                    </span>
                  </span>
                  <span
                    className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold ${
                      p.status === "CHỐT" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {p.status}
                  </span>
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-500">
              Bấm vào mảnh trên mô hình 3D (hoặc trong danh sách) để xem đủ mã + hình dạng + vật liệu/độ dày + kích thước.
              11 mảnh CHƯA ĐO hiện rõ “chưa đo — phải đo thật” + phép đo tương ứng, không bịa số.
            </p>
          </div>
        )}

        {/* ============ TAB DXF / STL ============ */}
        {props.activeTab === "cad-files" && (
          <div className="space-y-4">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">Bản vẽ cắt laser — {LASER_PLATES.length} tấm</h3>
              <p className="mt-0.5 text-xs text-slate-600">
                Mỗi tấm: mã mảnh, vật liệu + độ dày, kích thước, tọa độ từng lỗ M3 (gốc tọa độ ghi rõ), dung sai cắt ±0,5 mm, ghi chú lắp ráp.
              </p>
              <div className="mt-2 divide-y divide-slate-100">
                {LASER_PLATES.map((pl) => (
                  <div key={pl.plateCode} className="flex items-center justify-between gap-2 py-2">
                    <div>
                      <span className="font-mono text-xs font-bold">{pl.plateCode}</span>
                      <span className="ml-2 text-xs font-semibold">{pl.name}</span>
                      <span className="block text-[11px] text-slate-500">
                        {pl.widthMm}×{pl.heightMm}×{pl.thicknessMm} mm · {pl.material} · SL {pl.quantity}
                        {pl.parametricNote ? ` · ${pl.parametricNote}` : ""}
                      </span>
                    </div>
                    <div className="flex shrink-0 gap-1">
                      <button
                        onClick={() => triggerTextDownload(`${pl.plateCode}_${pl.name}.svg`, generatePlateSvg(pl), "image/svg+xml")}
                        className="rounded-md bg-slate-900 px-2 py-1 text-[11px] font-semibold text-white"
                      >
                        SVG
                      </button>
                      <button
                        onClick={() => triggerTextDownload(`${pl.plateCode}_${pl.name}.dxf`, generatePlateDxf(pl), "application/dxf")}
                        className="rounded-md border border-slate-300 px-2 py-1 text-[11px] font-semibold text-slate-700"
                      >
                        DXF
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">Chi tiết PETG in 3D — {PETG_STL_PARTS.length} chi tiết</h3>
              <div className="mt-2 divide-y divide-slate-100">
                {PETG_STL_PARTS.map((p) => (
                  <div key={p.id} className="flex items-center justify-between gap-2 py-2">
                    <div>
                      <span className="font-mono text-xs font-bold">{p.code}</span>
                      <span className="ml-2 text-xs font-semibold">{p.name}</span>
                      <span className="block text-[11px] text-slate-500">SL {p.qty} · {p.dims}</span>
                    </div>
                    <button
                      onClick={() => props.onExportStl(p.id)}
                      className="flex shrink-0 items-center gap-1 rounded-md bg-slate-900 px-2 py-1 text-[11px] font-semibold text-white"
                    >
                      <Download className="h-3 w-3" /> STL
                    </button>
                  </div>
                ))}
              </div>
            </div>
            <button
              onClick={() =>
                triggerTextDownload("bot1-mau-a-blueprint.json", generateFullBlueprintJson(), "application/json")
              }
              className="flex items-center gap-1.5 rounded-md border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700"
            >
              <Download className="h-3.5 w-3.5" /> Tải blueprint JSON đầy đủ (23 mảnh + R01 + cổng + BOM)
            </button>
          </div>
        )}

        {/* ============ TAB BOM ============ */}
        {props.activeTab === "bom" && (
          <div className="space-y-3">
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900">
              <b>CG-5:</b> chỉ món có giá thật mới ghi đơn giá. Tổng dưới đây chỉ cộng các món đã có giá —{" "}
              <b>không chốt tổng tuyệt đối</b> khi còn món “chưa có giá”.
            </div>
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-1 pr-2">Món</th>
                  <th className="py-1 pr-2">SL</th>
                  <th className="py-1 pr-2">Đơn giá</th>
                  <th className="py-1">Thành tiền</th>
                </tr>
              </thead>
              <tbody>
                {PRICED_BOM.map((it) => (
                  <tr key={it.code} className="border-b border-slate-100 align-top">
                    <td className="py-1.5 pr-2">
                      <span className="font-mono font-bold">{it.code}</span> {it.name}
                      <span className="block text-[11px] text-slate-500">{it.spec} · {it.source}</span>
                    </td>
                    <td className="py-1.5 pr-2">{it.qty} {it.unit}</td>
                    <td className="py-1.5 pr-2">{it.unitPriceVnd === null ? "chưa có giá" : fmtVnd(it.unitPriceVnd)}</td>
                    <td className="py-1.5">{it.unitPriceVnd === null ? "—" : fmtVnd(it.unitPriceVnd * it.qty)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-xs font-bold text-slate-900">
              Tổng các món đã có giá: {fmtVnd(computeBomPricedTotalVnd())}
              {bomHasUnpriced() && " (CHƯA CHỐT — còn món chưa có giá)"}
            </p>
            <button
              onClick={() => triggerTextDownload("bot1-mau-a-bom.csv", generatePricedBomCsv(), "text/csv")}
              className="flex items-center gap-1.5 rounded-md bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white"
            >
              <Download className="h-3.5 w-3.5" /> Tải BOM CSV
            </button>
          </div>
        )}

        {/* ============ TAB R01 · CỔNG ============ */}
        {props.activeTab === "verification" && (
          <div className="space-y-4">
            <div className="rounded-lg border border-red-300 bg-red-50 p-3 text-xs text-red-900">
              <p className="font-bold">MÂU THUẪN CẦN QUYẾT — {BELT_FIT_CONFLICT.title}</p>
              <p className="mt-1">
                Băng 335,2 mm @ 45° có hình chiếu ngang {BELT_FIT_CONFLICT.beltPlanRunMm} mm; bao nhỏ nhất khi đặt chéo 45° vẫn ≈
                {BELT_FIT_CONFLICT.diagonalMinBboxMm} mm &gt; hộp cất 300 mm. Mô hình đo thu gọn theo datum xấu nhất thật ≈
                {BELT_FIT_CONFLICT.axialStowMeasuredMm} mm (giới hạn {BELT_FIT_CONFLICT.stowLimitMm} mm).
              </p>
              <ul className="mt-1 list-disc pl-4">
                {BELT_FIT_CONFLICT.options.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">Bảng kiểm R01 — số đo trên mô hình</h3>
              <table className="mt-1 w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-1 pr-2">Tư thế</th>
                    <th className="py-1 pr-2">Đo trên mô hình</th>
                    <th className="py-1 pr-2">Giới hạn</th>
                    <th className="py-1">Kết luận</th>
                  </tr>
                </thead>
                <tbody>
                  {R01_ROWS.map((r, i) => (
                    <tr key={i} className="border-b border-slate-100 align-top">
                      <td className="py-1.5 pr-2 font-semibold">{r.pose}<span className="block font-normal text-[11px] text-slate-500">{r.measure} · {r.datum}</span></td>
                      <td className="py-1.5 pr-2 font-mono">{r.modelMm !== null ? `${r.modelMm} mm` : `${r.briefMm} mm (brief)`}</td>
                      <td className="py-1.5 pr-2 font-mono">{r.limitMm} mm</td>
                      <td className="py-1.5">
                        <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${r.verdict === "ĐẠT" ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-red-800"}`}>
                          {r.verdict}
                        </span>
                        <span className="block text-[11px] text-slate-500">{r.note}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {props.r01Measured.length > 0 && (
                <div className="mt-2 rounded-lg bg-slate-50 p-2 text-xs">
                  <b>Bounding box đo trực tiếp trên mô hình 3D:</b>
                  {props.r01Measured.map((m) => (
                    <span key={m.pose} className="block font-mono">
                      {m.pose}: X {m.xMm} · Y {m.yMm} · Z {m.zMm} mm (X {m.minX}…{m.maxX})
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">Tầm với tay (vai (82, 300), E01+E02 = 160+140 = 300 mm)</h3>
              <table className="mt-1 w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-1 pr-2">Tư thế</th>
                    <th className="py-1 pr-2">Điểm đích kẹp</th>
                    <th className="py-1 pr-2">Cách vai</th>
                    <th className="py-1">Kết luận</th>
                  </tr>
                </thead>
                <tbody>
                  {BOT1_POSES.map((p) => {
                    const sol = solveArmIK(p.gripperTarget.x, p.gripperTarget.z);
                    const margin = 300 - sol.dist;
                    const verdict =
                      !sol.reachable ? "KHÔNG TỚI" : margin <= 2 ? "SÁT GIỚI HẠN" : "ĐẠT";
                    return (
                      <tr key={p.id} className="border-b border-slate-100 align-top">
                        <td className="py-1.5 pr-2 font-semibold">{p.label}</td>
                        <td className="py-1.5 pr-2 font-mono">({p.gripperTarget.x}, {p.gripperTarget.z})</td>
                        <td className="py-1.5 pr-2 font-mono">{sol.dist.toFixed(1)} mm (biên {margin.toFixed(1)})</td>
                        <td className="py-1.5">
                          <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${verdict === "ĐẠT" ? "bg-emerald-100 text-emerald-800" : verdict === "SÁT GIỚI HẠN" ? "bg-amber-100 text-amber-800" : "bg-red-100 text-red-800"}`}>
                            {verdict}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              <p className="mt-1 text-[11px] text-slate-500">
                Đặt R1 KHÔNG TỚI (thiếu 16,8 mm) — timeline Lệnh 03 không đặt bóng R1, tổng robot 140đ. Khu Chữa Cháy biên tầm với 10,2 mm (Lệnh 04 dời vào (210, 40)). Vai tại ({BOT1_CONSTANTS.shoulder.x}, {BOT1_CONSTANTS.shoulder.z}); sửa bằng cách dời trạm núi lại gần ≥ 40 mm hoặc nối dài tay.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">Bảng cổng — 4 TT + 5 servo (dùng hết)</h3>
              <table className="mt-1 w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-1 pr-2">Cổng</th><th className="py-1 pr-2">Thiết bị</th><th className="py-1 pr-2">Nhiệm vụ</th><th className="py-1">Ghi chú</th>
                  </tr>
                </thead>
                <tbody>
                  {PORT_BUDGET.map((p) => (
                    <tr key={p.port} className="border-b border-slate-100 align-top">
                      <td className="py-1.5 pr-2 font-mono font-bold">{p.port}</td>
                      <td className="py-1.5 pr-2">{p.device}</td>
                      <td className="py-1.5 pr-2">{p.task}</td>
                      <td className="py-1.5 text-slate-600">{p.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">Khối lượng tay — ngưỡng ≤ ~0,25 kg</h3>
              <p className="mt-0.5 text-xs text-slate-600">
                Vai trực tiếp MG996R (giới hạn làm việc 40% stall = 3,76 kg·cm), CoG tay ~150 mm khi vươn ngang.
                E01/E02/E03 đều <b>chưa cân thật (M-m)</b> — cân điện tử nhà bếp (±1 g), ghi khối lượng + trọng tâm từng đoạn.
                Nếu tay thật &gt; ~0,25 kg thì vai phải thêm giảm tốc (báo đội ý tưởng — không tự đổi servo).
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">Tỉ lệ 1 unit = 1 mm — 3 số đo đối chiếu</h3>
                <button onClick={props.onRescanCollisions} className="rounded-md border border-slate-300 px-2 py-1 text-[11px] font-semibold text-slate-700">
                  Quét lại va chạm
                </button>
              </div>
              {props.scaleChecks.map((s) => (
                <p key={s.label} className="mt-1 flex items-center gap-1.5 text-xs">
                  {s.pass ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> : <AlertTriangle className="h-3.5 w-3.5 text-red-600" />}
                  {s.label}: đo {s.measuredMm} mm / chuẩn {s.expectedMm} mm — {s.pass ? "ĐẠT" : "LỆCH"}
                </p>
              ))}
              <h3 className="mt-3 text-xs font-bold uppercase tracking-wide text-slate-500">Quét xuyên nhau (OBB–SAT theo từng mesh) — lắp ráp + phân rã 25/50/75%</h3>
              {props.collisionScans.map((c) => (
                <p key={c.level} className="mt-1 text-xs">
                  Phân rã {c.level}%: {c.pairsChecked} cặp kiểm tra ·{" "}
                  {c.unexpectedCount === 0 ? (
                    <span className="font-bold text-emerald-700">0 cặp xuyên nhau</span>
                  ) : (
                    <span className="font-bold text-red-700">{c.unexpectedCount} cặp xuyên nhau: {c.intersections.map((i) => `${i.a}–${i.b} (${i.overlapMm} mm)`).join(", ")}</span>
                  )}
                </p>
              ))}
              <p className="mt-1 text-[11px] text-slate-500">
                Các cặp tiếp xúc dự kiến (bu-lông, khớp, băng–puli…) được miễn trừ theo danh sách EXPECTED_CONTACT_PAIRS. Chỉ đếm vết xuyên &gt; 1 mm; vết ≤ 1 mm là biên (góc hộp bao hình trụ hoặc trong dung sai cắt laser ±0,5 mm) — vẫn liệt kê đầy đủ, không giấu.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">Điểm robot — {MATCH_SCORE.robotTotal}đ / 180 s</h3>
              <p className="mt-0.5 text-xs text-slate-600">
                Cờ {MATCH_SCORE.flag}đ · xanh R1 {MATCH_SCORE.blueR1.count}×5đ · xanh R2 {MATCH_SCORE.blueR2.count}×10đ ·
                xanh R3 {MATCH_SCORE.blueR3.count}×15đ · cam {MATCH_SCORE.orange.count}×5đ. {MATCH_SCORE.matchEstimate}.
              </p>
              <div className="mt-1 space-y-0.5">
                {MATCH_TIMELINE.map((p) => (
                  <p key={p.name} className="text-xs">
                    <b>{p.name}</b> {p.t0}–{p.t1} s — {p.note}
                  </p>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ============ TAB LẮP RÁP ============ */}
        {props.activeTab === "assembly" && (
          <div className="space-y-3">
            <div>
              <label className="text-xs font-semibold text-slate-600">
                Trình tự lắp — đã lắp {props.assemblyStage}/6 nhóm
              </label>
              <input
                type="range"
                min={0}
                max={6}
                step={1}
                value={props.assemblyStage}
                onChange={(e) => props.onAssemblyStageChange(Number(e.target.value))}
                className="cad-slider mt-1 w-full"
                aria-label="Nhóm đã lắp"
              />
            </div>
            <ol className="space-y-2">
              {ASSEMBLY_STEPS.map((s) => (
                <li
                  key={s.step}
                  className={`rounded-lg border p-2.5 text-xs ${
                    s.group <= props.assemblyStage ? "border-emerald-300 bg-emerald-50" : "border-slate-200"
                  }`}
                >
                  <p className="font-bold text-slate-900">
                    Bước {s.step} — {s.title}
                    <span className="ml-2 font-mono text-[10px] font-normal text-slate-500">nhóm {s.group} · {s.parts.join(" + ")}</span>
                  </p>
                  <p className="mt-0.5 text-slate-700"><b>Ốc:</b> {s.screws} · <b>Dụng cụ:</b> {s.tools}</p>
                  <p className="text-slate-600">{s.note}</p>
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* ============ TAB PHÉP ĐO ============ */}
        {props.activeTab === "measurements" && (
          <div className="space-y-3">
            <p className="rounded-lg border border-amber-300 bg-amber-50 p-2.5 text-xs text-amber-900">
              <b>CG-2:</b> số nào chưa đo thật thì để tham số, không bịa số để cắt.
              Studio không đo được thì ghi rõ “chưa xác định được” — không ghi số ước thay số đo.
            </p>
            <div className="divide-y divide-slate-100">
              {MEASUREMENTS.map((m) => (
                <div key={m.code} className="py-2">
                  <p className="text-xs font-bold text-slate-900">
                    <span className="font-mono">{m.code}</span> — {m.name}
                    <span className={`ml-2 rounded px-1.5 py-0.5 text-[10px] ${m.status.includes("CHẶN") ? "bg-red-100 text-red-800" : m.status.startsWith("KHÔNG") ? "bg-slate-100 text-slate-600" : "bg-amber-100 text-amber-800"}`}>
                      {m.status}
                    </span>
                  </p>
                  <p className="mt-0.5 text-xs text-slate-700"><b>Cách làm:</b> {m.method}</p>
                  <p className="text-xs text-slate-700"><b>Đạt khi:</b> {m.pass}</p>
                  <p className="text-xs text-slate-500"><b>Chặn mảnh:</b> {m.blocks}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 border-t border-slate-200 px-4 py-2 text-[11px] text-slate-500">
        <Cpu className="h-3.5 w-3.5" />
        <span>Bot 1 · ThingBot 01 · ltliem89@gmail.com · Mẫu A — băng nghiêng + tay 2 bậc, không leo.</span>
      </div>
    </div>
  );
}
