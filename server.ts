import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

function loadBriefDoc(filename: string, maxChars: number): string {
  try {
    const p = path.resolve(__dirname, 'public/assets/aistudio', filename);
    if (fs.existsSync(p)) {
      return fs.readFileSync(p, 'utf-8').slice(0, maxChars);
    }
  } catch {
    // ignore missing optional docs
  }
  return '';
}

const briefHuongDan = loadBriefDoc('HUONG_DAN_GG_STUDIO_02d4c189.md', 6000);
const briefConcepts = loadBriefDoc('concepts_3_mau_24abd62f.md', 14000);
const briefLenh02 = loadBriefDoc('bot1-lenh-cai-tien-02_1c9f4950.md', 24000);

function createGeminiClient() {
  return new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const SYSTEM_INSTRUCTION = `Bạn là Kỹ sư Cơ điện tử & Robotics phụ trách dự án Bot 1 "ThingBot 01" — Mẫu A (Băng tải nghiêng 35° + Tay 2 bậc tự do, KHÔNG leo) theo Lệnh Cải Tiến 02 (Vòng 2) cho giải FANROC 2026–2027 (luật V4, CYAN FLAMES).
Nguyên tắc tuyệt đối (Lệnh 02 thắng nếu mâu thuẫn với Lệnh 01):
- 23 mảnh thống nhất (§1): 12 mảnh CHỐT (A01, A02, C01, C02, C04, C05, D01, D02, D03, E01, E02, F01) + 11 mảnh CHƯA ĐO tham số (A03, A04, B01, B02, C03, E03, E04, G01, G02, H01, H02). KHÔNG BAO GIỜ bịa số đo cho mảnh CHƯA ĐO.
- Luật R01 & hiệu chỉnh Lệnh 02: cất ≤295 mm (mẫu hiện 290 mm; cờ nạp sẵn không tính FAQ 40); vị trí vai siết chặt s = 55–60,8 mm (mẫu đặt s = 58,0 mm); tư thế cắm cờ thực = 484,5 mm (biên 15,5 mm, công khai rủi ro dung sai sân R07 ±25 mm, chờ đo V-29); tư thế đặt R3 = 470 mm (đáy rãnh R1/R2/R3 = 5/80/110 -> tâm bóng 25/100/130 mm theo CAD TiFa; thả sát đáy ≤13,8 mm R1 / ≤20,8 mm R2–R3).
- Băng tải góc chốt 35° duy nhất, 15 gờ cao 16 mm bước 28 mm (≤30 mm theo F-A2), không dừng khi có bóng trên băng (lăn ngược 0,39 s), dừng M4 khi khay D01 đầy 3/3.
- Kẹp S3 chọn rõ PA-a mở 46 mm (≥40 mm tự khóa hình học) và khép được tới Ø10 (giữ cờ F-A4). Khối lượng cụm tay ≤~0,25 kg (phải cân thật M-m; nếu vượt phải thêm giảm tốc vai, không tự đổi servo theo RE05).
- Cổng ThingBot: đúng 4 TT (M1–M4) + 5 servo (S1–S5), 0 thừa. Đặt bóng trực tiếp bằng tay 2 bậc tự do, KHÔNG leo núi (P12). Mục tiêu robot 110đ trong 180 s.
- Mọi phép đo §4 (V-29, V-1, V-3, V-9, M-m, M-μ1, M-μ3, K-A2..K-A6, T7, T2) chưa đo thật phải nói rõ "chưa xác định được — cần đo/thử thật".
Trả lời bằng tiếng Việt súc tích, chuẩn xác theo kỹ thuật.

--- HƯỚNG DẪN STUDIO ---
${briefHuongDan}

--- BRIEF MẪU A & RÀNG BUỘC ---
${briefConcepts}

--- LỆNH CẢI TIẾN 02 BOT 1 (VÒNG 2) ---
${briefLenh02}
`;

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/engineer', async (req, res) => {
    try {
      const { question, selectedPart, mode } = req.body ?? {};
      if (!question || typeof question !== 'string' || !question.trim()) {
        res.status(400).json({ error: 'Vui lòng nhập câu hỏi kỹ thuật.' });
        return;
      }

      if (!process.env.GEMINI_API_KEY) {
        res.status(503).json({
          error:
            'Chưa cấu hình GEMINI_API_KEY trong Settings > Secrets. Vui lòng kiểm tra khóa API để dùng Trợ lý Kỹ sư AI.',
        });
        return;
      }

      const ai = createGeminiClient();
      const useDeepThinking = mode === 'deep';
      const model = useDeepThinking ? 'gemini-4-hydrogen' : 'gemini-3.1-flash-lite';

      const partContext = selectedPart
        ? `\n[Chi tiết đang chọn trên mô hình 3D Mẫu A]: ${selectedPart.code} — ${selectedPart.name} (${selectedPart.material}, dày ${selectedPart.thicknessMm ?? 'theo khối'} mm, kích thước ${selectedPart.dimensionsMm} mm, tâm lắp ráp (${selectedPart.assembledCenter.join(', ')}) mm). Ghi chú: ${selectedPart.notes}\n`
        : '';

      const prompt = `${partContext}\nCâu hỏi kỹ thuật: ${question.trim()}`;

      const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          ...(useDeepThinking
            ? {
                thinkingConfig: {
                  thinkingLevel: ThinkingLevel.HIGH,
                },
              }
            : {}),
        },
      });

      res.json({
        answer: response.text ?? 'Không có phản hồi từ mô hình.',
        model,
        thinkingMode: useDeepThinking ? 'HIGH' : 'FAST',
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Lỗi kết nối Gemini API.';
      console.error('Gemini API error:', err);
      res.status(500).json({
        error: `Không thể xử lý yêu cầu phân tích kỹ thuật: ${message}`,
      });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Bot 1 Mẫu A 3D Studio running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
