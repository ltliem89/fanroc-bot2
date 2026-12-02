import * as THREE from "three";
import type { ProceduralTextures } from "./textures";

export interface CadMaterialLibrary {
  formexDark: THREE.MeshStandardMaterial;
  formexWhite: THREE.MeshStandardMaterial;
  micaClear: THREE.MeshPhysicalMaterial;
  augerTubeClear: THREE.MeshPhysicalMaterial;
  petgSlate: THREE.MeshStandardMaterial;
  petgDark: THREE.MeshStandardMaterial;
  petgOrange: THREE.MeshStandardMaterial;
  petgCyan: THREE.MeshStandardMaterial;
  ttYellowAbs: THREE.MeshStandardMaterial;
  ttWhiteShaft: THREE.MeshStandardMaterial;
  motorSteel: THREE.MeshPhysicalMaterial;
  wormGearBrass: THREE.MeshPhysicalMaterial;
  wormShaftSteel: THREE.MeshPhysicalMaterial;
  brassStandoff: THREE.MeshPhysicalMaterial;
  steelFastener: THREE.MeshPhysicalMaterial;
  rubberTire: THREE.MeshStandardMaterial;
  wheelRimYellow: THREE.MeshStandardMaterial;
  gt2BeltBlack: THREE.MeshStandardMaterial;
  dyneemaCable: THREE.MeshStandardMaterial;
  batteryCellBlue: THREE.MeshStandardMaterial;
  pcbShield: THREE.MeshStandardMaterial;
  pcbCore: THREE.MeshStandardMaterial;
  tcsSensorBlue: THREE.MeshStandardMaterial;
  connectorWhite: THREE.MeshStandardMaterial;
  servoMg996Black: THREE.MeshStandardMaterial;
  servoSg90Blue: THREE.MeshStandardMaterial;
  ballOrange: THREE.MeshStandardMaterial;
  ballBlue: THREE.MeshStandardMaterial;
  flagRed: THREE.MeshStandardMaterial;
  arenaMountain: THREE.MeshStandardMaterial;
  arenaFireZone: THREE.MeshStandardMaterial;
  arenaLadderSteel: THREE.MeshStandardMaterial;
  setXRayMode: (enabled: boolean) => void;
  dispose: () => void;
}

