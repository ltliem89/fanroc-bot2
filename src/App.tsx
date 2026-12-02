import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Bot,
  FileSpreadsheet,
  ListChecks,
  PlayCircle,
  RotateCcw,
} from 'lucide-react';
import {
  ASSEMBLY_STEPS,
  MATERIAL_LEGEND,
  PARTS_BY_ID,
  type RobotPartSpec,
  type RobotPose,
} from './data/robotSpec';
import {
  RobotViewport,
  type RobotViewportHandle,
  type SimTelemetry,
} from './components/RobotViewport';
import { ControlDock } from './components/ControlDock';
import { PartInspector } from './components/PartInspector';
import { AssemblyGuideDrawer } from './components/AssemblyGuideDrawer';
import { EngineerAssistant } from './components/EngineerAssistant';
import { DeliverablesModal } from './components/DeliverablesModal';
import type { CollisionAndScaleReport } from './three/buildRobot';
import { downloadTextFile } from './utils/exporters';

export default function App() {
  const viewportRef = useRef<RobotViewportHandle>(null);

  const [pose, setPose] = useState<RobotPose>('stowed');
  const [explodePercent, setExplodePercent] = useState(0);
  const [showDimensions, setShowDimensions] = useState(false);
  const [showGrid, setShowGrid] = useState(true);
  const [micaWireframe, setMicaWireframe] = useState(false);
  const [autoRotate, setAutoRotate] = useState(false);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);

  const [selectedPartId, setSelectedPartId] = useState<string | null>(null);
  const [guideOpen, setGuideOpen] = useState(false);
  const [activeStep, setActiveStep] = useState(1);
  const [engineerOpen, setEngineerOpen] = useState(false);
  const [pendingPrompt, setPendingPrompt] = useState<string | null>(null);
  const [deliverablesOpen, setDeliverablesOpen] = useState(false);
  const [auditReport, setAuditReport] = useState<CollisionAndScaleReport | null>(null);

  // 180s Match Simulation state
  const [simMode, setSimMode] = useState(false);
  const [simPlaying, setSimPlaying] = useState(false);
  const [simSpeed, setSimSpeed] = useState<0.5 | 1 | 2>(1);
  const [simResetSignal, setSimResetSignal] = useState(0);
  const [simTelemetry, setSimTelemetry] = useState<SimTelemetry | null>(null);
  const [isRecording, setIsRecording] = useState(false);

  const selectedPart: RobotPartSpec | null = selectedPartId
    ? PARTS_BY_ID[selectedPartId] ?? null
    : null;

  const highlightedPartIds = useMemo(() => {
    if (!guideOpen) return null;
    const step = ASSEMBLY_STEPS.find((s) => s.step === activeStep);
    return step ? step.partIds : null;
  }, [guideOpen, activeStep]);

  const handleSelectPose = useCallback((nextPose: RobotPose) => {
    setSimMode(false);
    setSimPlaying(false);
    setPose(nextPose);
    if (nextPose === 'exploded') {
      setExplodePercent(100);
    } else {
      setExplodePercent(0);
    }
  }, []);

  const handleExplodeChange = useCallback((pct: number) => {
    setExplodePercent(pct);
    if (pct > 10) {
      setPose('exploded');
    } else if (pct === 0) {
      setPose('stowed');
    }
  }, []);

  const handleToggleSimMode = useCallback(() => {
    setSimMode((prev) => {
      const next = !prev;
      if (next) {
        setGuideOpen(false);
        setSelectedPartId(null);
        setExplodePercent(0);
        setPose('stowed');
        setSimPlaying(true);
        setSimResetSignal((c) => c + 1);
      } else {
        setSimPlaying(false);
      }
      return next;
    });
  }, []);

  const handleOpenDeliverables = useCallback(() => {
    const report = viewportRef.current?.getCollisionAndScaleReport() ?? null;
    setAuditReport(report);
    setDeliverablesOpen(true);
  }, []);

  const handleExportSTL = useCallback((partId: string) => {
    const stl = viewportRef.current?.exportPartSTL(partId);
    if (!stl) return;
    const spec = PARTS_BY_ID[partId];
    downloadTextFile(`${spec?.code ?? partId}.stl`, stl, 'model/stl');
  }, []);

  const handleAskEngineer = useCallback((part: RobotPartSpec) => {
    setEngineerOpen(true);
    setPendingPrompt(
      `Phân tích chi tiết ${part.code} (${part.name}, ${part.material}, ${part.dimensionsMm}) trên Bot 2 Mẫu B: lưu ý gia công, dung sai lắp ghép M3 và rủi ro cần thử thật.`
    );
  }, []);

  // Keyboard shortcut 'H' to toggle dock visibility
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.key.toLowerCase() === 'h') {
        setDockCollapsed((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#eef1f5] font-sans text-slate-900">
      {/* Full-bleed 3D CAD & Simulation Viewport */}
      <RobotViewport
        ref={viewportRef}
        pose={pose}
        explodePercent={explodePercent}
        showDimensions={showDimensions}
        showGrid={showGrid}
        micaWireframe={micaWireframe}
        autoRotate={autoRotate}
        selectedPartId={selectedPartId}
        highlightedPartIds={highlightedPartIds}
        resetSignal={resetSignal}
        simMode={simMode}
        simPlaying={simPlaying}
        simSpeed={simSpeed}
        simResetSignal={simResetSignal}
        onSelectPart={(id) => {
          setSelectedPartId(id);
          if (id) setEngineerOpen(false);
        }}
        onSimTelemetry={setSimTelemetry}
        onRecordingChange={setIsRecording}
      />

      {/* Clean 3-Zone Top Navigation Bar */}
      <header className="fixed left-0 right-0 top-0 z-30 flex h-13 items-center justify-between border-b border-slate-200 bg-white px-4">
        {/* Zone 1: Brand Title */}
        <div className="flex items-center gap-3 min-w-0">
          <h1 className="truncate text-sm font-bold tracking-tight text-slate-900">
            Bot 2 · ThingBot 02 (Mẫu B)
          </h1>
          <span className="hidden text-xs text-slate-500 sm:inline">
            Vòng 2 · 24 mảnh (12 chốt + 12 chờ đo) · Vít Ø50/ống Ø56 · Tháp ±180° · 1:1 mm
          </span>
        </div>

        {/* Zone 2: Primary Actions */}
        <nav className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleToggleSimMode}
            className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
              simMode
                ? 'border-emerald-700 bg-emerald-700 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <PlayCircle className="h-3.5 w-3.5" />
            Mô phỏng 180s
          </button>
          <button
            type="button"
            onClick={() => {
              setSimMode(false);
              setSimPlaying(false);
              setGuideOpen((prev) => !prev);
            }}
            className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
              guideOpen
                ? 'border-slate-900 bg-slate-900 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <ListChecks className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Lắp ráp 12 bước</span>
          </button>
          <button
            type="button"
            onClick={handleOpenDeliverables}
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <FileSpreadsheet className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Hồ sơ chế tạo</span>
          </button>
          <button
            type="button"
            onClick={() => setResetSignal((c) => c + 1)}
            title="Đặt lại góc nhìn chuẩn"
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Đặt lại góc nhìn</span>
          </button>
        </nav>

        {/* Zone 3: Engineer AI CTA */}
        <button
          type="button"
          onClick={() => {
            setEngineerOpen((prev) => !prev);
            setSelectedPartId(null);
          }}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
            engineerOpen
              ? 'bg-orange-600 text-white hover:bg-orange-700'
              : 'bg-slate-900 text-white hover:bg-slate-800'
          }`}
        >
          <Bot className="h-3.5 w-3.5" />
          Kỹ sư AI
        </button>
      </header>

      {/* Compact Material Legend (Bottom-Left, hidden when Assembly Drawer is open) */}
      {!guideOpen && !dockCollapsed && (
        <div className="pointer-events-none fixed bottom-24 left-4 z-20 hidden rounded-lg border border-slate-200 bg-white/95 px-3 py-2 shadow-sm xl:block">
          <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
            Vật liệu · Tỉ lệ 1 unit = 1 mm
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1">
            {MATERIAL_LEGEND.map((item) => (
              <div key={item.key} className="flex items-center gap-1.5 text-[11px] text-slate-700">
                <span
                  className="inline-block h-2.5 w-2.5 shrink-0 rounded-[2px]"
                  style={{
                    backgroundColor: item.swatch,
                    border: `1px solid ${item.border ?? '#cbd5e1'}`,
                  }}
                />
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Assembly 12-Step Drawer */}
      <AssemblyGuideDrawer
        open={guideOpen}
        activeStep={activeStep}
        onSelectStep={setActiveStep}
        onClose={() => setGuideOpen(false)}
      />

      {/* Selected Part Technical Inspector */}
      <PartInspector
        part={selectedPart}
        onClose={() => setSelectedPartId(null)}
        onAskEngineer={handleAskEngineer}
        onDownloadSTL={(part) => handleExportSTL(part.id)}
      />

      {/* Engineer AI Side Panel */}
      <EngineerAssistant
        open={engineerOpen}
        onClose={() => setEngineerOpen(false)}
        contextPart={selectedPart}
        pendingPrompt={pendingPrompt}
        onClearPendingPrompt={() => setPendingPrompt(null)}
      />

      {/* Bottom Collapsible Control & 180s Simulation Dock */}
      <ControlDock
        collapsed={dockCollapsed}
        onToggleCollapsed={() => setDockCollapsed((p) => !p)}
        pose={pose}
        onSelectPose={handleSelectPose}
        explodePercent={explodePercent}
        onExplodeChange={handleExplodeChange}
        showDimensions={showDimensions}
        onToggleDimensions={() => setShowDimensions((p) => !p)}
        showGrid={showGrid}
        onToggleGrid={() => setShowGrid((p) => !p)}
        micaWireframe={micaWireframe}
        onToggleMicaWireframe={() => setMicaWireframe((p) => !p)}
        autoRotate={autoRotate}
        onToggleAutoRotate={() => setAutoRotate((p) => !p)}
        simMode={simMode}
        simPlaying={simPlaying}
        simSpeed={simSpeed}
        simTelemetry={simTelemetry}
        onToggleSimPlaying={() => setSimPlaying((p) => !p)}
        onChangeSimSpeed={setSimSpeed}
        onResetSim={() => {
          setSimResetSignal((c) => c + 1);
          setSimPlaying(true);
        }}
        isRecording={isRecording}
        onToggleRecording={() => {
          viewportRef.current?.toggleRecording();
        }}
      />

      {/* Manufacturing Deliverables & Audit Modal (R01, Ports, Collision, DXF/SVG, STL, BOM, K-B1..B6) */}
      <DeliverablesModal
        open={deliverablesOpen}
        onClose={() => setDeliverablesOpen(false)}
        auditReport={auditReport}
        onExportSTL={handleExportSTL}
        onFocusPart={(partId) => {
          setSimMode(false);
          setSelectedPartId(partId);
        }}
      />
    </div>
  );
}
