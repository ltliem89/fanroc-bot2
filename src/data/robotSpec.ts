/**
 * ROBOT SPEC — BOT 2 "ThingBot 02" · MẪU B (vít tải đứng + tháp xoay + tay 1 bậc + leo)
 * Lệnh Cải Tiến 01 + 02 — Vòng 2. Nguồn số duy nhất: ./thingbotSpecs.ts (§B + §0 + §7).
 * Commit 7e19ee01 lẫn toàn bộ nội dung Bot 1 / Mẫu A (băng nghiêng + tay 2 bậc, 23 mảnh
 * A01..H02) — file này VIẾT LẠI HOÀN TOÀN theo Mẫu B: 24 mảnh B01–B24 (12 CHỐT + 12 CHƯA ĐO).
 * Số "CHƯA ĐO — phải đo thật" để dạng tham số, không chốt số bịa (CG-2).
 */
import {
  BODY,
  DRIVING_RULES_B,
  FLAG,
  OPEN_ITEMS,
  SCREW,
  TRENCH,
  TURRET,
} from './thingbotSpecs';

export type PartCategory =
  | 'laser_formex'
  | 'laser_mica'
  | 'petg_3d'
  | 'screw'
  | 'turret_arm'
  | 'motor_drive'
  | 'electronics'
  | 'flag'
  | 'climb';

export type PartVerificationStatus = 'CHỐT' | 'CHƯA ĐO';

export type RobotPose = 'stowed' | 'exploded' | 'flag' | 'reach_r2';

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
  status: 'ĐẠT' | 'CÓ ĐIỀU KIỆN' | 'VI PHẠM';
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

/** EXACT 1 unit = 1 mm scale (CG-2 / P1-06 verified) */
export const MM_SCALE = 1.0;

/** Horizontal origin shift: Chassis X 0..280 (center 140), Y 0..280 (center 140), Z 0 = floor */
export const ROBOT_CENTER_X = 140;
export const ROBOT_CENTER_Y = 140;

/** Tháp xoay Mẫu B — xem thingbotSpecs.ts (O-1): trục (140, 140, Z=321) là tham số chờ duyệt. */
export const TURRET_AXIS_X_MM = TURRET.axisX;
export const TURRET_AXIS_Y_MM = TURRET.axisY;
export const TURRET_AXIS_Z_MM = TURRET.axisZMm;
export const ARM_LEN_MM = TURRET.armLengthMm;
export const ARM_EFF_MAX_MM = TURRET.armEffectiveMaxMm;
export const CUP_DIA_MM = TURRET.cupDiaMm;
export const SCREW_DIA_MM = SCREW.diaMm;
export const SCREW_TUBE_DIA_MM = SCREW.tubeDiaMm;
export const SCREW_TUBE_H_MM = SCREW.tubeHeightMm;
export const SCREW_PITCH_MM = SCREW.pitchMm;
export const SCREW_RPM_REQUIRED = SCREW.rpmRequired;
export const TRAY_Z_MM = 300;

/** Cao độ rãnh thật (CAD TiFa) — chung §B.3/§8.1, lấy từ thingbotSpecs (một nguồn sự thật). */
export const TRENCH_SPECS = TRENCH;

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
  { key: 'screw', label: 'Vít tải Ø50 / ống Ø56 (PETG + mica)', swatch: '#334155' },
  { key: 'tt', label: 'Động cơ TT 1:48 (M1–M4)', swatch: '#eab308' },
  { key: 'mg996r', label: 'Servo MG996R tháp/tay (S1–S2)', swatch: '#1e3a8a' },
  { key: 'sg90', label: 'Servo SG90 cốc/nắp (S3–S5)', swatch: '#2563eb' },
  { key: 'pcb', label: 'Mạch ThingBot / Pin 2S 18650', swatch: '#15803d' },
];

/**
 * EXACT 24 PARTS — LỆNH CẢI TIẾN 02 §1 (MỘT NGUỒN SỰ THẬT)
 * 12 CHỐT: B01, B02, B04, B05, B07 (miệng scoop), B08, B09 (Z + 2 ngăn), B12 (góc ±180°),
 *           B13, B14, B16, B21
 * 12 CHƯA ĐO: B03 (vị trí trục tháp), B06, B10, B11, B15, B17, B18, B19, B20 (kích thước mạch),
 *           B22, B23 (tỉ số đai), B24 (loại S1 + stall)
 * (Một mảnh trong nhóm CHỐT vẫn có thể có phần chưa đo — ví dụ B07 phần còn lại, B09 tọa độ
 * khay, B12 loại S1 + cao độ trục, B13 khối lượng tay — phần chưa đo ghi rõ, không giấu.)
 */
