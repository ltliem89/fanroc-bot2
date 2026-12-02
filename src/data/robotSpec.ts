export type PartCategory =
  | 'laser_formex'
  | 'laser_mica'
  | 'petg_3d'
  | 'conveyor'
  | 'arm_2dof'
  | 'motor_drive'
  | 'electronics'
  | 'flag';

export type PartVerificationStatus = 'CHỐT' | 'CHƯA ĐO';

export type RobotPose = 'stowed' | 'exploded' | 'flag' | 'reach_r3';

export interface LaserHoleSpec {
  label: string;
  x: number; // local mm from front-left (0,0)
  y: number;
  diameter: number; // mm (3.2 for M3)
}

export interface LaserCutoutSpec {
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface LaserPlateDrawingSpec {
  partId: string;
  code: string;
  name: string;
  status: PartVerificationStatus;
  material: 'Formex 10 mm' | 'Mica trong 5 mm' | 'Formex 5–10 mm';
  thicknessMm: number;
  widthMm: number;
  heightMm: number;
  toleranceMm: string;
  originNote: string;
  matingNote: string;
  parametricWarning?: string;
  holes: LaserHoleSpec[];
  cutouts: LaserCutoutSpec[];
}

export interface RobotPartSpec {
  id: string;
  code: string;
  groupName: string;
  name: string;
  shapeDesc: string;
  category: PartCategory;
  status: PartVerificationStatus;
  material: string;
  thicknessMm?: number;
  dimensionsMm: string;
  parametricNote?: string;
  blockingTests: string[];
  /** Spec coordinate center (X, Y, Z) in mm. 1 unit = 1 mm */
  assembledCenter: [number, number, number];
  /** Collision-free linear explode vector (dx, dy, dz) in mm at 100% */
  explodeVector: [number, number, number];
  /** Axis-aligned local envelope [sx, sy, sz] in mm for collision audit */
  bboxSizeMm: [number, number, number];
  colorSwatch: string;
  colorLabel: string;
  assemblyStep: number;
  fasteners: string;
  notes: string;
  isLaserFlat?: boolean;
  isPetg3d?: boolean;
  stlPrintSpec?: string;
}

export interface AssemblyStepSpec {
  step: number;
  stage: string;
  title: string;
  partIds: string[];
  fasteners: string;
  tool: string;
  check: string;
  jamWarning: string;
}

export interface R01AuditRow {
  poseId: string;
  poseName: string;
  datum: string;
  widthX: number;
  lengthY: number;
  worstCaseLenY: number;
  heightZ: number;
  limitSummary: string;
  marginMm: number;
  worstMarginMm: number;
  status: 'ĐẠT' | 'CÓ ĐIỀU KIỆN';
  note: string;
}

export interface PortBudgetRow {
  port: string;
  partRef: string;
  device: string;
  modelType: string;
  task: string;
  status: string;
}

export interface ArmMassRow {
  partCode: string;
  name: string;
  estMassG: number;
  cogFromShoulderMm: number;
  torqueKgCmAtHoriz: number;
  measureNote: string;
}

export interface ElectronicsCogRow {
  partCode: string;
  name: string;
  coordMm: string;
  estMassG: number;
  status: PartVerificationStatus;
  purpose: string;
}

export interface BomItem {
  code: string;
  partRefs: string;
  name: string;
  spec: string;
  material: string;
  unit: string;
  qty: number;
  /** null = "chưa có giá" (CG-5: không tự chốt tổng tuyệt đối khi còn món chưa có giá) */
  unitPriceVnd: number | null;
  source: string;
}

export interface BenchTestRow {
  code: string;
  title: string;
  methodAndTool: string;
  passCriterion: string;
  blockedParts: string;
  cadStatus: string;
  benchStatus: string;
}

export interface DrivingRuleItem {
  id: string;
  title: string;
  rule: string;
}

export interface ChangeLogEntry {
  item: string;
  v1Value: string;
  v2Value: string;
  reason: string;
}

export interface MaterialLegendItem {
  key: string;
  label: string;
  swatch: string;
  border?: string;
}

/** EXACT 1 unit = 1 mm scale (CG-2 / P1-03 verified) */
export const MM_SCALE = 1.0;

/** Horizontal origin shift: Chassis X 0..280 (center 140), Y 0..280 (center 140), Z 0 = floor */
export const ROBOT_CENTER_X = 140;
export const ROBOT_CENTER_Y = 140;

/** Lệnh 02 tightened shoulder parameter: s = 58.0 mm inside [55.0 .. 60.8 mm] from front face */
export const SHOULDER_S_MM = 58.0;
export const SHOULDER_Z_MM = 300.0;
export const ARM_L1_MM = 160.0;
export const ARM_L2_MM = 140.0;
export const GRIPPER_FINGER_LEN_MM = 52.0; // Parametric (E03 — chờ thử K-A5)

/** CAD TiFa Arena Trench Bottoms & Ball Centers (§4.2, §2.6) */
export const TRENCH_SPECS = {
  R1: { bottomZ: 5, rimZ: 15, ballCenterZ: 25, maxDropMm: 13.8, frontDistMm: 65, score: 5 },
  R2: { bottomZ: 80, rimZ: 95, ballCenterZ: 100, maxDropMm: 20.8, frontDistMm: 120, score: 10 },
  R3: { bottomZ: 110, rimZ: 130, ballCenterZ: 130, maxDropMm: 20.8, frontDistMm: 165, score: 15 },
  PEAK: { mouthZ: 160, holeDepthMm: 30, holeDiaMm: 45, frontDistMm: 204.5, score: 20 },
  DECOR_TRAP: { bottomZ: 40, rimZ: 50, score: 0 },
} as const;

/**
 * Convert CAD coordinate (mm) -> Three.js world coordinate (mm, 1 unit = 1 mm)
 * Spec: X=0..280 (left->right from rear), Y=0..280 (0=front, 280=rear), Z=0 (floor->up)
 * Three.js: +X = right, +Y = up (Z_spec), +Z = rear (Y_spec - 140)
 */
export function specToThree(sx: number, sy: number, sz: number): [number, number, number] {
  return [(sx - ROBOT_CENTER_X) * MM_SCALE, sz * MM_SCALE, (sy - ROBOT_CENTER_Y) * MM_SCALE];
}

export function vecSpecToThree(dx: number, dy: number, dz: number): [number, number, number] {
  return [dx * MM_SCALE, dz * MM_SCALE, dy * MM_SCALE];
}

export const MATERIAL_LEGEND: MaterialLegendItem[] = [
  { key: 'formex', label: 'Formex 10 mm (cắt laser)', swatch: '#8fd1a6' },
  { key: 'mica', label: 'Mica trong 5 mm (cắt laser)', swatch: '#7dd3fc', border: '#0284c7' },
  { key: 'petg', label: 'In 3D PETG (STL)', swatch: '#ea6c1e' },
  { key: 'belt', label: 'Băng tải 35° + 15 gờ (bước 28 mm)', swatch: '#334155' },
  { key: 'tt', label: 'Động cơ TT 1:48 (M1–M4)', swatch: '#eab308' },
  { key: 'mg996r', label: 'Servo MG996R vai/khuỷu (S1–S2)', swatch: '#1e3a8a' },
  { key: 'sg90', label: 'Servo SG90 kẹp/cửa (S3–S5)', swatch: '#2563eb' },
  { key: 'pcb', label: 'Mạch ThingBot / Pin 2S 18650', swatch: '#15803d' },
];

/**
 * EXACT 23 PARTS FROM LỆNH CẢI TIẾN 02 — §1 (SINGLE SOURCE OF TRUTH)
 * 12 CHỐT: A01, A02, C01, C02, C04, C05, D01, D02, D03, E01, E02, F01
 * 11 CHƯA ĐO: A03, A04, B01, B02, C03, E03, E04, G01, G02, H01, H02
 */
export const ROBOT_PARTS: RobotPartSpec[] = [
  // === 1.1. KHUNG THÂN + TẤM ĐÁY / NẮP (NHÓM A) ===
  {
    id: 'A01',
    code: 'A01',
    groupName: '1.1 Khung thân',
    name: 'Tấm đáy khung chính (280×280)',
    shapeDesc: 'Tấm phẳng chữ nhật bo cạnh (không cạnh sắc RC01), 4 lỗ M3 góc + lỗ gá TT + hốc bánh âm & cửa hút',
    category: 'laser_formex',
    status: 'CHỐT',
    material: 'Formex 10 mm, cắt laser, bo cạnh',
    thicknessMm: 10,
    dimensionsMm: '280 × 280 × 10 (Z sàn ~40; ±0,5 mm)',
    blockingTests: ['V-3'],
    assembledCenter: [140, 140, 40],
    explodeVector: [0, 0, -165],
    bboxSizeMm: [280, 280, 10],
    colorSwatch: '#8fd1a6',
    colorLabel: 'Xanh lá Formex',
    assemblyStep: 1,
    fasteners: '16× vít M3×16 + đai ốc M3 + vòng đệm',
    notes:
      'Gốc tọa độ (0,0) tại góc trước-trái tấm. Khoét 2 hốc bánh âm và cửa thoát bóng đầu vào 120×44 mm để giữ tổng rộng ≤280 mm theo R01.',
    isLaserFlat: true,
  },
  {
    id: 'A02',
    code: 'A02',
    groupName: '1.1 Khung thân',
    name: 'Tấm nắp trên khung (khoét băng + lỗ đế vai s=58 mm)',
    shapeDesc: 'Tấm phẳng chữ nhật khoét khe băng rộng 124 mm (120 + 2 mm/bên) + 4 lỗ M3 bắt đế vai E04',
    category: 'laser_formex',
    status: 'CHỐT',
    material: 'Formex 10 mm, cắt laser, bo cạnh',
    thicknessMm: 10,
    dimensionsMm: '280 × 280 × 10 (khoét băng 124 mm; vai s = 58,0 mm ∈ [55–60,8])',
    blockingTests: ['V-29'],
    assembledCenter: [140, 140, 260],
    explodeVector: [0, 0, 155],
    bboxSizeMm: [280, 280, 10],
    colorSwatch: '#8fd1a6',
    colorLabel: 'Xanh lá Formex',
    assemblyStep: 3,
    fasteners: '12× vít M3×16 vào giằng A04 & tấm hông A03',
    notes:
      'Đặt lỗ bắt đế vai E04 tại tâm s = 58,0 mm từ mặt trước (siết chặt trong khoảng 55–60,8 mm theo G-P0-03/S-P0-03 để tay L=300 mm chạm lỗ cờ 204,5 mm).',
    isLaserFlat: true,
  },
  {
    id: 'A03',
    code: 'A03',
    groupName: '1.1 Khung thân',
    name: 'Tấm hông trái + phải (×2 đối xứng)',
    shapeDesc: '2 tấm phẳng đứng đối xứng, lỗ bắt đáy/nắp + lỗ trục băng/con lăn (dạng tham số)',
    category: 'laser_formex',
    status: 'CHƯA ĐO',
    material: 'Formex 10 mm, cắt laser',
    thicknessMm: 10,
    dimensionsMm: 'Dài 280 × Cao [THAM SỐ ~210 mm, chưa đo — phải đo thật] × 10',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT: chiều cao khung giữa sàn Z~40 và nắp Z~260 + vị trí lỗ trục băng/con lăn phụ thuộc C03/B02 sau khi đo ổ bi & puli thật. Bản vẽ để chế độ CHỜ ĐO — CHƯA CẮT.',
    blockingTests: ['V-3', 'K-A6'],
    assembledCenter: [140, 140, 150],
    explodeVector: [-210, 0, 0],
    bboxSizeMm: [204, 280, 208],
    colorSwatch: '#8fd1a6',
    colorLabel: 'Xanh lá Formex',
    assemblyStep: 2,
    fasteners: '12× vít M3×16 + đai ốc M3',
    notes:
      'Đặt lùi vào X=43 & X=237 mm để bánh dẫn động H01 nằm gọn trong chiều rộng 280 mm. Không khoan lỗ trục cố định cho tới khi đo thật B02/C03.',
    isLaserFlat: true,
  },
  {
    id: 'A04',
    code: 'A04',
    groupName: '1.1 Khung thân',
    name: 'Thanh giằng góc đứng (×4 góc)',
    shapeDesc: '4 thanh hộp đứng nối tấm đáy A01 với tấm nắp A02 chống võng khung ≤5 mm',
    category: 'petg_3d',
    status: 'CHƯA ĐO',
    material: 'In 3D PETG (STL) hoặc nhôm hộp',
    dimensionsMm: '4 × [Tiết diện tham số 16×16 × Cao ~210 mm — chưa đo thật]',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT: chiều dài bằng chiều cao A03 sau khi đo; tiết diện chốt sau khi cân tải thật toàn robot (M-m, G-P2-06) đảm bảo độ võng ≤5 mm.',
    blockingTests: ['M-m'],
    assembledCenter: [140, 140, 150],
    explodeVector: [220, 0, 0],
    bboxSizeMm: [256, 256, 208],
    colorSwatch: '#ea6c1e',
    colorLabel: 'Cam PETG',
    assemblyStep: 1,
    fasteners: '16× vít M3×20 + đai ốc M3',
    notes: 'Liên kết cứng 4 góc giữa A01 và A02, chịu mô-men phản lực từ đế vai tay 2 bậc E04.',
    isPetg3d: true,
    stlPrintSpec: 'SL: 4 thanh · PETG wall 1,6 mm, infill 40% (chờ chốt dài theo A03)',
  },

  // === 1.2. CON LĂN HÚT TRƯỚC (NHÓM B) ===
  {
    id: 'B01',
    code: 'B01',
    groupName: '1.2 Con lăn hút',
    name: 'Con lăn hút trước (Ø~60 + bọc cao su)',
    shapeDesc: 'Hình trụ tròn lõi PETG bọc cao su gai bám nhẹ + động cơ TT M3',
    category: 'petg_3d',
    status: 'CHƯA ĐO',
    material: 'Lõi PETG (STL) + bọc cao su gai + TT M3',
    dimensionsMm: 'Ø ngoài ~60 × Dài ~120 (tâm Z~45, khe sàn ~5 — Ø lõi & dày cao su chưa đo)',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT: Ø lõi PETG, độ dày lớp cao su bọc và dung sai chiều dài phụ thuộc phép thử K-A2 với 20 bóng thi đấu thật.',
    blockingTests: ['K-A2', 'V-3'],
    assembledCenter: [140, 24, 45],
    explodeVector: [0, -210, 0],
    bboxSizeMm: [120, 60, 60],
    colorSwatch: '#ea6c1e',
    colorLabel: 'Cam PETG + cao su',
    assemblyStep: 6,
    fasteners: '2× vít hãm M3×8 + 2× vít M3×30 (M3)',
    notes:
      'Khâu 1 chuỗi Mẫu A: động cơ TT M3 quay con lăn hút liên tục cuốn bóng Ø40 từ sàn qua khe ~5 mm lên chân băng nghiêng C01.',
    isPetg3d: true,
    stlPrintSpec: 'SL: 1 lõi trụ Ø48×116 mm (tham số theo độ dày cao su thật)',
  },
  {
    id: 'B02',
    code: 'B02',
    groupName: '1.2 Con lăn hút',
    name: 'Trục con lăn + 2 giá đỡ chữ L',
    shapeDesc: 'Trục thép tròn + 2 tấm gá hình chữ L bắt tại mặt trước khung',
    category: 'laser_formex',
    status: 'CHƯA ĐO',
    material: 'Trục thép Ø tham số + 2 gá Formex 10 mm cắt laser',
    thicknessMm: 10,
    dimensionsMm: 'Trục dài ~148 (Ø trục & Ø lỗ gá chưa đo — theo ổ bi/khớp M3 thật)',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT: Ø trục và Ø lỗ gá phải đo theo ổ bi/khớp nối M3 thật có sẵn trước khi cắt laser (CG-2, CG-6).',
    blockingTests: ['V-3', 'K-A2'],
    assembledCenter: [140, 24, 45],
    explodeVector: [-190, -170, -40],
    bboxSizeMm: [152, 36, 46],
    colorSwatch: '#8fd1a6',
    colorLabel: 'Formex + Trục thép',
    assemblyStep: 6,
    fasteners: '4× vít M3×16 + 2× ổ bi/bạc lót',
    notes: 'Đặt tâm trục tại Z=45 mm, Y sát mặt trước khung. Bản vẽ laser để tham số lỗ trục (CHỜ ĐO — CHƯA CẮT).',
    isLaserFlat: true,
  },

  // === 1.3. BĂNG NGHIÊNG 35° + GỜ ĐẨY ≤30 MM + PULI (NHÓM C) ===
  {
    id: 'C01',
    code: 'C01',
    groupName: '1.3 Băng nghiêng 35°',
    name: 'Băng tải nghiêng góc chốt 35° (420×120)',
    shapeDesc: 'Dây đai phẳng cao su/vải bố chạy quanh cụm puli đồng trục M4 nâng Z40→Z280',
    category: 'conveyor',
    status: 'CHỐT',
    material: 'Dây đai cao su/vải bố rộng 120 mm (dày đai chờ đo mẫu mua thật)',
    dimensionsMm: 'Dài ~420 × Rộng ~120 · Góc chốt 35° duy nhất (ΔZ = 240,9 mm)',
    parametricNote: 'Góc 35° và dài ~420 mm đã CHỐT; độ dày dây đai thực tế ghi sau khi mua mẫu.',
    blockingTests: ['K-A2'],
    assembledCenter: [140, 148, 160],
    explodeVector: [0, 0, 90],
    bboxSizeMm: [116, 224, 236],
    colorSwatch: '#334155',
    colorLabel: 'Đai cao su 35°',
    assemblyStep: 7,
    fasteners: 'Khép kín quanh puli C03, dẫn động bởi TT M4',
    notes:
      'CHỐT 35° duy nhất (xóa 35–40° vì 40° lệch khay 30 mm). Kết cấu 2 nhánh nghiêng 35° gấp khúc đồng trục M4 (245+175=420 mm) giữ trọn trong khung 280 mm; KHÔNG dừng băng khi có bóng trên băng (bóng lăn ngược trong 0,39 s).',
  },
  {
    id: 'C02',
    code: 'C02',
    groupName: '1.3 Băng nghiêng 35°',
    name: 'Bộ 15 gờ đẩy trên băng (cao 16, bước 28 mm ≤30)',
    shapeDesc: '15 thanh gờ ngang gắn đều trên mặt dây đai C01 chống bóng lăn ngược',
    category: 'petg_3d',
    status: 'CHỐT',
    material: 'PETG in 3D / cao su cứng dán–bắt vít lên đai',
    dimensionsMm: '15 gờ × (112 × 5 × 16 mm) · Bước gờ 28 mm (≤30 mm theo F-A2)',
    blockingTests: ['K-A2'],
    assembledCenter: [140, 148, 168],
    explodeVector: [0, -60, 195],
    bboxSizeMm: [112, 224, 236],
    colorSwatch: '#ea6c1e',
    colorLabel: '15 gờ PETG',
    assemblyStep: 7,
    fasteners: '30× vít M2/đinh tán đầu phẳng hoặc keo dán đai chuyên dụng',
    notes:
      'ĐÃ SIẾT LỆNH 02 (F-A2): giảm bước gờ từ 38 mm xuống 28 mm (≤30 mm) vì bóng lăn ngược đạt vận tốc vượt gờ sau 32,7 mm; tổng số gờ = 420 / 28 = 15 gờ, cao 16 mm (≥15 mm).',
    isPetg3d: true,
    stlPrintSpec: 'SL: 15 thanh gờ 112×5×16 mm · PETG wall 1,2 mm, infill 30%',
  },
  {
    id: 'C03',
    code: 'C03',
    groupName: '1.3 Băng nghiêng 35°',
    name: 'Puli chủ động + bị động + trục băng + TT M4',
    shapeDesc: 'Cụm puli trụ có gờ dẫn hướng đai + trục thép + động cơ TT M4',
    category: 'petg_3d',
    status: 'CHƯA ĐO',
    material: 'Puli PETG in 3D (STL) + trục thép + TT M4',
    dimensionsMm: '3 puli (Ø tham số ~28 mm) · Khoảng tâm đường băng 420 mm @ 35°',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT: Ø puli (quyết định tốc độ băng), chiều dài trục và Ø lỗ trục phải đo theo dây đai C01 và trục TT M4 thật (V-3, CG-2).',
    blockingTests: ['V-3', 'K-A2'],
    assembledCenter: [140, 148, 160],
    explodeVector: [185, 0, 145],
    bboxSizeMm: [160, 224, 230],
    colorSwatch: '#eab308',
    colorLabel: 'Puli PETG + TT M4',
    assemblyStep: 7,
    fasteners: '6× bạc đạn 606ZZ + 2× vít M3×30 (M4)',
    notes: 'M4 dẫn động trực tiếp puli chuyển hướng, tự dừng khi khay chờ D01 đầy 3/3 bóng bằng kỷ luật lái + cữ cơ khí.',
    isPetg3d: true,
    stlPrintSpec: 'SL: 3 puli có gờ · PETG infill 50% (chờ chốt Ø lỗ trục theo V-3)',
  },
  {
    id: 'C04',
    code: 'C04',
    groupName: '1.3 Băng nghiêng 35°',
    name: 'Thành dẫn hướng băng trái + phải (×2)',
    shapeDesc: '2 tấm phẳng đứng 2 bên băng dài 420 mm, cao trên mặt băng 45 mm (≥Ø40), khe mép ≤2 mm',
    category: 'laser_mica',
    status: 'CHỐT',
    material: 'Mica trong 5 mm cắt laser (hoặc Formex 10 mm)',
    thicknessMm: 5,
    dimensionsMm: '2 tấm × Dài ~420 (bao 2 nhánh 235×220) · Cao trên băng 45 mm (≥Ø40)',
    blockingTests: ['K-A2'],
    assembledCenter: [140, 148, 162],
    explodeVector: [-165, 0, 140],
    bboxSizeMm: [132, 235, 220],
    colorSwatch: '#7dd3fc',
    colorLabel: 'Mica trong 5 mm',
    assemblyStep: 7,
    fasteners: '12× vít M3×12 vào A01 & D01',
    notes:
      'Chọn chiều cao thành 45 mm (> Ø40 mm bóng bàn) để chống bóng bật ra hai bên mà vẫn quan sát xuyên suốt qua Mica 5 mm; khe giữa thành và mép băng = 1,5 mm (≤2 mm).',
    isLaserFlat: true,
  },
  {
    id: 'C05',
    code: 'C05',
    groupName: '1.3 Băng nghiêng 35°',
    name: 'Tấm chặn cong chân băng (Anti-Jam)',
    shapeDesc: 'Cung tròn ôm sát chân băng nghiêng C01, rộng 120 mm, khe hở ≤5 mm',
    category: 'petg_3d',
    status: 'CHỐT',
    material: 'PETG in 3D (STL) / Formex 10 mm uốn cong',
    thicknessMm: 10,
    dimensionsMm: '120 × 44 × 32 · Khe hở tới mặt băng = 4 mm (≤5 mm)',
    blockingTests: ['K-A2'],
    assembledCenter: [140, 48, 22],
    explodeVector: [0, -190, -100],
    bboxSizeMm: [120, 44, 32],
    colorSwatch: '#ea6c1e',
    colorLabel: 'Cam PETG',
    assemblyStep: 7,
    fasteners: '4× vít M3×12 vào đế A01',
    notes: 'Theo §A.6 R-A1: khe hở 4 mm (≤5 mm << Ø40) triệt tiêu bóng lọt khe hoặc kẹt tại chân băng.',
    isLaserFlat: true,
    isPetg3d: true,
    stlPrintSpec: 'SL: 1 máng cong 120×44×32 mm · PETG infill 35%',
  },

  // === 1.4. KHAY CHỜ + CỬA ĐỌC + CỬA PHÂN LUỒNG (NHÓM D) ===
  {
    id: 'D01',
    code: 'D01',
    groupName: '1.4 Khay & Cửa',
    name: 'Khay chờ chữ U + cữ cơ khí đầy 3/3 (Z=280)',
    shapeDesc: 'Máng phẳng chữ U (đáy Formex 10 + thành Mica 5), 2 làn cam/xanh chứa 2–3 bóng',
    category: 'laser_formex',
    status: 'CHỐT',
    material: 'Đáy Formex 10 mm + thành Mica trong 5 mm cắt laser',
    thicknessMm: 10,
    dimensionsMm: 'Dài 150 × Rộng lòng 44 mm/làn (Ø40 + 2 mm/bên) · Cao độ Z=280',
    blockingTests: ['K-A2'],
    assembledCenter: [140, 190, 294],
    explodeVector: [0, 175, 175],
    bboxSizeMm: [140, 150, 52],
    colorSwatch: '#8fd1a6',
    colorLabel: 'Formex + Mica chữ U',
    assemblyStep: 8,
    fasteners: '10× vít M3×14',
    notes:
      'Chứa tối đa 3 bóng Ø40 ở Z=280 mm. Tích hợp cữ chặn cơ khí cuối máng + quy tắc lái dừng băng M4 ngay khi khay đầy 3/3 (hết cổng servo, không thêm cảm biến trái luật RE05).',
    isLaserFlat: true,
  },
  {
    id: 'D02',
    code: 'D02',
    groupName: '1.4 Khay & Cửa',
    name: 'Cửa đọc S5 (90°, dừng 0,5 s) + Gá TCS3200',
    shapeDesc: 'Tấm chặn xoay 90° rộng 44 mm + chụp gá TCS3200 PETG cách bóng 15 mm + servo S5',
    category: 'petg_3d',
    status: 'CHỐT',
    material: 'Tấm chặn Formex 5–10 mm + gá TCS3200 PETG (STL) + SG90 S5',
    thicknessMm: 5,
    dimensionsMm: 'Tấm chặn 44×38 · Gá TCS3200 44×42×28 (dừng 0,5 s; servo S5 đo V-9)',
    parametricNote: 'Cơ cấu chốt đóng 90° + dừng 0,5 s; lỗ gá thân servo S5 kiểm tra lại theo V-9.',
    blockingTests: ['K-A3', 'V-9'],
    assembledCenter: [140, 120, 314],
    explodeVector: [-185, -35, 225],
    bboxSizeMm: [130, 44, 62],
    colorSwatch: '#2563eb',
    colorLabel: 'SG90 S5 + TCS3200',
    assemblyStep: 8,
    fasteners: '2× vít M2×8 (S5) + 4× vít M3×10 (TCS3200)',
    notes:
      'Khâu 3: S5 đóng 90° giữ bóng đứng yên hoàn toàn ~0,5 s dưới mắt TCS3200 có chụp che sáng rồi mới mở (K-A3: ≥19/20 đúng mỗi màu).',
    isLaserFlat: true,
    isPetg3d: true,
    stlPrintSpec: 'SL: 1 chụp gá TCS3200 44×42×28 mm · PETG đen/cam chắn sáng',
  },
  {
    id: 'D03',
    code: 'D03',
    groupName: '1.4 Khay & Cửa',
    name: 'Cửa phân luồng S4 (±45° cam / xanh)',
    shapeDesc: 'Tấm gạt xoay 2 vị trí ±45° sau cửa đọc D02 + servo S4',
    category: 'petg_3d',
    status: 'CHỐT',
    material: 'Tấm gạt Formex 10 mm / PETG (STL) + SG90 S4',
    thicknessMm: 10,
    dimensionsMm: 'Tấm gạt 10 × 56 × 38 · Xoay ±45° (lối A cam / lối B xanh)',
    parametricNote: 'Hành trình ±45° đã chốt; lỗ bắt thân servo S4 xác nhận theo V-9.',
    blockingTests: ['K-A3', 'V-9'],
    assembledCenter: [140, 165, 304],
    explodeVector: [195, 55, 225],
    bboxSizeMm: [120, 56, 40],
    colorSwatch: '#2563eb',
    colorLabel: 'SG90 S4 + Tấm gạt',
    assemblyStep: 8,
    fasteners: '1× vít servo M2×8 + chốt bản lề M3',
    notes:
      'Khâu 4: gạt bóng Xanh (+45°) sang làn trái cho tay gắp lên núi, gạt bóng Cam (-45°) sang làn phải vào Khu Chữa Cháy. Mặc định gạt Cam nếu TCS3200 không chắc chắn (R-A5).',
    isLaserFlat: true,
    isPetg3d: true,
    stlPrintSpec: 'SL: 1 tấm gạt 10×56×38 mm · PETG infill 35%',
  },

  // === 1.5. TAY 2 BẬC — VAI s=55–60,8 MM + KHUỶU + KẸP (NHÓM E) ===
  {
    id: 'E01',
    code: 'E01',
    groupName: '1.5 Tay 2 bậc',
    name: 'Đoạn tay vai (L1 = 160 mm, s = 58,0 mm)',
    shapeDesc: 'Thanh giàn phẳng nhẹ nối trục vai S1 (s=58,0 mm, Z=300) đến trục khuỷu S2',
    category: 'arm_2dof',
    status: 'CHỐT',
    material: 'Formex 10 mm / PETG giàn rỗng nhẹ (cân thật M-m)',
    thicknessMm: 10,
    dimensionsMm: 'Dài tâm–tâm 160 × 38 × 26 · Vai s = 58,0 mm ∈ [55–60,8] · S1: 0–120°',
    parametricNote: 'CHỐT L1=160 mm & s=58 mm theo CAD 204,5 mm; có điều kiện theo V-29 (nếu lỗ >237 mm phải tính lại).',
    blockingTests: ['V-29', 'M-m', 'K-A4', 'T2'],
    assembledCenter: [140, SHOULDER_S_MM, SHOULDER_Z_MM],
    explodeVector: [0, -210, 275],
    bboxSizeMm: [38, 60, 28],
    colorSwatch: '#ea6c1e',
    colorLabel: 'Tay vai 160 mm',
    assemblyStep: 10,
    fasteners: '4× vít M3×12 vào đĩa nhôm 25T MG996R S1',
    notes:
      'SIẾT LỆNH 02: lùi vai vào s = 58,0 mm (≤60,8 mm từ mặt trước) để √((58+204,5)² + 140²) = 297,5 mm ≤ 300 mm tầm với tay. Khối lượng thiết kế ~58 g (phải cân thật M-m).',
    isLaserFlat: true,
    isPetg3d: true,
    stlPrintSpec: 'SL: 1 thanh vai giàn nhẹ 160 mm · PETG wall 1,2 mm, infill 35% (~58 g)',
  },
  {
    id: 'E02',
    code: 'E02',
    groupName: '1.5 Tay 2 bậc',
    name: 'Đoạn tay khuỷu (L2 = 140 mm, tổng tầm 300)',
    shapeDesc: 'Thanh giàn nhẹ nối trục khuỷu S2 (MG996R) tới cổ kẹp E03',
    category: 'arm_2dof',
    status: 'CHỐT',
    material: 'Formex 10 mm / PETG giàn nhẹ (cân thật M-m)',
    thicknessMm: 10,
    dimensionsMm: 'Dài tâm–tâm 140 × 30 × 22 · Tổng tầm tay 300 mm · S2: 0–135°',
    parametricNote: 'CHỐT L2=140 mm theo §A.3; có điều kiện theo V-29 & cân tải M-m.',
    blockingTests: ['V-29', 'M-m', 'K-A4', 'T2'],
    assembledCenter: [140, 158, 420],
    explodeVector: [0, -260, 355],
    bboxSizeMm: [34, 140, 26],
    colorSwatch: '#ea6c1e',
    colorLabel: 'Tay khuỷu 140 mm',
    assemblyStep: 10,
    fasteners: '4× vít M3×10 vào đĩa nhôm 25T MG996R S2',
    notes:
      'Khối lượng thiết kế ~46 g (+ MG996R S2 ~55 g tại khuỷu). Quỹ đạo khuỷu đã quét 0 va chạm khung băng C04 & khay D01 ở toàn dải góc làm việc (A-H5).',
    isLaserFlat: true,
    isPetg3d: true,
    stlPrintSpec: 'SL: 1 thanh khuỷu 140 mm · PETG wall 1,2 mm, infill 35% (~46 g)',
  },
  {
    id: 'E03',
    code: 'E03',
    groupName: '1.5 Tay 2 bậc',
    name: 'Kẹp 2 ngón S3 (chọn PA-a: mở 46 mm ≥40, khép Ø10)',
    shapeDesc: '2 ngón kẹp đối xứng bo tròn lót cao su nhẹ + servo SG90 S3 (chỉ kẹp, 0 tải nâng)',
    category: 'arm_2dof',
    status: 'CHƯA ĐO',
    material: 'Ngón PETG in 3D (STL) + đệm cao su + SG90 S3',
    dimensionsMm: 'Mở 46 mm (≥40, PA-a tự khóa) · Khép Ø10 (giữ cờ) · Dài ngón [THAM SỐ 52 mm]',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT: chọn rõ Phương án (a) mở 46 mm ≥ Ø40 để tiếp xúc tại/dưới xích đạo + khép tới Ø10 (F-A4); chiều dài ngón (52 mm tham số) và biên dạng đầu ngón chốt sau thử 20 lần K-A5 & thả T7.',
    blockingTests: ['K-A5', 'T7', 'M-m', 'M-μ3'],
    assembledCenter: [140, 220, 360],
    explodeVector: [0, -320, 415],
    bboxSizeMm: [58, 64, 34],
    colorSwatch: '#ea6c1e',
    colorLabel: 'Kẹp 46 mm + SG90',
    assemblyStep: 10,
    fasteners: '4× chốt M3×14 + 2× vít M2×10 (S3)',
    notes:
      'Khối lượng thiết kế cả SG90 ~52 g. Quy trình đặt bóng chuẩn: hạ kẹp sát đáy rãnh (≤13,8 mm R1 / ≤20,8 mm R2–R3) rồi mới mở, TUYỆT ĐỐI không thả rơi từ cao.',
    isPetg3d: true,
    stlPrintSpec: 'SL: 1 thân kẹp + 2 ngón · PETG infill 35% (chờ chốt dài ngón theo K-A5)',
  },
  {
    id: 'E04',
    code: 'E04',
    groupName: '1.5 Tay 2 bậc',
    name: 'Đế vai + 2 gá servo MG996R (S1/S2)',
    shapeDesc: 'Đế phẳng Formex 10 mm gắn nắp A02 tại s=58 mm + 2 gá giữ servo MG996R vai & khuỷu',
    category: 'laser_formex',
    status: 'CHƯA ĐO',
    material: 'Đế Formex 10 mm cắt laser + 2 gá PETG (STL) + 2× MG996R',
    thicknessMm: 10,
    dimensionsMm: 'Đế vai 148 × 52 × 75 tại s=58,0 mm, Z=300 (lỗ servo S1/S2 chưa đo V-9)',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT: KHÔNG khoan lỗ gá servo theo datasheet — phải đo thân MG996R thật và lực stall thật ở 6V (V-9) trước khi chốt cắt/in (CG-2).',
    blockingTests: ['V-9', 'V-29', 'K-A4'],
    assembledCenter: [140, SHOULDER_S_MM, 286],
    explodeVector: [0, -180, 175],
    bboxSizeMm: [148, 52, 68],
    colorSwatch: '#1e3a8a',
    colorLabel: 'Đế vai + MG996R S1/S2',
    assemblyStep: 9,
    fasteners: '8× vít M3×20 (đế) + 8× vít M3×14 (S1/S2)',
    notes:
      'Tâm trục vai đặt đúng s = 58,0 mm từ mặt trước, Z = 300 mm. Chừa khoảng trống giữa 2 má đế để bóng trên băng C01 đi qua không cấn.',
    isLaserFlat: true,
    isPetg3d: true,
    stlPrintSpec: 'SL: 2 gá servo MG996R · PETG infill 50% (chờ đo thân MG996R thật V-9)',
  },

  // === 1.6. CỘT CỜ + KẸP CỜ (NHÓM F) ===
  {
    id: 'F01',
    code: 'F01',
    groupName: '1.6 Cờ thi đấu',
    name: 'Cột cờ Ø10 + Lá cờ 2:3 + Đế Ø45 (nạp sẵn)',
    shapeDesc: 'Cột tròn Ø10 cao 140 mm, lá Quốc kỳ 90×60 mm (2:3), đế tròn vừa lỗ Ø45 sâu 30 mm CAD',
    category: 'flag',
    status: 'CHỐT',
    material: 'Cột nhựa/gỗ Ø10 + vải/giấy cờ đỏ sao vàng + đế PETG Ø42',
    dimensionsMm: 'Cột Ø10 × 140 (luật 120–150) · Cờ 90×60 · Tổng nạp ~300, đầu Z=450',
    parametricNote:
      'CHỐT kích thước cờ theo Bảng 4 V4; RIÊNG điểm kẹp trên cột cờ + sâu lỗ thật (30 mm CAD vs 45 mm luật) CHƯA ĐO — chờ V-29 & T2.',
    blockingTests: ['V-29', 'T2'],
    assembledCenter: [256, 108, 315],
    explodeVector: [225, -45, 220],
    bboxSizeMm: [24, 92, 270],
    colorSwatch: '#dc2626',
    colorLabel: 'Cờ đỏ sao vàng',
    assemblyStep: 11,
    fasteners: 'Lồng rút tự do trong ống giữ hông phải (tay E03 kẹp Ø10 rút ra)',
    notes:
      'FAQ Câu 40: cờ nạp sẵn KHÔNG tính vào R01 lúc cất. Tư thế cắm cờ thực = 484,5 mm (mặt sau 280 + lỗ 204,5 mm), biên R01 = 15,5 mm (đã sửa sai số 430 mm của vòng 1).',
  },

  // === 1.7. MẠCH THINGBOT + GÁ TRƯỢT, PIN 2S (NHÓM G) ===
  {
    id: 'G01',
    code: 'G01',
    groupName: '1.7 Điện tử & Pin',
    name: 'Mạch ThingBot + Gá rãnh trượt ±15 mm',
    shapeDesc: 'Bo mạch ThingBot + đầu nhận PS2 đặt trên gá rãnh trượt điều chỉnh ±15 mm',
    category: 'electronics',
    status: 'CHƯA ĐO',
    material: 'Mạch ThingBot mua Thing Edges + gá rãnh Mica/PETG (STL)',
    dimensionsMm: 'Rãnh chỉnh ±15 mm · Tọa độ lắp (X=140, Y=215, Z=178) — mạch chưa đo V-1',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT: kích thước & vị trí lỗ mạch ThingBot thật chưa đo (V-1) → TUYỆT ĐỐI không khoan lỗ cố định, dùng rãnh trượt ±15 mm (§7.2).',
    blockingTests: ['V-1', 'M-m'],
    assembledCenter: [140, 215, 178],
    explodeVector: [0, 225, 115],
    bboxSizeMm: [110, 86, 24],
    colorSwatch: '#15803d',
    colorLabel: 'Mạch ThingBot',
    assemblyStep: 5,
    fasteners: '4× trụ đồng M3×12 + 4× vít M3×8 trượt trong rãnh',
    notes: 'Đặt phía sau ở Z=178 mm hỗ trợ cân bằng trọng tâm CoG (G-P2-06); nối đủ M1–M4, S1–S5, TCS3200, PS2.',
    isPetg3d: true,
    stlPrintSpec: 'SL: 1 khung gá rãnh trượt ±15 mm · PETG infill 30% (chờ đo V-1)',
  },
  {
    id: 'G02',
    code: 'G02',
    groupName: '1.7 Điện tử & Pin',
    name: 'Pin 2S (2×18650 ≤9V) + Khay pin PETG',
    shapeDesc: 'Khay PETG giữ chắc 2 cell 18650 nối tiếp (cấm hàn trực tiếp cực pin RE03)',
    category: 'electronics',
    status: 'CHƯA ĐO',
    material: 'Khay PETG (STL) + 2 cell 18650 chuẩn Ø18×65 + công tắc',
    dimensionsMm: 'Cell chuẩn Ø18×65 · Tọa độ khay (X=140, Y=230, Z=56) — đo cell & cân M-m',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT: Ø18×65 là số chuẩn cell (phải đo lại cell thật có mạch bảo vệ hay không) và tinh chỉnh tọa độ Y sau khi cân CoG thật (M-m, G-P2-06).',
    blockingTests: ['M-m'],
    assembledCenter: [140, 230, 56],
    explodeVector: [0, 120, -125],
    bboxSizeMm: [78, 44, 24],
    colorSwatch: '#166534',
    colorLabel: 'Pin 2S 18650',
    assemblyStep: 4,
    fasteners: '2× vít M3×10 vào tấm đáy A01 + dây rút an toàn',
    notes: 'Đặt thấp sát đáy A01 (Z=56) và lùi sau (Y=230) để hạ CoG Z thấp, đối trọng chống nhấc đuôi khi tay vươn cắm cờ/R3.',
    isPetg3d: true,
    stlPrintSpec: 'SL: 1 khay giữ pin 2S · PETG infill 35% (đo cell thật trước khi in)',
  },

  // === 1.8. BÁNH XE + ĐỘNG CƠ TT, BÁNH PHỤ (NHÓM H) ===
  {
    id: 'H01',
    code: 'H01',
    groupName: '1.8 Truyền động',
    name: '2 bộ Bánh dẫn động nhựa + Động cơ TT (M1/M2) + Gá TT',
    shapeDesc: '2 bộ trái/phải gồm bánh nhựa (cấm gai cứng RC01), TT Thing Edges và gá giữ TT',
    category: 'motor_drive',
    status: 'CHƯA ĐO',
    material: 'Bánh nhựa Ø~65 (cấm gai cứng RC01) + 2× TT M1/M2 + Gá PETG (STL)',
    dimensionsMm: '2 bộ (M1/M2) · Kích thước TT (tham khảo cũ 70×22×18), Ø bánh & Y chưa đo',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT: kích thước TT thật (V-3), vị trí bánh theo Y ảnh hưởng mép trước tì chân núi (S-P2-02) và ma sát EVA–bánh xe M-μ1 (≥0,30) đều chưa đo.',
    blockingTests: ['V-3', 'M-μ1', 'K-A6'],
    assembledCenter: [140, 208, 32.5],
    explodeVector: [0, 160, -90],
    bboxSizeMm: [272, 70, 65],
    colorSwatch: '#eab308',
    colorLabel: 'Bánh nhựa + TT M1/M2',
    assemblyStep: 4,
    fasteners: '4× vít M3×30 + 2× vít M3×10 khóa trục TT',
    notes: 'Mép ngoài 2 bánh đặt âm trong hốc đáy A01 (tổng rộng 274 mm ≤ 280 mm). Không cắt gá TT theo số 70×22×18 cũ trước khi đo V-3.',
    isPetg3d: true,
    stlPrintSpec: 'SL: 2 gá giữ TT M1/M2 · PETG infill 45% (chờ đo TT thật V-3)',
  },
  {
    id: 'H02',
    code: 'H02',
    groupName: '1.8 Truyền động',
    name: 'Bánh phụ / bi cầu giữ thăng bằng (×2)',
    shapeDesc: 'Cặp bánh phụ tròn / bi cầu bố trí 2 bên cửa hút giữ thăng bằng khi tay vươn xa',
    category: 'motor_drive',
    status: 'CHƯA ĐO',
    material: 'Nhựa / bi cầu thép mua sẵn',
    dimensionsMm: 'Ø & vị trí [THAM SỐ ~Ø30 mm, Z gầm ~40 — chưa đo thật theo tải M-m]',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT: đường kính thật và vị trí bắt ốc xác nhận sau khi đo chiều cao gầm thực tế H01 và cân tải thật M-m để xe không lật trước khi vươn 484,5 mm.',
    blockingTests: ['M-m', 'V-3'],
    assembledCenter: [140, 42, 15],
    explodeVector: [0, 40, -195],
    bboxSizeMm: [184, 34, 30],
    colorSwatch: '#1e242b',
    colorLabel: 'Bi cầu / Bánh phụ',
    assemblyStep: 4,
    fasteners: '4× vít M3×12 vào tấm đáy A01',
    notes: 'Đặt ngoài làn hút bóng (X=52 & X=228) để không cản bóng Ø40 đi vào con lăn B01.',
  },
];

export const PARTS_BY_ID: Record<string, RobotPartSpec> = Object.fromEntries(
  ROBOT_PARTS.map((p) => [p.id, p])
);

export const PART_STATUS_SUMMARY = {
  total: ROBOT_PARTS.length,
  chot: ROBOT_PARTS.filter((p) => p.status === 'CHỐT').length,
  chuaDo: ROBOT_PARTS.filter((p) => p.status === 'CHƯA ĐO').length,
};

/**
 * 12 LASER-CUT FLAT PLATE DRAWINGS (§3.1 — CG-3)
 * Origin (0,0) = front-left corner of each plate, unit = mm, tolerance ±0,5 mm.
 * Plates with status 'CHƯA ĐO' carry explicit "CHỜ ĐO THẬT — CHƯA CẮT" banners!
 */
export const LASER_PLATE_DRAWINGS: LaserPlateDrawingSpec[] = [
  {
    partId: 'A01',
    code: 'A01',
    name: 'Tấm đáy khung chính',
    status: 'CHỐT',
    material: 'Formex 10 mm',
    thicknessMm: 10,
    widthMm: 280,
    heightMm: 280,
    toleranceMm: '±0,5 mm',
    originNote: 'Gốc (0,0) góc trước-trái tấm; mặt trên hướng lên trong khung',
    matingNote: 'Bắt 4 giằng góc A04 (4 góc M3×20), 2 tấm hông A03 (M3×16), khay pin G02, bánh phụ H02, chặn cong C05.',
    cutouts: [
      { label: 'Hốc bánh trái H01', x: 0, y: 173, w: 38, h: 70 },
      { label: 'Hốc bánh phải H01', x: 242, y: 173, w: 38, h: 70 },
      { label: 'Cửa hút chân băng (120×44)', x: 80, y: 0, w: 120, h: 44 },
    ],
    holes: [
      { label: 'A04-FL', x: 14, y: 14, diameter: 3.2 },
      { label: 'A04-FR', x: 266, y: 14, diameter: 3.2 },
      { label: 'A04-RL', x: 14, y: 266, diameter: 3.2 },
      { label: 'A04-RR', x: 266, y: 266, diameter: 3.2 },
      { label: 'A03-L1', x: 43, y: 50, diameter: 3.2 },
      { label: 'A03-L2', x: 43, y: 150, diameter: 3.2 },
      { label: 'A03-L3', x: 43, y: 250, diameter: 3.2 },
      { label: 'A03-R1', x: 237, y: 50, diameter: 3.2 },
      { label: 'A03-R2', x: 237, y: 150, diameter: 3.2 },
      { label: 'A03-R3', x: 237, y: 250, diameter: 3.2 },
      { label: 'G02-1', x: 115, y: 230, diameter: 3.2 },
      { label: 'G02-2', x: 165, y: 230, diameter: 3.2 },
      { label: 'H02-L', x: 52, y: 42, diameter: 3.2 },
      { label: 'H02-R', x: 228, y: 42, diameter: 3.2 },
    ],
  },
  {
    partId: 'A02',
    code: 'A02',
    name: 'Tấm nắp trên khung (khoét băng 124 + lỗ vai s=58 mm)',
    status: 'CHỐT',
    material: 'Formex 10 mm',
    thicknessMm: 10,
    widthMm: 280,
    heightMm: 280,
    toleranceMm: '±0,5 mm',
    originNote: 'Gốc (0,0) góc trước-trái tấm; mặt trên đỡ đế vai E04 & khay D01',
    matingNote: 'Khớp lỗ 4 giằng A04 + 2 hông A03; bắt đế vai E04 tại tâm Y = 58,0 mm (trong 55–60,8 mm).',
    cutouts: [
      { label: 'Khe băng C01 (124×160, khe 2mm/bên)', x: 78, y: 84, w: 124, h: 160 },
    ],
    holes: [
      { label: 'A04-FL', x: 14, y: 14, diameter: 3.2 },
      { label: 'A04-FR', x: 266, y: 14, diameter: 3.2 },
      { label: 'A04-RL', x: 14, y: 266, diameter: 3.2 },
      { label: 'A04-RR', x: 266, y: 266, diameter: 3.2 },
      { label: 'E04-L1 (s=46)', x: 72, y: 46, diameter: 3.2 },
      { label: 'E04-L2 (s=70)', x: 72, y: 70, diameter: 3.2 },
      { label: 'E04-R1 (s=46)', x: 208, y: 46, diameter: 3.2 },
      { label: 'E04-R2 (s=70)', x: 208, y: 70, diameter: 3.2 },
      { label: 'D01-L', x: 70, y: 256, diameter: 3.2 },
      { label: 'D01-R', x: 210, y: 256, diameter: 3.2 },
    ],
  },
  {
    partId: 'A03',
    code: 'A03',
    name: 'Tấm hông khung trái + phải (×2)',
    status: 'CHƯA ĐO',
    material: 'Formex 10 mm',
    thicknessMm: 10,
    widthMm: 280,
    heightMm: 210,
    toleranceMm: '±0,5 mm',
    originNote: 'Gốc (0,0) góc trước-dưới tấm; cắt 2 tấm đối xứng',
    matingNote: 'Bắt vào A01 & A02; lỗ trục H01/B02/C03 để dạng tham số chờ đo thật.',
    parametricWarning: 'CHỜ ĐO THẬT — CHƯA CẮT: Chiều cao (tham số 210) và tọa độ lỗ trục chờ đo V-3, B02, C03.',
    cutouts: [],
    holes: [
      { label: 'Đáy-1', x: 50, y: 12, diameter: 3.2 },
      { label: 'Đáy-2', x: 150, y: 12, diameter: 3.2 },
      { label: 'Đáy-3', x: 250, y: 12, diameter: 3.2 },
      { label: 'Nắp-1', x: 50, y: 198, diameter: 3.2 },
      { label: 'Nắp-2', x: 150, y: 198, diameter: 3.2 },
      { label: 'Nắp-3', x: 250, y: 198, diameter: 3.2 },
      { label: 'Trục TT (V-3)', x: 208, y: 22, diameter: 8.0 },
    ],
  },
  {
    partId: 'B02',
    code: 'B02',
    name: 'Giá đỡ con lăn chữ L (×2 bên)',
    status: 'CHƯA ĐO',
    material: 'Formex 10 mm',
    thicknessMm: 10,
    widthMm: 50,
    heightMm: 55,
    toleranceMm: '±0,5 mm',
    originNote: 'Gốc (0,0) chân trước-dưới gá chữ L; cắt 2 chiếc',
    matingNote: 'Bắt lên mặt trước tấm đáy A01; đỡ trục con lăn B01 tâm Z=45 mm.',
    parametricWarning: 'CHỜ ĐO THẬT — CHƯA CẮT: Ø lỗ trục chờ đo ổ bi / khớp nối M3 thật (CG-2).',
    cutouts: [],
    holes: [
      { label: 'Trục B01 (chờ đo)', x: 24, y: 30, diameter: 8.0 },
      { label: 'M3-đế-1', x: 12, y: 10, diameter: 3.2 },
      { label: 'M3-đế-2', x: 38, y: 10, diameter: 3.2 },
    ],
  },
  {
    partId: 'C04',
    code: 'C04',
    name: 'Thành dẫn hướng băng nghiêng 35° (×2)',
    status: 'CHỐT',
    material: 'Mica trong 5 mm',
    thicknessMm: 5,
    widthMm: 235,
    heightMm: 220,
    toleranceMm: '±0,5 mm',
    originNote: 'Gốc (0,0) góc trước-dưới thành băng; cắt 2 tấm trái/phải',
    matingNote: 'Cao trên mặt băng 45 mm (≥Ø40), khe mép băng 1,5 mm (≤2 mm); bắt vào A01 & D01.',
    cutouts: [],
    holes: [
      { label: 'Puli chân (C03)', x: 25, y: 24, diameter: 6.2 },
      { label: 'Puli dẫn M4 (C03)', x: 205, y: 138, diameter: 8.0 },
      { label: 'Puli đỉnh (C03)', x: 75, y: 202, diameter: 6.2 },
      { label: 'M3-1', x: 35, y: 10, diameter: 3.2 },
      { label: 'M3-2', x: 195, y: 10, diameter: 3.2 },
      { label: 'M3-3', x: 140, y: 208, diameter: 3.2 },
    ],
  },
  {
    partId: 'C05',
    code: 'C05',
    name: 'Tấm chặn cong chân băng (bản trải cắt phẳng / in PETG)',
    status: 'CHỐT',
    material: 'Formex 10 mm',
    thicknessMm: 10,
    widthMm: 120,
    heightMm: 52,
    toleranceMm: '±0,5 mm',
    originNote: 'Gốc (0,0) mép trước-trái tấm; uốn cong ôm chân băng khe ≤5 mm (hoặc in STL C05)',
    matingNote: 'Bắt vào 2 mép cửa hút tấm đáy A01 bằng 4× M3×12.',
    cutouts: [],
    holes: [
      { label: 'M3-FL', x: 10, y: 10, diameter: 3.2 },
      { label: 'M3-FR', x: 110, y: 10, diameter: 3.2 },
      { label: 'M3-RL', x: 10, y: 42, diameter: 3.2 },
      { label: 'M3-RR', x: 110, y: 42, diameter: 3.2 },
    ],
  },
  {
    partId: 'D01',
    code: 'D01',
    name: 'Đáy & Thành khay chờ chữ U (Z=280, dài 150)',
    status: 'CHỐT',
    material: 'Formex 10 mm',
    thicknessMm: 10,
    widthMm: 140,
    heightMm: 150,
    toleranceMm: '±0,5 mm',
    originNote: 'Gốc (0,0) góc trước-trái khay; lòng mỗi làn 44 mm (Ø40 + 2 mm/bên)',
    matingNote: 'Đặt trên đỉnh băng C04 tại Z=280; bắt thành Mica chữ U + cửa đọc D02 + cửa phân luồng D03.',
    cutouts: [],
    holes: [
      { label: 'Trục cửa S4 (D03)', x: 70, y: 54, diameter: 4.0 },
      { label: 'M3-FL', x: 12, y: 15, diameter: 3.2 },
      { label: 'M3-FR', x: 128, y: 15, diameter: 3.2 },
      { label: 'M3-RL', x: 12, y: 135, diameter: 3.2 },
      { label: 'M3-RR', x: 128, y: 135, diameter: 3.2 },
    ],
  },
  {
    partId: 'D02',
    code: 'D02',
    name: 'Tấm chặn cửa đọc S5 (xoay 90°, rộng 44)',
    status: 'CHỐT',
    material: 'Formex 5–10 mm',
    thicknessMm: 5,
    widthMm: 44,
    heightMm: 38,
    toleranceMm: '±0,5 mm',
    originNote: 'Gốc (0,0) góc bản lề dưới; gắn lên tay đòn servo S5',
    matingNote: 'Đóng ngang làn bóng dừng 0,5 s dưới chụp TCS3200 PETG (D02.stl), mở 90° cho bóng qua D03.',
    cutouts: [],
    holes: [
      { label: 'Tay đòn S5-1', x: 8, y: 19, diameter: 2.2 },
      { label: 'Tay đòn S5-2', x: 18, y: 19, diameter: 2.2 },
    ],
  },
  {
    partId: 'D03',
    code: 'D03',
    name: 'Tấm gạt cửa phân luồng S4 (±45°)',
    status: 'CHỐT',
    material: 'Formex 10 mm',
    thicknessMm: 10,
    widthMm: 56,
    heightMm: 38,
    toleranceMm: '±0,5 mm',
    originNote: 'Gốc (0,0) cạnh trục xoay bản lề S4',
    matingNote: 'Xoay +45° (xanh sang trái) / -45° (cam sang phải); bắt trục tại lỗ D01 (70, 54).',
    cutouts: [],
    holes: [
      { label: 'Trục xoay S4', x: 6, y: 19, diameter: 3.2 },
      { label: 'Khóa tay đòn', x: 18, y: 19, diameter: 2.2 },
    ],
  },
  {
    partId: 'E01',
    code: 'E01',
    name: 'Đoạn tay vai (L1 = 160 mm, khoét giảm khối lượng)',
    status: 'CHỐT',
    material: 'Formex 10 mm',
    thicknessMm: 10,
    widthMm: 186,
    heightMm: 36,
    toleranceMm: '±0,5 mm',
    originNote: 'Gốc (0,0) mép ngoài đầu vai; tâm trục vai tại (13, 18), tâm trục khuỷu tại (173, 18) -> L1 = 160,0 mm',
    matingNote: 'Bắt vào đĩa nhôm 25T servo vai S1 (s=58 mm) và giữ gá servo khuỷu S2 (E04).',
    cutouts: [
      { label: 'Khoét nhẹ 1', x: 36, y: 9, w: 46, h: 18 },
      { label: 'Khoét nhẹ 2', x: 98, y: 9, w: 46, h: 18 },
    ],
    holes: [
      { label: 'Tâm vai S1', x: 13, y: 18, diameter: 6.2 },
      { label: 'Đĩa S1-A', x: 13, y: 27, diameter: 3.2 },
      { label: 'Đĩa S1-B', x: 13, y: 9, diameter: 3.2 },
      { label: 'Tâm khuỷu S2', x: 173, y: 18, diameter: 6.2 },
    ],
  },
  {
    partId: 'E02',
    code: 'E02',
    name: 'Đoạn tay khuỷu (L2 = 140 mm, khoét giảm khối lượng)',
    status: 'CHỐT',
    material: 'Formex 10 mm',
    thicknessMm: 10,
    widthMm: 164,
    heightMm: 30,
    toleranceMm: '±0,5 mm',
    originNote: 'Gốc (0,0) mép đầu khuỷu; tâm trục khuỷu (12, 15) -> tâm cổ kẹp (152, 15) -> L2 = 140,0 mm',
    matingNote: 'Bắt vào đĩa nhôm 25T servo khuỷu S2 và thân kẹp 2 ngón E03.',
    cutouts: [
      { label: 'Khoét nhẹ 1', x: 34, y: 7, w: 40, h: 16 },
      { label: 'Khoét nhẹ 2', x: 88, y: 7, w: 40, h: 16 },
    ],
    holes: [
      { label: 'Tâm khuỷu S2', x: 12, y: 15, diameter: 6.2 },
      { label: 'Đĩa S2-A', x: 12, y: 23, diameter: 3.2 },
      { label: 'Đĩa S2-B', x: 12, y: 7, diameter: 3.2 },
      { label: 'Cổ kẹp E03-1', x: 152, y: 21, diameter: 3.2 },
      { label: 'Cổ kẹp E03-2', x: 152, y: 9, diameter: 3.2 },
    ],
  },
  {
    partId: 'E04',
    code: 'E04',
    name: 'Đế vai tay 2 bậc (×2 má tại s = 58,0 mm)',
    status: 'CHƯA ĐO',
    material: 'Formex 10 mm',
    thicknessMm: 10,
    widthMm: 52,
    heightMm: 75,
    toleranceMm: '±0,5 mm',
    originNote: 'Gốc (0,0) chân trước-dưới má đế; tâm trục vai tại (26, 40) -> Z = 300 mm trên nắp A02',
    matingNote: 'Bắt lên 4 lỗ E04 trên nắp A02 tại s=58,0 mm; lắp gá servo MG996R S1.',
    parametricWarning: 'CHỜ ĐO THẬT — CHƯA CẮT: Hốc thân & lỗ vít MG996R phải đo servo thật V-9 trước khi cắt.',
    cutouts: [{ label: 'Hốc MG996R (chờ đo V-9)', x: 6, y: 28, w: 40, h: 20 }],
    holes: [
      { label: 'Trục vai S1', x: 26, y: 40, diameter: 6.2 },
      { label: 'Chân đế-1', x: 14, y: 10, diameter: 3.2 },
      { label: 'Chân đế-2', x: 38, y: 10, diameter: 3.2 },
    ],
  },
];

/**
 * R01 BOUNDING BOX VERIFICATION TABLE (§2.2, §2.3, §2.6, §3.5 — CG-8)
 * Measured from worst-case datum + fabrication tolerance (±0,5 laser, ±1,0 assembly).
 * R07 ±25 mm field tolerance risk is explicitly disclosed!
 */
export const R01_AUDIT_ROWS: R01AuditRow[] = [
  {
    poseId: 'stowed',
    poseName: 'Thu gọn (Xuất phát)',
    datum: 'Mép ngoài thân/bánh đến đầu tay gập (cờ nạp sẵn không tính — FAQ 40)',
    widthX: 280,
    lengthY: 290.0,
    worstCaseLenY: 291.5,
    heightZ: 450,
    limitSummary: '≤300×300×850 (Lệnh 02: ≤295)',
    marginMm: 5.0,
    worstMarginMm: 3.5,
    status: 'ĐẠT',
    note: 'Giữ đúng ≤295 mm (không để 300 mm biên 0). Bánh âm trong khung 280 mm; đầu cờ dọc thân Z=450 mm.',
  },
  {
    poseId: 'flag',
    poseName: 'Tay vươn cắm cờ (s = 58,0 mm)',
    datum: 'Mặt sau robot (280) → tâm lỗ cờ CAD TiFa (204,5 mm từ mép chân núi)',
    widthX: 280,
    lengthY: 484.5,
    worstCaseLenY: 486.0,
    heightZ: 455,
    limitSummary: '≤500 một chiều × 300 × 850',
    marginMm: 15.5,
    worstMarginMm: 14.0,
    status: 'CÓ ĐIỀU KIỆN',
    note: 'ĐÃ SỬA LỆNH 02 (430 mm cũ là SAI). CẢNH BÁO R07 ±25 mm: biên 15,5 mm < 25 mm — nếu lỗ sân lệch +25 mm thì tổng dài 509,5 mm (vượt 9,5 mm)! Bắt buộc đo V-29 & căn mặt trước vuông góc chân núi.',
  },
  {
    poseId: 'reach_r3',
    poseName: 'Tay vươn đặt bóng R3 (tọa độ đầy đủ)',
    datum: 'Mặt sau (280) + Y_tâm_bóng R3 (165 từ mặt trước) + đầu ngón kẹp E03 (+25)',
    widthX: 280,
    lengthY: 470.0,
    worstCaseLenY: 471.5,
    heightZ: 495,
    limitSummary: '≤500 một chiều × 300 × 850',
    marginMm: 30.0,
    worstMarginMm: 28.5,
    status: 'ĐẠT',
    note: 'Tọa độ R3 đầy đủ: đáy rãnh Z=110, tâm bóng Z=130 (CAD TiFa), Y=165 mm trước mặt robot; ngón kẹp E03 = 52 mm (tham số). Khoảng vai→tâm bóng = 280,4 mm ≤ 300 mm.',
  },
  {
    poseId: 'reach_r1_r2',
    poseName: 'Đặt bóng R1 / R2 & Khu Chữa Cháy',
    datum: 'Mặt sau (280) → tâm rãnh R1 (Y=65, Z_tâm=25) / R2 (Y=120, Z_tâm=100)',
    widthX: 280,
    lengthY: 425.0,
    worstCaseLenY: 426.5,
    heightZ: 465,
    limitSummary: '≤500 một chiều × 300 × 850',
    marginMm: 75.0,
    worstMarginMm: 73.5,
    status: 'ĐẠT',
    note: 'Hạ kẹp sát đáy rãnh (thả ≤13,8 mm R1 / ≤20,8 mm R2) rồi mới mở; tránh thả nhầm tầng trang trí đáy 40 mm (0đ).',
  },
  {
    poseId: 'max_height',
    poseName: 'Chiều cao cực đại mọi tư thế',
    datum: 'Mặt sàn Z=0 → đỉnh khớp khuỷu S2 khi chuyển trạng thái',
    widthX: 280,
    lengthY: 484.5,
    worstCaseLenY: 486.0,
    heightZ: 515,
    limitSummary: '≤850 (mục tiêu ≤~650 mm)',
    marginMm: 335.0,
    worstMarginMm: 333.5,
    status: 'ĐẠT',
    note: 'Biên chiều cao rất rộng (>330 mm dưới trần R01 850 mm).',
  },
];

/** Exact Port Budget Table (§3.6, RE02, RE05: 4 TT + 5 Servo, 0 spare) */
export const PORT_BUDGET_ROWS: PortBudgetRow[] = [
  { port: 'M1', partRef: 'H01', device: 'Động cơ TT chạy trái', modelType: 'TT Thing Edges (đo V-3)', task: 'Dẫn động bánh nhựa trái', status: 'Đang dùng' },
  { port: 'M2', partRef: 'H01', device: 'Động cơ TT chạy phải', modelType: 'TT Thing Edges (đo V-3)', task: 'Dẫn động bánh nhựa phải', status: 'Đang dùng' },
  { port: 'M3', partRef: 'B01', device: 'Động cơ TT con lăn hút', modelType: 'TT Thing Edges (đo V-3)', task: 'Cuốn bóng Ø40 qua khe ~5 mm lên chân băng', status: 'Đang dùng' },
  { port: 'M4', partRef: 'C03', device: 'Động cơ TT băng nghiêng 35°', modelType: 'TT Thing Edges (đo V-3)', task: 'Nâng bóng lên Z=280; dừng khi khay đầy 3/3', status: 'Đang dùng' },
  { port: 'S1', partRef: 'E04/E01', device: 'Servo vai tay 2 bậc', modelType: 'MG996R 180° (stall datasheet 9,4 kg·cm — đo V-9)', task: 'Nâng/hạ tay vai 160 mm (0–120°)', status: 'Đang dùng' },
  { port: 'S2', partRef: 'E04/E02', device: 'Servo khuỷu tay 2 bậc', modelType: 'MG996R 180° (đo V-9)', task: 'Duỗi/gập tay khuỷu 140 mm (0–135°)', status: 'Đang dùng' },
  { port: 'S3', partRef: 'E03', device: 'Servo kẹp 2 ngón', modelType: 'SG90 180° (chỉ kẹp, 0 tải nâng)', task: 'Mở 46 mm (≥40) / khép Ø10 giữ bóng & cờ', status: 'Đang dùng' },
  { port: 'S4', partRef: 'D03', device: 'Servo cửa phân luồng', modelType: 'SG90 180° (đo V-9)', task: 'Gạt ±45° tách bóng cam / xanh', status: 'Đang dùng' },
  { port: 'S5', partRef: 'D02', device: 'Servo cửa đọc màu', modelType: 'SG90 180° (đo V-9)', task: 'Đóng 90° giữ bóng đứng yên 0,5 s đọc TCS3200', status: 'Đang dùng' },
  { port: 'IO / PS2 / PWR', partRef: 'G01/G02/D02', device: 'ThingBot + PS2 + TCS3200 + Pin 2S', modelType: 'Bắt buộc V4 · 2×18650 ≤9V (RE03)', task: 'Không tự thêm cổng/cảm biến/công tắc ngoài RE05', status: 'Đủ 4 TT + 5 Servo (0 thừa)' },
];

/** Arm Mass & CoG Budget (§2.7, §3.6 — Threshold ≤ 0,25 kg for direct MG996R!) */
export const ARM_MASS_ROWS: ArmMassRow[] = [
  { partCode: 'E01', name: 'Đoạn tay vai (L1 = 160 mm, khoét nhẹ)', estMassG: 58, cogFromShoulderMm: 76, torqueKgCmAtHoriz: 0.44, measureNote: 'Cân thật bằng cân nhà bếp ±1 g (M-m)' },
  { partCode: 'E04 (S2)', name: 'Servo khuỷu MG996R + gá khuỷu + đĩa nhôm', estMassG: 62, cogFromShoulderMm: 160, torqueKgCmAtHoriz: 0.99, measureNote: 'Kiểm tra khối lượng & stall thật V-9' },
  { partCode: 'E02', name: 'Đoạn tay khuỷu (L2 = 140 mm, khoét nhẹ)', estMassG: 46, cogFromShoulderMm: 228, torqueKgCmAtHoriz: 1.05, measureNote: 'Cân thật riêng đoạn E02 (M-m)' },
  { partCode: 'E03 (S3)', name: 'Kẹp 2 ngón PETG + SG90 + đệm cao su', estMassG: 52, cogFromShoulderMm: 305, torqueKgCmAtHoriz: 1.59, measureNote: 'Cân thật sau khi in PETG (M-m)' },
  { partCode: 'Ốc + dây', name: 'Ốc M3 tay + dây servo chạy dọc tay', estMassG: 14, cogFromShoulderMm: 155, torqueKgCmAtHoriz: 0.22, measureNote: 'Cân gộp cụm tay hoàn chỉnh' },
  { partCode: 'Bóng Ø40', name: 'Bóng bàn thi đấu 40+ (tải hữu ích)', estMassG: 2.7, cogFromShoulderMm: 325, torqueKgCmAtHoriz: 0.09, measureNote: 'Luật V4: 2,7 g chuẩn' },
];

export const ARM_MASS_SUMMARY = {
  totalEstMassG: Number(ARM_MASS_ROWS.reduce((s, r) => s + r.estMassG, 0).toFixed(1)),
  limitMassG: 250,
  estWorstHorizTorqueKgCm: Number(ARM_MASS_ROWS.reduce((s, r) => s + r.torqueKgCmAtHoriz, 0).toFixed(2)),
  workingTorqueLimit40PctKgCm: 3.76, // 40% of 9.4 kg·cm datasheet (V-9 unmeasured)
  note: 'Khi duỗi ngang hoàn toàn mô-men ~4,38 kg·cm (>3,76 kg·cm 40% stall datasheet) nhưng ở tư thế đặt R3 (vai ~80°, cos hiệu dụng ~0,76) mô-men còn ~3,33 kg·cm < 3,76 kg·cm. BẮT BUỘC cân thật M-m & thử tải 5 s K-A4: nếu tay thật >250 g phải thêm giảm tốc vai (không tự đổi servo RE05).',
};

/** Pin & ThingBot CoG Coordinates (§3.6, G-P2-06) */
export const ELECTRONICS_COG_ROWS: ElectronicsCogRow[] = [
  {
    partCode: 'G01',
    name: 'Mạch ThingBot + đầu nhận PS2 + gá rãnh ±15 mm',
    coordMm: 'X = 140, Y = 215, Z = 178 mm',
    estMassG: 55,
    status: 'CHƯA ĐO',
    purpose: 'Lùi về nửa sau thân giúp giữ CoG gần tâm trục sau, tránh cản đường băng C01; rãnh chỉnh ±15 mm chờ đo V-1.',
  },
  {
    partCode: 'G02',
    name: 'Pin 2S (2×18650 ≤9V) + khay PETG',
    coordMm: 'X = 140, Y = 230, Z = 56 mm',
    estMassG: 105,
    status: 'CHƯA ĐO',
    purpose: 'Đặt thấp sát tấm đáy A01 và lùi sau làm đối trọng khi tay vươn cắm cờ 484,5 mm / R3 470 mm.',
  },
];

/**
 * REAL-PRICED BOM MAPPING ALL 23 PARTS (§3.3 — CG-5)
 * Unmeasured / contingent items explicitly carry unitPriceVnd: null ("chưa có giá")!
 */
export const BOM_ITEMS: BomItem[] = [
  {
    code: 'BOM-01',
    partRefs: 'G01, H01, B01(M3), C03(M4)',
    name: 'Bộ mạch ThingBot + Tay cầm PS2 + 4 động cơ TT + 2 bánh dẫn động nhựa',
    spec: 'Bộ điều khiển bắt buộc FANROC (chỉ mua, không chế — RC01)',
    material: 'Điện tử + nhựa ABS',
    unit: 'Bộ',
    qty: 1,
    unitPriceVnd: 2999000,
    source: 'Thing Edges (giá niêm yết công khai)',
  },
  {
    code: 'BOM-02',
    partRefs: 'E04 (S1/S2)',
    name: 'Servo MG996R 180° bánh răng kim loại + đĩa nhôm 25T',
    spec: 'Vai S1 & khuỷu S2 (stall datasheet 9,4 kg·cm @6V — đo thật V-9)',
    material: 'Kim loại / ABS',
    unit: 'Cái',
    qty: 2,
    unitPriceVnd: 85000,
    source: 'Hshop / NShop VN',
  },
  {
    code: 'BOM-03',
    partRefs: 'E03 (S3), D03 (S4), D02 (S5)',
    name: 'Servo SG90 180°',
    spec: 'Kẹp S3 (chỉ kẹp), cửa phân luồng S4, cửa đọc S5',
    material: 'Nhựa ABS',
    unit: 'Cái',
    qty: 3,
    unitPriceVnd: 28000,
    source: 'Hshop / NShop VN',
  },
  {
    code: 'BOM-04',
    partRefs: 'D02',
    name: 'Module cảm biến màu TCS3200 (GY-31)',
    spec: '4 LED trắng + bộ lọc RGB đặt trên cửa dừng S5',
    material: 'PCB quang học',
    unit: 'Module',
    qty: 1,
    unitPriceVnd: 55000,
    source: 'Hshop VN',
  },
  {
    code: 'BOM-05',
    partRefs: 'G02',
    name: '2 cell pin Li-ion 18650 (≤9V danh định) + công tắc nguồn + đầu nối',
    spec: 'Đúng 2 cell nối tiếp, cấm hàn trực tiếp cực pin (RE03)',
    material: 'Li-ion 18650',
    unit: 'Bộ',
    qty: 1,
    unitPriceVnd: 135000,
    source: 'NShop / Thế Giới IC',
  },
  {
    code: 'BOM-06',
    partRefs: 'A01, A02, A03, B02, C05, D01, D02, D03, E01, E02, E04',
    name: 'Tấm Formex PVC dày 10 mm + công cắt laser ±0,5 mm',
    spec: 'Khổ 600 × 900 mm (cắt mảnh CHỐT trước; mảnh CHƯA ĐO cắt sau khi đo §4)',
    material: 'Formex 10 mm',
    unit: 'Tấm + cắt',
    qty: 1,
    unitPriceVnd: 145000,
    source: 'Xưởng laser địa phương',
  },
  {
    code: 'BOM-07',
    partRefs: 'C04, D01 (thành U), D02 (tấm chặn 5 mm)',
    name: 'Tấm Mica trong suốt dày 5 mm + công cắt laser ±0,5 mm',
    spec: 'Khổ 400 × 600 mm',
    material: 'Mica 5 mm',
    unit: 'Tấm + cắt',
    qty: 1,
    unitPriceVnd: 130000,
    source: 'Xưởng laser địa phương',
  },
  {
    code: 'BOM-08',
    partRefs: 'A04, B01, C02, C03, C05, D02, D03, E03, E04, G01, G02, H01',
    name: 'Cuộn nhựa in 3D PETG (ước tính ~440 g cho toàn bộ STL)',
    spec: 'In wall 1,2–1,6 mm, infill 30–50% tùy chi tiết',
    material: 'PETG 1,75 mm',
    unit: 'Cuộn 0,5 kg',
    qty: 1,
    unitPriceVnd: 135000,
    source: '3DThinking / Meme3D VN',
  },
  {
    code: 'BOM-09',
    partRefs: 'C01, B01, E03',
    name: 'Dây đai cao su băng tải rộng 120 mm + tấm cao su bọc con lăn & đệm kẹp',
    spec: 'Dài 900 mm khép kín + cao su bám nhẹ (đo dày & μ thực tế M-μ3/K-A2)',
    material: 'Cao su / vải bố',
    unit: 'Bộ',
    qty: 1,
    unitPriceVnd: 95000,
    source: 'Chợ Dân Sinh / Shopee cơ khí',
  },
  {
    code: 'BOM-10',
    partRefs: 'H02',
    name: 'Bánh phụ / bi cầu giữ thăng bằng (×2)',
    spec: 'Nhựa / bi cầu Ø~30 mm (chốt Ø theo chiều cao gầm thật H01)',
    material: 'Thép / nylon',
    unit: 'Cái',
    qty: 2,
    unitPriceVnd: 18000,
    source: 'Hshop VN',
  },
  {
    code: 'BOM-11',
    partRefs: 'F01',
    name: 'Cột cờ Ø10 cao 140 mm + lá cờ Quốc kỳ 2:3 (90×60) + đế Ø45',
    spec: 'Đúng Bảng 4 luật V4',
    material: 'Nhựa/gỗ + vải',
    unit: 'Bộ',
    qty: 1,
    unitPriceVnd: 25000,
    source: 'Văn phòng phẩm / tự hoàn thiện',
  },
  {
    code: 'BOM-12',
    partRefs: 'Toàn robot (A01..H02)',
    name: 'Bộ ốc inox M3 chi tiết: M3×8 (20), M3×12 (30), M3×16 (40), M3×20 (24), M3×30 (12) + đai ốc chống trôi (100) + vòng đệm (100) + trụ đồng M3×12 (8) + M2×8 (16)',
    spec: 'Khớp chính xác số lượng theo trình tự lắp §3.4',
    material: 'Inox 304 + đồng',
    unit: 'Bộ đầy đủ',
    qty: 1,
    unitPriceVnd: 75000,
    source: 'Cửa hàng bulong inox',
  },
  {
    code: 'BOM-13',
    partRefs: 'B02, C03',
    name: 'Trục thép + ổ bi/bạc lót cho con lăn B01 và 3 puli C03',
    spec: 'Ø trục & mã ổ bi chờ đo khớp nối TT thật (V-3) và đai C01 thật',
    material: 'Thép trục + ổ bi',
    unit: 'Bộ',
    qty: 1,
    unitPriceVnd: null,
    source: 'chưa có giá — chốt mã ổ bi sau khi đo V-3',
  },
  {
    code: 'BOM-14',
    partRefs: 'E04 (dự phòng G-P0-04)',
    name: 'Cặp bánh răng giảm tốc vai 2:1 (chỉ mua nếu cân tay thật M-m > 0,25 kg)',
    spec: 'Dự phòng theo §2.7 & G-P0-04 nếu tay thật vượt ngưỡng 250 g',
    material: 'PETG / nhôm',
    unit: 'Bộ (dự phòng)',
    qty: 1,
    unitPriceVnd: null,
    source: 'chưa có giá — chỉ kích hoạt sau khi cân thật M-m',
  },
];

export const BOM_PRICED_SUBTOTAL_VND = BOM_ITEMS.reduce(
  (acc, item) => acc + (item.unitPriceVnd !== null ? item.qty * item.unitPriceVnd : 0),
  0
);
export const BOM_UNPRICED_COUNT = BOM_ITEMS.filter((i) => i.unitPriceVnd === null).length;

/** 12-Step Assembly Sequence STRICTLY matching §3.4 order (CG-6) */
export const ASSEMBLY_STEPS: AssemblyStepSpec[] = [
  {
    step: 1,
    stage: '1. Khung thân',
    title: 'Đặt tấm đáy A01 và lắp 4 thanh giằng góc A04',
    partIds: ['A01', 'A04'],
    fasteners: '8× vít M3×20 + 8× đai ốc M3 + vòng đệm',
    tool: 'Tua vít lục giác M3, thước vuông',
    check: '4 thanh A04 đứng vuông góc 90° tại 4 lỗ góc (14,14)..(266,266) của A01.',
    jamWarning: 'Chờ đo chiều cao thật A03 trước khi in/cắt A04 cố định.',
  },
  {
    step: 2,
    stage: '1. Khung thân',
    title: 'Lắp 2 tấm hông A03 (trái/phải) lên tấm đáy A01',
    partIds: ['A03'],
    fasteners: '6× vít M3×16 + 6× đai ốc M3',
    tool: 'Tua vít M3',
    check: 'Khoảng lọt lòng 2 hông đạt 184 mm, chừa hốc bánh âm 2 bên để tổng rộng ≤280 mm.',
    jamWarning: 'Chỉ cắt lỗ trục trên A03 sau khi đo thật TT (V-3) và ổ bi B02/C03.',
  },
  {
    step: 3,
    stage: '1. Khung thân',
    title: 'Đóng tấm nắp trên A02 (khoét băng 124 mm + lỗ vai s=58 mm)',
    partIds: ['A02'],
    fasteners: '8× vít M3×20 (vào A04) + 6× vít M3×16 (vào A03)',
    tool: 'Tua vít M3, thước đo',
    check: 'Đo khung vuông 280×280 mm, ấn thử tải đỉnh khung không võng >5 mm.',
    jamWarning: 'Đặt đúng chiều tấm A02 sao cho tâm 4 lỗ đế vai E04 cách mặt trước đúng s = 58,0 mm.',
  },
  {
    step: 4,
    stage: '2. Truyền động & Nguồn',
    title: 'Lắp 2 bộ TT + bánh dẫn động H01, 2 bánh phụ H02 và khay pin 2S G02',
    partIds: ['H01', 'H02', 'G02'],
    fasteners: '4× vít M3×30 (TT) + 4× vít M3×12 (H02) + 2× vít M3×10 (G02)',
    tool: 'Tua vít M3, thước cặp',
    check: 'Mép ngoài bánh ≤280 mm; 2 bánh phụ nằm ngoài làn hút X=80..200; pin G02 ở (140, 230, 56).',
    jamWarning: 'Cấm hàn dây trực tiếp vào cực pin 18650 (RE03); kiểm tra bánh không cạ mép hốc A01.',
  },
  {
    step: 5,
    stage: '2. Truyền động & Nguồn',
    title: 'Gắn mạch ThingBot + đầu nhận PS2 trên gá rãnh trượt ±15 mm (G01)',
    partIds: ['G01'],
    fasteners: '4× trụ đồng M3×12 + 4× vít M3×8',
    tool: 'Tua vít M3',
    check: 'Tọa độ mạch ở (140, 215, 178), trượt rãnh ±15 mm khớp lỗ thật V-1.',
    jamWarning: 'Dây nguồn và cáp servo phải đi gọn về phía sau, tránh vướng băng C01.',
  },
  {
    step: 6,
    stage: '3. Hút & Truyền bóng',
    title: 'Lắp trục & 2 giá đỡ chữ L B02 cùng con lăn hút Ø~60 + TT M3 (B01)',
    partIds: ['B02', 'B01'],
    fasteners: '4× vít M3×16 (B02) + 2× vít M3×30 (M3) + 2× vít hãm M3×8',
    tool: 'Tua vít M3, thước lá',
    check: 'Tâm con lăn tại Z~45 mm, khe hút sát sàn ~5 mm, quay tay trơn không cạ A01.',
    jamWarning: 'Kiểm tra hướng quay M3 cuốn bóng VÀO gầm lên chân băng, không đẩy văng ra ngoài.',
  },
  {
    step: 7,
    stage: '3. Hút & Truyền bóng',
    title: 'Lắp puli C03 + băng 35° C01 + 15 gờ C02 (bước 28 mm) + thành C04 + chặn cong C05',
    partIds: ['C03', 'C01', 'C02', 'C04', 'C05'],
    fasteners: '12× vít M3×12 (C04) + 4× vít M3×12 (C05) + 2× M3×30 (M4) + 6× bạc đạn',
    tool: 'Tua vít M3, thước đo góc 35°',
    check: 'Đúng góc 35°, 15 gờ cao 16 mm bước 28 mm (≤30 mm), khe thành C04 ≤2 mm, khe chặn cong C05 ≤5 mm.',
    jamWarning: 'Thử chạy M4 liên tục với bóng thật (K-A2); kiểm tra gờ không cạ vào tấm chặn cong C05.',
  },
  {
    step: 8,
    stage: '4. Khay chờ & Cửa',
    title: 'Lắp khay chờ D01 (Z=280), cửa đọc S5 + TCS3200 (D02) và cửa phân luồng S4 (D03)',
    partIds: ['D01', 'D02', 'D03'],
    fasteners: '10× vít M3×14 (D01) + 4× M3×10 (TCS3200) + 4× M2×8 (S4/S5)',
    tool: 'Tua vít M2/M3',
    check: 'Rộng lòng khay 44 mm (Ø40 + 2 mm/bên), S5 đóng/mở 90°, S4 gạt ±45°, mắt TCS3200 cách bóng 15 mm.',
    jamWarning: 'Chỉnh giới hạn góc S4/S5 trên mạch trước khi vặn vít tay đòn để tránh gãy bánh răng SG90.',
  },
  {
    step: 9,
    stage: '5. Tay 2 bậc',
    title: 'Lắp đế vai + 2 gá servo MG996R E04 lên nắp A02 tại s = 58,0 mm',
    partIds: ['E04'],
    fasteners: '8× vít M3×20 (đế) + 4× vít M3×14 (S1)',
    tool: 'Tua vít M3, thước cặp',
    check: 'Tâm trục vai S1 cách mặt trước đúng 58,0 mm (trong 55–60,8 mm), Z=300 mm.',
    jamWarning: 'Đưa servo S1 về góc 90° giữa hành trình trước khi lắp đĩa nhôm 25T.',
  },
  {
    step: 10,
    stage: '5. Tay 2 bậc',
    title: 'Lắp đoạn vai E01 (160 mm), đoạn khuỷu E02 (140 mm) và kẹp 2 ngón S3 E03 (mở 46 mm)',
    partIds: ['E01', 'E02', 'E03'],
    fasteners: '8× vít M3×12 + 4× chốt M3×14 + 2× vít M2×10 (S3)',
    tool: 'Tua vít M2/M3, cân điện tử ±1 g',
    check: 'Cân toàn cụm tay ≤250 g (M-m); kẹp mở 46 mm (≥40) và khép tới Ø10; quay toàn dải 0 chạm khung/khay.',
    jamWarning: 'Quét thử khuỷu S2 khi gắp bóng ở khay Z=280 đảm bảo không quét chạm thành Mica C04/D01 (A-H5).',
  },
  {
    step: 11,
    stage: '6. Cờ & Kiểm tra R01',
    title: 'Nạp sẵn cờ thi đấu F01 dọc thân hông phải (đầu cờ Z=450) & đo kiểm R01',
    partIds: ['F01'],
    fasteners: 'Lồng rút tự do (tay E03 kẹp Ø10 rút thẳng đứng)',
    tool: 'Thước dây đo R01 3 tư thế',
    check: 'Thu gọn ≤295 mm (không tính cờ FAQ 40); vươn cờ 484,5 mm (biên 15,5 mm); vươn R3 470 mm.',
    jamWarning: 'Đo trực tiếp từ mặt trước nhất thật (mép bánh/khung) — phải xác nhận V-29 trước khi thi đấu.',
  },
  {
    step: 12,
    stage: '6. Chạy thử 180 s',
    title: 'Chạy thử liên động 7 khâu trong 180 s + kỷ luật dừng M4 khi đầy khay 3/3',
    partIds: ['B01', 'C01', 'D02', 'D03', 'E01', 'E02', 'E03', 'F01'],
    fasteners: 'Dây rút cố định toàn bộ cáp servo/motor',
    tool: 'Tay cầm PS2 + đồng hồ 180 s',
    check: 'Đủ chuỗi: cờ 20đ + 12 bóng (4 R1, 2 R2, 2 R3, 4 Chữa cháy) = 110đ robot trong ≤150 s + 30 s dự phòng.',
    jamWarning: 'Hạ kẹp sát đáy rãnh (≤13,8 mm R1 / ≤20,8 mm R2–R3) rồi mới mở; tuyệt đối không thả rơi.',
  },
];

/** Complete 14-Row Measurement & Bench Test Matrix (§4 — CG-2, CG-7) */
export const BENCH_TEST_ROWS: BenchTestRow[] = [
  {
    code: 'V-29',
    title: 'Lỗ cờ núi thật (PHÉP ĐO CHẶN)',
    methodAndTool: 'Thước/kẹp + thước dây trên cả 4 núi thật: khoảng cách lỗ Ø45 tới chân núi (4 hướng), Ø lỗ, sâu lỗ, Z miệng lỗ',
    passCriterion: 'Lỗ 195–214 mm vuông góc (danh nghĩa 204,5 mm), sâu ≥30 mm, Ø45 (nếu >237 mm phải tính lại tay)',
    blockedParts: 'E01, E02, F01, s vai, tư thế cờ 484,5 mm',
    cadStatus: 'Đã khóa vai s=58 mm & tư thế cờ 484,5 mm theo CAD 204,5 mm (để tham số)',
    benchStatus: 'Chưa xác định được — phải đo trên núi thật trước khi cắt',
  },
  {
    code: 'V-1',
    title: 'Kích thước mạch ThingBot thật',
    methodAndTool: 'Thước cặp đo dài × rộng × tọa độ 4 lỗ bắt mạch thật',
    passCriterion: 'Có số đo thật ±0,5 mm; khớp gá rãnh trượt ±15 mm',
    blockedParts: 'G01',
    cadStatus: 'Đã thiết kế gá rãnh trượt ±15 mm, không khoan lỗ cố định',
    benchStatus: 'Chưa xác định được — đo mạch thật rồi chốt',
  },
  {
    code: 'V-3',
    title: 'Kích thước động cơ TT thật',
    methodAndTool: 'Thước cặp đo TT thật (dài × rộng × cao, Ø trục, vị trí bánh theo Y)',
    passCriterion: 'Có số đo thật; gá H01 và lỗ puli C03 cắt theo số thật',
    blockedParts: 'H01, C03, A03, B02',
    cadStatus: 'Để tham số trong A03/B02/C03/H01 (không chốt theo số cũ 70×22×18)',
    benchStatus: 'Chưa xác định được — đo TT thật trước khi cắt gá',
  },
  {
    code: 'V-9',
    title: 'Lực stall + kích thước servo thật',
    methodAndTool: 'Servo kéo quả cân qua ròng rọc ở 6V ghi stall; thước cặp đo SG90/MG996R',
    passCriterion: 'Stall MG996R ≥9,4 kg·cm (nếu thấp hơn phải báo đội ý tưởng thêm giảm tốc)',
    blockedParts: 'E03, E04, D02, D03',
    cadStatus: 'Ghi rõ 9,4 kg·cm là số datasheet; hốc servo E04 để tham số',
    benchStatus: 'Chưa xác định được — đo lực kéo thật ở 6V',
  },
  {
    code: 'M-m',
    title: 'Cân từng đoạn tay + toàn robot thật',
    methodAndTool: 'Cân điện tử nhà bếp (±1 g): cân riêng E01, E02, E03, S2, pin G02, mạch G01',
    passCriterion: 'Tổng cụm tay ≤~0,25 kg (250 g) cho vai MG996R trực tiếp; ghi CoG thật',
    blockedParts: 'E01, E02, E03, A04, G01, G02, H02',
    cadStatus: 'Ước tính CAD ~230,7 g (đủ dưới 250 g); ghi rõ bảng khối lượng',
    benchStatus: 'Chưa xác định được — cân thật sau khi gia công',
  },
  {
    code: 'M-μ1',
    title: 'Hệ số ma sát μ EVA–bánh xe',
    methodAndTool: 'Kéo khối bánh xe trên thảm EVA thật bằng cân lò xo tới khi trượt (lặp 5 lần)',
    passCriterion: 'μ_s ≥0,30 (biên ~30% trên ngưỡng quay gấp 0,23); 0,23–0,30 hạn chế tốc độ quay',
    blockedParts: 'H01',
    cadStatus: 'Dùng bánh nhựa không gai cứng theo RC01',
    benchStatus: 'Chưa xác định được — kéo thử trên thảm EVA thật',
  },
  {
    code: 'M-μ3',
    title: 'Hệ số ma sát μ ngón kẹp–bóng',
    methodAndTool: 'Mặt phẳng nghiêng với ngón kẹp thật + bóng bàn Ø40',
    passCriterion: 'Không bắt buộc nếu giữ PA-a mở kẹp ≥40 mm (46 mm); nếu chọn PA-b lót cao su cần μ ≥0,55',
    blockedParts: 'E03',
    cadStatus: 'Đã chọn rõ PA-a mở kẹp 46 mm (≥40 mm tự khóa hình học) + đệm cao su bám nhẹ',
    benchStatus: 'Chưa xác định được — xác nhận cùng phép thử K-A5',
  },
  {
    code: 'K-A2',
    title: 'Băng nghiêng 35° với 20 bóng thật + khay đầy',
    methodAndTool: 'Chạy băng 35° + con lăn B01 với 20 bóng thật liên tục, thử dừng băng & khay đầy 3/3',
    passCriterion: '0 kẹt, 0 lăn ngược trong 20 bóng liên tục',
    blockedParts: 'B01, C01, C02, C05, D01',
    cadStatus: 'Góc chốt 35°, 15 gờ cao 16 mm bước 28 mm (≤30 mm), khe chặn cong 4 mm',
    benchStatus: 'Chưa xác định được — thử 20 bóng thật trên khung ráp',
  },
  {
    code: 'K-A3',
    title: 'TCS3200 đọc màu tại cửa dừng S5 (0,5 s)',
    methodAndTool: 'Đọc bóng cam/xanh đứng yên tại cửa S5, mỗi màu 20 lần dưới ánh sáng sân thật',
    passCriterion: '≥19/20 lần đúng mỗi màu; chốt thời gian dừng tối thiểu (~0,5 s)',
    blockedParts: 'D02',
    cadStatus: 'Bố trí cửa dừng 90° + chụp che sáng cách bóng 15 mm',
    benchStatus: 'Chưa xác định được — hiệu chuẩn thực tế với GY-31',
  },
  {
    code: 'K-A4',
    title: 'Mô-men tay ở tư thế vươn xa R3 (giữ 5 s)',
    methodAndTool: 'Tay cầm bóng 2,7 g ở tư thế đặt R3 (vai ~80°, khuỷu duỗi), giữ yên 5 s',
    passCriterion: 'MG996R giữ bóng + tay không sụt góc trong 5 s',
    blockedParts: 'E01, E02, E04',
    cadStatus: 'Ước tính tải R3 ~3,33 kg·cm < 3,76 kg·cm (40% stall datasheet)',
    benchStatus: 'Chưa xác định được — thử giữ tải thật 5 s',
  },
  {
    code: 'K-A5',
    title: 'Kẹp S3 giữ bóng chạy + phanh + quay 180° (20 lần)',
    methodAndTool: 'Kẹp bóng, chạy xe 2 m + phanh + quay 180°, đưa tay theo quỹ đạo thật 20 lần',
    passCriterion: '0 lần tuột / 20 lần',
    blockedParts: 'E03',
    cadStatus: 'Mở kẹp 46 mm, khép tới Ø10, đầu ngón bo tròn đệm cao su',
    benchStatus: 'Chưa xác định được — thử 20 chu kỳ vật lý sau khi in PETG',
  },
  {
    code: 'T7',
    title: 'Thả bóng "đặt" vào mockup rãnh R1/R2/R3',
    methodAndTool: 'Mockup rãnh vật liệu núi thật (đáy 5/80/110, gờ 10/15), thả từ 15/30/50/100 mm, 10 lần/cao độ',
    passCriterion: 'Chốt cao độ thả tối đa (mục tiêu ≤13,8 mm R1 / ≤20,8 mm R2–R3); ≥9/10 nằm lại rãnh',
    blockedParts: 'E03, quy trình đặt §2.6',
    cadStatus: 'Đã sửa tâm bóng R1/R2/R3 = 25/100/130 mm & mô phỏng đặt sát đáy không thả rơi',
    benchStatus: 'Chưa xác định được — hệ số nảy e=0,85 là giả định minh họa, cần thử T7 thật',
  },
  {
    code: 'T2',
    title: 'Cắm cờ 5/5 trên núi thật',
    methodAndTool: 'Áp mặt trước robot tì sát chân núi, căn vuông góc; cắm 5 lần; đo R01 từ mặt trước nhất thật',
    passCriterion: '5/5 cờ vào lỗ Ø45 đứng vững nghiêng ≤45°, tổng dài R01 ≤500 mm',
    blockedParts: 'E01, E02, F01',
    cadStatus: 'Tầm cắm cờ 484,5 mm (biên 15,5 mm) với vai s=58,0 mm',
    benchStatus: 'Chưa xác định được — thử 5/5 trên núi thật sau khi đo V-29',
  },
  {
    code: 'K-A6',
    title: 'Đo bao hình R01 ở 3 tư thế trên robot thật',
    methodAndTool: 'Đo thước trực tiếp từ datum xấu nhất ở thu gọn / cắm cờ / đặt R3',
    passCriterion: 'Thu gọn ≤295 mm; vươn cờ/R3 ≤500 mm một chiều, cao ≤850 mm',
    blockedParts: 'Toàn robot (§3.5)',
    cadStatus: 'ĐẠT trên CAD 3D (290 / 484,5 / 470 mm; 0 cặp xuyên nhau ở 0–100%)',
    benchStatus: 'Chưa xác định được — đo kiểm lại sau khi ráp hoàn chỉnh',
  },
];

/** Mandatory Operating & Driving Rules (§2.2, §2.4, §2.6) */
export const DRIVING_RULES: DrivingRuleItem[] = [
  {
    id: 'DR-1',
    title: 'Căn vuông góc chân núi trước khi cắm cờ',
    rule: 'Luôn ép mặt trước robot vuông góc mép chân núi trước khi vươn tay cắm cờ (biên R01 chỉ 15,5 mm; tiếp cận lệch góc khiến lỗ xa 230–262 mm vượt tầm với tay).',
  },
  {
    id: 'DR-2',
    title: 'Không dừng băng khi có bóng trên băng 35°',
    rule: 'Nếu dừng M4 lúc còn bóng giữa đường băng, bóng có thể lăn ngược hết 420 mm trong 0,39 s; luôn chạy hết chu kỳ bóng vào khay rồi mới ngắt M4.',
  },
  {
    id: 'DR-3',
    title: 'Kỷ luật dừng M4 khi khay chờ đạt 3/3 bóng',
    rule: 'Khay D01 chứa tối đa 3 bóng có cữ cơ khí cuối máng — lái quan sát qua thành Mica trong suốt và ngắt băng M4 ngay khi đầy 3/3 để chống dồn bóng.',
  },
  {
    id: 'DR-4',
    title: 'Đặt sát đáy rãnh — KHÔNG thả rơi & tránh tầng trang trí',
    rule: 'Hạ kẹp E03 tới sát đáy rãnh (cao độ thả ≤13,8 mm R1 / ≤20,8 mm R2–R3; tâm bóng 25/100/130 mm) rồi mới mở; tuyệt đối tránh tầng trang trí đáy 40 mm (0đ, bóng cam −3đ).',
  },
];

/** Change Log: Lệnh 01 -> Lệnh 02 Corrections (per §THỨ TỰ ÁP DỤNG #3) */
export const CHANGELOG_V2: ChangeLogEntry[] = [
  {
    item: 'Danh mục mã mảnh thống nhất',
    v1Value: '29 mã A-P01..A-Q10 / A-M1..A-BALLS',
    v2Value: 'Đúng 23 mã chuẩn §1 (A01..H02): 12 CHỐT + 11 CHƯA ĐO tham số',
    reason: '1 mã duy nhất khớp đồng bộ 3D, DXF/SVG, STL, BOM và lắp ráp (CG-1..CG-8)',
  },
  {
    item: 'Vị trí trục vai S1 từ mặt trước',
    v1Value: 'Y = 75 mm (trong khoảng cũ 55–95 mm)',
    v2Value: 's = 58,0 mm (siết trong 55–60,8 mm)',
    reason: 'G-P0-03/S-P0-03: s > 60,8 mm thì √((s+204,5)²+140²) > 300 mm, tay không tới lỗ cờ',
  },
  {
    item: 'Tư thế cắm cờ & biên R01',
    v1Value: '~430 mm (biên ~70 mm — SAI theo CAD TiFa)',
    v2Value: '484,5 mm (biên 15,5 mm; công khai rủi ro R07 ±25 mm)',
    reason: 'Tính lại từ CAD TiFa: thân 280 + lỗ 204,5 = 484,5 mm; chờ đo V-29',
  },
  {
    item: 'Khoảng cách & số lượng gờ băng C02',
    v1Value: '11 gờ bước 38 mm',
    v2Value: '15 gờ cao 16 mm, bước 28 mm (≤30 mm)',
    reason: 'F-A2: bóng lăn ngược đạt vận tốc vượt gờ sau 32,7 mm',
  },
  {
    item: 'Cao độ tâm bóng đặt rãnh R1 / R2 / R3',
    v1Value: '35 / 115 / 150 mm (lấy nhầm cao gờ làm đáy)',
    v2Value: '25 / 100 / 130 mm (đáy rãnh CAD 5 / 80 / 110 + R20)',
    reason: 'CAD TiFa §4.2 + quy trình đặt sát đáy ≤13,8 / ≤20,8 mm (T7)',
  },
  {
    item: 'Tọa độ R3 đầy đủ & khối lượng tay',
    v1Value: 'Thiếu tọa độ Y/Z R3 & bảng khối lượng từng đoạn tay',
    v2Value: 'Bổ sung tọa độ R3 (Y=165, Z=130, E03=52 -> 470 mm) + bảng khối lượng ≤0,25 kg + CoG pin/mạch',
    reason: 'G-P0-04, S-P1-09, CG-5 & CG-8',
  },
];
