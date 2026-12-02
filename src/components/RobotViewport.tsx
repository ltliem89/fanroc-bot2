import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  ARM_L1_MM,
  ARM_L2_MM,
  SHOULDER_S_MM,
  SHOULDER_Z_MM,
  TRENCH_SPECS,
  type RobotPose,
} from '../data/robotSpec';
import {
  buildRobotAssembly,
  sampleBeltPositionLocal,
  type CollisionAndScaleReport,
  type RobotAssemblyHandle,
} from '../three/buildRobot';
import { createRobotMaterials } from '../three/materials';
import { exportObject3DToSTL } from '../utils/exporters';

export interface SimTelemetry {
  timeSec: number;
  phaseLabel: string;
  activeStepLabel: string;
  score: number;
  flagPlanted: boolean;
  ballsScored: number;
  r1Count: number;
  r2Count: number;
  r3Count: number;
  fireCount: number;
  trayCount: number;
  beltStoppedByFullTray: boolean;
  readingGateClosed: boolean;
  diverterDir: 'center' | 'blue_left' | 'orange_right';
}

export interface RobotViewportHandle {
  exportPartSTL: (partId: string) => string | null;
  getCollisionAndScaleReport: () => CollisionAndScaleReport | null;
  toggleRecording: () => boolean;
}

export interface RobotViewportProps {
  pose: RobotPose;
  explodePercent: number;
  showDimensions: boolean;
  showGrid: boolean;
  micaWireframe: boolean;
  autoRotate: boolean;
  selectedPartId: string | null;
  highlightedPartIds: string[] | null;
  resetSignal: number;
  simMode: boolean;
  simPlaying: boolean;
  simSpeed: 0.5 | 1 | 2;
  simResetSignal: number;
  onSelectPart: (partId: string | null) => void;
  onSimTelemetry?: (telemetry: SimTelemetry) => void;
  onRecordingChange?: (recording: boolean) => void;
}

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    if (debugInfo) {
      const rendererStr = String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL));
      if (/SwiftShader|llvmpipe|Software|Mesa|Microsoft Basic/i.test(rendererStr)) {
        return true;
      }
    }
    return false;
  } catch {
    return true;
  }
}

const DEFAULT_CAM_POS = new THREE.Vector3(-590, 445, -650);
const DEFAULT_CAM_TARGET = new THREE.Vector3(0, 210, -25);

const SIM_CAM_POS = new THREE.Vector3(-700, 520, -680);
const SIM_CAM_TARGET = new THREE.Vector3(20, 165, -155);

// Shoulder pivot in Three.js world (mm): X=0, Y=Z_spec=300, Z=s-140 = 58-140 = -82
const SHOULDER_THREE = new THREE.Vector3(0, SHOULDER_Z_MM, SHOULDER_S_MM - 140);
const PEAK_HOLE_Z_THREE = -140 - TRENCH_SPECS.PEAK.frontDistMm; // -344.5 -> 484.5 mm from rear +140!

const ZONE_SCORE: Record<'fire' | 'R1' | 'R2' | 'R3', number> = {
  fire: 5,
  R1: TRENCH_SPECS.R1.score,
  R2: TRENCH_SPECS.R2.score,
  R3: TRENCH_SPECS.R3.score,
};