export const ROBOT_PARTS: RobotPartSpec[] = [
  // === 1.1. KHUNG THÂN + GẦM (B01–B03) ===
  {
    id: 'B01',
    code: 'B01',
    groupName: '1.1 Khung thân',
    name: 'Tấm đáy khung thân (280×280)',
    shapeDesc: 'Tấm phẳng chữ nhật bo cạnh (không cạnh sắc RC01), 4 lỗ M3 góc + lỗ gá TT + hốc bánh âm',
    category: 'laser_formex',
    status: 'CHỐT',
    material: 'Formex 10 mm, cắt laser, bo cạnh',
    thicknessMm: 10,
    dimensionsMm: '280 × 280 × 10 (Z 10–20; ±0,5 mm)',
    blockingTests: ['V-3'],
    assembledCenter: [140, 140, 15],
    explodeVector: [0, 0, -165],
    bboxSizeMm: [280, 280, 10],
    colorSwatch: '#8fd1a6',
    colorLabel: 'Xanh lá Formex',
    assemblyStep: 1,
    fasteners: '16× vít M3×16 + đai ốc M3 + vòng đệm',
    notes: 'Gốc tọa độ (0,0) tại góc trước-trái tấm. Khoét 2 hốc bánh âm để giữ tổng rộng ≤280 mm theo R01.',
    isLaserFlat: true,
  },
  {
    id: 'B02',
    code: 'B02',
    groupName: '1.1 Khung thân',
    name: 'Vách thân / thành bao (×4 tấm đứng)',
    shapeDesc: '4 tấm phẳng đứng (trước/sau/trái/phải); vách hông trái có lỗ/khe ôm ống vít Ø56',
    category: 'laser_formex',
    status: 'CHỐT',
    material: 'Formex 10 mm, cắt laser',
    thicknessMm: 10,
    dimensionsMm: 'Cao 450 mm (thu gọn); vách hông trái ôm ống vít sát hông trái, trong bao 280 mm',
    blockingTests: ['V-3'],
    assembledCenter: [140, 140, 235],
    explodeVector: [-210, 0, 0],
    bboxSizeMm: [280, 280, 440],
    colorSwatch: '#8fd1a6',
    colorLabel: 'Xanh lá Formex',
    assemblyStep: 1,
    fasteners: '12× vít M3×16 + đai ốc M3',
    notes: 'Vách hông trái khoét lỗ/khe ôm ống vít tải B04 Ø56. Không khoan lỗ trục cố định cho tới khi đo thật TT (V-3).',
    isLaserFlat: true,
  },
  {
    id: 'B03',
    code: 'B03',
    groupName: '1.1 Khung thân',
    name: 'Tấm nóc / sàn đỡ tháp + khay (280×280)',
    shapeDesc: 'Tấm phẳng ngang ở cao độ đỡ tháp; lỗ trục tháp ở vị trí tham số',
    category: 'laser_formex',
    status: 'CHƯA ĐO',
    material: 'Formex 10 mm, cắt laser',
    thicknessMm: 10,
    dimensionsMm: '280 × 280 × 10 ở cao độ đỡ tháp (vị trí trục tháp THAM SỐ — xem dưới)',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT: vị trí trục tháp (lùi ≥150 mm khỏi mép trước HOẶC tay hiệu dụng ≤340 mm) chốt sau khi đo V-29, vì vị trí trục quyết định tầm với cờ. Mô hình dùng trục (140, 140, Z=321) — tham số chờ duyệt (O-1). Bản vẽ để CHỜ ĐO — CHƯA CẮT.',
    blockingTests: ['V-29'],
    assembledCenter: [140, 140, 440],
    explodeVector: [0, 0, 155],
    bboxSizeMm: [280, 280, 10],
    colorSwatch: '#8fd1a6',
    colorLabel: 'Xanh lá Formex',
    assemblyStep: 2,
    fasteners: '12× vít M3×16 vào vách B02',
    notes: 'Lỗ trục tháp để tham số trong mô hình (không khoan cố định theo số chưa đo).',
    isLaserFlat: true,
  },

  // === 1.2. CỤM HÚT + VÍT TẢI ĐỨNG (B04–B08, B23) ===
  {
    id: 'B04',
    code: 'B04',
    groupName: '1.2 Vít tải đứng',
    name: 'Ống vít tải (Ø56 trong, cao 300)',
    shapeDesc: 'Ống tròn đứng trong suốt để nhìn bóng, đặt sát hông trái, trong bao 280 mm',
    category: 'laser_mica',
    status: 'CHỐT',
    material: 'Mica 5 mm (ống trong suốt) hoặc PETG in 3D',
    thicknessMm: 5,
    dimensionsMm: 'Ø56 mm (trong) × cao 300 mm (sàn → Z~300)',
    blockingTests: ['K-B2'],
    assembledCenter: [28, 140, 150],
    explodeVector: [-190, 0, 60],
    bboxSizeMm: [56, 56, 300],
    colorSwatch: '#7dd3fc',
    colorLabel: 'Mica trong 5 mm',
    assemblyStep: 5,
    fasteners: '6× vít M3×12 vào vách B02 + đai ôm ống',
    notes: 'Ống trong suốt để lái nhìn bóng xoắn ốc đi lên. Khe hở vít–ống 3 mm/bên.',
    isLaserFlat: true,
  },
  {
    id: 'B05',
    code: 'B05',
    groupName: '1.2 Vít tải đứng',
    name: 'Vít tải — trục xoắn ốc đứng (Ø50, bước 45)',
    shapeDesc: 'Ren xoắn nâng bóng: Ø50, bước vít ~45 mm, góc nâng ren 16,0°, cao ~300 mm',
    category: 'screw',
    status: 'CHỐT',
    material: 'PETG in 3D (hoặc nhựa tiện)',
    dimensionsMm: 'Ø50 × bước 45 mm × cao ~300 mm · Góc nâng 16,0° · Khe vít–ống 3 mm/bên',
    blockingTests: ['K-B2'],
    assembledCenter: [28, 140, 150],
    explodeVector: [0, 0, 210],
    bboxSizeMm: [50, 50, 300],
    colorSwatch: '#334155',
    colorLabel: 'Vít tải PETG',
    assemblyStep: 5,
    fasteners: 'Lắp trên trục B06, dẫn động bởi đai chung M3 (B23)',
    notes:
      'Nâng 300 mm cần 6,67 vòng/bóng → để ≤3 s/bóng (K-B2) vít phải quay ≥133,3 rpm. TT không tải 200 rpm; có tải 120–160 rpm — SÁT tiêu chí, đầu dưới TRƯỢT (F-B2). Góc nâng 16,0° → bóng lăn ngược 1,93 m/s² khi vít dừng (F-B1): KHÔNG dừng vít khi còn bóng trong ống.',
    isPetg3d: true,
    stlPrintSpec: 'SL: 1 vít xoắn Ø50×300, bước 45 mm · PETG wall 1,6 mm, infill 50%',
  },
  {
    id: 'B06',
    code: 'B06',
    groupName: '1.2 Vít tải đứng',
    name: 'Trục vít + ổ đỡ trên/dưới',
    shapeDesc: 'Trục tròn + ổ đỡ trên/dưới giữ vít tải quay trơn, không lắc ngang >0,5 mm',
    category: 'petg_3d',
    status: 'CHƯA ĐO',
    material: 'Trục thép/nhôm + ổ đỡ PETG in 3D',
    dimensionsMm: 'Ø trục, chiều dài trục, vị trí ổ đỡ: CHƯA ĐO — phải đo thật (xem dưới)',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT: phụ thuộc động cơ TT thật V-3 + tỉ số đai M3 (B23). Cách đo: đo trục TT thật + ổ đỡ có sẵn; tiêu chí: trục quay trơn, không lắc ngang >0,5 mm. Để tham số trong mô hình.',
    blockingTests: ['V-3'],
    assembledCenter: [28, 140, 150],
    explodeVector: [190, 0, 120],
    bboxSizeMm: [30, 30, 320],
    colorSwatch: '#ea6c1e',
    colorLabel: 'Trục thép + ổ PETG',
    assemblyStep: 5,
    fasteners: '2× ổ bi/bạc lót + 2× vít hãm M3×8',
    notes: 'Không cắt gá trục theo số ước — đo trục TT thật trước (CG-2).',
    isPetg3d: true,
    stlPrintSpec: 'SL: 2 ổ đỡ PETG · infill 50% (chờ đo Ø trục theo V-3)',
  },
  {
    id: 'B07',
    code: 'B07',
    groupName: '1.2 Hút hông',
    name: 'Scoop hút hông + con lăn cao su (miệng 120 mm)',
    shapeDesc: 'Máng scoop cong + con lăn tròn ngang hông trái, miệng rộng ~120 mm, sát sàn, khe ~5 mm',
    category: 'laser_formex',
    status: 'CHỐT',
    material: 'Scoop: Formex 10 mm / mica 5 mm; con lăn: cao su (Ø chưa chốt)',
    thicknessMm: 10,
    dimensionsMm: 'Miệng scoop rộng ~120 mm, sát sàn, khe ~5 mm · Con lăn quay cuốn bóng vào (M3 chung đai với vít tải)',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT (phần còn lại): chiều dài/rộng scoop, vị trí dọc hông trái, đường kính con lăn (S-P1-11). Cách đo: thử scoop thật với đống bóng, đo miệng hút vừa 1 bóng/lượt; tiêu chí: 10/10 bóng vào cửa, 0 kẹt. Để tham số.',
    blockingTests: ['V-3'],
    assembledCenter: [14, 140, 25],
    explodeVector: [0, -210, 0],
    bboxSizeMm: [40, 120, 50],
    colorSwatch: '#8fd1a6',
    colorLabel: 'Formex + cao su',
    assemblyStep: 6,
    fasteners: '4× vít M3×16 + 2× vít M3×30 (M3)',
    notes:
      'Khâu 1 chuỗi Mẫu B: con lăn M3 quay cuốn bóng Ø40 từ sàn qua khe ~5 mm vào cửa vít tải B08. Robot dẫn động vi sai không đi ngang được — phải có thao tác quay/áp hông vào đống bóng (S-P1-11).',
    isLaserFlat: true,
    isPetg3d: true,
    stlPrintSpec: 'SL: 1 lõi con lăn PETG (chờ chốt Ø theo thử scoop thật)',
  },
  {
    id: 'B08',
    code: 'B08',
    groupName: '1.2 Vít tải đứng',
    name: 'Cửa vào vít tải (~55 mm) + cửa xả sự cố',
    shapeDesc: 'Khe cửa chữ nhật ở chân ống + nắp xả mở được bằng tay để lấy bóng kẹt',
    category: 'laser_mica',
    status: 'CHỐT',
    material: 'Mica 5 mm (nắp xả)',
    thicknessMm: 5,
    dimensionsMm: 'Cửa vào rộng ~55 mm (chỉ vừa 1 bóng Ø40, hở 15 mm) · Nắp xả ≥60 mm để lấy bóng Ø40 ra',
    blockingTests: ['K-B2'],
    assembledCenter: [28, 140, 25],
    explodeVector: [-160, -160, -60],
    bboxSizeMm: [60, 60, 50],
    colorSwatch: '#7dd3fc',
    colorLabel: 'Mica trong 5 mm',
    assemblyStep: 5,
    fasteners: '2× vít M3×10 (bản lề nắp xả) + chốt cài',
    notes:
      'Cửa vào ~55 mm chỉ cho 1 bóng vào mỗi nhịp (2 bóng xếp dọc vẫn lọt — giảm bằng đai chung M3 đồng bộ nhịp + cửa xả sự cố chân ống, R-B1).',
    isLaserFlat: true,
  },
  {
    id: 'B23',
    code: 'B23',
    groupName: '1.2 Vít tải đứng',
    name: 'Đai chung M3 (con lăn hút + vít tải) + 2 puli',
    shapeDesc: 'Dây đai + 2 puli nối con lăn hút B07 với trục vít B06, đồng bộ nhịp cấp–nâng',
    category: 'motor_drive',
    status: 'CHƯA ĐO',
    material: 'Đai cao su + puli PETG/nhôm',
    dimensionsMm: 'Tỉ số truyền đai: CHƯA ĐO — phải đo thật (xem dưới)',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT: tỉ số cố định theo bước vít 45 mm; phải đo tốc độ vít có tải thật K-B2 trước. Nếu vít có tải <133 rpm thì báo lại đội ý tưởng, không tự sửa tỉ số. Để tham số.',
    blockingTests: ['K-B2'],
    assembledCenter: [20, 140, 150],
    explodeVector: [-220, 0, 100],
    bboxSizeMm: [20, 280, 300],
    colorSwatch: '#eab308',
    colorLabel: 'Đai cao su + puli',
    assemblyStep: 6,
    fasteners: '2× puli + đai khép kín + ốc căng đai M3',
    notes:
      'M3 chung đai giải phóng đúng 1 cổng TT (M4 dành cho tời leo), đồng thời khóa nhịp hút–nâng thành một tốc độ duy nhất nên bóng vào vít cách nhịp, giảm nguy cơ 2 bóng chui cùng lúc.',
  },

  // === 1.3. CỤM CHỜ + PHÂN LOẠI (B09–B11) ===
  {
    id: 'B09',
    code: 'B09',
    groupName: '1.3 Khay chờ',
    name: 'Khay chờ 2 ngăn + máng trượt gập (Z~300)',
    shapeDesc: 'Hộp chữ nhật 2 ngăn, mỗi ngăn 1 bóng; máng trượt gập đưa bóng ra điểm chờ mặt trước',
    category: 'laser_formex',
    status: 'CHỐT',
    material: 'Formex 10 mm / mica 5 mm',
    thicknessMm: 10,
    dimensionsMm: 'Cao độ Z~300 mm · 2 ngăn, mỗi ngăn 1 bóng Ø40 (ngăn rộng ~44 mm, hở 2 mm/bên)',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT (tọa độ khay so với trục tháp): tay 350 mm phải với tới khay — xem O-2. Tay cứng 350 mm từ trục tâm thân KHÔNG với tới điểm nào trên thân ở Z~300, nên khay dùng MÁNG TRƯỢT GẬP (đề xuất mới, chờ duyệt) đưa bóng ra điểm chờ (Y=-188,5, Z=200) ở mặt trước; cốc Ø60 lọt vào khay gắp được bóng, khe hở cốc–vách khay ≥2 mm.',
    blockingTests: ['K-B3', 'K-B5'],
    assembledCenter: [90, 140, 310],
    explodeVector: [0, 175, 175],
    bboxSizeMm: [140, 120, 60],
    colorSwatch: '#8fd1a6',
    colorLabel: 'Formex + Mica',
    assemblyStep: 7,
    fasteners: '10× vít M3×14 + 2× bản lề máng gập',
    notes:
      'Cửa ra vít tải → ngăn qua nắp lật S4 (B10). Máng trượt gập: khi cất thì gập sát mặt trước (không tính vào R01 cất); khi thi đấu thì mở ra, bóng lăn từ khay qua máng trong thân (dốc ~12,5°) ra mép gập, cốc đón ở điểm chờ. Đề xuất thiết kế — chờ đội ý tưởng duyệt (O-2).',
    isLaserFlat: true,
  },
  {
    id: 'B10',
    code: 'B10',
    groupName: '1.3 Khay chờ',
    name: 'Nắp lật phân luồng S4 (2 vị trí)',
    shapeDesc: 'Tấm gạt 2 vị trí sau cửa ra vít tải, gạt bóng sang ngăn cam hoặc ngăn xanh',
    category: 'petg_3d',
    status: 'CHƯA ĐO',
    material: 'PETG in 3D',
    dimensionsMm: 'Kích thước tấm gạt, góc gạt, vị trí trục lật: CHƯA ĐO — phải đo thật (xem dưới)',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT: phụ thuộc kích thước khay B09 thật; thử với bóng thật 10 lần/màu. Nếu đọc lỗi thì mặc định gạt sang ngăn cam (sai vị trí −3đ còn hơn kẹt chuỗi, R-B2). Để tham số.',
    blockingTests: ['K-B3'],
    assembledCenter: [90, 140, 300],
    explodeVector: [195, 55, 225],
    bboxSizeMm: [60, 50, 40],
    colorSwatch: '#ea6c1e',
    colorLabel: 'Nắp lật PETG',
    assemblyStep: 7,
    fasteners: '1× vít servo M2×8 + chốt bản lề M3',
    notes: 'Khâu phân loại: gạt bóng xanh sang ngăn trái, bóng cam sang ngăn phải theo kết quả đọc TCS3200 (B11).',
    isPetg3d: true,
    stlPrintSpec: 'SL: 1 tấm gạt PETG (chờ chốt kích thước theo khay B09 thật)',
  },
  {
    id: 'B11',
    code: 'B11',
    groupName: '1.3 Khay chờ',
    name: 'Cảm biến màu TCS3200 + giá cảm biến ở cửa ra vít tải',
    shapeDesc: 'Mạch cảm biến + giá đỡ PETG đặt ở cửa ra vít tải; điểm đọc là điểm bóng DỪNG thật trong khay',
    category: 'electronics',
    status: 'CHƯA ĐO',
    material: 'Mạch TCS3200 (mua sẵn); giá: PETG in 3D',
    dimensionsMm: 'Khoảng cách đọc + thời gian ổn định: CHƯA ĐO — phải đo thật (xem dưới)',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT (K-B3): đọc khi bóng dừng trong khay, ánh sáng sân; thử cả khi vít tải đang chạy; tiêu chí đúng ≥9/10 mỗi màu. KHÔNG đọc trên bóng đang bị vít đẩy. Để tham số.',
    blockingTests: ['K-B3'],
    assembledCenter: [60, 140, 320],
    explodeVector: [-185, -35, 225],
    bboxSizeMm: [50, 50, 40],
    colorSwatch: '#2563eb',
    colorLabel: 'TCS3200 + giá PETG',
    assemblyStep: 7,
    fasteners: '4× vít M3×10 (TCS3200)',
    notes:
      'Điểm đọc màu phải là điểm bóng DỪNG thật ở cửa ra vít tải (không đọc trên bóng đang bị vít đẩy — §B.6 điều kiện 3). Nếu K-B3 trượt thì thêm cửa dừng ở cửa ra (như Mẫu A).',
    isPetg3d: true,
    stlPrintSpec: 'SL: 1 giá cảm biến PETG (chờ đo khoảng cách đọc K-B3)',
  },

  // === 1.4. CỤM THÁP XOAY + TAY + CỐC NHẢ (B12–B14) ===
  {
    id: 'B12',
    code: 'B12',
    groupName: '1.4 Tháp xoay',
    name: 'Tháp xoay (đế slew S1, ±180°)',
    shapeDesc: 'Đế xoay tròn + vòng bi xoay; trục tháp ở tâm thân, cột tháp lên tới trục tay Z=321',
    category: 'turret_arm',
    status: 'CHỐT',
    material: 'Đế nhôm/PETG + vòng bi thép',
    dimensionsMm: 'Xoay ±180° (tổng 360°) · Trục tháp (140, 140, Z=321 — THAM SỐ chờ duyệt O-1)',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT (phần cao độ trục + loại S1): cao độ trục tháp mô hình dùng 321 mm (tính lại để đóng R1/R2/cờ — xem thingbotSpecs.ts O-1; Lệnh 02 §2.3 ghi ≤221,8 mm theo giả định khác). Loại servo S1 chưa chốt (180°/360°/bánh răng 2:1, O-4). Tháp quét vi phạm R01 ở góc 24°–156° nếu xoay khi tay ở elev làm việc (góc phần tư trước 23,6°–66,4° theo Lệnh 02) — liên động DR-3.',
    blockingTests: ['V-29', 'V-9'],
    assembledCenter: [140, 140, 240],
    explodeVector: [0, 0, 275],
    bboxSizeMm: [90, 90, 200],
    colorSwatch: '#1e3a8a',
    colorLabel: 'Đế slew + MG996R S1',
    assemblyStep: 8,
    fasteners: '8× vít M3×14 (đế slew) + 4× vít M3×12 (S1)',
    notes:
      'Trục tháp phải ở cao ≤221,8 mm theo Lệnh 02 §2.3 MỚI tới được miệng lỗ — nhưng giới hạn đó giả định cốc hạ tới miệng lỗ ngay tâm lỗ (vi phạm R01, mép cốc 514,5 mm). Mô hình dùng trục 321 mm + kẹp giữa cột (O-1), chờ đội ý tưởng duyệt.',
    isPetg3d: true,
    stlPrintSpec: 'SL: 1 đế tháp PETG/nhôm (chờ chốt cao độ trục + loại S1)',
  },
  {
    id: 'B13',
    code: 'B13',
    groupName: '1.4 Tháp xoay',
    name: 'Tay 1 bậc (S2) — thanh tay thẳng ~350 mm',
    shapeDesc: 'Thanh tay thẳng 1 đoạn, tiết diện hộp (không thanh dẹt), góc làm việc 0–85° so với phương ngang',
    category: 'turret_arm',
    status: 'CHỐT',
    material: 'Nhôm hộp / Formex 10 mm (tiết diện hộp)',
    thicknessMm: 10,
    dimensionsMm: 'Dài ~350 mm · Góc làm việc 0–85° · Tay hiệu dụng ≤340 mm (giữ biên trường hợp xấu ≥10 mm)',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT (khối lượng tay + cốc): cân thật để tính mô-men S2 theo tải làm việc, không theo stall (G-P1-05, O-4). Ước tính lập kế hoạch: tay ~150 g; mô-men ngang ~5,5 kg·cm (bóng) / ~7,5 kg·cm (cờ) VƯỢT 3,76 kg·cm (40% stall MG996R) — S2 nhiều khả năng cần giảm tốc ≥2:1.',
    blockingTests: ['V-29', 'M-m', 'K-B5'],
    assembledCenter: [75, 75, 172],
    explodeVector: [0, -210, 275],
    bboxSizeMm: [140, 140, 300],
    colorSwatch: '#ea6c1e',
    colorLabel: 'Tay 350 mm',
    assemblyStep: 9,
    fasteners: '4× vít M3×12 vào đĩa nhôm 25T MG996R S2',
    notes:
      'Tầm với ngang tối đa khỏi mép thân ≤200 mm (cắm cờ / đặt bóng rãnh ngoài). Tư thế cất: tay gập chéo xuống góc trước-trái (yaw +45°, elev −58°), đầu tay ở (9, 9, 24) — trong bao 280×280.',
    isLaserFlat: true,
    isPetg3d: true,
    stlPrintSpec: 'SL: 1 thanh tay hộp 350 mm · PETG wall 1,2 mm, infill 35% (~150 g ước tính)',
  },
  {
    id: 'B14',
    code: 'B14',
    groupName: '1.4 Tháp xoay',
    name: 'Cốc nhả S3 (Ø~60 mm, gimbal tự giữ thăng bằng)',
    shapeDesc: 'Cốc tròn hở miệng ôm bóng Ø40; khớp gimbal giữ cốc luôn đứng khi tay nghiêng 0–85°',
    category: 'turret_arm',
    status: 'CHỐT',
    material: 'PETG in 3D',
    dimensionsMm: 'Ø~60 mm (rộng hơn bóng 20 mm, tha sai số ±10 mm) · Gắn GIMBAL (không gắn cứng — xem dưới)',
    parametricNote:
      'GHI RÕ THEO LỆNH 02 §2.5: cốc GIMBAL tự giữ thăng bằng (không gắn cứng). Nếu gắn cứng, ở góc tay cao cốc nghiêng gần thẳng đứng → bóng rơi khỏi cốc trước khi tới rãnh (F-B3). Thử mang bóng tay nâng 0→85°, 10/10 không rơi. Cao độ thả: ≤30 mm trên đáy rãnh (đặt, không thả rơi).',
    blockingTests: ['K-B5'],
    assembledCenter: [10, 10, 30],
    explodeVector: [0, -320, 415],
    bboxSizeMm: [60, 60, 50],
    colorSwatch: '#ea6c1e',
    colorLabel: 'Cốc nhả Ø60 + gimbal',
    assemblyStep: 9,
    fasteners: '1× trục gimbal M3 + 2× vít M2×10 (S3)',
    notes:
      'Cốc gắp 1 bóng từ điểm chờ (mágn trượt B09), ôm chắc không rơi khi tay nâng/hạ; nhả bóng xanh đúng rãnh R1/R2 (tha sai số ±10 mm), bóng cam đúng Khu Chữa Cháy. Tâm cốc khi cắm cờ ở 187–190 mm ngoài mặt trước (cửa sổ rộng 3 mm — đo theo mép cốc thì tổng dài 497–500 mm, biên chỉ 0–3 mm).',
    isPetg3d: true,
    stlPrintSpec: 'SL: 1 cốc Ø60 + khớp gimbal · PETG infill 35%',
  },

  // === 1.5. GIÁ GIỮ CỜ + CỜ (B15–B16) ===
  {
    id: 'B15',
    code: 'B15',
    groupName: '1.5 Cờ thi đấu',
    name: 'Giá giữ cờ gập (mặt trước, chung điểm chờ với máng B09)',
    shapeDesc: 'Giá đỡ cột cờ gập được ở mặt trước; khi thi đấu mở ra đưa cột cờ tới điểm chờ (Y=-188,5, Z=200)',
    category: 'laser_formex',
    status: 'CHƯA ĐO',
    material: 'Formex 10 mm / PETG in 3D',
    dimensionsMm: 'Vị trí + kích thước giá: CHƯA CÓ THIẾT KẾ — chưa đo, để tham số (xem dưới)',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT / CHỜ DUYỆT (O-2): cờ (cột 140 mm + vải 70–100 mm) cần chỗ ~150×45 mm trên thân 280×280 đã có vít tải Ø56 sát hông trái + khay 2 ngăn Z~300 + tháp xoay Ø700 quét — không còn mặt bằng nào đã định kích thước (S-P0-06). Mô hình ĐỀ XUẤT giá gập ở mặt trước, chung điểm chờ với máng trượt B09: khi cất gập sát mặt trước; khi thi đấu mở ra, cột cờ đứng ở (140, -188,5) với giữa cột ở Z=200 để cốc kẹp. Cách giữ cờ không rơi khi robot chạy/va chạm phải mô tả rõ. Đội ý tưởng duyệt trước khi chốt.',
    blockingTests: ['V-29'],
    assembledCenter: [140, 10, 230],
    explodeVector: [0, -260, 200],
    bboxSizeMm: [60, 30, 180],
    colorSwatch: '#8fd1a6',
    colorLabel: 'Giá cờ gập',
    assemblyStep: 10,
    fasteners: '2× bản lề gập + 1× chốt giữ + kẹp đàn hồi giữ cột cờ',
    notes:
      'Bước lấy cờ vào timeline lượt 4 (120–160 s): tay tháp lấy cờ từ giá như thế nào, mất bao nhiêu giây — trình diễn trong mô phỏng (từ lúc gắp cờ tới khi ấn cờ thẳng đứng vào lỗ Ø45, cờ đứng vững nghiêng ≤45° sau khi nhả).',
    isLaserFlat: true,
    isPetg3d: true,
    stlPrintSpec: 'SL: 1 giá cờ gập PETG (đề xuất — chờ duyệt)',
  },
  {
    id: 'B16',
    code: 'B16',
    groupName: '1.5 Cờ thi đấu',
    name: 'Cột cờ Ø10 + Lá cờ 2:3 + Đế Ø45 (nạp sẵn)',
    shapeDesc: 'Cột tròn Ø10 cao 140 mm, lá Quốc kỳ 90×60 mm (2:3), đế tròn vừa lỗ Ø45 sâu 30 mm CAD',
    category: 'flag',
    status: 'CHỐT',
    material: 'Cột nhựa/gỗ Ø10 + vải/giấy cờ đỏ sao vàng + đế PETG Ø42',
    dimensionsMm: `Cột Ø10 × 140 (luật 120–150) · Cờ 90×60 · Lỗ Ø45, sâu ${FLAG.holeDepthCadMm} mm CAD / ${FLAG.holeDepthRuleMm} mm luật`,
    parametricNote:
      'CHƯA ĐO (điểm kẹp trên cột + sâu lỗ thật): cốc kẹp GIỮA cột (đáy cột Z=130, đỉnh Z=270 khi cắm); sâu lỗ 30 mm CAD vs 45 mm luật — chờ V-29 & T2.',
    blockingTests: ['V-29', 'T2'],
    assembledCenter: [140, -10, 230],
    explodeVector: [225, -45, 220],
    bboxSizeMm: [100, 20, 160],
    colorSwatch: '#dc2626',
    colorLabel: 'Cờ đỏ sao vàng',
    assemblyStep: 10,
    fasteners: 'Kẹp đàn hồi ở giá gập B15 (cốc B14 kẹp giữa cột rút ra)',
    notes:
      'FAQ Câu 40: cờ nạp sẵn KHÔNG tính vào R01 lúc cất. Cờ cắm ở lượt 4 (120–160 s): tay tháp lấy cờ từ giá B15 rồi ấn thẳng đứng vào lỗ Ø45; sau khi cắm đứng vững, nghiêng ≤45°.',
  },

  // === 1.6. CỤM LEO (B17–B19) — CHƯA CHỨNG MINH (O-3) ===
  {
    id: 'B17',
    code: 'B17',
    groupName: '1.6 Cụm leo',
    name: 'Móc leo thụ động gập sát thân (họng ~30 mm)',
    shapeDesc: 'Móc hình móc câu gập sát thân; khi leo giơ lên móc qua thanh thang Ø20 ở cao 657,4 mm',
    category: 'climb',
    status: 'CHƯA ĐO',
    material: 'Thép/nhôm (móc chịu tải ~3 kg)',
    dimensionsMm: 'Chiều dài móc, hành trình, vị trí móc trên thân: CHƯA CÓ SỐ NÀO — chưa đo, để tham số',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT (O-3, S-P0-07): móc phải vươn từ đỉnh robot 450 mm lên xà 657,4 mm: tối thiểu 207,4 mm + phần qua ống Ø20. Móc lên tới thanh bằng gì CHƯA MÔ TẢ (lò xo bị cấm RC04, servo hết cổng trừ S5 dự phòng, tay đòn cơ khí chưa vẽ). Đỉnh móc khi giơ tới ~667 mm; đỉnh khi treo ~697 mm (<850, biên ~150 mm). HOẶC hoãn leo theo phép thử T4.',
    blockingTests: ['K-B4', 'K-B6', 'T4'],
    assembledCenter: [140, 260, 430],
    explodeVector: [0, 220, 180],
    bboxSizeMm: [40, 30, 60],
    colorSwatch: '#94a3b8',
    colorLabel: 'Móc thép (chưa đo)',
    assemblyStep: 11,
    fasteners: '1× trục móc M3 + chốt hãm (KHÔNG dùng chốt pawl — đã fail 2 lần ở v3)',
    notes:
      'Bỏ tên "càng giữ leo chống lật SG90" (sai brief — U2-B2-P0-09). Móc thụ động gập sát thân + tời vít vô tận M4 tự khóa. Thử móc lên thanh thật, treo 30 s không trượt/tuột (K-B6).',
  },
  {
    id: 'B18',
    code: 'B18',
    groupName: '1.6 Cụm leo',
    name: 'Tời leo vít vô tận M4 + trống tời (thông số ren CHƯA ĐO)',
    shapeDesc: 'Vít vô tận + bánh vít + trống cuốn cáp; tự khóa khi ngắt điện, không dùng chốt pawl',
    category: 'climb',
    status: 'CHƯA ĐO',
    material: 'Thép (vít/bánh vít), nhôm (trống)',
    dimensionsMm: 'Thông số ren đầy đủ: CHƯA ĐO — phải đo thật (góc nâng, tỉ số, mô-đun)',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT (O-3, F-B0, G-P0-01): không có góc nâng, tỉ số, mô-đun nào → không tính được tự khóa, không kết luận được. Cửa sổ lực–tốc độ KHÔNG CÓ NGHIỆM với số hiện tại (cần ≥18,8:1 để đủ lực; leo 650 mm trong 20 s chỉ cho phép ≤6,4:1; ở 7,35:1 leo mất 22,8 s chưa kể móc + di chuyển). Studio phải đo/tính lại và báo cáo: nếu không có tỉ số nào thỏa cả hai thì báo lại đội ý tưởng, không tự sửa timeline — phương án dự phòng là hoãn leo (242đ → 220đ).',
    blockingTests: ['K-B4', 'T4'],
    assembledCenter: [140, 140, 420],
    explodeVector: [180, 180, 180],
    bboxSizeMm: [80, 80, 60],
    colorSwatch: '#94a3b8',
    colorLabel: 'Tời vít vô tận (chưa đo)',
    assemblyStep: 11,
    fasteners: '4× vít M3×14 (vỏ tời) + 2× vít M3×30 (M4)',
    notes:
      'Tự khóa khi ngắt điện phải chứng minh bằng phép thử T4 (treo tải thật 30 s không tụt). Không dùng chốt pawl (đã fail 2 lần ở v3). Trống tời r=10 mm (tham số).',
    isPetg3d: true,
    stlPrintSpec: 'SL: 1 bánh vít + trống tời (chờ đo thông số ren thật)',
  },
  {
    id: 'B19',
    code: 'B19',
    groupName: '1.6 Cụm leo',
    name: 'Cáp tời + ròng rọc dẫn cáp',
    shapeDesc: 'Cáp thép + ròng rọc dẫn từ trống tời B18 lên móc B17',
    category: 'climb',
    status: 'CHƯA ĐO',
    material: 'Cáp thép; ròng rọc PETG/nhôm',
    dimensionsMm: 'Đường kính ròng rọc, góc ôm cáp, vật liệu móc, hình dạng móc: CHƯA ĐO — phải đo thật',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT (F-B5): không tính được lực giữ cáp theo công thức capstan khi chưa có số. Tiêu chí: móc thử lên thanh thật, treo 30 s không trượt/tuột (K-B4/K-B6). Để tham số.',
    blockingTests: ['K-B4', 'K-B6', 'T4'],
    assembledCenter: [140, 200, 450],
    explodeVector: [-180, 180, 120],
    bboxSizeMm: [40, 120, 40],
    colorSwatch: '#94a3b8',
    colorLabel: 'Cáp thép + ròng rọc',
    assemblyStep: 11,
    fasteners: '1× kẹp cáp M3 + ốc căng cáp',
    notes: 'Cáp nối trống tời B18 với móc B17 qua ròng rọc dẫn. Kiểm tra cáp không cạ vào tháp xoay khi tời kéo.',
    isPetg3d: true,
    stlPrintSpec: 'SL: 1 ròng rọc dẫn cáp (chờ đo Ø thật)',
  },

  // === 1.7. ĐIỆN + TRUYỀN ĐỘNG + BÁNH XE (B20–B22, B24) ===
  {
    id: 'B20',
    code: 'B20',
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
    assemblyStep: 4,
    fasteners: '4× trụ đồng M3×12 + 4× vít M3×8 trượt trong rãnh',
    notes:
      'Đặt phía sau ở Z=178 mm hỗ trợ cân bằng trọng tâm CoG (G-P2-06); nối đủ M1–M4, S1–S5, TCS3200, PS2. Vị trí pin/mạch ghi tọa độ vào bản vẽ.',
    isPetg3d: true,
    stlPrintSpec: 'SL: 1 khung gá rãnh trượt ±15 mm · PETG infill 30% (chờ đo V-1)',
  },
  {
    id: 'B21',
    code: 'B21',
    groupName: '1.7 Điện tử & Pin',
    name: 'Pin 2S (2×18650 ≤9V) + Khay pin PETG',
    shapeDesc: 'Khay PETG giữ chắc 2 cell 18650 nối tiếp (cấm hàn trực tiếp cực pin RE03)',
    category: 'electronics',
    status: 'CHỐT',
    material: 'Khay PETG (STL) + 2 cell 18650 chuẩn Ø18×65 + công tắc',
    dimensionsMm: 'Cell chuẩn Ø18×65 · Tọa độ khay (X=140, Y=230, Z=56) — đo cell & cân M-m',
    parametricNote:
      'CHƯA ĐO (phần cell thật): Ø18×65 là số chuẩn cell (phải đo lại cell thật có mạch bảo vệ hay không) và tinh chỉnh tọa độ Y sau khi cân CoG thật (M-m, G-P2-06).',
    blockingTests: ['M-m'],
    assembledCenter: [140, 230, 56],
    explodeVector: [0, 120, -125],
    bboxSizeMm: [78, 44, 24],
    colorSwatch: '#166534',
    colorLabel: 'Pin 2S 18650',
    assemblyStep: 4,
    fasteners: '2× vít M3×10 vào tấm đáy B01 + dây rút an toàn',
    notes: 'Đúng 2 cell 18650 nối tiếp (≤9 V danh định), trong khay/gá chắc chắn, cấm hàn dây trực tiếp vào cực pin, không thay pin trong trận. Đặt thấp sát đáy B01 (Z=56) và lùi sau (Y=230) để hạ CoG.',
    isPetg3d: true,
    stlPrintSpec: 'SL: 1 khay giữ pin 2S · PETG infill 35% (đo cell thật trước khi in)',
  },
  {
    id: 'B22',
    code: 'B22',
    groupName: '1.7 Điện tử & Pin',
    name: '2 bộ Bánh dẫn động nhựa + Động cơ TT (M1/M2) + Gá TT',
    shapeDesc: '2 bộ trái/phải gồm bánh nhựa (cấm gai cứng RC01), TT Thing Edges và gá giữ TT',
    category: 'motor_drive',
    status: 'CHƯA ĐO',
    material: 'Bánh nhựa Ø~65 (cấm gai cứng RC01) + 2× TT M1/M2 + Gá PETG (STL)',
    dimensionsMm: '2 bộ (M1/M2) · Kích thước TT (tham khảo cũ 70×22×18), Ø bánh & Y chưa đo',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT: kích thước TT thật (V-3), vị trí bánh theo Y ảnh hưởng mép trước tì chân núi (S-P2-02), bán kính quay đầu / wheelbase-track (S-P2-03) và ma sát EVA–bánh xe M-μ1 (≥0,30) đều chưa đo.',
    blockingTests: ['V-3', 'M-μ1', 'K-B6'],
    assembledCenter: [140, 208, 32],
    explodeVector: [0, 160, -90],
    bboxSizeMm: [272, 70, 65],
    colorSwatch: '#eab308',
    colorLabel: 'Bánh nhựa + TT M1/M2',
    assemblyStep: 3,
    fasteners: '4× vít M3×30 + 2× vít M3×10 khóa trục TT',
    notes:
      'Mép ngoài 2 bánh đặt âm trong hốc đáy B01 (tổng rộng ≤280 mm). Đúng 4 TT tối đa (M1/M2 chạy, M3 hút+vít, M4 tời). Không cắt gá TT theo số 70×22×18 cũ trước khi đo V-3.',
    isPetg3d: true,
    stlPrintSpec: 'SL: 2 gá giữ TT M1/M2 · PETG infill 45% (chờ đo TT thật V-3)',
  },
  {
    id: 'B24',
    code: 'B24',
    groupName: '1.7 Điện tử & Pin',
    name: 'Servo S1/S2/S3/S4 (+ S5 dự phòng) — 5 servo tối đa',
    shapeDesc: 'Nhóm servo: S1 slew tháp, S2 tay 1 bậc, S3 cốc nhả, S4 nắp lật, S5 dự phòng trống',
    category: 'electronics',
    status: 'CHƯA ĐO',
    material: 'Servo SG90/MG996R (mua sẵn)',
    dimensionsMm: 'Bảng cổng §B.4: S1 ±180°, S2 0–85°, S3 cốc nhả, S4 nắp lật, S5 dự phòng trống',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT (O-4): loại servo từng cổng (đặc biệt S1: 180° hay 360° hay bánh răng 2:1) và kích thước thật servo (V-9: stall + kích thước thật SG90/MG996R, kiểm tra 180°/360°; tiêu chí stall MG996R ≥9,4 kg·cm, ghi số thật). Không tự thêm cổng/cảm biến/công tắc — S5 chỉ dùng khi đội ý tưởng đồng ý; mọi thay đổi linh kiện điện tử phải báo BTC phê duyệt (RE05).',
    blockingTests: ['V-9'],
    assembledCenter: [140, 140, 300],
    explodeVector: [220, 0, 220],
    bboxSizeMm: [120, 120, 120],
    colorSwatch: '#1e3a8a',
    colorLabel: 'Servo S1–S5',
    assemblyStep: 8,
    fasteners: '8× vít M3×14 (S1/S2) + 4× vít M2×8 (S3/S4)',
    notes:
      'Trong mô hình 3D: thân S1 đặt ở đế tháp B12, thân S4 ở khay B09; thân S2 gắn trên tay B13, thân S3 gắn trên cốc B14 (bấm vào tay/cốc vẫn hiện B24). S5 dự phòng trống — không tự giao thêm chức năng khi chưa họp.',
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
 * 8 LASER-CUT FLAT PLATE DRAWINGS (§4.1 — CG-3)
 * Origin (0,0) = front-left corner of each plate, unit = mm, tolerance ±0,5 mm.
 * Plates with status 'CHƯA ĐO' carry explicit "CHỜ ĐO THẬT — CHƯA CẮT" banners!
 */
export const LASER_PLATE_DRAWINGS: LaserPlateDrawingSpec[] = [
  {
    partId: 'B01',
    code: 'B01',
    name: 'Tấm đáy khung chính',
    status: 'CHỐT',
    material: 'Formex 10 mm',
    thicknessMm: 10,
    widthMm: 280,
    heightMm: 280,
    toleranceMm: '±0,5 mm',
    originNote: 'Gốc (0,0) góc trước-trái tấm; mặt trên hướng lên trong khung',
    matingNote: 'Bắt vách B02 (M3×16), tấm nóc B03, khay pin B21, bánh B22, máng B09.',
    cutouts: [
      { label: 'Hốc bánh trái B22', x: 0, y: 173, w: 38, h: 70 },
      { label: 'Hốc bánh phải B22', x: 242, y: 173, w: 38, h: 70 },
      { label: 'Khe ống vít B04', x: 0, y: 112, w: 56, h: 56 },
    ],
    holes: [
      { label: 'B02-FL', x: 14, y: 14, diameter: 3.2 },
      { label: 'B02-FR', x: 266, y: 14, diameter: 3.2 },
      { label: 'B02-RL', x: 14, y: 266, diameter: 3.2 },
      { label: 'B02-RR', x: 266, y: 266, diameter: 3.2 },
      { label: 'B21-1', x: 115, y: 230, diameter: 3.2 },
      { label: 'B21-2', x: 165, y: 230, diameter: 3.2 },
      { label: 'B22-L', x: 52, y: 208, diameter: 3.2 },
      { label: 'B22-R', x: 228, y: 208, diameter: 3.2 },
    ],
  },
  {
    partId: 'B02',
    code: 'B02',
    name: 'Vách thân / thành bao (×4 tấm)',
    status: 'CHỐT',
    material: 'Formex 10 mm',
    thicknessMm: 10,
    widthMm: 280,
    heightMm: 440,
    toleranceMm: '±0,5 mm',
    originNote: 'Gốc (0,0) góc trước-dưới tấm; cắt 4 tấm (trước/sau/trái/phải)',
    matingNote: 'Bắt vào B01 & B03; vách hông trái khoét lỗ ôm ống vít B04 Ø56.',
    cutouts: [{ label: 'Lỗ ôm ống vít B04 Ø56 (vách trái)', x: 112, y: 0, w: 56, h: 300 }],
    holes: [
      { label: 'Đáy-1', x: 50, y: 12, diameter: 3.2 },
      { label: 'Đáy-2', x: 150, y: 12, diameter: 3.2 },
      { label: 'Đáy-3', x: 250, y: 12, diameter: 3.2 },
      { label: 'Nắp-1', x: 50, y: 428, diameter: 3.2 },
      { label: 'Nắp-2', x: 150, y: 428, diameter: 3.2 },
      { label: 'Nắp-3', x: 250, y: 428, diameter: 3.2 },
    ],
  },
  {
    partId: 'B03',
    code: 'B03',
    name: 'Tấm nóc / sàn đỡ tháp + khay',
    status: 'CHƯA ĐO',
    material: 'Formex 10 mm',
    thicknessMm: 10,
    widthMm: 280,
    heightMm: 280,
    toleranceMm: '±0,5 mm',
    originNote: 'Gốc (0,0) góc trước-trái tấm; lỗ trục tháp để tham số',
    matingNote: 'Bắt vào 4 vách B02; đỡ đế tháp B12 + khay B09.',
    parametricWarning: 'CHỜ ĐO THẬT — CHƯA CẮT: Vị trí lỗ trục tháp chờ đo V-29 (O-1: trục 321 mm chờ duyệt).',
    cutouts: [],
    holes: [
      { label: 'B02-FL', x: 14, y: 14, diameter: 3.2 },
      { label: 'B02-FR', x: 266, y: 14, diameter: 3.2 },
      { label: 'B02-RL', x: 14, y: 266, diameter: 3.2 },
      { label: 'B02-RR', x: 266, y: 266, diameter: 3.2 },
      { label: 'Trục tháp (tham số)', x: 140, y: 140, diameter: 8.0 },
    ],
  },
  {
    partId: 'B07',
    code: 'B07',
    name: 'Scoop hút hông (bản trải cắt phẳng)',
    status: 'CHƯA ĐO',
    material: 'Formex 10 mm',
    thicknessMm: 10,
    widthMm: 120,
    heightMm: 80,
    toleranceMm: '±0,5 mm',
    originNote: 'Gốc (0,0) mép trước-trái scoop; uốn cong ôm con lăn',
    matingNote: 'Bắt lên hông trái B02; miệng scoop rộng 120 mm, khe sàn ~5 mm.',
    parametricWarning: 'CHỜ ĐO THẬT — CHƯA CẮT: Chiều dài/rộng scoop + Ø con lăn chờ thử scoop thật (S-P1-11).',
    cutouts: [],
    holes: [
      { label: 'Trục con lăn (chờ đo)', x: 60, y: 30, diameter: 8.0 },
      { label: 'M3-1', x: 12, y: 10, diameter: 3.2 },
      { label: 'M3-2', x: 108, y: 10, diameter: 3.2 },
    ],
  },
  {
    partId: 'B08',
    code: 'B08',
    name: 'Nắp cửa xả sự cố chân ống vít',
    status: 'CHỐT',
    material: 'Mica trong 5 mm',
    thicknessMm: 5,
    widthMm: 70,
    heightMm: 70,
    toleranceMm: '±0,5 mm',
    originNote: 'Gốc (0,0) góc trước-trái nắp; mở được bằng tay',
    matingNote: 'Bắt bản lề vào chân ống B04; nắp ≥60 mm để lấy bóng Ø40 ra.',
    cutouts: [],
    holes: [
      { label: 'Bản lề-1', x: 10, y: 10, diameter: 3.2 },
      { label: 'Bản lề-2', x: 60, y: 10, diameter: 3.2 },
      { label: 'Chốt cài', x: 35, y: 60, diameter: 3.2 },
    ],
  },
  {
    partId: 'B09',
    code: 'B09',
    name: 'Đáy & Thành khay chờ 2 ngăn (Z~300)',
    status: 'CHỐT',
    material: 'Formex 10 mm',
    thicknessMm: 10,
    widthMm: 140,
    heightMm: 120,
    toleranceMm: '±0,5 mm',
    originNote: 'Gốc (0,0) góc trước-trái khay; lòng mỗi ngăn 44 mm (Ø40 + 2 mm/bên)',
    matingNote: 'Đặt cạnh cửa ra vít tải B04 tại Z~300; bắt nắp lật B10 + TCS3200 B11 + máng trượt gập.',
    cutouts: [],
    holes: [
      { label: 'Trục nắp S4 (B10)', x: 70, y: 54, diameter: 4.0 },
      { label: 'M3-FL', x: 12, y: 15, diameter: 3.2 },
      { label: 'M3-FR', x: 128, y: 15, diameter: 3.2 },
      { label: 'M3-RL', x: 12, y: 105, diameter: 3.2 },
      { label: 'M3-RR', x: 128, y: 105, diameter: 3.2 },
    ],
  },
  {
    partId: 'B15',
    code: 'B15',
    name: 'Giá giữ cờ gập (mặt trước)',
    status: 'CHƯA ĐO',
    material: 'Formex 10 mm',
    thicknessMm: 10,
    widthMm: 60,
    heightMm: 180,
    toleranceMm: '±0,5 mm',
    originNote: 'Gốc (0,0) chân trước-dưới giá; gập sát mặt trước khi cất',
    matingNote: 'Bắt bản lề vào mặt trước B02; kẹp đàn hồi giữ cột cờ Ø10; mở ra đưa cột tới điểm chờ (Y=-188,5, Z=200).',
    parametricWarning: 'CHỜ ĐO THẬT — CHƯA CẮT: Vị trí + kích thước giá chờ đội ý tưởng duyệt (O-2, S-P0-06).',
    cutouts: [],
    holes: [
      { label: 'Bản lề-1', x: 10, y: 10, diameter: 3.2 },
      { label: 'Bản lề-2', x: 50, y: 10, diameter: 3.2 },
      { label: 'Chốt giữ', x: 30, y: 170, diameter: 3.2 },
    ],
  },
  {
    partId: 'B20',
    code: 'B20',
    name: 'Gá rãnh trượt mạch ThingBot (±15 mm)',
    status: 'CHƯA ĐO',
    material: 'Formex 10 mm',
    thicknessMm: 10,
    widthMm: 116,
    heightMm: 88,
    toleranceMm: '±0,5 mm',
    originNote: 'Gốc (0,0) góc trước-trái gá; rãnh trượt ±15 mm, không khoan lỗ cố định',
    matingNote: 'Bắt lên vách sau B02; mạch ThingBot trượt trong rãnh khớp lỗ thật V-1.',
    parametricWarning: 'CHỜ ĐO THẬT — CHƯA CẮT: Rãnh chờ đo kích thước mạch thật V-1.',
    cutouts: [
      { label: 'Rãnh trượt 1 (±15)', x: 28, y: 29, w: 30, h: 4 },
      { label: 'Rãnh trượt 2 (±15)', x: 28, y: 59, w: 30, h: 4 },
    ],
    holes: [
      { label: 'M3-1', x: 10, y: 10, diameter: 3.2 },
      { label: 'M3-2', x: 106, y: 10, diameter: 3.2 },
      { label: 'M3-3', x: 10, y: 78, diameter: 3.2 },
      { label: 'M3-4', x: 106, y: 78, diameter: 3.2 },
    ],
  },
];

/**
 * R01 BOUNDING BOX VERIFICATION TABLE (Lệnh 02 §4.5 — CG-8)
 * Đo từ datum xấu nhất (mặt trước nhất thật: mép cốc/bánh/khung) + dung sai worst-case
 * (laser ±0,5 mm, lắp ±1 mm; sân R07 ±25 mm ghi riêng). CÓ ĐIỀU KIỆN = đạt với điều kiện ghi trong ghi chú.
 */
export const R01_AUDIT_ROWS: R01AuditRow[] = [
  {
    poseId: 'stowed',
    poseName: 'Thu gọn (Xuất phát)',
    datum: 'Mép ngoài thân/bánh đến mép cốc Ø60 (tính tới mép thật, như tư thế cờ)',
    widthX: 295.6,
    lengthY: 295.6,
    worstCaseLenY: 297.1,
    heightZ: 450,
    limitSummary: '≤300×300×850',
    marginMm: 4.4,
    worstMarginMm: 2.9,
    status: 'CÓ ĐIỀU KIỆN',
    note: 'Tay gập chéo xuống góc trước-trái (yaw +45°, elev −59,5°), đầu cốc ở (14,4, 14,4, 19,4) — cốc Ø60 vừa trong bao 295,6×295,6 mm, đáy cốc cách sàn 2,4 mm. HIỆU CHỈNH 02/12: elev −58° cho bao 301,2×301,2 mm — VI PHẠM R01 1,2 mm (bản cũ đo tới TÂM cốc nên ghi sai 280 mm). Biên chỉ 4,4 mm — bắt buộc giữ đúng elev −59,5° ±0,5° khi cất.',
  },
  {
    poseId: 'flag',
    poseName: 'Tay vươn cắm cờ (tâm cốc 187–190 mm ngoài mặt trước)',
    datum: 'Mặt sau robot (280) → mép trước nhất thật của cốc Ø60 (tâm cốc + 30 mm)',
    widthX: 280,
    lengthY: 498.5,
    worstCaseLenY: 500.0,
    heightZ: 450,
    limitSummary: '≤500 một chiều × 300 × 850',
    marginMm: 1.5,
    worstMarginMm: 0.0,
    status: 'CÓ ĐIỀU KIỆN',
    note: 'ĐO THEO MÉP CỐC (không phải tâm cốc): tâm cốc 188,5 + bán kính cốc 30 = 218,5 ngoài mặt trước → tổng 498,5 mm, biên danh nghĩa chỉ 1,5 mm, worst-case 0,0 mm. Bảng §4.5 Lệnh 02 ghi "467–470 mm, biên 30–33 mm" là đo tới TÂM cốc — mâu thuẫn quy tắc "mặt trước nhất thật", đã sửa ở đây. CẢNH BÁO R07 ±25 mm: biên này < 25 mm — bắt buộc đo V-29 & căn mặt trước vuông góc chân núi. Phương án nới biên: rãnh kẹp cờ ở mép cốc (đưa tâm cốc về ~175 mm, biên ~15 mm) hoặc rút tay hiệu dụng ≤340 mm — chờ đội quyết.',
  },
  {
    poseId: 'reach_r2',
    poseName: 'Tay vươn đặt bóng xa nhất (R2)',
    datum: 'Mặt sau (280) → mép trước nhất của cốc ở tư thế đặt R2 (tâm cốc 126,7 mm ngoài mặt trước)',
    widthX: 280,
    lengthY: 436.7,
    worstCaseLenY: 438.2,
    heightZ: 380,
    limitSummary: '≤500 một chiều × 300 × 850',
    marginMm: 63.3,
    worstMarginMm: 61.8,
    status: 'ĐẠT',
    note: 'Tâm cốc tới gần nhất 8,8 mm so với tâm rãnh R2 (Y=-120, Z=100); cốc thấp hơn tâm rãnh 5,7 mm — bóng tự lăn vào rãnh, cần thử K-B5 (≥9/10 đúng rãnh). Hạ cốc sát đáy rãnh rồi mới mở; tránh tầng trang trí đáy 40 mm (0đ).',
  },
  {
    poseId: 'turret_sweep',
    poseName: 'Tháp xoay góc 23,6°–66,4° (tay chưa dựng) — TƯ THẾ CẤM',
    datum: 'Bao hình khi tay lệch góc θ so với trục dọc thân, tay duỗi ngang (elev 0°)',
    widthX: 387,
    lengthY: 443,
    worstCaseLenY: 445,
    heightZ: 450,
    limitSummary: '≤300 chiều còn lại (trong trận chỉ mở rộng MỘT chiều tới 500)',
    marginMm: -87,
    worstMarginMm: -87,
    status: 'VI PHẠM',
    note: 'VI PHẠM R01 nếu xoay khi tay ở elev làm việc thấp (−20,2°): θ=30° → 334×455 mm; θ=45° → 403×403 mm — cả 2 chiều >300 mm. Quét đầy đủ yaw 0–180°: vi phạm 24°–156° (góc phần tư trước 24°–66° khớp Lệnh 02 §2.2 ghi 23,6°–66,4°; nửa sau vi phạm phía sau thân). LIÊN ĐỘNG DR-3: chỉ xoay khi tay dựng ≥66,4° (tầm ngang còn ≤140 mm) HOẶC tay đã thu đúng tư thế cất (elev ≈ −59,5°, yaw 45° — quét 0 vi phạm). "Thu" KHÔNG có nghĩa elev ≤ −50° chung chung: ở −50° cửa sổ vi phạm vẫn rộng 36–144°. Mô phỏng + bảng R01 này KHÔNG giấu vi phạm — tư thế này bị cấm bằng liên động phần mềm, quét kiểm tra trong tab Kiểm tra.',
  },
  {
    poseId: 'climb',
    poseName: 'Đang leo (treo dưới thanh 657,4 mm)',
    datum: 'Mặt sàn → đỉnh móc khi treo (~697 mm); thân treo ~620 mm',
    widthX: 280,
    lengthY: 280,
    worstCaseLenY: 281.5,
    heightZ: 697,
    limitSummary: '≤850 cao',
    marginMm: 153,
    worstMarginMm: 151.5,
    status: 'CÓ ĐIỀU KIỆN',
    note: 'Chiều cao ĐẠT với biên ~150 mm — NHƯNG leo chưa chứng minh được (O-3): cửa sổ lực–tốc độ không có nghiệm, tự khóa chưa chứng minh, móc chưa mô tả. Ghi cả tư thế móc đang giơ khi robot còn trên sàn (móc tới ~667 mm). Phép thử T4 quyết định giữ hay hoãn leo.',
  },
  {
    poseId: 'worst_case',
    poseName: 'Trường hợp xấu (tháp tâm thân, tay 350 mm duỗi ngang về trước)',
    datum: 'Mặt sau (280) → mép cốc khi tay ngang 0° về trước (tâm cốc 210 + bán kính 30)',
    widthX: 280,
    lengthY: 520,
    worstCaseLenY: 521.5,
    heightZ: 450,
    limitSummary: '≤500 một chiều',
    marginMm: -20,
    worstMarginMm: -21.5,
    status: 'VI PHẠM',
    note: 'VI PHẠM R01 nếu tay duỗi ngang 0° về trước — tư thế này KHÔNG BAO GIỜ dùng trong mô phỏng/timeline (tay làm việc ở elev −20°…−54°). Điều kiện brief: tháp lùi ≥150 mm khỏi mép trước HOẶC tay hiệu dụng ≤340 mm để giữ biên trường hợp xấu ≥10 mm — nhưng rút tay ≤340 mm làm cờ thiếu tầm với (O-1), chờ đội quyết.',
  },
];

/** Port Budget Table (§B.4, RE02, RE05: 4 TT + 5 Servo, S5 dự phòng trống) */
export const PORT_BUDGET_ROWS: PortBudgetRow[] = [
  { port: 'M1', partRef: 'B22', device: 'Động cơ TT chạy trái', modelType: 'TT Thing Edges (đo V-3)', task: 'Dẫn động bánh nhựa trái', status: 'Đang dùng' },
  { port: 'M2', partRef: 'B22', device: 'Động cơ TT chạy phải', modelType: 'TT Thing Edges (đo V-3)', task: 'Dẫn động bánh nhựa phải', status: 'Đang dùng' },
  { port: 'M3', partRef: 'B07/B05/B23', device: 'Động cơ TT con lăn hút + vít tải đứng', modelType: 'TT Thing Edges (đo V-3)', task: 'CHUNG qua dây đai B23, đồng bộ nhịp cấp–nâng; vít cần ≥133,3 rpm', status: 'Đang dùng' },
  { port: 'M4', partRef: 'B18', device: 'Động cơ TT tời leo (vít vô tận)', modelType: 'TT Thing Edges (đo V-3)', task: 'Tời leo tự khóa, không pawl — CHƯA CHỨNG MINH (O-3, T4)', status: 'Đang dùng' },
  { port: 'S1', partRef: 'B12/B24', device: 'Servo tháp xoay (slew)', modelType: 'CHƯA CHỐT: 180° / 360° / bánh răng 2:1 (đo V-9)', task: 'Xoay tháp ±180° (tổng 360°); ±90° là đủ nhu cầu thực', status: 'CHƯA CHỐT' },
  { port: 'S2', partRef: 'B13/B24', device: 'Servo tay 1 bậc', modelType: 'MG996R 180° (stall datasheet 9,4 kg·cm — đo V-9)', task: 'Nâng/hạ tay 350 mm (0–85°); nhiều khả năng cần giảm tốc ≥2:1 (O-4)', status: 'Đang dùng' },
  { port: 'S3', partRef: 'B14/B24', device: 'Servo cốc nhả (gimbal)', modelType: 'SG90 180° (đo V-9)', task: 'Mở/đóng cốc Ø60; gimbal giữ cốc luôn đứng', status: 'Đang dùng' },
  { port: 'S4', partRef: 'B10/B24', device: 'Servo nắp lật khay chờ', modelType: 'SG90 180° (đo V-9)', task: 'Gạt phân luồng cam/xanh; mặc định gạt cam nếu đọc lỗi', status: 'Đang dùng' },
  { port: 'S5', partRef: '—', device: '(DỰ PHÒNG — chưa gán)', modelType: 'SG90 dự phòng', task: 'Giữ trống cho sửa chữa sau thử nghiệm; không tự giao thêm chức năng khi chưa họp', status: 'Dự phòng trống' },
  { port: 'IO / PS2 / PWR', partRef: 'B20/B21/B11', device: 'ThingBot + PS2 + TCS3200 + Pin 2S', modelType: 'Bắt buộc V4 · 2×18650 ≤9V (RE03)', task: 'Không tự thêm cổng/cảm biến/công tắc ngoài RE05', status: 'Đủ 4 TT + 5 Servo (S5 trống)' },
];

/**
 * Turret + Arm Mass & Torque Budget (G-P1-05 / O-4)
 * Khối lượng là ƯỚC TÍNH LẬP KẾ HOẠCH — CHƯA ĐO (cân thật M-m). Mô-men tính theo tải làm việc,
 * không theo stall. Tay 350 mm + cốc: mô-men ngang ~5,5 kg·cm (bóng) / ~7,5 kg·cm (cờ)
 * VƯỢT 3,76 kg·cm (40% stall MG996R 9,4) — S2 nhiều khả năng cần giảm tốc ≥2:1.
 * Ở tư thế làm việc −42°…−54° (cos 0,59–0,74) mô-men còn ~3,3–4,1 kg·cm — vẫn sát/vượt giới hạn.
 */
export const ARM_MASS_ROWS: ArmMassRow[] = [
  { partCode: 'B12', name: 'Đế slew + cột tháp + vòng bi (trên trục, CoG ~0)', estMassG: 180, cogFromShoulderMm: 0, torqueKgCmAtHoriz: 0, measureNote: 'Cân thật bằng cân nhà bếp ±1 g (M-m)' },
  { partCode: 'B13', name: 'Tay 1 bậc 350 mm (nhôm hộp/Formex, CoG ~175 mm)', estMassG: 150, cogFromShoulderMm: 175, torqueKgCmAtHoriz: 2.63, measureNote: 'Cân thật riêng đoạn B13 (M-m)' },
  { partCode: 'B14 (S3)', name: 'Cốc nhả Ø60 + gimbal + SG90 S3', estMassG: 80, cogFromShoulderMm: 350, torqueKgCmAtHoriz: 2.8, measureNote: 'Cân thật sau khi in PETG (M-m)' },
  { partCode: 'Bóng Ø40', name: 'Bóng bàn thi đấu 40+ (tải hữu ích)', estMassG: 2.7, cogFromShoulderMm: 350, torqueKgCmAtHoriz: 0.09, measureNote: 'Luật V4: 2,7 g chuẩn' },
  { partCode: 'B16 (cờ)', name: 'Cột cờ Ø10×140 + lá cờ (kẹp giữa cột)', estMassG: 60, cogFromShoulderMm: 350, torqueKgCmAtHoriz: 2.06, measureNote: 'Cân thật cột + lá cờ (M-m)' },
  { partCode: 'B24 (S2)', name: 'Servo tay MG996R S2 tại trục (CoG ~0)', estMassG: 55, cogFromShoulderMm: 0, torqueKgCmAtHoriz: 0, measureNote: 'Kiểm tra khối lượng & stall thật V-9' },
];

export const ARM_MASS_SUMMARY = {
  totalEstMassG: Number(ARM_MASS_ROWS.reduce((s, r) => s + r.estMassG, 0).toFixed(1)),
  limitMassG: 500,
  /** Mô-men ngang lớn nhất khi tay duỗi ngang hoàn toàn (mang bóng: 2,63+2,80+0,09 = 5,52; mang cờ: 2,63+2,80+2,06 = 7,49). */
  estWorstHorizTorqueKgCm: 7.49,
  workingTorqueLimit40PctKgCm: 3.76, // 40% of 9.4 kg·cm datasheet (V-9 unmeasured)
  note: 'Mô-men tay duỗi ngang hoàn toàn ~5,5 kg·cm (mang bóng) / ~7,5 kg·cm (mang cờ) VƯỢT 3,76 kg·cm (40% stall MG996R datasheet) — S2 nhiều khả năng cần giảm tốc ≥2:1 (không tự đổi servo, RE05). Ở tư thế làm việc −42°…−54° (cos 0,59–0,74) mô-men còn ~3,3–4,1 kg·cm — vẫn sát/vượt giới hạn. BẮT BUỘC cân thật M-m & đo stall V-9 rồi chốt tỉ số giảm tốc S2 (O-4). Khối lượng trên là ước tính lập kế hoạch, CHƯA ĐO.',
};

/** Pin & ThingBot CoG Coordinates (§B.4, G-P2-06) */
export const ELECTRONICS_COG_ROWS: ElectronicsCogRow[] = [
  {
    partCode: 'B20',
    name: 'Mạch ThingBot + đầu nhận PS2 + gá rãnh ±15 mm',
    coordMm: 'X = 140, Y = 215, Z = 178 mm',
    estMassG: 55,
    status: 'CHƯA ĐO',
    purpose: 'Lùi về nửa sau thân giúp giữ CoG gần tâm trục sau; rãnh chỉnh ±15 mm chờ đo V-1. Vít tải đứng sát hông trái làm trọng tâm lệch trái (chưa lượng hóa — ghi CoG sau khi cân M-m).',
  },
  {
    partCode: 'B21',
    name: 'Pin 2S (2×18650 ≤9V) + khay PETG',
    coordMm: 'X = 140, Y = 230, Z = 56 mm',
    estMassG: 105,
    status: 'CHƯA ĐO',
    purpose: 'Đặt thấp sát tấm đáy B01 và lùi sau làm đối trọng khi tay vươn cắm cờ / đặt R2.',
  },
];

/**
 * REAL-PRICED BOM MAPPING ALL 24 PARTS (CG-5)
 * Unmeasured / contingent items explicitly carry unitPriceVnd: null ("chưa có giá")!
 * Chỉ mua mạch ThingBot + động cơ TT từ Thing Edges; khung và cơ cấu học sinh tự chế, không mua kit.
 */
export const BOM_ITEMS: BomItem[] = [
  {
    code: 'BOM-01',
    partRefs: 'B20, B22, B07(M3), B18(M4)',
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
    partRefs: 'B24 (S1/S2)',
    name: 'Servo MG996R 180° bánh răng kim loại + đĩa nhôm 25T',
    spec: 'Tháp xoay S1 & tay 1 bậc S2 (stall datasheet 9,4 kg·cm @6V — đo thật V-9)',
    material: 'Kim loại / ABS',
    unit: 'Cái',
    qty: 2,
    unitPriceVnd: 85000,
    source: 'Hshop / NShop VN',
  },
  {
    code: 'BOM-03',
    partRefs: 'B24 (S3/S4/S5)',
    name: 'Servo SG90 180°',
    spec: 'Cốc nhả S3, nắp lật S4, S5 dự phòng trống',
    material: 'Nhựa ABS',
    unit: 'Cái',
    qty: 3,
    unitPriceVnd: 28000,
    source: 'Hshop / NShop VN',
  },
  {
    code: 'BOM-04',
    partRefs: 'B11',
    name: 'Module cảm biến màu TCS3200 (GY-31)',
    spec: '4 LED trắng + bộ lọc RGB đặt ở cửa ra vít tải, đọc khi bóng dừng',
    material: 'PCB quang học',
    unit: 'Module',
    qty: 1,
    unitPriceVnd: 55000,
    source: 'Hshop VN',
  },
  {
    code: 'BOM-05',
    partRefs: 'B21',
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
    partRefs: 'B01, B02, B03, B07, B09, B15, B20',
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
    partRefs: 'B04, B08, B09 (thành)',
    name: 'Tấm Mica trong suốt dày 5 mm + công cắt laser ±0,5 mm',
    spec: 'Khổ 400 × 600 mm (ống vít Ø56 + nắp xả + thành khay)',
    material: 'Mica 5 mm',
    unit: 'Tấm + cắt',
    qty: 1,
    unitPriceVnd: 130000,
    source: 'Xưởng laser địa phương',
  },
  {
    code: 'BOM-08',
    partRefs: 'B05, B06, B10, B11, B12, B14, B15, B18, B19, B21, B22',
    name: 'Cuộn nhựa in 3D PETG (ước tính ~500 g cho toàn bộ STL)',
    spec: 'In wall 1,2–1,6 mm, infill 30–50% tùy chi tiết',
    material: 'PETG 1,75 mm',
    unit: 'Cuộn 0,5 kg',
    qty: 1,
    unitPriceVnd: 135000,
    source: '3DThinking / Meme3D VN',
  },
  {
    code: 'BOM-09',
    partRefs: 'B23, B07',
    name: 'Dây đai cao su + 2 puli đai chung M3 + tấm cao su bọc con lăn',
    spec: 'Đai khép kín + puli PETG/nhôm (tỉ số đai chờ đo K-B2)',
    material: 'Cao su / PETG',
    unit: 'Bộ',
    qty: 1,
    unitPriceVnd: 95000,
    source: 'Chợ Dân Sinh / Shopee cơ khí',
  },
  {
    code: 'BOM-10',
    partRefs: 'B04',
    name: 'Ống mica trong Ø56 × 300 mm (ống vít tải)',
    spec: 'Ống trong suốt để nhìn bóng; khe vít–ống 3 mm/bên',
    material: 'Mica ống Ø56',
    unit: 'Ống',
    qty: 1,
    unitPriceVnd: 60000,
    source: 'Xưởng nhựa địa phương',
  },
  {
    code: 'BOM-11',
    partRefs: 'B16',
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
    partRefs: 'Toàn robot (B01..B24)',
    name: 'Bộ ốc inox M3 chi tiết: M3×8 (20), M3×12 (30), M3×16 (40), M3×20 (24), M3×30 (12) + đai ốc chống trôi (100) + vòng đệm (100) + trụ đồng M3×12 (8) + M2×8 (16)',
    spec: 'Khớp chính xác số lượng theo trình tự lắp §4.4',
    material: 'Inox 304 + đồng',
    unit: 'Bộ đầy đủ',
    qty: 1,
    unitPriceVnd: 75000,
    source: 'Cửa hàng bulong inox',
  },
  {
    code: 'BOM-13',
    partRefs: 'B06, B23',
    name: 'Trục thép + ổ bi/bạc lót cho vít tải B05 và puli B23',
    spec: 'Ø trục & mã ổ bi chờ đo khớp nối TT thật (V-3) và đai B23 thật',
    material: 'Thép trục + ổ bi',
    unit: 'Bộ',
    qty: 1,
    unitPriceVnd: null,
    source: 'chưa có giá — chốt mã ổ bi sau khi đo V-3',
  },
  {
    code: 'BOM-14',
    partRefs: 'B18',
    name: 'Bộ vít vô tận + bánh vít tời leo M4 (tỉ số chờ đo)',
    spec: 'Thông số ren chưa đo — không tính được tự khóa (F-B0); chỉ mua sau khi đo T4/T5',
    material: 'Thép',
    unit: 'Bộ',
    qty: 1,
    unitPriceVnd: null,
    source: 'chưa có giá — chốt tỉ số sau khi đo T5',
  },
  {
    code: 'BOM-15',
    partRefs: 'B19, B17',
    name: 'Cáp thép tời + ròng rọc dẫn + móc leo thép',
    spec: 'Ø cáp, Ø ròng rọc, hình dạng móc chờ đo (F-B5, S-P0-07)',
    material: 'Thép',
    unit: 'Bộ',
    qty: 1,
    unitPriceVnd: null,
    source: 'chưa có giá — chốt sau khi đo K-B6/T4',
  },
  {
    code: 'BOM-16',
    partRefs: 'B13 (dự phòng O-4)',
    name: 'Cặp bánh răng giảm tốc tay S2 2:1 (chỉ mua nếu cân tay thật M-m + đo stall V-9 xác nhận cần)',
    spec: 'Dự phòng theo O-4: mô-men ngang ~5,5–7,5 kg·cm vượt 3,76 kg·cm (40% stall MG996R)',
    material: 'PETG / nhôm',
    unit: 'Bộ (dự phòng)',
    qty: 1,
    unitPriceVnd: null,
    source: 'chưa có giá — chỉ kích hoạt sau khi cân thật M-m + đo V-9',
  },
];

export const BOM_PRICED_SUBTOTAL_VND = BOM_ITEMS.reduce(
  (acc, item) => acc + (item.unitPriceVnd !== null ? item.qty * item.unitPriceVnd : 0),
  0
);
export const BOM_UNPRICED_COUNT = BOM_ITEMS.filter((i) => i.unitPriceVnd === null).length;

/** 12-Step Assembly Sequence (§4.4 — CG-6): khung → bánh/TT → mạch/pin → vít tải → khay → tháp/tay → cờ → leo → kiểm tra */
export const ASSEMBLY_STEPS: AssemblyStepSpec[] = [
  {
    step: 1,
    stage: '1. Khung thân',
    title: 'Đặt tấm đáy B01 và lắp 4 vách thân B02',
    partIds: ['B01', 'B02'],
    fasteners: '16× vít M3×16 + 16× đai ốc M3 + vòng đệm',
    tool: 'Tua vít lục giác M3, thước vuông',
    check: 'Khung vuông 280×280 mm; vách hông trái ôm ống vít B04 Ø56 đúng vị trí.',
    jamWarning: 'Chờ đo chiều cao thật B03 trước khi cắt vách cố định.',
  },
  {
    step: 2,
    stage: '1. Khung thân',
    title: 'Đóng tấm nóc B03 (lỗ trục tháp để tham số)',
    partIds: ['B03'],
    fasteners: '12× vít M3×16 vào vách B02',
    tool: 'Tua vít M3, thước đo',
    check: 'Đo khung vuông 280×280 mm, ấn thử tải đỉnh khung không võng >5 mm.',
    jamWarning: 'KHÔNG khoan lỗ trục tháp cố định — chờ đo V-29 + duyệt cao độ trục (O-1).',
  },
  {
    step: 3,
    stage: '2. Truyền động & Nguồn',
    title: 'Lắp 2 bộ TT + bánh dẫn động B22 và khay pin 2S B21',
    partIds: ['B22', 'B21'],
    fasteners: '4× vít M3×30 (TT) + 2× vít M3×10 (B21)',
    tool: 'Tua vít M3, thước cặp',
    check: 'Mép ngoài bánh ≤280 mm; pin B21 ở (140, 230, 56).',
    jamWarning: 'Cấm hàn dây trực tiếp vào cực pin 18650 (RE03); kiểm tra bánh không cạ mép hốc B01.',
  },
  {
    step: 4,
    stage: '2. Truyền động & Nguồn',
    title: 'Gắn mạch ThingBot + đầu nhận PS2 trên gá rãnh trượt ±15 mm (B20)',
    partIds: ['B20'],
    fasteners: '4× trụ đồng M3×12 + 4× vít M3×8',
    tool: 'Tua vít M3',
    check: 'Tọa độ mạch ở (140, 215, 178), trượt rãnh ±15 mm khớp lỗ thật V-1.',
    jamWarning: 'Dây nguồn và cáp servo phải đi gọn về phía sau, tránh vướng ống vít B04.',
  },
  {
    step: 5,
    stage: '3. Vít tải đứng',
    title: 'Lắp ống vít B04 + vít tải B05 + trục/ổ đỡ B06 + cửa vào/xả B08',
    partIds: ['B04', 'B05', 'B06', 'B08'],
    fasteners: '6× vít M3×12 (B04) + 2× ổ bi/bạc lót + 2× vít hãm M3×8',
    tool: 'Tua vít M3, thước lá',
    check: 'Ống Ø56 đứng thẳng sát hông trái; vít Ø50 quay trơn trong ống, không lắc ngang >0,5 mm; cửa vào 55 mm; cửa xả mở được.',
    jamWarning: 'Thử chạy vít với bóng thật (K-B2): 10 bóng, 0 kẹt, ≤3 s/bóng; thử dừng giữa chừng T8 (0 bóng tụt quá 45 mm).',
  },
  {
    step: 6,
    stage: '3. Hút & Truyền bóng',
    title: 'Lắp scoop + con lăn hút B07 và đai chung M3 B23',
    partIds: ['B07', 'B23'],
    fasteners: '4× vít M3×16 (B07) + 2× puli + đai khép kín',
    tool: 'Tua vít M3, thước lá',
    check: 'Miệng scoop rộng 120 mm, sát sàn, khe ~5 mm; con lăn quay cuốn bóng VÀO cửa vít B08.',
    jamWarning: 'Kiểm tra hướng quay M3 cuốn bóng vào, không đẩy văng ra ngoài; đo tốc độ vít có tải (≥133,3 rpm).',
  },
  {
    step: 7,
    stage: '4. Khay chờ & Phân loại',
    title: 'Lắp khay chờ 2 ngăn B09 + nắp lật S4 B10 + TCS3200 B11 + máng trượt gập',
    partIds: ['B09', 'B10', 'B11'],
    fasteners: '10× vít M3×14 (B09) + 4× M3×10 (TCS3200) + 4× vít M2×8 (S4)',
    tool: 'Tua vít M2/M3',
    check: 'Rộng lòng mỗi ngăn 44 mm (Ø40 + 2 mm/bên); S4 gạt đúng ngăn; mắt TCS3200 đọc khi bóng DỪNG trong khay.',
    jamWarning: 'Chỉnh giới hạn góc S4 trên mạch trước khi vặn vít tay đòn để tránh gãy bánh răng SG90. Máng gập phải mở/khóa chắc khi thi đấu.',
  },
  {
    step: 8,
    stage: '5. Tháp xoay',
    title: 'Lắp đế slew tháp B12 + servo S1 (B24) lên tấm nóc B03',
    partIds: ['B12', 'B24'],
    fasteners: '8× vít M3×14 (đế slew) + 4× vít M3×12 (S1)',
    tool: 'Tua vít M3, thước cặp',
    check: 'Trục tháp ở (140, 140), cao độ trục 321 mm (tham số chờ duyệt O-1); tháp xoay ±180° trơn, phanh giữ vị trí.',
    jamWarning: 'Chốt loại servo S1 (180°/360°/bánh răng 2:1) trước khi cắt gá (O-4). Kiểm tra tháp không quét chạm ống vít B04 khi xoay.',
  },
  {
    step: 9,
    stage: '5. Tháp xoay',
    title: 'Lắp tay 1 bậc B13 + cốc nhả gimbal B14 (kèm servo S2/S3)',
    partIds: ['B13', 'B14'],
    fasteners: '4× vít M3×12 (S2) + 1× trục gimbal M3 + 2× vít M2×10 (S3)',
    tool: 'Tua vít M2/M3, cân điện tử ±1 g',
    check: 'Tay dài 350 mm, góc 0–85°; cốc Ø60 gimbal giữ thăng bằng (mang bóng nâng 0→85° không rơi 10/10); cân cụm tháp+tay (M-m).',
    jamWarning: 'Quét thử tay khi gắp bóng ở điểm chờ đảm bảo không quét chạm ống vít B04 & khay B09. Liên động DR-3: chỉ xoay khi tay dựng ≥66,4° hoặc đã thu.',
  },
  {
    step: 10,
    stage: '6. Cờ & Kiểm tra R01',
    title: 'Lắp giá giữ cờ gập B15 + nạp sẵn cờ B16 dọc mặt trước & đo kiểm R01',
    partIds: ['B15', 'B16'],
    fasteners: '2× bản lề gập + 1× chốt giữ + kẹp đàn hồi giữ cột cờ',
    tool: 'Thước dây đo R01 các tư thế',
    check: 'Thu gọn 280×280×450; vươn cờ 498,5 mm tới mép cốc (biên 1,5 mm — CÓ ĐIỀU KIỆN); vươn R2 436,7 mm; tháp xoay chỉ khi tay dựng/thu.',
    jamWarning: 'Đo trực tiếp từ mặt trước nhất thật (mép cốc) — phải xác nhận V-29 trước khi thi đấu.',
  },
  {
    step: 11,
    stage: '7. Cụm leo',
    title: 'Lắp móc leo B17 + tời vít vô tận B18 + cáp/ròng rọc B19 (HOẶC hoãn leo theo T4)',
    partIds: ['B17', 'B18', 'B19'],
    fasteners: '4× vít M3×14 (vỏ tời) + 1× trục móc M3 + 1× kẹp cáp M3',
    tool: 'Tua vít M3, thước dây',
    check: 'Móc gập sát thân; giơ móc tới ~667 mm; tời tự khóa khi ngắt điện (thử T4: treo 30 s không tụt + leo ≤20 s).',
    jamWarning: 'Nếu T4 trượt thì HOÃN LEO như Mẫu C (242đ → 220đ), tháo móc/tời khỏi mô hình — không tự sửa timeline hay tỉ số tời.',
  },
  {
    step: 12,
    stage: '8. Chạy thử 180 s',
    title: 'Chạy thử liên động 6 khâu trong 180 s + kỷ luật vít tải + liên động tháp',
    partIds: ['B07', 'B05', 'B11', 'B10', 'B13', 'B14', 'B16', 'B17'],
    fasteners: 'Dây rút cố định toàn bộ cáp servo/motor',
    tool: 'Tay cầm PS2 + đồng hồ 180 s',
    check: 'Đủ chuỗi: hút → vít tải → đọc/phân loại → tay/tháp → vào khu → cắm cờ → leo (minh họa). Robot 100đ (10 cam + 4 xanh: 2 R1, 2 R2 + cờ); trận 242đ nếu leo đạt (T4), 220đ nếu hoãn leo.',
    jamWarning: 'Không dừng vít khi còn bóng trong ống (F-B1); chỉ xoay tháp khi tay dựng ≥66,4° hoặc đã thu (DR-3); hạ cốc sát đáy rãnh rồi mới mở (DR-4).',
  },
];

/** Measurement & Bench Test Matrix (Lệnh 02 §3 — CG-2, CG-7) */
export const BENCH_TEST_ROWS: BenchTestRow[] = [
  {
    code: 'V-29',
    title: 'Lỗ cờ núi thật (PHÉP ĐO CHẶN)',
    methodAndTool: 'Thước/kẹp + thước dây trên cả 4 núi thật: khoảng cách lỗ Ø45 tới chân núi (4 hướng), Ø lỗ, sâu lỗ, Z miệng lỗ',
    passCriterion: 'Lỗ 195–214 mm vuông góc (danh nghĩa 204,5 mm), sâu ≥30 mm, Ø45 (nếu >237 mm phải tính lại tay)',
    blockedParts: 'B12, B13, B15, B16, tư thế cờ 498,5 mm',
    cadStatus: 'Đã khóa trục tháp 321 mm & tư thế cờ theo CAD 204,5 mm (để tham số, O-1)',
    benchStatus: 'Chưa xác định được — phải đo trên núi thật trước khi cắt',
  },
  {
    code: 'V-1',
    title: 'Kích thước mạch ThingBot thật',
    methodAndTool: 'Thước cặp đo dài × rộng × tọa độ 4 lỗ bắt mạch thật',
    passCriterion: 'Có số đo thật ±0,5 mm; khớp gá rãnh trượt ±15 mm',
    blockedParts: 'B20',
    cadStatus: 'Đã thiết kế gá rãnh trượt ±15 mm, không khoan lỗ cố định',
    benchStatus: 'Chưa xác định được — đo mạch thật rồi chốt',
  },
  {
    code: 'V-3',
    title: 'Kích thước động cơ TT thật',
    methodAndTool: 'Thước cặp đo TT thật (dài × rộng × cao, Ø trục, vị trí bánh theo Y)',
    passCriterion: 'Có số đo thật; gá B22 và lỗ puli B23 cắt theo số thật',
    blockedParts: 'B22, B23, B06, B02',
    cadStatus: 'Để tham số trong B06/B22/B23 (không chốt theo số cũ 70×22×18)',
    benchStatus: 'Chưa xác định được — đo TT thật trước khi cắt gá',
  },
  {
    code: 'V-9',
    title: 'Lực stall + kích thước servo thật',
    methodAndTool: 'Servo kéo quả cân qua ròng rọc ở 6V ghi stall; thước cặp đo SG90/MG996R',
    passCriterion: 'Stall MG996R ≥9,4 kg·cm (nếu thấp hơn phải báo đội ý tưởng thêm giảm tốc S2)',
    blockedParts: 'B24, B12, B13, B14, B10',
    cadStatus: 'Ghi rõ 9,4 kg·cm là số datasheet; hốc servo B12 để tham số',
    benchStatus: 'Chưa xác định được — đo lực kéo thật ở 6V',
  },
  {
    code: 'M-m',
    title: 'Cân từng cụm + toàn robot thật',
    methodAndTool: 'Cân điện tử nhà bếp (±1 g): cân riêng B13, B14, B12, pin B21, mạch B20',
    passCriterion: 'Có khối lượng thật từng cụm; ghi CoG thật; chốt tỉ số giảm tốc S2 (O-4)',
    blockedParts: 'B12, B13, B14, B20, B21',
    cadStatus: 'Ước tính lập kế hoạch ~528 g cụm tháp+tay (CHƯA ĐO); ghi rõ bảng khối lượng',
    benchStatus: 'Chưa xác định được — cân thật sau khi gia công',
  },
  {
    code: 'M-μ1',
    title: 'Hệ số ma sát μ EVA–bánh xe',
    methodAndTool: 'Kéo khối bánh xe trên thảm EVA thật bằng cân lò xo tới khi trượt (lặp 5 lần)',
    passCriterion: 'μ_s ≥0,30 (biên ~30% trên ngưỡng quay gấp 0,23); 0,23–0,30 hạn chế tốc độ quay',
    blockedParts: 'B22',
    cadStatus: 'Dùng bánh nhựa không gai cứng theo RC01',
    benchStatus: 'Chưa xác định được — kéo thử trên thảm EVA thật',
  },
  {
    code: 'K-B2',
    title: 'Vít tải với 10 bóng thật (0 kẹt, ≤3 s/bóng)',
    methodAndTool: 'Chế vít Ø50/ống Ø56 thử, cho 10 bóng chạy liên tục; bấm giờ từng bóng',
    passCriterion: '0 kẹt / 10 bóng; nâng 1 bóng ≤3 s (vít ≥133,3 rpm có tải)',
    blockedParts: 'B05, B04, B06, B23, B08',
    cadStatus: 'Vít Ø50 bước 45 mm, ống Ø56, cửa vào 55 mm, cửa xả sự cố có mặt',
    benchStatus: 'Chưa xác định được — thử 10 bóng thật trên cụm vít ráp',
  },
  {
    code: 'K-B3',
    title: 'TCS3200 đọc màu ở cửa ra vít tải (cả khi vít đang chạy)',
    methodAndTool: 'Đọc bóng cam/xanh khi bóng dừng trong khay, ánh sáng sân — thử cả khi vít tải đang chạy',
    passCriterion: 'Đúng ≥9/10 lần mỗi màu; ghi rõ khoảng cách đọc và thời gian ổn định',
    blockedParts: 'B11, B10',
    cadStatus: 'Bố trí điểm đọc là điểm bóng DỪNG thật trong khay (không đọc trên bóng đang bị vít đẩy)',
    benchStatus: 'Chưa xác định được — hiệu chuẩn thực tế với GY-31',
  },
  {
    code: 'K-B4',
    title: 'Mô-men tời leo với tải thật',
    methodAndTool: 'Treo robot (khối lượng thật) bằng tời vít vô tận M4, đo dòng/mô-men',
    passCriterion: 'Nâng được toàn bộ khối lượng + biên độ ≥30%; tự khóa khi ngắt điện (không tụt)',
    blockedParts: 'B18, B19, B17',
    cadStatus: 'Thông số ren CHƯA ĐO — không tính được tự khóa (F-B0); cửa sổ lực–tốc độ không có nghiệm',
    benchStatus: 'Chưa xác định được — thử treo tải thật (T4)',
  },
  {
    code: 'K-B5',
    title: 'Tay đặt bóng vào R1/R2 (10 bóng)',
    methodAndTool: 'Mô hình núi đúng kích thước (~400×400, đỉnh Z≈160), tay đặt 10 bóng',
    passCriterion: 'Rơi đúng rãnh ≥9/10; không bóng sai vị trí (−3đ); thả ≤30 mm trên đáy rãnh',
    blockedParts: 'B13, B14',
    cadStatus: 'Tâm cốc tới gần nhất 10,1 mm (R1) / 8,8 mm (R2) so với tâm rãnh — trong sai số cốc ±10 mm',
    benchStatus: 'Chưa xác định được — thử đặt 10 bóng trên núi mô phỏng',
  },
  {
    code: 'K-B6',
    title: 'Móc leo + thanh 1300 mm ở cao 650 mm',
    methodAndTool: 'Móc thử lên thanh thật, treo 30 s',
    passCriterion: 'Không trượt, không tuột; chiều cao robot ≤850 mm',
    blockedParts: 'B17, B19',
    cadStatus: 'Móc phải vươn ≥207,4 mm trên đỉnh robot; hành trình móc CHƯA ĐO (S-P0-07)',
    benchStatus: 'Chưa xác định được — thử móc trên thanh thật',
  },
  {
    code: 'T2',
    title: 'Cắm cờ 5/5 trên núi thật',
    methodAndTool: 'Áp mặt trước robot tì sát chân núi, căn vuông góc; cắm 5 lần; đo R01 từ mặt trước nhất thật',
    passCriterion: '5/5 cờ vào lỗ Ø45 đứng vững nghiêng ≤45°, tổng dài R01 ≤500 mm (tới mép cốc)',
    blockedParts: 'B13, B14, B15, B16',
    cadStatus: 'Tâm cốc 188,5 mm ngoài mặt trước; tổng dài tới mép cốc 498,5 mm (biên 1,5 mm)',
    benchStatus: 'Chưa xác định được — thử 5/5 trên núi thật sau khi đo V-29',
  },
  {
    code: 'T4',
    title: 'Treo thử tời leo với tải thật (QUYẾT ĐỊNH GIỮ/HOÃN LEO)',
    methodAndTool: 'Treo robot (hoặc bao cát ~3 kg) lên thanh xà thật bằng tời + vít vô tận sẽ dùng; ngắt điện 30 s; bấm giờ leo 650 mm',
    passCriterion: '30 s không tụt + leo ≤20 s (chưa kể di chuyển) → giữ leo. Tụt hoặc >20 s → hoãn leo như Mẫu C (242đ → 220đ)',
    blockedParts: 'B17, B18, B19',
    cadStatus: 'Cửa sổ lực–tốc độ không có nghiệm với số hiện tại (G-P0-01)',
    benchStatus: 'Chưa xác định được — thử T4 trước khi chốt cụm leo',
  },
  {
    code: 'T7',
    title: 'Thả bóng vào rãnh mockup (chốt cao độ thả)',
    methodAndTool: 'Mockup rãnh bằng vật liệu núi thật (đáy 5/80/110, gờ 10/15), thả bóng từ 15/30/50/100 mm, đếm số bóng lăn ra ngoài (10 lần/cao độ)',
    passCriterion: 'Chốt cao độ thả tối đa + quy trình "hạ sát rồi mở cốc" (đặt, không thả rơi)',
    blockedParts: 'B14, quy trình đặt DR-4',
    cadStatus: 'Đã sửa tâm bóng R1/R2 = 25/100 mm & mô phỏng đặt sát đáy không thả rơi',
    benchStatus: 'Chưa xác định được — hệ số nảy e=0,85 là giả định minh họa, cần thử T7 thật',
  },
  {
    code: 'T8',
    title: 'Vít tải dừng giữa chừng (K-B2 mở rộng)',
    methodAndTool: 'Ống + vít thật, 10 bóng; nâng 3 bóng lên giữa ống, dừng 10 s, đếm bóng tụt; bấm giờ 10 bóng',
    passCriterion: '0 bóng tụt quá 45 mm (1 bước vít) + ≤3 s/bóng → giữ thiết kế. Tụt → thêm cửa giữ ở cửa ra hoặc chạy vít liên tục. Chậm → giãn timeline lượt, báo đội ý tưởng.',
    blockedParts: 'B05, B04, B08',
    cadStatus: 'Góc nâng ren 16,0° → gia tốc lăn ngược 1,93 m/s² (F-B1) — khẳng định "dừng vẫn giữ bóng" nhiều khả năng sai',
    benchStatus: 'Chưa xác định được — thử dừng giữa chừng trên cụm vít thật',
  },
];

/** Mandatory Operating & Driving Rules (một nguồn: thingbotSpecs.ts DRIVING_RULES_B) */
export const DRIVING_RULES: DrivingRuleItem[] = [...DRIVING_RULES_B];

/** Điểm còn mở — ghi rõ trong app (tab kiểm tra) và báo cáo, KHÔNG giấu (thingbotSpecs.ts). */
export const OPEN_ITEMS_B = OPEN_ITEMS;

/** Change Log: Lệnh 01 -> Lệnh 02 + Sửa lẫn Bot 1 (commit 7e19ee01) -> Bot 2 Mẫu B đúng */
export const CHANGELOG_V2: ChangeLogEntry[] = [
  {
    item: 'Danh tính bot trong repo',
    v1Value: 'Commit 7e19ee01 lẫn toàn bộ Bot 1 / Mẫu A (băng nghiêng 35° + tay 2 bậc, "ThingBot 01", 23 mảnh A01..H02, vai s=58 mm, cắm cờ 484,5 mm)',
    v2Value: 'Bot 2 "ThingBot 02" · Mẫu B (vít tải đứng + tháp xoay + tay 1 bậc + leo), 24 mảnh B01–B24',
    reason: 'Kiểm commit 7e19ee01: metadata.json, index.html, toàn bộ src/ đều là Mẫu A — viết lại đúng danh tính Bot 2 (Bước 2)',
  },
  {
    item: 'Cơ cấu truyền bóng',
    v1Value: 'Băng tải nghiêng 35° + 15 gờ bước 28 mm (Mẫu A)',
    v2Value: 'Vít tải đứng Ø50 trong ống Ø56, bước 45 mm, cao 300 mm (M3 chung đai với con lăn hút)',
    reason: '§B.2/B.3: vít đứng chiếm mặt bằng chỉ Ø56 mm, bóng kẹp giữa rãnh vít và thành ống nên không lăn ngược (chưa chứng minh khi dừng — F-B1/T8)',
  },
  {
    item: 'Tay servo + phân loại',
    v1Value: 'Tay 2 bậc (vai + khuỷu MG996R) + kẹp 2 ngón mở 46 mm + cửa đọc S5 + cửa phân luồng S4',
    v2Value: 'Tháp xoay ±180° (S1) + tay 1 bậc 350 mm (S2) + cốc nhả Ø60 gimbal (S3) + nắp lật S4; đọc màu khi bóng DỪNG trong khay 2 ngăn (B09–B11)',
    reason: '§B.2/B.3/B.4 + Lệnh 02 §2.5 (cốc gimbal, không gắn cứng) + §2.6 (loại S1 chưa chốt)',
  },
  {
    item: 'Cao độ trục tháp',
    v1Value: 'Không ghi trong brief (Lệnh 02 §2.3: "≤221,8 mm mới tới được miệng lỗ")',
    v2Value: 'Trục (140, 140, Z=321 mm) — THAM SỐ chờ duyệt (O-1)',
    reason: 'Tính lại độc lập: trục 321 mm là nghiệm duy nhất đóng R1 (10,1 mm), R2 (8,8 mm) và kẹp cờ giữa cột (0,1 mm) với tay cứng 350 mm; giới hạn ≤221,8 mm giả định cốc hạ tới miệng lỗ ngay tâm lỗ — tư thế đó vi phạm R01 (mép cốc 514,5 mm)',
  },
  {
    item: 'Tư thế cắm cờ & biên R01',
    v1Value: '484,5 mm (biên 15,5 mm) — số của Mẫu A',
    v2Value: '498,5 mm tới MÉP CỐC (tâm cốc 188,5 mm ngoài mặt trước), biên 1,5 mm danh nghĩa / 0,0 mm worst-case',
    reason: 'Đo theo mặt trước nhất thật (mép cốc + dung sai) theo Lệnh 02 §2.3/§4.5; bảng §4.5 ghi "467–470 mm, biên 30–33 mm" là đo tới tâm cốc — đã sửa ở đây, ghi rõ mâu thuẫn',
  },
  {
    item: 'Khay chờ & giá giữ cờ',
    v1Value: 'Khay 2 ngăn Z~300 + giá cờ (chưa có thiết kế) — tay 350 mm "phải với tới khay"',
    v2Value: 'Khay B09 + máng trượt gập + giá cờ gập chung điểm chờ (Y=-188,5, Z=200) — ĐỀ XUẤT mới (O-2)',
    reason: 'Tay cứng 350 mm từ trục tâm thân không với tới điểm nào trên thân ở Z~300 (mặt cầu R=350 chỉ cắt cột thân ở Z ≳ 600) — khay/cờ trên thân không gắp trực tiếp được; cần đội ý tưởng duyệt đề xuất máng + giá gập',
  },
  {
    item: 'Điểm robot & điểm trận',
    v1Value: '110đ robot (12 bóng + cờ), trận ~220–230đ (×1,00)',
    v2Value: '100đ robot (10 cam + 4 xanh: 2 R1, 2 R2 + cờ); trận ⌈220×1,10⌉ = 242đ (leo đạt T4) / 220đ (hoãn leo)',
    reason: '§B.5: Mẫu B chỉ nhắm R1/R2 (đủ 100đ robot); R3 để đồng đội hoặc bản sau',
  },
  {
    item: 'Cụm leo',
    v1Value: '"Càng giữ leo chống lật SG90" (sai brief) + leo 20 s chưa chứng minh',
    v2Value: 'Móc thụ động gập sát thân + tời vít vô tận M4 (thông số ren CHƯA ĐO) + phép thử T4 quyết định giữ/hoãn leo',
    reason: '§B.6 R-B4 + Lệnh 02 §2.7 (G-P0-01/F-B0/S-P0-07): cửa sổ lực–tốc độ không có nghiệm với số hiện tại; mô phỏng leo chỉ là minh họa có nhãn',
  },
];
