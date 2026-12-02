import * as THREE from 'three';
import { STLExporter } from 'three/addons/exporters/STLExporter.js';
import {
  ARM_MASS_ROWS,
  ARM_MASS_SUMMARY,
  BENCH_TEST_ROWS,
  BOM_ITEMS,
  BOM_PRICED_SUBTOTAL_VND,
  BOM_UNPRICED_COUNT,
  CHANGELOG_V2,
  DRIVING_RULES,
  ELECTRONICS_COG_ROWS,
  LASER_PLATE_DRAWINGS,
  PART_STATUS_SUMMARY,
  PORT_BUDGET_ROWS,
  R01_AUDIT_ROWS,
  ROBOT_PARTS,
  type LaserPlateDrawingSpec,
} from '../data/robotSpec';

/** Trigger browser file download cleanly without window.open */
export function downloadTextFile(filename: string, content: string, mimeType = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/** Generate valid AutoCAD R12 ASCII DXF for any laser-cut flat plate (1 unit = 1 mm) */
export function generatePlateDXF(plate: LaserPlateDrawingSpec): string {
  const lines: string[] = [
    '0', 'SECTION', '2', 'HEADER',
    '9', '$INSUNITS', '70', '4', // 4 = Millimeters
    '0', 'ENDSEC',
    '0', 'SECTION', '2', 'ENTITIES',
  ];

  const addLine = (x1: number, y1: number, x2: number, y2: number, layer: string) => {
    lines.push(
      '0', 'LINE', '8', layer,
      '10', x1.toFixed(3), '20', y1.toFixed(3), '30', '0.0',
      '11', x2.toFixed(3), '21', y2.toFixed(3), '31', '0.0'
    );
  };

  const addRect = (x: number, y: number, w: number, h: number, layer: string) => {
    addLine(x, y, x + w, y, layer);
    addLine(x + w, y, x + w, y + h, layer);
    addLine(x + w, y + h, x, y + h, layer);
    addLine(x, y + h, x, y, layer);
  };

  const addCircle = (cx: number, cy: number, r: number, layer: string) => {
    lines.push(
      '0', 'CIRCLE', '8', layer,
      '10', cx.toFixed(3), '20', cy.toFixed(3), '30', '0.0',
      '40', r.toFixed(3)
    );
  };

  const outerLayer = plate.status === 'CHƯA ĐO' ? 'PARAMETRIC_WAIT_MEASURE' : 'CUT_OUTER';
  addRect(0, 0, plate.widthMm, plate.heightMm, outerLayer);

  for (const cut of plate.cutouts) {
    addRect(cut.x, cut.y, cut.w, cut.h, 'CUT_SLOT');
  }

  for (const h of plate.holes) {
    addCircle(h.x, h.y, h.diameter / 2, 'DRILL_HOLES');
  }

  const statusTag = plate.status === 'CHƯA ĐO' ? ' [CHO DO THAT - CHUA CAT]' : ' [CHOT]';
  lines.push(
    '0', 'TEXT', '8', 'ENGRAVE_NOTES',
    '10', '6.0', '20', (plate.heightMm + 12).toFixed(3), '30', '0.0',
    '40', '5.0',
    '1', `${plate.code}${statusTag} ${plate.name} | ${plate.material} | ${plate.widthMm}x${plate.heightMm}mm | Tol ${plate.toleranceMm}`
  );

  if (plate.parametricWarning) {
    lines.push(
      '0', 'TEXT', '8', 'ENGRAVE_NOTES',
      '10', '6.0', '20', (plate.heightMm + 22).toFixed(3), '30', '0.0',
      '40', '4.2',
      '1', plate.parametricWarning
    );
  }

  lines.push('0', 'ENDSEC', '0', 'EOF');
  return lines.join('\n');
}

/** Generate clean dimensioned SVG technical drawing for any laser-cut plate (origin (0,0) front-left, mm) */
export function generatePlateSVG(plate: LaserPlateDrawingSpec): string {
  const padL = 60;
  const padR = 45;
  const padT = plate.parametricWarning ? 72 : 56;
  const padB = 82;
  const vbW = plate.widthMm + padL + padR;
  const vbH = plate.heightMm + padT + padB;

  const toSvgX = (x: number) => padL + x;
  const toSvgY = (y: number) => padT + (plate.heightMm - y);

  const cutoutsSvg = plate.cutouts
    .map(
      (c) => `
      <rect x="${toSvgX(c.x)}" y="${toSvgY(c.y + c.h)}" width="${c.w}" height="${c.h}"
        fill="#f8fafc" stroke="#dc2626" stroke-width="0.9" stroke-dasharray="4 2" />
      <text x="${toSvgX(c.x + c.w / 2)}" y="${toSvgY(c.y + c.h / 2)}" font-size="6.2" fill="#991b1b" text-anchor="middle" dominant-baseline="middle">${c.label}</text>`
    )
    .join('');

  const holesSvg = plate.holes
    .map(
      (h) => `
      <circle cx="${toSvgX(h.x)}" cy="${toSvgY(h.y)}" r="${h.diameter / 2}" fill="#ffffff" stroke="#0284c7" stroke-width="0.9" />
      <line x1="${toSvgX(h.x) - 3}" y1="${toSvgY(h.y)}" x2="${toSvgX(h.x) + 3}" y2="${toSvgY(h.y)}" stroke="#0284c7" stroke-width="0.4" />
      <line x1="${toSvgX(h.x)}" y1="${toSvgY(h.y) - 3}" x2="${toSvgX(h.x)}" y2="${toSvgY(h.y) + 3}" stroke="#0284c7" stroke-width="0.4" />
      <text x="${toSvgX(h.x) + h.diameter / 2 + 2.5}" y="${toSvgY(h.y) - 1.5}" font-size="5.2" fill="#0f172a" font-family="monospace">${h.label} (${h.x},${h.y}) Ø${h.diameter}</text>`
    )
    .join('');

  const isParametric = plate.status === 'CHƯA ĐO';
  const fillCol = isParametric
    ? '#fef3c7'
    : plate.material.includes('Mica')
      ? '#e0f2fe'
      : '#dcfce7';
  const strokeDash = isParametric ? ' stroke-dasharray="6 3"' : '';

  const warnBanner = plate.parametricWarning
    ? `<rect x="${padL}" y="44" width="${Math.max(plate.widthMm, 210)}" height="16" fill="#fef3c7" stroke="#d97706" stroke-width="0.8" />
       <text x="${padL + 5}" y="54.5" font-family="sans-serif" font-size="6.8" font-weight="700" fill="#92400e">${plate.parametricWarning}</text>`
    : '';

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vbW} ${vbH}" width="${vbW}mm" height="${vbH}mm">
  <rect x="0" y="0" width="${vbW}" height="${vbH}" fill="#ffffff" />
  <text x="${padL}" y="20" font-family="sans-serif" font-size="10.5" font-weight="700" fill="#0f172a">${plate.code} [${plate.status}] — ${plate.name} (${plate.material})</text>
  <text x="${padL}" y="34" font-family="monospace" font-size="7.2" fill="#475569">Kích thước: ${plate.widthMm} × ${plate.heightMm} × ${plate.thicknessMm} mm · Dung sai: ${plate.toleranceMm} · ${plate.originNote}</text>
  ${warnBanner}

  <rect x="${toSvgX(0)}" y="${toSvgY(plate.heightMm)}" width="${plate.widthMm}" height="${plate.heightMm}"
    fill="${fillCol}" fill-opacity="0.58" stroke="#0f172a" stroke-width="1.2"${strokeDash} />

  ${cutoutsSvg}
  ${holesSvg}

  <circle cx="${toSvgX(0)}" cy="${toSvgY(0)}" r="3" fill="#dc2626" />
  <text x="${toSvgX(0) - 4}" y="${toSvgY(0) + 12}" font-family="monospace" font-size="7" fill="#dc2626" text-anchor="end">(0,0)</text>

  <line x1="${toSvgX(0)}" y1="${toSvgY(0) + 22}" x2="${toSvgX(plate.widthMm)}" y2="${toSvgY(0) + 22}" stroke="#0f172a" stroke-width="0.8" />
  <text x="${toSvgX(plate.widthMm / 2)}" y="${toSvgY(0) + 32}" font-family="monospace" font-size="8" fill="#0f172a" text-anchor="middle">${plate.widthMm} mm${isParametric ? ' (tham số)' : ''}</text>

  <line x1="${toSvgX(0) - 22}" y1="${toSvgY(0)}" x2="${toSvgX(0) - 22}" y2="${toSvgY(plate.heightMm)}" stroke="#0f172a" stroke-width="0.8" />
  <text x="${toSvgX(0) - 28}" y="${toSvgY(plate.heightMm / 2)}" font-family="monospace" font-size="8" fill="#0f172a" text-anchor="middle" transform="rotate(-90 ${toSvgX(0) - 28} ${toSvgY(plate.heightMm / 2)})">${plate.heightMm} mm${isParametric ? ' (tham số)' : ''}</text>

  <text x="${padL}" y="${vbH - 18}" font-family="sans-serif" font-size="6.8" fill="#334155">Lắp ráp: ${plate.matingNote}</text>
</svg>`;
}

/** Export any Three.js Object3D (already in 1 unit = 1 mm!) to ASCII STL string */
export function exportObject3DToSTL(obj: THREE.Object3D): string {
  const exporter = new STLExporter();
  const clone = obj.clone(true);
  clone.position.set(0, 0, 0);
  clone.rotation.set(0, 0, 0);
  clone.scale.set(1, 1, 1);
  clone.updateMatrixWorld(true);
  const result = exporter.parse(clone, { binary: false });
  return typeof result === 'string' ? result : new TextDecoder().decode(result as DataView);
}

/** Generate BOM CSV strictly obeying CG-5 (transparent unpriced items!) */
export function generateBomCSV(): string {
  const headers = [
    'Ma_BOM',
    'Ma_manh_24',
    'Ten_hang_muc',
    'Quy_cach',
    'Vat_lieu',
    'Don_vi',
    'So_luong',
    'Don_gia_VND',
    'Thanh_tien_VND',
    'Nguon_gia',
  ];
  const rows = BOM_ITEMS.map((item) =>
    [
      item.code,
      `"${item.partRefs}"`,
      `"${item.name.replace(/"/g, '""')}"`,
      `"${item.spec.replace(/"/g, '""')}"`,
      `"${item.material}"`,
      item.unit,
      String(item.qty),
      item.unitPriceVnd === null ? '"chưa có giá"' : String(item.unitPriceVnd),
      item.unitPriceVnd === null ? '"chưa có giá"' : String(item.qty * item.unitPriceVnd),
      `"${item.source}"`,
    ].join(',')
  );
  rows.push(
    `"TAM_TINH_DA_CO_GIA","","","","","","","",${BOM_PRICED_SUBTOTAL_VND},"Chua chot tong tuyet doi vi con ${BOM_UNPRICED_COUNT} mon chua co gia (CG-5)"`
  );
  return [headers.join(','), ...rows].join('\n');
}