export function createCadMaterials(
  textures: ProceduralTextures,
  isSoftwareGl: boolean
): CadMaterialLibrary {
  const formexDark = new THREE.MeshStandardMaterial({
    color: 0x222c3a,
    roughness: 0.78,
    metalness: 0.04,
  });

  const formexWhite = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.72,
    metalness: 0.02,
  });

  const micaClear = new THREE.MeshPhysicalMaterial({
    color: 0xcbe2f6,
    roughness: 0.12,
    metalness: 0.0,
    transmission: isSoftwareGl ? 0 : 0.62,
    thickness: 5.0,
    ior: 1.49,
    transparent: true,
    opacity: isSoftwareGl ? 0.52 : 0.78,
    clearcoat: 0.9,
    clearcoatRoughness: 0.1,
    depthWrite: true,
  });

  const augerTubeClear = new THREE.MeshPhysicalMaterial({
    color: 0xdbeafe,
    roughness: 0.08,
    metalness: 0.0,
    transparent: true,
    opacity: 0.34,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  const petgSlate = new THREE.MeshStandardMaterial({
    color: 0x475569,
    roughness: 0.56,
    metalness: 0.08,
  });

  const petgDark = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.64,
    metalness: 0.06,
  });

  const petgOrange = new THREE.MeshStandardMaterial({
    color: 0xea580c,
    roughness: 0.46,
    metalness: 0.06,
  });

  const petgCyan = new THREE.MeshStandardMaterial({
    color: 0x0284c7,
    roughness: 0.44,
    metalness: 0.12,
  });

  const ttYellowAbs = new THREE.MeshStandardMaterial({
    color: 0xeab308,
    roughness: 0.36,
    metalness: 0.02,
  });

  const ttWhiteShaft = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.38,
    metalness: 0.0,
  });

  const motorSteel = new THREE.MeshPhysicalMaterial({
    color: 0xcbd5e1,
    roughness: 0.26,
    metalness: 0.9,
    roughnessMap: textures.brushedMetalRoughness,
    bumpMap: textures.brushedMetalRoughness,
    bumpScale: 0.25,
  });

  const wormGearBrass = new THREE.MeshPhysicalMaterial({
    color: 0xd99b26,
    roughness: 0.28,
    metalness: 0.85,
  });

  const wormShaftSteel = new THREE.MeshPhysicalMaterial({
    color: 0xe2e8f0,
    map: textures.wormThreadMap,
    bumpMap: textures.wormThreadMap,
    bumpScale: 0.6,
    roughness: 0.25,
    metalness: 0.88,
  });

  const brassStandoff = new THREE.MeshPhysicalMaterial({
    color: 0xd4a23a,
    roughness: 0.22,
    metalness: 0.92,
  });

  const steelFastener = new THREE.MeshPhysicalMaterial({
    color: 0xdbe4ee,
    roughness: 0.2,
    metalness: 0.94,
  });

  const rubberTire = new THREE.MeshStandardMaterial({
    color: 0x1c2026,
    roughness: 0.88,
    metalness: 0.02,
    bumpMap: textures.tireTreadBump,
    bumpScale: 0.8,
  });

  const wheelRimYellow = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    roughness: 0.32,
    metalness: 0.04,
  });

  const gt2BeltBlack = new THREE.MeshStandardMaterial({
    color: 0x18181b,
    roughness: 0.82,
    metalness: 0.04,
  });

  const dyneemaCable = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    roughness: 0.45,
    metalness: 0.1,
  });

  const batteryCellBlue = new THREE.MeshStandardMaterial({
    color: 0x2563eb,
    roughness: 0.28,
    metalness: 0.12,
  });

  const pcbShield = new THREE.MeshStandardMaterial({
    map: textures.pcbShieldMap,
    roughness: 0.42,
    metalness: 0.14,
  });

  const pcbCore = new THREE.MeshStandardMaterial({
    map: textures.pcbCoreMap,
    roughness: 0.42,
    metalness: 0.14,
  });

  const tcsSensorBlue = new THREE.MeshStandardMaterial({
    color: 0x1d4ed8,
    roughness: 0.35,
    metalness: 0.2,
  });

  const connectorWhite = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.44,
    metalness: 0.0,
  });

  const servoMg996Black = new THREE.MeshStandardMaterial({
    color: 0x1e242c,
    roughness: 0.48,
    metalness: 0.08,
  });

  const servoSg90Blue = new THREE.MeshStandardMaterial({
    color: 0x2563eb,
    roughness: 0.32,
    metalness: 0.05,
    transparent: true,
    opacity: 0.9,
  });

  const ballOrange = new THREE.MeshStandardMaterial({
    color: 0xf97316,
    roughness: 0.28,
    metalness: 0.02,
  });

  const ballBlue = new THREE.MeshStandardMaterial({
    color: 0x0ea5e9,
    roughness: 0.28,
    metalness: 0.02,
  });

  const flagRed = new THREE.MeshStandardMaterial({
    color: 0xdc2626,
    roughness: 0.55,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });

  const arenaMountain = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    roughness: 0.72,
    metalness: 0.06,
  });

  const arenaFireZone = new THREE.MeshStandardMaterial({
    color: 0xfef2f2,
    roughness: 0.8,
    metalness: 0.0,
  });

  const arenaLadderSteel = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    roughness: 0.32,
    metalness: 0.75,
  });

  const allMaterials: THREE.Material[] = [
    formexDark,
    formexWhite,
    micaClear,
    augerTubeClear,
    petgSlate,
    petgDark,
    petgOrange,
    petgCyan,
    ttYellowAbs,
    ttWhiteShaft,
    motorSteel,
    wormGearBrass,
    wormShaftSteel,
    brassStandoff,
    steelFastener,
    rubberTire,
    wheelRimYellow,
    gt2BeltBlack,
    dyneemaCable,
    batteryCellBlue,
    pcbShield,
    pcbCore,
    tcsSensorBlue,
    connectorWhite,
    servoMg996Black,
    servoSg90Blue,
    ballOrange,
    ballBlue,
    flagRed,
    arenaMountain,
    arenaFireZone,
    arenaLadderSteel,
  ];

  const setXRayMode = (enabled: boolean) => {
    formexDark.transparent = enabled;
    formexDark.opacity = enabled ? 0.3 : 1.0;
    formexDark.depthWrite = !enabled;
    formexDark.needsUpdate = true;

    micaClear.opacity = enabled ? 0.2 : isSoftwareGl ? 0.52 : 0.78;
    micaClear.depthWrite = !enabled;
    micaClear.needsUpdate = true;

    petgSlate.transparent = enabled;
    petgSlate.opacity = enabled ? 0.42 : 1.0;
    petgSlate.needsUpdate = true;
  };

  return {
    formexDark,
    formexWhite,
    micaClear,
    augerTubeClear,
    petgSlate,
    petgDark,
    petgOrange,
    petgCyan,
    ttYellowAbs,
    ttWhiteShaft,
    motorSteel,
    wormGearBrass,
    wormShaftSteel,
    brassStandoff,
    steelFastener,
    rubberTire,
    wheelRimYellow,
    gt2BeltBlack,
    dyneemaCable,
    batteryCellBlue,
    pcbShield,
    pcbCore,
    tcsSensorBlue,
    connectorWhite,
    servoMg996Black,
    servoSg90Blue,
    ballOrange,
    ballBlue,
    flagRed,
    arenaMountain,
    arenaFireZone,
    arenaLadderSteel,
    setXRayMode,
    dispose: () => {
      allMaterials.forEach((m) => m.dispose());
    },
  };
}
