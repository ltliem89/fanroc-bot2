import "dotenv/config";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === "production";

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      "Thiếu GEMINI_API_KEY trên máy chủ. Vui lòng kiểm tra mục Settings > Secrets."
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function loadReferenceBriefs(): string {
  const docFiles = [
    "public/assets/aistudio/concepts_3_mau_24abd62f.md",
    "public/assets/aistudio/HUONG_DAN_GG_STUDIO_02d4c189.md",
    "public/assets/aistudio/BAO_CAO_THONG_SO_MACH_THINGBOT_WEB_dad8bb48.md",
    "public/assets/aistudio/lenh-cai-tien-03-bot1.md",
  ];
  const sections: string[] = [];
  for (const rel of docFiles) {
    const full = path.resolve(__dirname, rel);
    try {
      if (fs.existsSync(full)) {
        const text = fs.readFileSync(full, "utf-8");
        sections.push(`=== ${path.basename(rel)} ===\n${text.slice(0, 7000)}`);
      }
    } catch {
      // Ignore missing individual doc
    }
  }
  if (sections.length > 0) return sections.join("\n\n");
  return "FANROC 2026-2027 CYAN FLAMES Luật V4 — Bot 1 Mẫu A: Con lăn hút trước Ø34 (tâm Z~22) + Băng tải nghiêng 45° dài 335,2 mm (chân Z~44 → đỉnh Z~281, nâng 237 mm, rộng 120 mm, footprint 237×120 mm, vuông nhỏ nhất 252,5 mm < 300 mm vừa hộp cất) + Khay chờ Z~280 (1 bóng, dốc 8°, TCS3200 + cửa đọc S5 treo + cửa phân luồng S4 ĐỖ) + Tay 2 bậc (vai–khuỷu 160 mm + khuỷu–kẹp 140 mm, tầm với ~300 mm, mang qua vòng cung cao d=299,99 mm) + Kẹp S3 mở ≥40 mm + Cờ nạp sẵn dài ~300 mm cắm lỗ Ø45. KHÔNG súng, KHÔNG leo. R01: cất 281 mm, cắm cờ 490,5 mm (lỗ xa nhất 500,0 mm), đặt bóng R2/R3 451/481 mm; KHÔNG đặt R1 (tay cần 316,8 mm > 300 mm).";
}

