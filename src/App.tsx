import { useState, useEffect, useCallback } from 'react';
import { Sparkles } from 'lucide-react';
import {
  MATERIAL_LEGEND,
  PARTS_BY_ID,
  type RobotPose,
} from './data/robotSpec';
import { RobotViewport } from './components/RobotViewport';
import { ControlDock } from './components/ControlDock';
import { PartInspector } from './components/PartInspector';
import { AssemblyGuideDrawer } from './components/AssemblyGuideDrawer';
import { EngineerAssistant } from './components/EngineerAssistant';

export default function App() {
  const [explodePercent, setExplodePercent] = useState(0);
  const [pose, setPose] = useState<RobotPose>('assembled');
  const [barrelAngleDeg, setBarrelAngleDeg] = useState(25);
  const [flagExtended, setFlagExtended] = useState(false);

  // Maximum 4 toggles (§6)
  const [showDimensions, setShowDimensions] = useState(false);
  const [showGrid, setShowGrid] = useState(true);
  const [micaWireframe, setMicaWireframe] = useState(false);
  const [autoRotate, setAutoRotate] = useState(false);

  // Interactive panels (all closed by default so viewport is 100% unobstructed)
  const [selectedPartId, setSelectedPartId] = useState<string | null>(null);
  const [assemblyOpen, setAssemblyOpen] = useState(false);
  const [assemblyStepLimit, setAssemblyStepLimit] = useState<number | null>(null);
  const [engineerOpen, setEngineerOpen] = useState(false);
  const [pendingAiPrompt, setPendingAiPrompt] = useState<string | null>(null);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [resetCameraTrigger, setResetCameraTrigger] = useState(0);

  // Keyboard shortcut H to toggle Cinema / Zen mode (collapse bottom dock)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }
      if (e.key === 'h' || e.key === 'H') {
        setDockCollapsed((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSelectedPartId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSelectPose = useCallback((nextPose: RobotPose) => {
    setPose(nextPose);
    if (nextPose === 'exploded') {
      setExplodePercent(100);
      setFlagExtended(false);
    } else if (nextPose === 'assembled') {
      setExplodePercent(0);
      setBarrelAngleDeg(25);
    } else if (nextPose === 'load') {
      setExplodePercent(0);
      setFlagExtended(false);
    } else if (nextPose === 'fire') {
      setExplodePercent(0);
      setBarrelAngleDeg((prev) => (prev === 45 ? 25 : prev));
    }
  }, []);

  const handleExplodeChange = useCallback((pct: number) => {
    setExplodePercent(pct);
    if (pct === 0 && pose === 'exploded') {
      setPose('assembled');
    } else if (pct === 100) {
      setPose('exploded');
    }
  }, [pose]);

  const handleSelectPart = useCallback((partId: string | null) => {
    setSelectedPartId(partId);
    if (partId) {
      setEngineerOpen(false);
    }
  }, []);

  const handleAskEngineerAboutPart = useCallback((partId: string) => {
    const part = PARTS_BY_ID[partId];
    if (!part) return;
    setSelectedPartId(partId);
    setEngineerOpen(true);
    setPendingAiPrompt(
      `Phân tích kỹ thuật chi tiết ${part.code} (${part.name}): kiểm tra dung sai lắp ghép, khe hở va chạm, lưu ý gia công và các lỗi P0 liên quan.`
    );
  }, []);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#eef1f5] text-slate-900">
      {/* Full-bleed 3D CAD Viewport */}
      <RobotViewport
        explodeTarget={explodePercent / 100}
        pose={pose}
        showDimensions={showDimensions}
        showGrid={showGrid}
        micaWireframe={micaWireframe}
        autoRotate={autoRotate}
        selectedPartId={selectedPartId}
        assemblyStepLimit={assemblyOpen ? assemblyStepLimit : null}
        barrelAngleDeg={barrelAngleDeg}
        flagExtended={flagExtended}
        onSelectPart={handleSelectPart}
        resetCameraTrigger={resetCameraTrigger}
      />

      {/* Minimal 3-Zone Top Bar (solid rgba, zero pills, zero decorative dots) */}
      <header className="fixed top-0 left-0 right-0 z-20 flex h-13 items-center justify-between gap-8 border-b border-slate-200/90 bg-white/94 px-5">
        {/* Zone 1: Single-element brand wordmark */}
        <span className="text-sm font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
          ThingBot FANROC
        </span>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-slate-600">
          <button
            type="button"
            onClick={() => {
              setAssemblyOpen((prev) => {
                const next = !prev;
                if (!next) setAssemblyStepLimit(null);
                return next;
              });
            }}
            className={`transition-colors hover:text-slate-900 cursor-pointer whitespace-nowrap shrink-0 ${
              assemblyOpen ? 'text-slate-900 underline underline-offset-4' : ''
            }`}
          >
            Lắp ráp 12 bước
          </button>

          <button
            type="button"
            onClick={() => {
              if (explodePercent > 0) {
                setExplodePercent(0);
                setPose('assembled');
              }
              setFlagExtended((prev) => !prev);
            }}
            className={`transition-colors hover:text-slate-900 cursor-pointer whitespace-nowrap shrink-0 ${
              flagExtended ? 'text-sky-700 underline underline-offset-4' : ''
            }`}
          >
            {flagExtended ? 'Thu tay cờ (300 mm)' : 'Vươn tay cờ (500 mm)'}
          </button>

          <button
            type="button"
            onClick={() => setResetCameraTrigger((n) => n + 1)}
            className="transition-colors hover:text-slate-900 cursor-pointer whitespace-nowrap shrink-0"
          >
            Đặt lại góc nhìn
          </button>
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setEngineerOpen((prev) => !prev);
              if (!engineerOpen) setSelectedPartId(null);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Sparkles className="h-3.5 w-3.5 text-sky-300" />
            Kỹ sư AI
          </button>
        </div>
      </header>

      {/* Compact Material Legend — rendered once in corner (§6) */}
      {!assemblyOpen && (
        <div
          aria-label="Chú giải màu vật liệu"
          className="fixed bottom-4 left-4 z-10 hidden xl:block rounded-lg border border-slate-200/90 bg-white/92 px-3 py-2.5 shadow-xs"
        >
          <div className="mb-1.5 text-[11px] font-semibold text-slate-500">Vật liệu</div>
          <ul className="space-y-1 text-[11px] text-slate-700">
            {MATERIAL_LEGEND.map((item) => (
              <li key={item.key} className="flex items-center gap-2 whitespace-nowrap">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-[3px] shrink-0"
                  style={{
                    backgroundColor: item.swatch,
                    border: item.border ? `1px solid ${item.border}` : '1px solid rgba(15,23,42,0.14)',
                  }}
                />
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Part Inspector Drawer (ONLY shown when a part is clicked per §6) */}
      {!engineerOpen && (
        <PartInspector
          partId={selectedPartId}
          onClose={() => setSelectedPartId(null)}
          onAskEngineer={handleAskEngineerAboutPart}
        />
      )}

      {/* 12-Step Assembly Sequence Drawer */}
      <AssemblyGuideDrawer
        open={assemblyOpen}
        activeStep={assemblyStepLimit}
        onSelectStep={(step) => {
          setAssemblyStepLimit(step);
          if (explodePercent > 0) {
            setExplodePercent(0);
            setPose('assembled');
          }
        }}
        onClose={() => {
          setAssemblyOpen(false);
          setAssemblyStepLimit(null);
        }}
      />

      {/* Gemini Engineering Assistant Drawer */}
      <EngineerAssistant
        open={engineerOpen}
        selectedPartId={selectedPartId}
        pendingPrompt={pendingAiPrompt}
        onClearPendingPrompt={() => setPendingAiPrompt(null)}
        onClose={() => setEngineerOpen(false)}
      />

      {/* Collapsible Bottom Control Dock */}
      <ControlDock
        collapsed={dockCollapsed}
        onToggleCollapse={() => setDockCollapsed((prev) => !prev)}
        explodePercent={explodePercent}
        onExplodeChange={handleExplodeChange}
        pose={pose}
        onSelectPose={handleSelectPose}
        barrelAngleDeg={barrelAngleDeg}
        onBarrelAngleChange={setBarrelAngleDeg}
        showDimensions={showDimensions}
        onToggleDimensions={() => setShowDimensions((prev) => !prev)}
        showGrid={showGrid}
        onToggleGrid={() => setShowGrid((prev) => !prev)}
        micaWireframe={micaWireframe}
        onToggleMicaWireframe={() => setMicaWireframe((prev) => !prev)}
        autoRotate={autoRotate}
        onToggleAutoRotate={() => setAutoRotate((prev) => !prev)}
      />
    </div>
  );
}