export const RobotViewport = forwardRef<RobotViewportHandle, RobotViewportProps>(
  function RobotViewport(
    {
      pose,
      explodePercent,
      showDimensions,
      showGrid,
      micaWireframe,
      autoRotate,
      selectedPartId,
      highlightedPartIds,
      resetSignal,
      simMode,
      simPlaying,
      simSpeed,
      simResetSignal,
      onSelectPart,
      onSimTelemetry,
      onRecordingChange,
    },
    ref
  ) {
    const containerRef = useRef<HTMLDivElement>(null);
    const assemblyRef = useRef<RobotAssemblyHandle | null>(null);
    const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const recordedChunksRef = useRef<Blob[]>([]);
    const isRecordingRef = useRef(false);

    const stateRef = useRef({
      pose,
      explodePercent,
      showDimensions,
      showGrid,
      micaWireframe,
      autoRotate,
      selectedPartId,
      highlightedPartIds,
      simMode,
      simPlaying,
      simSpeed,
    });

    stateRef.current = {
      pose,
      explodePercent,
      showDimensions,
      showGrid,
      micaWireframe,
      autoRotate,
      selectedPartId,
      highlightedPartIds,
      simMode,
      simPlaying,
      simSpeed,
    };

    const onSelectPartRef = useRef(onSelectPart);
    onSelectPartRef.current = onSelectPart;
    const onSimTelemetryRef = useRef(onSimTelemetry);
    onSimTelemetryRef.current = onSimTelemetry;
    const onRecordingChangeRef = useRef(onRecordingChange);
    onRecordingChangeRef.current = onRecordingChange;

    const resetTriggerRef = useRef(0);
    const simTimeRef = useRef(0);
    const simResetCounterRef = useRef(simResetSignal);
    const prevSimModeRef = useRef(simMode);

    useEffect(() => {
      if (resetSignal > 0) resetTriggerRef.current += 1;
    }, [resetSignal]);

    useEffect(() => {
      if (simResetSignal !== simResetCounterRef.current) {
        simResetCounterRef.current = simResetSignal;
        simTimeRef.current = 0;
      }
    }, [simResetSignal]);

    useEffect(() => {
      if (simMode !== prevSimModeRef.current) {
        prevSimModeRef.current = simMode;
        if (simMode) simTimeRef.current = 0;
        resetTriggerRef.current += 1;
      }
    }, [simMode]);

    useImperativeHandle(
      ref,
      () => ({
        exportPartSTL: (partId: string) => {
          const assembly = assemblyRef.current;
          if (!assembly) return null;
          const node = assembly.parts.get(partId);
          if (!node) return null;
          return exportObject3DToSTL(node.group);
        },
        getCollisionAndScaleReport: () => {
          const assembly = assemblyRef.current;
          if (!assembly) return null;
          return assembly.runCollisionAndScaleAudit();
        },
        toggleRecording: () => {
          const renderer = rendererRef.current;
          if (!renderer) return false;
          if (isRecordingRef.current && mediaRecorderRef.current) {
            mediaRecorderRef.current.stop();
            isRecordingRef.current = false;
            onRecordingChangeRef.current?.(false);
            return false;
          }
          try {
            const stream = renderer.domElement.captureStream(30);
            const mime = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
              ? 'video/webm;codecs=vp9'
              : 'video/webm';
            const recorder = new MediaRecorder(stream, { mimeType: mime });
            recordedChunksRef.current = [];
            recorder.ondataavailable = (ev) => {
              if (ev.data.size > 0) recordedChunksRef.current.push(ev.data);
            };
            recorder.onstop = () => {
              const blob = new Blob(recordedChunksRef.current, { type: 'video/webm' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `bot1-mau-a-vong2-${Date.now()}.webm`;
              document.body.appendChild(a);
              a.click();
              document.body.removeChild(a);
              URL.revokeObjectURL(url);
            };
            recorder.start(200);
            mediaRecorderRef.current = recorder;
            isRecordingRef.current = true;
            onRecordingChangeRef.current?.(true);
            return true;
          } catch {
            isRecordingRef.current = false;
            onRecordingChangeRef.current?.(false);
            return false;
          }
        },
      }),
      []
    );

    useEffect(() => {
      const container = containerRef.current;
      if (!container) return;

      const isSoftwareGl = detectSoftwareWebGL();
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0xeef1f5);
      scene.fog = new THREE.FogExp2(0xeef1f5, 0.00024);

      const camera = new THREE.PerspectiveCamera(38, width / height, 5, 8000);
      camera.position.copy(DEFAULT_CAM_POS);
      camera.layers.enable(0);
      camera.layers.enable(1);

      const renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: isSoftwareGl ? 'default' : 'high-performance',
        preserveDrawingBuffer: true,
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSoftwareGl ? 1 : 2));
      renderer.setSize(width, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.06;
      renderer.shadowMap.enabled = !isSoftwareGl;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      container.appendChild(renderer.domElement);
      rendererRef.current = renderer;

      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      const envScene = new RoomEnvironment();
      const envRT = pmremGenerator.fromScene(envScene, 0.04);
      scene.environment = envRT.texture;
      scene.environmentIntensity = 0.65;
      envScene.dispose();
      pmremGenerator.dispose();

      const hemiLight = new THREE.HemisphereLight(0xf8fafc, 0xcbd5e1, 0.72);
      scene.add(hemiLight);

      const keyLight = new THREE.DirectionalLight(0xfffcf5, 1.55);
      keyLight.position.set(580, 960, -540);
      if (!isSoftwareGl) {
        keyLight.castShadow = true;
        keyLight.shadow.mapSize.set(2048, 2048);
        keyLight.shadow.camera.near = 50;
        keyLight.shadow.camera.far = 3200;
        const d = 620;
        keyLight.shadow.camera.left = -d;
        keyLight.shadow.camera.right = d;
        keyLight.shadow.camera.top = d;
        keyLight.shadow.camera.bottom = -d;
        keyLight.shadow.bias = -0.0005;
      }
      scene.add(keyLight);

      const fillLight = new THREE.DirectionalLight(0xdbeafe, 0.58);
      fillLight.position.set(-640, 480, 520);
      scene.add(fillLight);

      const rimLight = new THREE.DirectionalLight(0xffffff, 0.42);
      rimLight.position.set(160, 420, 740);
      scene.add(rimLight);

      const floorGeo = new THREE.PlaneGeometry(5000, 5000);
      floorGeo.rotateX(-Math.PI / 2);
      const floorMat = new THREE.MeshStandardMaterial({
        color: 0xe6ebf0,
        roughness: 0.92,
        metalness: 0.0,
      });
      const floor = new THREE.Mesh(floorGeo, floorMat);
      floor.receiveShadow = true;
      scene.add(floor);

      const grid = new THREE.GridHelper(1600, 32, 0xb8c4d2, 0xd4dde7);
      grid.position.y = 0.8;
      scene.add(grid);

      const maxAniso = renderer.capabilities.getMaxAnisotropy();
      const mats = createRobotMaterials(maxAniso, isSoftwareGl);
      const assembly = buildRobotAssembly(mats);
      assemblyRef.current = assembly;
      scene.add(assembly.root);

      const shadowPlaneGeo = new THREE.PlaneGeometry(420, 440);
      shadowPlaneGeo.rotateX(-Math.PI / 2);
      const contactShadowMesh = new THREE.Mesh(shadowPlaneGeo, mats.contactShadow);
      contactShadowMesh.position.set(0, 0.4, 0);
      scene.add(contactShadowMesh);

      const highlightGroup = new THREE.Group();
      scene.add(highlightGroup);
      const highlightMat = new THREE.LineBasicMaterial({
        color: 0x0284c7,
        depthTest: false,
        transparent: true,
        opacity: 0.92,
      });
      const stepHighlightMat = new THREE.LineBasicMaterial({
        color: 0xea580c,
        depthTest: false,
        transparent: true,
        opacity: 0.85,
      });

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.target.copy(DEFAULT_CAM_TARGET);
      controls.enableDamping = !isSoftwareGl;
      controls.dampingFactor = 0.07;
      controls.minDistance = 240;
      controls.maxDistance = 2800;
      controls.maxPolarAngle = Math.PI * 0.495;
      controls.autoRotateSpeed = 0.85;
      controls.update();

      const raycaster = new THREE.Raycaster();
      raycaster.layers.set(1);
      const pointer = new THREE.Vector2();
      let pointerDownPos = { x: 0, y: 0 };

      const onPointerDown = (e: PointerEvent) => {
        pointerDownPos = { x: e.clientX, y: e.clientY };
      };
      const onPointerUp = (e: PointerEvent) => {
        const dx = e.clientX - pointerDownPos.x;
        const dy = e.clientY - pointerDownPos.y;
        if (dx * dx + dy * dy > 25) return;
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(assembly.interactableMeshes, false);
        if (hits.length > 0) {
          const partId = hits[0].object.userData.partId as string | undefined;
          onSelectPartRef.current(partId ?? null);
        } else {
          onSelectPartRef.current(null);
        }
      };

      const onPointerMove = (e: PointerEvent) => {
        if (isSoftwareGl) return;
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(assembly.interactableMeshes, false);
        renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
      };

      renderer.domElement.addEventListener('pointerdown', onPointerDown);
      renderer.domElement.addEventListener('pointerup', onPointerUp);
      renderer.domElement.addEventListener('pointermove', onPointerMove);

      const onResize = () => {
        if (!container) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      const resizeObserver = new ResizeObserver(onResize);
      resizeObserver.observe(container);

      let curExplode = 0;
      let curShoulderDeg = 120;
      let curForearmWorldDeg = 248;
      let curGripperOpen = 0.2;
      let curReadingGate = 0;
      let curDiverterRad = 0;
      let beltOffset = 0;
      let handledResetCount = 0;
      let lastTelemetryPush = 0;

      const tmpVec = new THREE.Vector3();
      const tmpPos = new THREE.Vector3();
      const clock = new THREE.Clock();
      let rafId = 0;
      let timerId: number | null = null;
      let disposed = false;

      let lastSelectionKey = '';
      const rebuildHighlightBoxes = (selId: string | null, hlIds: string[] | null) => {
        while (highlightGroup.children.length > 0) {
          const child = highlightGroup.children[0] as THREE.LineSegments;
          child.geometry.dispose();
          highlightGroup.remove(child);
        }
        const idsToHighlight: { id: string; mat: THREE.LineBasicMaterial }[] = [];
        if (hlIds && hlIds.length > 0) {
          for (const id of hlIds) idsToHighlight.push({ id, mat: stepHighlightMat });
        }
        if (selId) {
          idsToHighlight.push({ id: selId, mat: highlightMat });
        }
        for (const item of idsToHighlight) {
          const node = assembly.parts.get(item.id);
          if (!node) continue;
          const box = new THREE.Box3().setFromObject(node.group);
          if (box.isEmpty()) continue;
          const size = new THREE.Vector3();
          const center = new THREE.Vector3();
          box.getSize(size);
          box.getCenter(center);
          const bGeo = new THREE.BoxGeometry(size.x + 4, size.y + 4, size.z + 4);
          const edges = new THREE.EdgesGeometry(bGeo);
          bGeo.dispose();
          const seg = new THREE.LineSegments(edges, item.mat);
          seg.position.copy(center);
          seg.renderOrder = 30;
          highlightGroup.add(seg);
        }
      };

      const renderFrame = () => {
        if (disposed) return;
        const dt = Math.min(clock.getDelta(), 0.05);
        const s = stateRef.current;

        if (resetTriggerRef.current !== handledResetCount) {
          handledResetCount = resetTriggerRef.current;
          if (s.simMode) {
            camera.position.copy(SIM_CAM_POS);
            controls.target.copy(SIM_CAM_TARGET);
          } else {
            camera.position.copy(DEFAULT_CAM_POS);
            controls.target.copy(DEFAULT_CAM_TARGET);
          }
          controls.update();
        }

        grid.visible = s.showGrid;
        assembly.dimensionsGroup.visible = s.showDimensions && !s.simMode;
        assembly.arenaGroup.visible = s.simMode;
        assembly.simBallsGroup.visible = s.simMode;
        assembly.staticDemoBallsGroup.visible = !s.simMode && curExplode < 0.08;
        controls.autoRotate = s.autoRotate && !isSoftwareGl && !s.simMode;

        const targetMicaMat = s.micaWireframe ? mats.micaWire : mats.mica;
        for (const m of assembly.micaMeshes) {
          if (m.material !== targetMicaMat) m.material = targetMicaMat;
        }

        const targetExplode = s.simMode ? 0 : s.explodePercent / 100;
        const damp = 1 - Math.exp(-8 * dt);
        curExplode += (targetExplode - curExplode) * damp;

        // Default target kinematics per Lệnh 02 pose
        let targetShoulderDeg = 120;
        let targetForearmWorldDeg = 248;
        let targetGripperOpen = 0.2;
        let targetReadingGate = 0;
        let targetDiverterRad = 0;
        let flagState: 'holster' | 'carried' | 'planted' = 'holster';
        let rollerSpeed = 0;
        let beltSpeed = 0;
        let wheelSpeed = 0;
        let tcsActive = false;

        if (!s.simMode) {
          if (s.pose === 'stowed' || s.pose === 'exploded') {
            targetShoulderDeg = 120;
            targetForearmWorldDeg = 248;
            targetGripperOpen = 0.2;
            flagState = 'holster';
          } else if (s.pose === 'flag') {
            // Exact Lệnh 02 flag pose: rear +140 -> hole -344.5 = 484.5 mm (biên 15.5 mm)!
            targetShoulderDeg = 16;
            targetForearmWorldDeg = -34;
            targetGripperOpen = 0.05; // Closes down to Ø10 on flag pole (F-A4)
            flagState = 'carried';
          } else if (s.pose === 'reach_r3') {
            // Exact Lệnh 02 R3 pose: ball center Z=130, Y=165 ahead of front (470 mm total, biên 30 mm)
            targetShoulderDeg = 12;
            targetForearmWorldDeg = -58;
            targetGripperOpen = 1.0; // 46 mm open preview (≥40 mm PA-a)
            flagState = 'holster';
          }
          if (s.pose !== 'exploded' && curExplode < 0.05) {
            rollerSpeed = 2.6;
            beltSpeed = 0.24;
          }
        } else {
          // =================================================================
          // 180-SECOND MATCH SIMULATION (LỆNH 02 EXACT CAD TiFa HEIGHTS!)
          // =================================================================
          if (s.simPlaying) {
            simTimeRef.current = Math.min(180, simTimeRef.current + dt * s.simSpeed);
          }
          const t = simTimeRef.current;

          let phaseLabel = 'Thiết lập (0–10 s)';
          let activeStepLabel = 'Tư thế cất ≤290 mm (FAQ 40 không tính cờ nạp sẵn), chưa mang bóng';
          let flagPlanted = false;
          let trayCount = 0;
          let beltStoppedByFullTray = false;
          let r1Count = 0;
          let r2Count = 0;
          let r3Count = 0;
          let fireCount = 0;
          let diverterDir: 'center' | 'blue_left' | 'orange_right' = 'center';

          if (t < 10) {
            targetShoulderDeg = 120;
            targetForearmWorldDeg = 248;
            targetGripperOpen = 0.2;
            flagState = 'holster';
            wheelSpeed = t > 4 ? 1.5 : 0;
          } else if (t < 30) {
            phaseLabel = 'Cắm cờ đỉnh núi (10–30 s)';
            const u = (t - 10) / 20;
            if (u < 0.25) {
              activeStepLabel = 'Căn vuông góc chân núi · Kẹp E03 khép Ø10 rút cờ F01';
              targetShoulderDeg = 94;
              targetForearmWorldDeg = 218;
              targetGripperOpen = u < 0.15 ? 0.95 : 0.05;
              flagState = 'holster';
            } else if (u < 0.72) {
              activeStepLabel = 'Vươn 484,5 mm (biên 15,5 mm, s=58 mm) hạ cờ vào lỗ Ø45 sâu 30 mm';
              const k = (u - 0.25) / 0.47;
              targetShoulderDeg = 94 - k * 78;
              targetForearmWorldDeg = -6 - k * 28;
              targetGripperOpen = 0.05;
              flagState = 'carried';
            } else {
              activeStepLabel = 'Nhả kẹp SG90 — Cờ đứng thẳng trên đỉnh núi (+20đ, không leo P12)';
              targetShoulderDeg = 64;
              targetForearmWorldDeg = -18;
              targetGripperOpen = 1.0;
              flagState = 'planted';
              flagPlanted = true;
            }
          } else if (t < 150) {
            flagState = 'planted';
            flagPlanted = true;
            const roundIdx = Math.min(3, Math.floor((t - 30) / 30));
            const roundLocal = t - 30 - roundIdx * 30;
            phaseLabel = `Lượt ${roundIdx + 1}/4 · 3 bóng (${30 + roundIdx * 30}–${60 + roundIdx * 30} s)`;

            if (roundLocal < 10) {
              rollerSpeed = 6.5;
              beltSpeed = 0.65;
              wheelSpeed = 2.0;
              const ballSub = roundLocal % 3.33;
              if (ballSub > 1.7 && ballSub < 2.25) {
                targetReadingGate = 1;
                tcsActive = true;
                activeStepLabel = 'Cửa S5 đóng 90° giữ bóng dừng 0,5 s — TCS3200 đọc tĩnh';
              } else if (ballSub >= 2.25) {
                const subIdx = Math.min(2, Math.floor(roundLocal / 3.33));
                const b = assembly.simBalls[roundIdx * 3 + subIdx];
                if (b?.color === 'blue') {
                  targetDiverterRad = THREE.MathUtils.degToRad(45);
                  diverterDir = 'blue_left';
                  activeStepLabel = 'Cửa S4 gạt +45° — tách bóng Xanh làn trái (R1/R2/R3)';
                } else {
                  targetDiverterRad = THREE.MathUtils.degToRad(-45);
                  diverterDir = 'orange_right';
                  activeStepLabel = 'Cửa S4 gạt -45° — tách bóng Cam làn phải (Khu Chữa Cháy)';
                }
              } else {
                activeStepLabel = 'B01 hút + Băng 35° C01 (15 gờ bước 28 mm) nâng liên tục (không dừng giữa chừng)';
              }
              trayCount = Math.min(3, Math.floor((roundLocal + 0.5) / 3.3));
              targetShoulderDeg = 118;
              targetForearmWorldDeg = 248;
              targetGripperOpen = 0.85;
            } else if (roundLocal < 12) {
              trayCount = 3;
              beltStoppedByFullTray = true;
              rollerSpeed = 0;
              beltSpeed = 0;
              activeStepLabel = 'KHAY D01 ĐẦY 3/3 (cữ cơ khí) — DỪNG băng M4 chống dồn bóng';
              targetShoulderDeg = 116;
              targetForearmWorldDeg = 246;
              targetGripperOpen = 0.95;
            } else {
              const placeLocal = roundLocal - 12;
              const subIdx = Math.min(2, Math.floor(placeLocal / 6));
              const subU = (placeLocal - subIdx * 6) / 6;
              const activeBall = assembly.simBalls[roundIdx * 3 + subIdx];
              trayCount = Math.max(0, 3 - subIdx - (subU > 0.25 ? 1 : 0));
              rollerSpeed = 0;
              beltSpeed = 0;

              if (subU < 0.28) {
                activeStepLabel = `Tay 2 bậc gắp bóng #${roundIdx * 3 + subIdx + 1} (mở 46 mm tự khóa) tại khay D01`;
                targetShoulderDeg = 116;
                targetForearmWorldDeg = 250;
                targetGripperOpen = subU < 0.16 ? 1.0 : 0.12;
              } else if (subU < 0.76) {
                if (activeBall.targetZone === 'R3') {
                  activeStepLabel = 'Đặt sát đáy rãnh R3 (tâm Z=130, thả ≤20,8 mm · tầm 470 mm · +15đ)';
                  targetShoulderDeg = 12;
                  targetForearmWorldDeg = -58;
                } else if (activeBall.targetZone === 'R2') {
                  activeStepLabel = 'Đặt sát đáy rãnh R2 (tâm Z=100, thả ≤20,8 mm · +10đ)';
                  targetShoulderDeg = 26;
                  targetForearmWorldDeg = -74;
                } else if (activeBall.targetZone === 'R1') {
                  activeStepLabel = 'Đặt sát đáy rãnh R1 (tâm Z=25, thả ≤13,8 mm · tránh tầng 40 · +5đ)';
                  targetShoulderDeg = 22;
                  targetForearmWorldDeg = -96;
                } else {
                  activeStepLabel = 'Đặt nhẹ bóng Cam vào Khu Chữa Cháy (+5đ · không hư bóng)';
                  targetShoulderDeg = 55;
                  targetForearmWorldDeg = -78;
                }
                targetGripperOpen = 0.12;
              } else {
                activeStepLabel = `Mở kẹp 46 mm đặt gọn bóng vào ${activeBall.targetZone === 'fire' ? 'Khu Chữa Cháy' : activeBall.targetZone}`;
                targetShoulderDeg = activeBall.targetZone === 'R3' ? 24 : 52;
                targetForearmWorldDeg = -42;
                targetGripperOpen = 1.0;
              }
            }
          } else {
            flagState = 'planted';
            flagPlanted = true;
            phaseLabel = 'Dự phòng & Hoàn tất (150–180 s)';
            activeStepLabel = 'Thu tay ≤290 mm · Đạt 110đ robot (Cờ 20đ + 12 bóng đặt sát đáy 90đ)';
            targetShoulderDeg = 120;
            targetForearmWorldDeg = 248;
            targetGripperOpen = 0.2;
          }

          const beltWorldOrigin = assembly.parts.get('C01')!.basePos;
          const slotOffsets: Record<'fire' | 'R1' | 'R2' | 'R3', number> = {
            fire: 0,
            R1: 0,
            R2: 0,
            R3: 0,
          };

          const r1Z = -140 - TRENCH_SPECS.R1.frontDistMm;
          const r2Z = -140 - TRENCH_SPECS.R2.frontDistMm;
          const r3Z = -140 - TRENCH_SPECS.R3.frontDistMm;

          assembly.simBalls.forEach((b, idx) => {
            const roundIdx = Math.floor(idx / 3);
            const subIdx = idx % 3;
            const roundStart = 30 + roundIdx * 30;
            const intakeStart = roundStart + subIdx * 3.1;
            const beltEnd = intakeStart + 2.8;
            const placeStart = roundStart + 12 + subIdx * 6;
            const placeRelease = placeStart + 4.5;

            const kSlot = slotOffsets[b.targetZone]++;

            if (t < intakeStart) {
              const col = (idx % 4) - 1.5;
              const row = Math.floor(idx / 4);
              b.mesh.position.set(col * 46, 20, -160 - row * 16);
            } else if (t < beltEnd) {
              const u = THREE.MathUtils.clamp((t - intakeStart) / (beltEnd - intakeStart), 0, 1);
              sampleBeltPositionLocal(u, tmpPos);
              b.mesh.position.set(
                beltWorldOrigin.x + tmpPos.x,
                beltWorldOrigin.y + tmpPos.y + 20,
                beltWorldOrigin.z + tmpPos.z
              );
            } else if (t < placeStart + 1.5) {
              const laneX = b.color === 'blue' ? -34 : 34;
              const laneZ = 34 + subIdx * 38;
              b.mesh.position.set(laneX, 302, laneZ);
            } else if (t < placeRelease) {
              const rad1 = THREE.MathUtils.degToRad(curShoulderDeg);
              const rad2 = THREE.MathUtils.degToRad(curForearmWorldDeg);
              const tipY = SHOULDER_THREE.y + ARM_L1_MM * Math.sin(rad1) + (ARM_L2_MM + 34) * Math.sin(rad2);
              const tipZ = SHOULDER_THREE.z - ARM_L1_MM * Math.cos(rad1) - (ARM_L2_MM + 34) * Math.cos(rad2);
              const tipX = b.targetZone === 'fire' ? 95 * Math.min(1, (t - (placeStart + 1.5)) / 1.5) : 0;
              b.mesh.position.set(tipX, tipY, tipZ);
            } else {
              // Exact CAD TiFa ball centers: R1 = 25, R2 = 100, R3 = 130!
              if (b.targetZone === 'R1') {
                r1Count += 1;
                b.mesh.position.set(-90 + kSlot * 60, TRENCH_SPECS.R1.ballCenterZ, r1Z);
              } else if (b.targetZone === 'R2') {
                r2Count += 1;
                b.mesh.position.set(-45 + kSlot * 90, TRENCH_SPECS.R2.ballCenterZ, r2Z);
              } else if (b.targetZone === 'R3') {
                r3Count += 1;
                b.mesh.position.set(-45 + kSlot * 90, TRENCH_SPECS.R3.ballCenterZ, r3Z);
              } else {
                fireCount += 1;
                const fx = 175 + (kSlot % 2) * 58;
                const fz = -175 - Math.floor(kSlot / 2) * 58;
                b.mesh.position.set(fx, 20, fz);
              }
            }
          });

          const ballsScored = r1Count + r2Count + r3Count + fireCount;
          const score =
            (flagPlanted ? TRENCH_SPECS.PEAK.score : 0) +
            r1Count * ZONE_SCORE.R1 +
            r2Count * ZONE_SCORE.R2 +
            r3Count * ZONE_SCORE.R3 +
            fireCount * ZONE_SCORE.fire;

          const nowMs = performance.now();
          if (onSimTelemetryRef.current && nowMs - lastTelemetryPush > 100) {
            lastTelemetryPush = nowMs;
            onSimTelemetryRef.current({
              timeSec: t,
              phaseLabel,
              activeStepLabel,
              score,
              flagPlanted,
              ballsScored,
              r1Count,
              r2Count,
              r3Count,
              fireCount,
              trayCount,
              beltStoppedByFullTray,
              readingGateClosed: targetReadingGate > 0.5,
              diverterDir,
            });
          }
        }

        curShoulderDeg += (targetShoulderDeg - curShoulderDeg) * damp;
        curForearmWorldDeg += (targetForearmWorldDeg - curForearmWorldDeg) * damp;
        curGripperOpen += (targetGripperOpen - curGripperOpen) * damp;
        curReadingGate += (targetReadingGate - curReadingGate) * damp;
        curDiverterRad += (targetDiverterRad - curDiverterRad) * damp;

        assembly.rollerSpinGroup.rotation.x += rollerSpeed * dt;
        assembly.leftWheelSpin.rotation.x -= wheelSpeed * dt;
        assembly.rightWheelSpin.rotation.x -= wheelSpeed * dt;

        beltOffset = (beltOffset + beltSpeed * dt) % 1;
        for (const cleat of assembly.beltCleats) {
          const p = (cleat.phase + beltOffset) % 1;
          sampleBeltPositionLocal(p, tmpPos);
          cleat.mesh.position.set(tmpPos.x, tmpPos.y + 4, tmpPos.z);
        }

        assembly.readingGatePivot.rotation.y = curReadingGate * (Math.PI / 2);
        assembly.diverterPivot.rotation.y = curDiverterRad;
        const ledMat = tcsActive ? mats.ledActive : mats.ledWhite;
        for (const led of assembly.tcsLedMeshes) {
          if (led.material !== ledMat) led.material = ledMat;
        }

        // Gripper fingers: closes to Ø10 mm (x=±6) up to 46 mm open (x=±24)
        assembly.gripperLeftFinger.position.x = -(6 + curGripperOpen * 18);
        assembly.gripperRightFinger.position.x = 6 + curGripperOpen * 18;

        assembly.parts.forEach((node) => {
          tmpVec.copy(node.basePos).addScaledVector(node.explodeVec, curExplode);
          node.group.position.copy(tmpVec);
          node.group.rotation.set(0, 0, 0);
        });

        // 2-DOF forward kinematics for E01, E02, E03
        const rad1 = THREE.MathUtils.degToRad(curShoulderDeg);
        const rad2 = THREE.MathUtils.degToRad(curForearmWorldDeg);
        const elbowPos = new THREE.Vector3(
          SHOULDER_THREE.x,
          SHOULDER_THREE.y + ARM_L1_MM * Math.sin(rad1),
          SHOULDER_THREE.z - ARM_L1_MM * Math.cos(rad1)
        );
        const wristPos = new THREE.Vector3(
          elbowPos.x,
          elbowPos.y + ARM_L2_MM * Math.sin(rad2),
          elbowPos.z - ARM_L2_MM * Math.cos(rad2)
        );

        const blend = THREE.MathUtils.clamp(curExplode * 2.2, 0, 1);

        assembly.armUpperNode.group.position.lerpVectors(
          SHOULDER_THREE,
          tmpVec
            .copy(assembly.armUpperNode.basePos)
            .addScaledVector(assembly.armUpperNode.explodeVec, curExplode),
          blend
        );
        assembly.armUpperNode.group.rotation.x = rad1 * (1 - blend);

        assembly.armForearmNode.group.position.lerpVectors(
          elbowPos,
          tmpVec
            .copy(assembly.armForearmNode.basePos)
            .addScaledVector(assembly.armForearmNode.explodeVec, curExplode),
          blend
        );
        assembly.armForearmNode.group.rotation.x = rad2 * (1 - blend);

        assembly.armGripperNode.group.position.lerpVectors(
          wristPos,
          tmpVec
            .copy(assembly.armGripperNode.basePos)
            .addScaledVector(assembly.armGripperNode.explodeVec, curExplode),
          blend
        );
        assembly.armGripperNode.group.rotation.x = rad2 * (1 - blend);

        // Competition flag positioning (holster vs carried at 484.5 mm vs planted in Ø45 peak hole at -344.5)
        if (curExplode < 0.05) {
          if (flagState === 'carried') {
            const flagHoldY = wristPos.y + 30 * Math.sin(rad2);
            const flagHoldZ = wristPos.z - 30 * Math.cos(rad2);
            assembly.flagNode.group.position.set(0, flagHoldY, flagHoldZ);
            assembly.flagNode.group.rotation.set(0, 0, 0);
          } else if (flagState === 'planted') {
            // Base sits 30 mm inside hole (Z=130..160), pole center at y = 258
            assembly.flagNode.group.position.set(0, 258, PEAK_HOLE_Z_THREE);
            assembly.flagNode.group.rotation.set(0, 0, 0);
          }
        }

        const selKey = `${s.selectedPartId ?? ''}|${(s.highlightedPartIds ?? []).join(',')}|${Math.round(curExplode * 50)}|${Math.round(curShoulderDeg)}`;
        if (selKey !== lastSelectionKey) {
          lastSelectionKey = selKey;
          rebuildHighlightBoxes(s.selectedPartId, s.highlightedPartIds);
        }

        controls.update();
        renderer.render(scene, camera);

        if (isSoftwareGl) {
          timerId = window.setTimeout(() => {
            rafId = requestAnimationFrame(renderFrame);
          }, 34);
        } else {
          rafId = requestAnimationFrame(renderFrame);
        }
      };

      rafId = requestAnimationFrame(renderFrame);

      return () => {
        disposed = true;
        cancelAnimationFrame(rafId);
        if (timerId !== null) clearTimeout(timerId);
        if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
          mediaRecorderRef.current.stop();
        }
        resizeObserver.disconnect();
        renderer.domElement.removeEventListener('pointerdown', onPointerDown);
        renderer.domElement.removeEventListener('pointerup', onPointerUp);
        renderer.domElement.removeEventListener('pointermove', onPointerMove);
        controls.dispose();
        assembly.dispose();
        mats.dispose();
        floorGeo.dispose();
        floorMat.dispose();
        shadowPlaneGeo.dispose();
        highlightMat.dispose();
        stepHighlightMat.dispose();
        while (highlightGroup.children.length > 0) {
          const c = highlightGroup.children[0] as THREE.LineSegments;
          c.geometry.dispose();
          highlightGroup.remove(c);
        }
        envRT.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
        assemblyRef.current = null;
        rendererRef.current = null;
      };
    }, []);

    return (
      <div
        ref={containerRef}
        className="fixed inset-0 h-full w-full select-none overflow-hidden bg-[#eef1f5]"
        aria-label="Khung nhìn mô hình 3D Bot 1 Mẫu A Vòng 2"
      />
    );
  }
);
