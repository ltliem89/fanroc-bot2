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

// Load full 3D robot technical spec as authoritative ground truth for Gemini
let robotSpecMarkdown = '';
try {
  const specPath = path.resolve(
    __dirname,
    'public/assets/aistudio/3d-model-spec-chi-tiet_c7bcfe5e.md'
  );
  if (fs.existsSync(specPath)) {
    robotSpecMarkdown = fs.readFileSync(specPath, 'utf-8');
  }
} catch {
  robotSpecMarkdown = '';
}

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

const SYSTEM_INSTRUCTION = `Bạn là Kỹ sư Cơ điện tử & Robotics cao cấp chuyên trách dự án Robot FANROC "Maker Hút – Súng" (mạch ThingBot).
Hãy trả lời ngắn gọn, chính xác theo chuẩn kỹ thuật (đơn vị mm, dung sai ISO 2768-m, luật thi FANROC R01 ≤ 300×300×850 mm, mở rộng 1 chiều ≤ 500 mm).
Luôn đối chiếu dữ liệu từ tài liệu ĐẶC TẢ 3D CHI TIẾT dưới đây. Nếu thông số nằm trong mục §8 (Chưa chốt / CHỜ V2), hãy nêu rõ cần đo thực tế thay vì bịa số.
Khi phân tích quỹ đạo bóng (bóng bàn Ø40 mm, 2,7 g, lò xo R10 Ø40 k≈0,4 N/mm, E = ½·k·x²) hoặc va chạm cơ khí, trình bày rõ phép tính và khuyến nghị thực chiến.
Trả lời bằng tiếng Việt trừ khi người dùng hỏi bằng tiếng Anh.

--- TÀI LIỆU ĐẶC TẢ 3D CHI TIẾT ---
${robotSpecMarkdown.slice(0, 26000)}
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
        ? `\n[Người dùng đang chọn chi tiết trên mô hình 3D]: ${selectedPart.code} — ${selectedPart.name} (${selectedPart.material}, kích thước ${selectedPart.dimensionsMm} mm, tâm lắp ráp (${selectedPart.assembledCenter.join(', ')}) mm). Ghi chú: ${selectedPart.notes}\n`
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
    console.log(`ThingBot FANROC 3D Studio running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