const REFERENCE_CONTEXT = loadReferenceBriefs();

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "2mb" }));

  // Serve generated deliverables directly (DXF, SVG, STL, CSV, JSON, MD)
  const deliverablesDir = path.resolve(__dirname, "public/deliverables");
  if (fs.existsSync(deliverablesDir)) {
    app.use("/deliverables", express.static(deliverablesDir));
  }

  app.post("/api/engineering/analyze", async (req, res) => {
    try {
      const { prompt, mode, selectedModule, assemblySummary } = req.body ?? {};

      if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
        return res.status(400).json({
          error: "Vui lòng nhập câu hỏi hoặc yêu cầu phân tích kỹ thuật.",
        });
      }

      const ai = getGeminiClient();
      const isDeep = mode === "deep";
      // Free-tier safe models (user declined paid API key flow)
      const model = isDeep ? "gemini-4-hydrogen" : "gemini-3.1-flash-lite";

      const systemInstruction = `Bạn là Kỹ sư Cơ khí Chế tạo & CAD/CAM cao cấp phụ trách Bot 1 (ThingBot 01 — Mẫu A) cho cuộc thi FANROC 2026–2027 (Bảng Robotics, Luật V4, chủ đề CYAN FLAMES / THANH HỎA).

NGUỒN SỰ THẬT DUY NHẤT (Single Source of Truth — §A + Lệnh 03):
- Thân thu gọn: 280 × 280 mm, cao sàn Z~40 mm; chiều cao thu gọn ≤ ~480 mm (khay Z~280 + tay gập Z~450). R01: cất ≤295 mm (biên ≥5 mm), cắm cờ ≤500 mm có biên, đặt bóng R2/R3 ≤500 mm có biên; cao mọi tư thế ≤ ~650 mm (biên ~200 mm dưới giới hạn 850 mm).
- 4 Động cơ TT 1:48 (4/4): M1/M2 bánh lái Ø80; M3 con lăn hút phía trước Ø34 mm (tâm Z~22 mm), quay cuốn bóng vào; M4 băng tải nghiêng.
- Băng tải nghiêng (Lệnh 03 Q1, sửa Lệnh 04 N-P0-02): góc 45°, dài 335,2 mm (= 237/sin45°, puli đỉnh trượt 4,2 mm về phía chân), chạy ngang 237,0 mm, nâng 237,0 mm (chân Z~44 → đỉnh Z~281, GIỮ khay Z~280), rộng 120 mm; gờ ngang ≥15 mm, khoảng cách gờ ≤30 mm; footprint 237×120 mm → vuông nhỏ nhất 252,5 mm < 300 mm, vừa hộp cất. K-A2 ở 45°: gia tốc lăn ngược khi dừng băng 4,16 m/s² (bóng rỗng lăn không trượt, a = ⅗·g·sin45°; số cũ 6,31 = g·sin40° không nguồn gốc — đã bỏ, Lệnh 04) — phải có gờ giữ bóng, không dừng băng khi có bóng dưới s=30 (rơi 7/12 pha).
- 5 Servo (5/5, dùng hết, không còn cổng trống): S1 MG996R vai tay 2 bậc; S2 MG996R khuỷu; S3 SG90 kẹp 2 ngón, mở ≥40 mm trong mô hình (Lệnh 03 Q6), khép tới Ø10 để giữ cột cờ; S4 servo cửa phân luồng — ĐỖ (Lệnh 04 N-P0-04: vòng phụ đã bỏ, phân loại bằng tay gắp theo màu đọc); S5 servo cửa đọc treo (đóng/mở 90°, chặn bóng tại đầu băng).
- Tay 2 bậc: vai Z~300 mm; vai–khuỷu 160 mm; khuỷu–kẹp 140 mm; tổng tầm với ~300 mm. Góc làm việc (Lệnh 04 N-P0-01): vai S1 = a1+60° ∈ [0°; 180°] (cắm cờ 64,3°, đặt R3 42,8°, vùng lửa 10,2°, gắp 179,2°); khuỷu (S2) 0–135° (= độ gập khuỷu); kẹp (S3) chỉ kẹp, không chịu tải nâng. Đường mang qua vòng cung cao d=299,99 mm (Lệnh 04 N-P0-05): cất/gắp nhánh xuống, đặt/cắm nhánh lên, lật nhánh tại điểm lật (chênh a1 ~0,9°).
- Đọc màu (K-A3): TCS3200 đặt trên cửa đọc; S5 đóng → bóng dừng hẳn ~0,5 s → đọc → S5 mở; tay gắp phân loại theo màu đọc (xanh → R2/R3, cam → Khu Chữa Cháy). Đọc không chắc chắn thì mặc định thả cam vào Khu Chữa Cháy. Băng DỪNG khi khay chờ đầy (khay chỉ chứa 1 bóng).
- Cờ: dài ~300 mm, nạp sẵn dọc theo thân, đầu cờ Z~450 mm; tay gắp cờ cắm vào lỗ Ø45 trên đỉnh núi; kẹp tiếp cận lỗ từ trên/xiên, không vươn quá tâm lỗ.
- Timeline (Lệnh 03 Q2 — KHÔNG đặt R1, tay cần 316,8 mm > 300 mm): setup 10 s + cắm cờ ~20 s + 4 lượt × ~30 s + dự phòng = 180 s; 12 bóng + cờ — 8 bóng xanh vào R2/R3 (tay tới R2 biên 17,3 mm, R3 biên 10,2 mm), 4 bóng cam vào Khu Chữa Cháy; mục tiêu 140đ, tổng điểm tính lại từ SCORING_TABLE trong code + luật V4 (không tự bịa tổng điểm mới).
- 23 mảnh ghép A01..H02. KHÔNG súng, KHÔNG leo; đúng 1 mạch ThingBot, tối đa 4 TT, tối đa 5 servo, 2×18650; bóng Ø40 mm.
- Chưa đo — phải đo thật, không bịa số: V-29 (lỗ cờ núi thật, giả định ~200 mm ±20 mm; nếu lỗ >237 mm thì tính lại tay cờ), V-9 (stall servo), V-3 (TT thật), V-1 (lỗ mạch ThingBot thật, gá rãnh ±15 mm), M-m (cân tay/robot + CoG).

Trả lời tiếng Việt kỹ thuật ngắn gọn, chính xác, có số liệu mm / kgf / giây cụ thể.

--- TÀI LIỆU THAM CHIẾU ---
${REFERENCE_CONTEXT}`;

      const contextBlock = [
        "--- CẤU HÌNH MẪU A HIỆN TẠI ---",
        assemblySummary ? `Thông số chính: ${JSON.stringify(assemblySummary)}` : "",
        selectedModule
          ? `Mảnh đang chọn: ${JSON.stringify(selectedModule)}`
          : "Đang xem toàn bộ 23 mảnh ghép Bot 1 Mẫu A.",
        "",
        "--- YÊU CẦU ---",
        prompt.trim(),
      ]
        .filter(Boolean)
        .join("\n");

      const config: {
        systemInstruction: string;
        thinkingConfig?: { thinkingLevel: ThinkingLevel };
      } = { systemInstruction };

      if (isDeep) {
        config.thinkingConfig = {
          thinkingLevel: ThinkingLevel.HIGH,
        };
      }

      const response = await ai.models.generateContent({
        model,
        contents: contextBlock,
        config,
      });

      const answer = response.text?.trim();
      if (!answer) {
        return res.status(502).json({
          error: "Mô hình không trả về nội dung phân tích. Vui lòng thử lại.",
        });
      }

      return res.json({
        model,
        mode: isDeep ? "deep" : "quick",
        answer,
      });
    } catch (err: unknown) {
      const errorObj = err as { status?: number; message?: string };
      const message =
        errorObj?.message || "Đã xảy ra lỗi khi gọi dịch vụ phân tích kỹ thuật.";
      const status =
        typeof errorObj?.status === "number" && errorObj.status >= 400
          ? errorObj.status
          : 500;
      return res.status(status).json({ error: message });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(
      `FANROC Bot 1 Model A CAD 3D server running on http://localhost:${PORT}`
    );
  });
}

startServer();
