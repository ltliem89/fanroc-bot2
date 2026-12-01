import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  MM_SCALE,
  PARTS_BY_ID,
  type RobotPose,
} from '../data/robotSpec';
import { createRobotMaterials } from '../three/materials';
import { buildRobotAssembly } from '../three/buildRobot';

export interface RobotViewportProps {
  explodeTarget: number; // 0..1
  pose: RobotPose;
  showDimensions: boolean;
  showGrid: boolean;
  micaWireframe: boolean;
  autoRotate: boolean;
  selectedPartId: string | null;
  assemblyStepLimit: number | null; // null = show all 12 steps; 1..12 = progressive assembly
  barrelAngleDeg: number; // -5..45
  flagExtended: boolean;
  onSelectPart: (partId: string | null) => void;
  resetCameraTrigger: number;
}

interface HoverTooltipState {
  partId: string;
  x: number;
  y: number;
}

const S = MM_SCALE;
const _tmpVec = new THREE.Vector3();
const _highlightColor = new THREE.Color(0x0ea5e9);
const _hoverColor = new THREE.Color(0x38bdf8);

function detectSoftwareWebGL(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function RobotViewport(props: RobotViewportProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [tooltip, setTooltip] = useState<HoverTooltipState | null>(null);
  const [webglError, setWebglError] = useState<string | null>(null);

  // Store latest props in a ref so the Three.js mount effect never tears down WebGL
  const propsRef = useRef(props);
  propsRef.current = props;

  const cameraResetRef = useRef(props.resetCameraTrigger);
  const requestRenderFnRef = useRef<(() => void) | null>(null);

  // Notify on-demand renderer whenever props change
  useEffect(() => {
    requestRenderFnRef.current?.();
  }, [
    props.explodeTarget,
    props.pose,
    props.showDimensions,
    props.showGrid,
    props.micaWireframe,
    props.autoRotate,
    props.selectedPartId,
    props.assemblyStepLimit,
    props.barrelAngleDeg,
    props.flagExtended,
    props.resetCameraTrigger,
  ]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError('Trình duyệt không hỗ trợ WebGL để hiển thị mô hình 3D.');
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError('Ngữ cảnh đồ họa WebGL tạm gián đoạn. Đang khôi phục...');
    };
    const onContextRestored = () => {
      setWebglError(null);
      requestRender();
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    // Scene & horizon-matched FogExp2
    const scene = new THREE.Scene();
    const bgColor = new THREE.Color(0xeef1f5);
    scene.background = bgColor;
    scene.fog = new THREE.FogExp2(0xeef1f5, 0.036);

    // Procedural Studio Environment Map (RoomEnvironment)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.78;
    pmremGenerator.dispose();

    // Camera (3/4 front-left studio CAD angle showing intake roller, wheels, launcher & flag cleanly)
    const camera = new THREE.PerspectiveCamera(
      38,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      80
    );
    const defaultCamPos = new THREE.Vector3(-4.4, 3.35, -4.65);
    const defaultTarget = new THREE.Vector3(0, 1.45, 0.12);
    camera.position.copy(defaultCamPos);

    // OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(defaultTarget);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.065;
    controls.minDistance = 2.0;
    controls.maxDistance = 22.0;
    controls.maxPolarAngle = Math.PI * 0.495;
    controls.autoRotateSpeed = 1.4;
    controls.update();

    // Balanced 3-point Studio Lighting Rig (warm key + cool hemisphere fill + crisp rim)
    const hemiLight = new THREE.HemisphereLight(0xf0f6ff, 0xcbd5e1, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff6e8, 2.0);
    keyLight.position.set(5.5, 9.5, -5.2);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 26;
    const d = 4.6;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xdbeafe, 0.95);
    rimLight.position.set(-6.0, 5.0, 6.2);
    scene.add(rimLight);

    // Studio floor plane (receives soft shadows)
    const floorGeo = new THREE.PlaneGeometry(40, 40);
    floorGeo.rotateX(-Math.PI / 2);
    const floorMat = new THREE.ShadowMaterial({ opacity: 0.16 });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.receiveShadow = true;
    floorMesh.position.y = 0;
    scene.add(floorMesh);

    // Metric studio floor grid (100mm = 1 unit subdivisions, 20mm minor ticks)
    const gridHelper = new THREE.GridHelper(16, 32, 0x94a3b8, 0xcbd5e1);
    gridHelper.position.y = 0.003;
    const gridMat = gridHelper.material as THREE.Material;
    gridMat.transparent = true;
    gridMat.opacity = 0.55;
    gridMat.polygonOffset = true;
    gridMat.polygonOffsetFactor = -1;
    gridMat.polygonOffsetUnits = -1;
    scene.add(gridHelper);

    // Build Materials & Robot Assembly
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const mats = createRobotMaterials(maxAniso, isSoftwareGl);
    const robot = buildRobotAssembly(mats);
    scene.add(robot.root);

    // Soft radial contact shadow directly beneath chassis
    const contactGeo = new THREE.PlaneGeometry(4.2, 4.6);
    contactGeo.rotateX(-Math.PI / 2);
    const contactShadow = new THREE.Mesh(contactGeo, mats.contactShadow);
    contactShadow.position.set(0, 0.001, 0.05);
    scene.add(contactShadow);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Per-mesh isolated highlight management (clones material only while hovered/selected)
    const originalMaterials = new Map<THREE.Mesh, THREE.Material | THREE.Material[]>();
    const activeCloneMaterials = new Map<THREE.Mesh, THREE.Material | THREE.Material[]>();
    let hoveredPartId: string | null = null;
    let appliedSelectedId: string | null = null;
    let appliedHoveredId: string | null = null;
    let appliedMicaWire = false;

    function restoreMeshMaterial(mesh: THREE.Mesh) {
      const orig = originalMaterials.get(mesh);
      if (orig) {
        mesh.material = orig;
      }
      const cloned = activeCloneMaterials.get(mesh);
      if (cloned) {
        if (Array.isArray(cloned)) cloned.forEach((m) => m.dispose());
        else cloned.dispose();
        activeCloneMaterials.delete(mesh);
      }
    }

    function tintMaterial(
      mat: THREE.Material | THREE.Material[],
      emissiveHex: THREE.Color,
      intensity: number
    ): THREE.Material | THREE.Material[] {
      const applyOne = (m: THREE.Material) => {
        const c = m.clone();
        if ('emissive' in c && (c as THREE.MeshStandardMaterial).emissive) {
          const std = c as THREE.MeshStandardMaterial;
          std.emissive.copy(emissiveHex);
          std.emissiveIntensity = intensity;
        }
        return c;
      };
      return Array.isArray(mat) ? mat.map(applyOne) : applyOne(mat);
    }

    function syncPartHighlights(selectedId: string | null, hoverId: string | null, micaWire: boolean) {
      if (
        selectedId === appliedSelectedId &&
        hoverId === appliedHoveredId &&
        micaWire === appliedMicaWire
      ) {
        return;
      }

      // First restore any previously highlighted meshes
      for (const mesh of activeCloneMaterials.keys()) {
        restoreMeshMaterial(mesh);
      }

      // Sync mica wireframe mode across mica meshes
      for (const mesh of robot.micaMeshes) {
        const baseMat = micaWire ? mats.micaWire : mats.mica;
        mesh.material = baseMat;
        originalMaterials.set(mesh, baseMat);
      }

      // Apply highlight for hovered & selected parts
      const applyToPart = (partId: string, color: THREE.Color, intensity: number) => {
        const node = robot.parts.get(partId);
        if (!node) return;
        for (const mesh of node.meshes) {
          if (!originalMaterials.has(mesh)) {
            originalMaterials.set(mesh, mesh.material);
          }
          const orig = originalMaterials.get(mesh)!;
          const cloned = tintMaterial(orig, color, intensity);
          mesh.material = cloned;
          activeCloneMaterials.set(mesh, cloned);
        }
      };

      if (hoverId && hoverId !== selectedId) {
        applyToPart(hoverId, _hoverColor, 0.24);
      }
      if (selectedId) {
        applyToPart(selectedId, _highlightColor, 0.36);
      }

      appliedSelectedId = selectedId;
      appliedHoveredId = hoverId;
      appliedMicaWire = micaWire;
    }

    // Kinematics state (smoothly damped every frame)
    let curExplode = propsRef.current.explodeTarget;
    let curLoadFactor = propsRef.current.pose === 'load' ? 1 : 0;
    let curFireFactor = propsRef.current.pose === 'fire' ? 1 : 0;
    let curBarrelDeg = propsRef.current.barrelAngleDeg;
    let curFlagSlide = propsRef.current.flagExtended ? 1 : 0;
    let cameraGoalPos: THREE.Vector3 | null = null;
    let cameraGoalTarget: THREE.Vector3 | null = null;

    // Raycasting setup (layer 1 only)
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    const pointerNdc = new THREE.Vector2();
    let lastRaycastMs = 0;
    let pointerDownPos = { x: 0, y: 0 };

    function getIntersectedPartId(clientX: number, clientY: number): string | null {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(robot.interactableMeshes, false);
      for (const hit of hits) {
        if (!hit.object.visible) continue;
        // Ensure parent group is visible too
        let p: THREE.Object3D | null = hit.object;
        let visible = true;
        while (p) {
          if (!p.visible) {
            visible = false;
            break;
          }
          p = p.parent;
        }
        if (visible && hit.object.userData.partId) {
          return hit.object.userData.partId as string;
        }
      }
      return null;
    }

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastRaycastMs < 36) return;
      lastRaycastMs = now;
      const hitId = getIntersectedPartId(e.clientX, e.clientY);
      if (hitId !== hoveredPartId) {
        hoveredPartId = hitId;
        renderer.domElement.style.cursor = hitId ? 'pointer' : 'grab';
        requestRender();
      }
      if (hitId) {
        setTooltip({ partId: hitId, x: e.clientX, y: e.clientY });
      } else {
        setTooltip((prev) => (prev ? null : prev));
      }
    };

    const onPointerLeave = () => {
      if (hoveredPartId !== null) {
        hoveredPartId = null;
        renderer.domElement.style.cursor = 'grab';
        setTooltip(null);
        requestRender();
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      const dx = e.clientX - pointerDownPos.x;
      const dy = e.clientY - pointerDownPos.y;
      if (dx * dx + dy * dy > 36) return; // Dragged camera, not a click
      const hitId = getIntersectedPartId(e.clientX, e.clientY);
      propsRef.current.onSelectPart(hitId);
      requestRender();
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    // Cancel camera glide when user takes manual orbit control
    const onControlStart = () => {
      cameraGoalPos = null;
      cameraGoalTarget = null;
    };
    const onControlChange = () => {
      requestRender();
    };
    controls.addEventListener('start', onControlStart);
    controls.addEventListener('change', onControlChange);

    // Render scheduling (on-demand + smooth transition settling, paced with afterDraw on software WebGL)
    let frameId = 0;
    let disposed = false;
    let renderBusy = false;
    let renderDirty = false;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function updateSceneState(dt: number): boolean {
      const p = propsRef.current;
      let needsMoreFrames = false;

      // Reset camera trigger
      if (p.resetCameraTrigger !== cameraResetRef.current) {
        cameraResetRef.current = p.resetCameraTrigger;
        cameraGoalPos = defaultCamPos.clone();
        cameraGoalTarget = defaultTarget.clone();
      }

      // Smoothly glide camera if resetting
      if (cameraGoalPos && cameraGoalTarget) {
        const alpha = 1 - Math.exp(-7 * dt);
        camera.position.lerp(cameraGoalPos, alpha);
        controls.target.lerp(cameraGoalTarget, alpha);
        if (
          camera.position.distanceTo(cameraGoalPos) < 0.015 &&
          controls.target.distanceTo(cameraGoalTarget) < 0.015
        ) {
          camera.position.copy(cameraGoalPos);
          controls.target.copy(cameraGoalTarget);
          cameraGoalPos = null;
          cameraGoalTarget = null;
        } else {
          needsMoreFrames = true;
        }
      }

      // Visibility toggles
      gridHelper.visible = p.showGrid;
      robot.dimensionsGroup.visible = p.showDimensions;
      controls.autoRotate = !isSoftwareGl && p.autoRotate;
      if (controls.autoRotate) needsMoreFrames = true;

      // Highlight & Mica wireframe sync
      syncPartHighlights(p.selectedPartId, hoveredPartId, p.micaWireframe);

      // Exponential damping of explode & mechanism poses
      const targetExplode = p.explodeTarget;
      const targetLoad = p.pose === 'load' ? 1 : 0;
      const targetFire = p.pose === 'fire' ? 1 : 0;
      const targetFlagSlide = p.flagExtended ? 1 : 0;
      const targetAngle =
        p.pose === 'load' ? 0 : p.barrelAngleDeg;

      const k = 7.5;
      curExplode = THREE.MathUtils.damp(curExplode, targetExplode, k, dt);
      curLoadFactor = THREE.MathUtils.damp(curLoadFactor, targetLoad, k, dt);
      curFireFactor = THREE.MathUtils.damp(curFireFactor, targetFire, k, dt);
      curBarrelDeg = THREE.MathUtils.damp(curBarrelDeg, targetAngle, k, dt);
      curFlagSlide = THREE.MathUtils.damp(curFlagSlide, targetFlagSlide, k, dt);

      if (
        Math.abs(curExplode - targetExplode) > 0.001 ||
        Math.abs(curLoadFactor - targetLoad) > 0.001 ||
        Math.abs(curFireFactor - targetFire) > 0.001 ||
        Math.abs(curBarrelDeg - targetAngle) > 0.05 ||
        Math.abs(curFlagSlide - targetFlagSlide) > 0.001
      ) {
        needsMoreFrames = true;
      }

      // Assembly step visibility filter
      const stepLimit = p.assemblyStepLimit;
      for (const [id, node] of robot.parts) {
        const spec = PARTS_BY_ID[id];
        const visible = stepLimit === null || spec.assemblyStep <= stepLimit;
        node.group.visible = visible;

        // Compute base + linear explode vector
        _tmpVec.copy(node.basePos).addScaledVector(node.explodeVec, curExplode);

        // Apply vertical rail drop for gun assembly during LOAD pose (when not exploded)
        const poseScale = 1 - curExplode;
        if (robot.gunCarriageOffsetParts.includes(id)) {
          // Drop by 195 mm along Y so barrel aligns smoothly toward Ø42 feed chute (Z≈75..100)
          _tmpVec.y -= 175 * S * curLoadFactor * poseScale;
          // Shift barrel slightly rearward in LOAD so breech sits directly over Ø42 hole at Y=240
          _tmpVec.z += 22 * S * curLoadFactor * poseScale;
        }

        // Apply flag telescoping extension (+200 mm along +Y -> +ThreeZ)
        if (robot.flagSlideParts.includes(id)) {
          _tmpVec.z += 200 * S * curFlagSlide * poseScale;
        }

        node.group.position.copy(_tmpVec);
      }

      // Update carriage block inside Q09 vertical rails
      robot.carriageBlock.position.y = (55 - 115 * curLoadFactor * (1 - curExplode)) * S;

      // Update barrel, piston & spring pitch rotation around +X
      const pitchRad = THREE.MathUtils.degToRad(curBarrelDeg * (1 - curExplode));
      robot.barrelNode.group.rotation.x = pitchRad;
      robot.pistonNode.group.rotation.x = pitchRad;
      robot.springNode.group.rotation.x = pitchRad;
      robot.cradleNode.group.rotation.x = pitchRad * 0.5;

      // Compress spring & retract piston visually in FIRE mode
      const compress = curFireFactor * (1 - curExplode);
      robot.springNode.group.scale.z = 1 - 0.36 * compress;
      if (compress > 0.001) {
        // Shift piston rearward along barrel axis
        robot.pistonNode.group.position.z += 26 * S * Math.cos(pitchRad) * compress;
        robot.pistonNode.group.position.y -= 26 * S * Math.sin(pitchRad) * compress;
      }

      // Open sorting flap Q10 in LOAD pose
      robot.flapPivot.rotation.x = -0.85 * curLoadFactor * (1 - curExplode);

      // Gentle roller spin in LOAD pose (only on GPU to keep software WebGL crisp & on-demand)
      if (!isSoftwareGl && curLoadFactor > 0.15 && curExplode < 0.05) {
        robot.rollerSpinGroup.rotation.x -= dt * 4.5;
        needsMoreFrames = true;
      }

      // Contact shadow gently fades as chassis explodes upward/downward
      mats.contactShadow.opacity = Math.max(0.12, 0.72 * (1 - curExplode * 0.75));

      controls.update();
      return needsMoreFrames;
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        const now = performance.now();
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;

        const keepGoing = updateSceneState(dt);
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (disposed) return;
          if (renderDirty || keepGoing) {
            requestRender();
          }
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    requestRenderFnRef.current = requestRender;
    requestRender();

    // Responsive resize observer
    const onResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    return () => {
      disposed = true;
      requestRenderFnRef.current = null;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('change', onControlChange);
      controls.dispose();

      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      for (const cloned of activeCloneMaterials.values()) {
        if (Array.isArray(cloned)) cloned.forEach((m) => m.dispose());
        else cloned.dispose();
      }
      robot.dispose();
      mats.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      contactGeo.dispose();
      gridHelper.geometry.dispose();
      gridMat.dispose();
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const hoveredSpec = tooltip ? PARTS_BY_ID[tooltip.partId] : null;

  return (
    <div className="relative w-full h-full">
      {/* Dedicated isolated WebGL canvas container */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        aria-label="Khung mô hình 3D Robot ThingBot FANROC"
      />

      {/* WebGL fallback banner */}
      {webglError && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#eef1f5] p-6 z-20">
          <div className="max-w-md rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm">
            <h2 className="text-base font-semibold text-slate-900">
              Không thể khởi tạo khung hình 3D
            </h2>
            <p className="mt-2 text-sm text-slate-600">{webglError}</p>
          </div>
        </div>
      )}

      {/* Single-line hover tooltip (strict §6 rule: "P01 · Đế gầm") */}
      {tooltip && hoveredSpec && (
        <div
          className="pointer-events-none fixed z-30 rounded-md border border-slate-300/90 bg-[#0f172a]/92 px-2.5 py-1 text-xs font-medium text-white shadow-sm whitespace-nowrap"
          style={{
            left: Math.min(tooltip.x + 14, window.innerWidth - 240),
            top: Math.max(tooltip.y - 32, 12),
          }}
        >
          <span className="font-mono text-sky-300">{hoveredSpec.code}</span>
          <span className="mx-1.5 text-slate-400">·</span>
          <span>{hoveredSpec.name}</span>
        </div>
      )}
    </div>
  );
}
