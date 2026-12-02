// Viewport CAD 3D — Bot 1 Mẫu A. 1 unit = 1 mm, trục Z hướng lên.
import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import {
  BOT1_POSES,
  type ModuleId,
  type SimulationState,
} from "../data/bot1ModelASpecs";
import { createCadMaterials } from "../three/materials";
import { createProceduralTextures } from "../three/textures";
import {
  buildBot1ModelA,
  forwardArm,
  simulateMatch,
  type Bot1Assembly,
  type CollisionScanResult,
  type R01Measured,
  type ScaleCheckResult,
  type SimBall,
  type SimState,
} from "../three/bot1ModelABuilder";
import {
  createPhysicsSim,
  type PhysicsCommand,
  type PhysMetrics,
} from "../three/bot1SimPhysics";
import type { CadMaterialLibrary } from "../three/materials";

export type CameraPreset = "iso" | "front" | "side" | "top" | "flag";

export interface CadViewportHandle {
  runCollisionSuite: () => CollisionScanResult[];
  getScaleChecks: () => ScaleCheckResult[];
  getR01Measurements: () => R01Measured[];
  exportModuleStl: (id: ModuleId) => string;
  startRecordingWebm: () => boolean;
  stopRecordingWebm: () => void;
}

export interface SimulationReadout {
  timeSec: number;
  phaseName: string;
  score: number;
  ballsPlaced: number;
  flagPlanted: boolean;
  armA1Deg: number;
  armA2Deg: number;
  events: string[];
}

interface CadViewportProps {
  explodeProgress: number; // 0..1
  assemblyStage: number; // 0..6 nhóm đã lắp
  selectedModuleId: ModuleId | null;
  isolateSelected: boolean;
  xrayMode: boolean;
  showEnvelope: boolean;
  cameraPreset: CameraPreset;
  cameraTrigger: number;
  poseId: string;
  simulation: SimulationState;
  physics: PhysicsCommand; // chế độ vật lý (lát 11); tắt = timeline 180 s cũ
  onPhysicsTick: (metrics: PhysMetrics, gripperGapMm: number) => void;
  onSelectModule: (id: ModuleId | null) => void;
  onSimTimeTick: (timeSec: number, readout: SimulationReadout) => void;
  onSimFinished: () => void;
  onRecordingChange: (recording: boolean) => void;
  onReadyDiagnostics: (
    scales: ScaleCheckResult[],
    collisions: CollisionScanResult[],
    r01: R01Measured[]
  ) => void;
}

const CAMERA_PRESETS: Record<CameraPreset, { pos: [number, number, number]; target: [number, number, number] }> = {
  // Khung nhìn ban đầu thấy đủ robot (cao ~450, dài ~410) — P2-01.
  iso: { pos: [620, -780, 560], target: [-20, 0, 190] },
  front: { pos: [950, 0, 260], target: [-40, 0, 200] },
  side: { pos: [0, -950, 260], target: [-40, 0, 200] },
  top: { pos: [30, -30, 1150], target: [0, 0, 0] },
  flag: { pos: [760, -420, 420], target: [180, 0, 220] },
};