/** Generate complete JSON manufacturing manifest (Lệnh 02 — Vòng 2) */
export function generateAuditBundleJSON(): string {
  return JSON.stringify(
    {
      project: 'Bot 2 — ThingBot 02 · Mẫu B (Lệnh Cải Tiến 02 — Vòng 2)',
      scale: '1 unit = 1 mm',
      partSummary: PART_STATUS_SUMMARY,
      changelogV1ToV2: CHANGELOG_V2,
      r01Audit: R01_AUDIT_ROWS,
      portBudget: PORT_BUDGET_ROWS,
      armMassBudget: { summary: ARM_MASS_SUMMARY, rows: ARM_MASS_ROWS },
      electronicsCog: ELECTRONICS_COG_ROWS,
      drivingRules: DRIVING_RULES,
      benchTestsSection4: BENCH_TEST_ROWS,
      bomSummary: {
        pricedSubtotalVnd: BOM_PRICED_SUBTOTAL_VND,
        unpricedItemsCount: BOM_UNPRICED_COUNT,
        cg5Note: 'Không chốt tổng tuyệt đối khi còn món ghi "chưa có giá"',
      },
      bomItems: BOM_ITEMS,
      parts24: ROBOT_PARTS.map((p) => ({
        code: p.code,
        name: p.name,
        status: p.status,
        material: p.material,
        dimensionsMm: p.dimensionsMm,
        assembledCenterMm: p.assembledCenter,
        blockingTests: p.blockingTests,
      })),
      laserPlates: LASER_PLATE_DRAWINGS.map((p) => ({
        code: p.code,
        status: p.status,
        material: p.material,
        sizeMm: `${p.widthMm}x${p.heightMm}x${p.thicknessMm}`,
        tolerance: p.toleranceMm,
        holesCount: p.holes.length,
      })),
    },
    null,
    2
  );
}
