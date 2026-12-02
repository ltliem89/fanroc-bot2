import { useCallback, useRef, useState } from "react";
import {
  FileCode2,
  Layers,
  Package,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { AiEngineerDrawer } from "./components/AiEngineerDrawer";
import { BottomControlDock } from "./components/BottomControlDock";
import {
  CadViewport,
  type CadViewportHandle,
  type CameraPreset,
  type SimulationReadout,
} from "./components/CadViewport";
import {
  EngineeringDrawer,
  type EngineeringTab,
} from "./components/EngineeringDrawer";
import {
  type ModuleId,
  type SimulationState,
} from "./data/bot1ModelASpecs";
import type {
  CollisionScanResult,
  R01Measured,
  ScaleCheckResult,
} from "./three/bot1ModelABuilder";
import { solveArmIK } from "./three/bot1ModelABuilder";
import type {
  PhysicsCommand,
  PhysMetrics,
} from "./three/bot1SimPhysics";
import { triggerTextDownload } from "./utils/cadExporters";

export default function App() {
  const viewportRef = useRef<CadViewportHandle>(null);

  const [explodeProgress, setExplodeProgress] = useState(0);
  const [assemblyStage, setAssemblyStage] = useState(6); // 6 nhóm lắp (ASSEMBLY_STEPS nhóm 1..6)
  const [selectedModuleId, setSelectedModuleId] = useState<ModuleId | null>(null);
  const [isolateSelected, setIsolateSelected] = useState(false);
  const [xrayMode, setXrayMode] = useState(false);
  const [showEnvelope, setShowEnvelope] = useState(false);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>("iso");
  const [cameraTrigger, setCameraTrigger] = useState(0);
  const [poseId, setPoseId] = useState("stow");

  const [simulation, setSimulation] = useState<SimulationState>({
    playing: false,
    timeSec: 0,
    speed: 2,
    showArena: true,
  });
  const [simReadout, setSimReadout] = useState<SimulationReadout | null>(null);
  const [isRecording, setIsRecording] = useState(false);

  // --- Chế độ vật lý (lát 11): mặc định tắt, timeline 180 s giữ nguyên. ---
  const stowArm = solveArmIK(125, 370);
  const [physicsCmd, setPhysicsCmd] = useState<PhysicsCommand>({
    enabled: false,
    beltRunning: false,
    rollerRunning: false,
    gateOpen: false,
    diverter: "straight",
    gripperOpen01: 1,
    armTarget: { a1Deg: stowArm.a1Deg, a2Deg: stowArm.a2Deg },
    spawnColor: null,
    spawnSeq: 0,
    resetSeq: 0,
  });
  const [physicsMetrics, setPhysicsMetrics] = useState<{
    m: PhysMetrics;
    gapMm: number;
  } | null>(null);
  const handlePhysicsTick = useCallback(
    (m: PhysMetrics, gapMm: number) => setPhysicsMetrics({ m, gapMm }),
    []
  );
  const handlePhysicsToggle = () => {
    setSimulation((s) => ({ ...s, playing: false }));
    setPhysicsCmd((c) => ({
      ...c,
      enabled: !c.enabled,
      beltRunning: false,
      rollerRunning: false,
    }));
  };
  const handlePhysicsSpawn = (color: "blue" | "orange") => {
    setSimulation((s) => ({ ...s, playing: false }));
    setPhysicsCmd((c) => ({
      ...c,
      enabled: true,
      spawnColor: color,
      spawnSeq: c.spawnSeq + 1,
    }));
  };
  const handlePhysicsReset = () => {
    const s = solveArmIK(125, 370);
    setPhysicsCmd((c) => ({
      ...c,
      beltRunning: false,
      rollerRunning: false,
      gateOpen: false,
      diverter: "straight",
      gripperOpen01: 1,
      armTarget: { a1Deg: s.a1Deg, a2Deg: s.a2Deg },
      resetSeq: c.resetSeq + 1,
    }));
    setPhysicsMetrics(null);
  };

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<EngineeringTab>("modules");
  const [aiOpen, setAiOpen] = useState(false);

  const [scaleChecks, setScaleChecks] = useState<ScaleCheckResult[]>([]);
  const [collisionScans, setCollisionScans] = useState<CollisionScanResult[]>([]);
  const [r01Measured, setR01Measured] = useState<R01Measured[]>([]);

  const handleOpenDrawerTab = (tab: EngineeringTab) => {
    setAiOpen(false);
    if (drawerOpen && drawerTab === tab) {
      setDrawerOpen(false);
    } else {
      setDrawerTab(tab);
      setDrawerOpen(true);
    }
  };

  const handleSelectCamera = (preset: CameraPreset) => {
    setCameraPreset(preset);
    setCameraTrigger((c) => c + 1);
  };

  const handleReadyDiagnostics = useCallback(
    (scales: ScaleCheckResult[], collisions: CollisionScanResult[], r01: R01Measured[]) => {
      setScaleChecks(scales);
      setCollisionScans(collisions);
      setR01Measured(r01);
    },
    []
  );

  const handleRescanCollisions = () => {
    const results = viewportRef.current?.runCollisionSuite();
    if (results) setCollisionScans(results);
    const scales = viewportRef.current?.getScaleChecks();
    if (scales) setScaleChecks(scales);
    const r01 = viewportRef.current?.getR01Measurements();
    if (r01) setR01Measured(r01);
  };

  const handleExportStl = (id: ModuleId) => {
    const stl = viewportRef.current?.exportModuleStl(id);
    if (!stl) return;
    triggerTextDownload(`B1_${id}.stl`, stl, "model/stl");
  };

  const handlePoseChange = (id: string) => {
    // Tư thế chỉ áp cho khung nhìn tĩnh (t = 0, mô phỏng dừng).
    setSimulation((s) => ({ ...s, playing: false, timeSec: 0 }));
    setPoseId(id);
    setExplodeProgress(0);
  };

  const handleSimTogglePlay = () => {
    setExplodeProgress(0);
    setAssemblyStage(6);
    setIsolateSelected(false);
    setSimulation((s) => ({
      ...s,
      playing: !s.playing,
      timeSec: s.timeSec >= 180 ? 0 : s.timeSec,
      showArena: true,
    }));
  };

  const handleSimSeek = (timeSec: number) => {
    setExplodeProgress(0);
    setSimulation((s) => ({ ...s, timeSec, showArena: true }));
  };

  const handleSimReset = () => {
    setSimulation((s) => ({ ...s, playing: false, timeSec: 0 }));
    setPoseId("stow");
    handleSelectCamera("iso");
  };

  const handleToggleRecording = () => {
    if (isRecording) {
      viewportRef.current?.stopRecordingWebm();
    } else {
      const started = viewportRef.current?.startRecordingWebm();
      if (started && !simulation.playing) {
        handleSimTogglePlay();
      }
    }
  };

  const handleSimTick = useCallback(
    (nextSec: number, readout: SimulationReadout) => {
      setSimReadout(readout);
      setSimulation((prev) =>
        Math.abs(prev.timeSec - nextSec) > 0.05
          ? { ...prev, timeSec: nextSec }
          : prev
      );
    },
    []
  );

  const handleSimFinished = useCallback(() => {
    setSimulation((prev) => ({ ...prev, playing: false, timeSec: 180 }));
    if (isRecording) {
      viewportRef.current?.stopRecordingWebm();
    }
  }, [isRecording]);

  return (
    <div className="relative flex h-screen w-screen flex-col overflow-hidden bg-[#eef3f8] text-slate-900">
      <header className="z-30 flex h-12 shrink-0 items-center justify-between border-b border-slate-300 bg-white px-4">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-cyan-800 font-mono text-xs font-bold text-white">
            B1
          </div>
          <div className="min-w-0">
            <h1 className="truncate text-sm font-bold tracking-tight text-slate-900">
              FANROC 2026–2027 · CYAN FLAMES · Bot 1 — Mẫu A
            </h1>
            <p className="hidden truncate font-mono text-[10px] text-slate-500 md:block">
              Băng nghiêng 45° + tay 2 bậc · Con lăn M3 · Cửa đọc S5 · Phân luồng S4 · Cờ tay · 4 TT + 5 servo · Tỷ lệ 1:1 mm
            </p>
          </div>
        </div>

        <nav className="flex items-center gap-1">
          {(
            [
              { id: "modules", label: "23 Mảnh", icon: Layers },
              { id: "cad-files", label: "DXF / STL", icon: FileCode2 },
              { id: "bom", label: "BOM Giá", icon: Package },
              { id: "verification", label: "R01 · Cổng", icon: ShieldCheck },
              { id: "assembly", label: "Lắp ráp", icon: Wrench },
            ] as const
          ).map((btn) => {
            const Icon = btn.icon;
            const active = drawerOpen && drawerTab === btn.id;
            return (
              <button
                key={btn.id}
                onClick={() => handleOpenDrawerTab(btn.id)}
                className={`flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                  active ? "bg-slate-900 text-white" : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{btn.label}</span>
              </button>
            );
          })}

          <div className="mx-1 h-4 w-px bg-slate-200" />

          <button
            onClick={() => {
              setDrawerOpen(false);
              setAiOpen((o) => !o);
            }}
            className={`flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
              aiOpen
                ? "border-cyan-700 bg-cyan-700 text-white"
                : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Cố vấn</span>
          </button>
        </nav>
      </header>

      <main className="relative flex-1 overflow-hidden">
        <CadViewport
          ref={viewportRef}
          explodeProgress={explodeProgress}
          assemblyStage={assemblyStage}
          selectedModuleId={selectedModuleId}
          isolateSelected={isolateSelected}
          xrayMode={xrayMode}
          showEnvelope={showEnvelope}
          cameraPreset={cameraPreset}
          cameraTrigger={cameraTrigger}
          poseId={poseId}
          simulation={simulation}
          physics={physicsCmd}
          onPhysicsTick={handlePhysicsTick}
          onSelectModule={(id) => {
            setSelectedModuleId(id);
            if (!id) setIsolateSelected(false);
          }}
          onSimTimeTick={handleSimTick}
          onSimFinished={handleSimFinished}
          onRecordingChange={setIsRecording}
          onReadyDiagnostics={handleReadyDiagnostics}
        />

        <BottomControlDock
          explodeProgress={explodeProgress}
          onExplodeChange={(v) => {
            setExplodeProgress(v);
            if (v > 0 && simulation.playing) {
              setSimulation((s) => ({ ...s, playing: false }));
            }
          }}
          poseId={poseId}
          onPoseChange={handlePoseChange}
          xrayMode={xrayMode}
          onToggleXray={() => setXrayMode((x) => !x)}
          showEnvelope={showEnvelope}
          onToggleEnvelope={() => setShowEnvelope((e) => !e)}
          onSelectCamera={handleSelectCamera}
          simulation={simulation}
          simReadout={simReadout}
          physics={physicsCmd}
          physicsMetrics={physicsMetrics}
          onPhysicsToggle={handlePhysicsToggle}
          onPhysicsUpdate={(patch) => setPhysicsCmd((c) => ({ ...c, ...patch }))}
          onPhysicsSpawn={handlePhysicsSpawn}
          onPhysicsReset={handlePhysicsReset}
          onSimTogglePlay={handleSimTogglePlay}
          onSimSeek={handleSimSeek}
          onSimSpeedChange={(speed) => setSimulation((s) => ({ ...s, speed }))}
          onSimToggleArena={() =>
            setSimulation((s) => ({ ...s, showArena: !s.showArena }))
          }
          onSimReset={handleSimReset}
          isRecording={isRecording}
          onToggleRecording={handleToggleRecording}
        />

        <EngineeringDrawer
          open={drawerOpen}
          activeTab={drawerTab}
          onTabChange={setDrawerTab}
          onClose={() => setDrawerOpen(false)}
          selectedModuleId={selectedModuleId}
          isolateSelected={isolateSelected}
          onSelectModule={setSelectedModuleId}
          onToggleIsolate={() => setIsolateSelected((i) => !i)}
          assemblyStage={assemblyStage}
          onAssemblyStageChange={(stage) => {
            setAssemblyStage(stage);
            setIsolateSelected(false);
          }}
          scaleChecks={scaleChecks}
          collisionScans={collisionScans}
          r01Measured={r01Measured}
          onRescanCollisions={handleRescanCollisions}
          onExportStl={handleExportStl}
        />

        <AiEngineerDrawer
          open={aiOpen}
          onClose={() => setAiOpen(false)}
          selectedModuleId={selectedModuleId}
        />
      </main>
    </div>
  );
}