export const CadViewport = forwardRef<CadViewportHandle, CadViewportProps>(
  function CadViewport(props, ref) {
    const containerRef = useRef<HTMLDivElement>(null);
    const assemblyRef = useRef<Bot1Assembly | null>(null);
    const materialsRef = useRef<CadMaterialLibrary | null>(null);
    const controlsRef = useRef<OrbitControls | null>(null);
    const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
    const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
    const envelopeRef = useRef<THREE.Group | null>(null);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const simTimeRef = useRef(props.simulation.timeSec);
    const diagnosticsDoneRef = useRef(false);
    // --- Trạng thái chế độ vật lý (lát 11) ---
    const physSimRef = useRef<ReturnType<typeof createPhysicsSim> | null>(null);
    const physArmRef = useRef({ a1Deg: 90, a2Deg: 60 });
    const physGripRef = useRef(1);
    const physPrevGripRef = useRef({ x: 0, z: 0 });
    const physSpawnSeqRef = useRef(0);
    const physResetSeqRef = useRef(0);
    const physTickAccRef = useRef(0);
    const physInitRef = useRef(false);
    const propsRef = useRef(props);
    propsRef.current = props;
    const [webglError, setWebglError] = useState<string | null>(null);

    const applyCameraPreset = useCallback((preset: CameraPreset) => {
      const camera = cameraRef.current;
      const controls = controlsRef.current;
      if (!camera || !controls) return;
      const p = CAMERA_PRESETS[preset];
      camera.position.set(...p.pos);
      controls.target.set(...p.target);
      controls.update();
    }, []);

    // --- Khởi tạo renderer / scene (1 lần) ---
    useEffect(() => {
      const container = containerRef.current;
      if (!container) return;
      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
      } catch {
        setWebglError("Không khởi tạo được WebGL trên trình duyệt này.");
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      rendererRef.current = renderer;
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0xeef3f8);
      scene.fog = new THREE.Fog(0xeef3f8, 2200, 4200);

      const camera = new THREE.PerspectiveCamera(42, 1, 1, 8000);
      camera.up.set(0, 0, 1); // Z hướng lên (đúng hệ mm của mô hình)
      camera.position.set(...CAMERA_PRESETS.iso.pos);
      cameraRef.current = camera;

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.target.set(...CAMERA_PRESETS.iso.target);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.minDistance = 200;
      controls.maxDistance = 3500;
      controls.update();
      controlsRef.current = controls;

      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

      const hemi = new THREE.HemisphereLight(0xffffff, 0x94a3b8, 0.9);
      scene.add(hemi);
      const dir = new THREE.DirectionalLight(0xffffff, 1.6);
      dir.position.set(600, -700, 900);
      dir.castShadow = true;
      dir.shadow.mapSize.set(2048, 2048);
      dir.shadow.camera.left = -900;
      dir.shadow.camera.right = 900;
      dir.shadow.camera.top = 900;
      dir.shadow.camera.bottom = -900;
      dir.shadow.camera.far = 3000;
      scene.add(dir);

      const textures = createProceduralTextures(renderer);
      const materials = createCadMaterials(textures, false);
      materialsRef.current = materials;
      const assembly = buildBot1ModelA(materials);
      assemblyRef.current = assembly;
      scene.add(assembly.group);
      scene.add(assembly.arena);

      // Hộp bao R01: cất 300×300×850 (xanh) + mở rộng 500×300×850 (đỏ).
      const envelope = new THREE.Group();
      envelope.name = "R01Envelope";
      const stowBox = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(300, 300, 850)),
        new THREE.LineBasicMaterial({ color: 0x15803d })
      );
      stowBox.position.set(0, 0, 425);
      const extBox = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(500, 300, 850)),
        new THREE.LineBasicMaterial({ color: 0xdc2626 })
      );
      extBox.position.set(100, 0, 425);
      envelope.add(stowBox, extBox);
      envelope.visible = false;
      envelopeRef.current = envelope;
      scene.add(envelope);

      // Raycast chọn mảnh.
      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();
      const onPointerDown = (e: PointerEvent) => {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(assembly.group.children, true);
        for (const h of hits) {
          let o: THREE.Object3D | null = h.object;
          while (o && !o.userData.partId) o = o.parent;
          if (o?.userData.partId) {
            props.onSelectModule(o.userData.partId as ModuleId);
            return;
          }
        }
        props.onSelectModule(null);
      };
      renderer.domElement.addEventListener("pointerdown", onPointerDown);

      const resize = () => {
        const w = container.clientWidth;
        const h = container.clientHeight;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(container);

      let raf = 0;
      let last = performance.now();
      const loop = (now: number) => {
        raf = requestAnimationFrame(loop);
        const dt = Math.min(0.1, (now - last) / 1000);
        last = now;
        const live = propsRef.current;
        const simState = live.simulation;
        if (live.physics.enabled) {
          // --- Chế độ vật lý (lát 11): tay/băng theo lệnh, bóng theo tích phân.
          if (!physSimRef.current) physSimRef.current = createPhysicsSim();
          const ps = physSimRef.current;
          const cmd = live.physics;
          if (!physInitRef.current) {
            physInitRef.current = true;
            physArmRef.current = { ...cmd.armTarget };
            physGripRef.current = cmd.gripperOpen01;
            const p0 = forwardArm(physArmRef.current.a1Deg, physArmRef.current.a2Deg);
            physPrevGripRef.current = { x: p0.x, z: p0.z };
          }
          if (cmd.resetSeq !== physResetSeqRef.current) {
            physResetSeqRef.current = cmd.resetSeq;
            ps.reset();
            physArmRef.current = { ...cmd.armTarget };
            physGripRef.current = 1;
          }
          if (cmd.spawnSeq !== physSpawnSeqRef.current) {
            physSpawnSeqRef.current = cmd.spawnSeq;
            if (cmd.spawnColor) ps.spawnBall(cmd.spawnColor);
          }
          // Tay trượt tới đích lệnh (tối đa 120°/s).
          const slew = 120 * dt;
          const arm = physArmRef.current;
          arm.a1Deg += Math.max(-slew, Math.min(slew, cmd.armTarget.a1Deg - arm.a1Deg));
          arm.a2Deg += Math.max(-slew, Math.min(slew, cmd.armTarget.a2Deg - arm.a2Deg));
          const arrived =
            Math.abs(cmd.armTarget.a1Deg - arm.a1Deg) < 2 &&
            Math.abs(cmd.armTarget.a2Deg - arm.a2Deg) < 2;
          // Kẹp chỉ mở khi tay đã tới đích (giữ bóng trong lúc di chuyển).
          const gripTarget = cmd.gripperOpen01 === 1 && !arrived ? 0.88 : cmd.gripperOpen01;
          const gSlew = 2 * dt;
          physGripRef.current += Math.max(-gSlew, Math.min(gSlew, gripTarget - physGripRef.current));
          const gp = forwardArm(arm.a1Deg, arm.a2Deg);
          const invDt = 1 / Math.max(dt, 1e-3);
          const gv = {
            x: (gp.x - physPrevGripRef.current.x) * invDt,
            z: (gp.z - physPrevGripRef.current.z) * invDt,
          };
          physPrevGripRef.current = { x: gp.x, z: gp.z };
          ps.step(dt, {
            beltRunning: cmd.beltRunning,
            beltSpeedMmS: 40,
            rollerRunning: cmd.rollerRunning,
            gripperOpen01: physGripRef.current,
            gripperWorld: { x: gp.x, y: 0, z: gp.z, vx: gv.x, vy: 0, vz: gv.z },
            gateOpen: cmd.gateOpen,
            diverter: cmd.diverter,
          });
          const held = ps.balls.find((b) => b.state === "HELD");
          const physState: SimState = {
            t: ps.t,
            phaseName: "Vật lý",
            score: 0,
            ballsPlaced: ps.balls.filter((b) => b.state === "PLACED").length,
            flagPlanted: false,
            flagState: "stored",
            arm: {
              a1Deg: arm.a1Deg,
              a2Deg: arm.a2Deg,
              gripperOpen01: physGripRef.current,
              wristDeg: -arm.a2Deg,
              holding: held ? (held.color === "blue" ? "ball-blue" : "ball-orange") : "none",
              gripperLocal: { x: gp.x, z: gp.z },
            },
            robotBase: { x: 0, y: 0, yawDeg: 0 },
            s5Deg: cmd.gateOpen ? 0 : 90,
            s4Deg: cmd.diverter === "loop" ? 45 : 0,
            beltOffsetMm: ps.beltOffsetMm,
            rollerDeg: ps.rollerDeg,
            balls: ps.balls.map(
              (b): SimBall => ({
                id: b.id,
                color: b.color,
                target:
                  b.placedIn === "R1" ? "Rãnh R1"
                  : b.placedIn === "R2" ? "Rãnh R2"
                  : b.placedIn === "R3" ? "Rãnh R3"
                  : b.placedIn === "FIRE" ? "Khu Chữa Cháy"
                  : b.color === "blue" ? "Rãnh R2" : "Khu Chữa Cháy",
                targetKey: b.placedIn ?? (b.color === "blue" ? "R2" : "FIRE"),
                points: b.placedIn ? 10 : 0,
                state:
                  b.state === "FLOOR" ? "queue"
                  : b.state === "INTAKE" ? "intake"
                  : b.state === "BELT" || b.state === "DROP" ? "belt"
                  : b.state === "TRAY" ? "read"
                  : b.state === "HELD" ? "carried"
                  : "placed",
                pos: { x: b.x, y: b.y, z: b.z },
                placedAt: b.placedIn ? ps.t : null,
              })
            ),
            events: ps.events.slice(-6).map((e) => e.text),
            hideUnlistedBalls: true,
          };
          assembly.setSimState(physState);
          physTickAccRef.current += dt;
          if (physTickAccRef.current > 0.15) {
            physTickAccRef.current = 0;
            live.onPhysicsTick(ps.metrics(), assembly.measureGripperGap());
          }
        } else if (simState.playing) {
          const next = simTimeRef.current + dt * simState.speed;
          if (next >= 180) {
            simTimeRef.current = 180;
            const sim = simulateMatch(180);
            assembly.setSimState(sim);
            live.onSimTimeTick(180, {
              timeSec: 180, phaseName: sim.phaseName, score: sim.score,
              ballsPlaced: sim.ballsPlaced, flagPlanted: sim.flagPlanted,
              armA1Deg: sim.arm.a1Deg, armA2Deg: sim.arm.a2Deg, events: sim.events,
            });
            live.onSimFinished();
          } else {
            simTimeRef.current = next;
            const sim = simulateMatch(next);
            assembly.setSimState(sim);
            live.onSimTimeTick(next, {
              timeSec: next, phaseName: sim.phaseName, score: sim.score,
              ballsPlaced: sim.ballsPlaced, flagPlanted: sim.flagPlanted,
              armA1Deg: sim.arm.a1Deg, armA2Deg: sim.arm.a2Deg, events: sim.events,
            });
          }
        }
        controls.update();
        renderer.render(scene, camera);
      };
      raf = requestAnimationFrame(loop);

      // Chẩn đoán khi sẵn sàng: tỉ lệ + quét va chạm + đo R01 mọi tư thế.
      if (!diagnosticsDoneRef.current) {
        diagnosticsDoneRef.current = true;
        try {
          const scales = assembly.runScaleChecks();
          const collisions = assembly.runCollisionSuite();
          const r01 = BOT1_POSES.map((p) => assembly.measureR01(p.id));
          assembly.applyPose("stow");
          props.onReadyDiagnostics(scales, collisions, r01);
        } catch (err) {
          console.error("Diagnostics failed", err);
        }
      }

      return () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        renderer.domElement.removeEventListener("pointerdown", onPointerDown);
        controls.dispose();
        assembly.dispose();
        materials.dispose();
        pmrem.dispose();
        renderer.dispose();
        container.removeChild(renderer.domElement);
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // --- Đồng bộ props → scene ---
    useEffect(() => {
      if (props.physics.enabled) return; // chế độ vật lý tự lái trong vòng lặp
      simTimeRef.current = props.simulation.timeSec;
      const assembly = assemblyRef.current;
      if (assembly && !props.simulation.playing) {
        assembly.setSimState(simulateMatch(props.simulation.timeSec));
      }
    }, [props.simulation.timeSec, props.simulation.playing, props.physics.enabled]);

    useEffect(() => {
      if (props.physics.enabled) return; // chế độ vật lý tự lái trong vòng lặp
      const assembly = assemblyRef.current;
      if (!assembly) return;
      if (!props.simulation.playing) {
        if (simTimeRef.current === 0) {
          assembly.setSimState(simulateMatch(0));
          assembly.applyPose(props.poseId as never);
          assembly.group.position.set(0, 0, 0);
          assembly.group.rotation.z = 0;
        } else {
          assembly.setSimState(simulateMatch(simTimeRef.current));
        }
      }
    }, [props.poseId, props.simulation.playing, props.physics.enabled]);

    useEffect(() => {
      assemblyRef.current?.setExplode(props.explodeProgress);
    }, [props.explodeProgress]);

    useEffect(() => {
      assemblyRef.current?.setAssemblyStage(props.assemblyStage);
    }, [props.assemblyStage]);

    useEffect(() => {
      materialsRef.current?.setXRayMode(props.xrayMode);
    }, [props.xrayMode]);

    useEffect(() => {
      const assembly = assemblyRef.current;
      if (assembly) assembly.arena.visible = props.simulation.showArena;
    }, [props.simulation.showArena]);

    useEffect(() => {
      const assembly = assemblyRef.current;
      if (!assembly) return;
      const sel = props.selectedModuleId;
      if (!props.isolateSelected || !sel) {
        for (const g of assembly.partGroups.values()) g.visible = true;
        return;
      }
      const armParts = ["E01", "E02", "E03", "F01"];
      for (const [id, g] of assembly.partGroups) {
        if (armParts.includes(sel)) {
          g.visible = armParts.includes(id);
        } else {
          g.visible = id === sel;
        }
      }
    }, [props.isolateSelected, props.selectedModuleId]);

    useEffect(() => {
      if (envelopeRef.current) envelopeRef.current.visible = props.showEnvelope;
    }, [props.showEnvelope]);

    useEffect(() => {
      applyCameraPreset(props.cameraPreset);
    }, [props.cameraPreset, props.cameraTrigger, applyCameraPreset]);

    useImperativeHandle(ref, () => ({
      runCollisionSuite: () => assemblyRef.current?.runCollisionSuite() ?? [],
      getScaleChecks: () => assemblyRef.current?.runScaleChecks() ?? [],
      getR01Measurements: () =>
        BOT1_POSES.map((p) => assemblyRef.current!.measureR01(p.id)),
      exportModuleStl: (id: ModuleId) => assemblyRef.current?.exportModuleStl(id) ?? "",
      startRecordingWebm: () => {
        const canvas = rendererRef.current?.domElement;
        if (!canvas || typeof MediaRecorder === "undefined") return false;
        try {
          const stream = canvas.captureStream(30);
          const mimeType = MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
            ? "video/webm;codecs=vp9"
            : "video/webm";
          const recorder = new MediaRecorder(stream, { mimeType });
          const chunks: Blob[] = [];
          recorder.ondataavailable = (e) => {
            if (e.data.size > 0) chunks.push(e.data);
          };
          recorder.onstop = () => {
            const blob = new Blob(chunks, { type: "video/webm" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "bot1-mau-a-mo-phong-180s.webm";
            a.click();
            URL.revokeObjectURL(url);
            props.onRecordingChange(false);
          };
          mediaRecorderRef.current = recorder;
          recorder.start();
          props.onRecordingChange(true);
          return true;
        } catch {
          return false;
        }
      },
      stopRecordingWebm: () => {
        if (mediaRecorderRef.current?.state !== "inactive") {
          mediaRecorderRef.current?.stop();
        }
      },
    }));

    if (webglError) {
      return (
        <div className="flex h-full w-full items-center justify-center bg-slate-100 p-6 text-center text-sm text-slate-600">
          {webglError}
        </div>
      );
    }
    return <div ref={containerRef} className="h-full w-full" />;
  }
);
