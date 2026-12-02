import { useEffect, useRef, useState } from 'react';
import { Bot, Send, Sparkles, X, Zap } from 'lucide-react';
import type { RobotPartSpec } from '../data/robotSpec';

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

interface EngineerAssistantProps {
  open: boolean;
  onClose: () => void;
  contextPart: RobotPartSpec | null;
  pendingPrompt: string | null;
  onClearPendingPrompt: () => void;
}

const QUICK_PROMPTS = [
  'Giải thích vì sao vít tải cần ≥133 rpm và cửa sổ tâm cốc nhả đúng chỉ 187–190 mm ngoài mặt trước',
  'Liệt kê 12 mảnh CHƯA ĐO và các phép đo §4 (V-29, V-1, V-3, V-9, M-m, T4, T8) cần làm trước khi cắt',
  'Kiểm tra liên động tháp xoay DR-3 (chỉ xoay khi tay dựng ≥66,4° hoặc đã thu) và quy trình đặt bóng sát đáy rãnh R1/R2 (25/100 mm)',
];

export function EngineerAssistant({
  open,
  onClose,
  contextPart,
  pendingPrompt,
  onClearPendingPrompt,
}: EngineerAssistantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      text: 'Xin chào! Tôi là Kỹ sư cơ khí cho Bot 2 "ThingBot 02" — Mẫu B (Lệnh 02 Vòng 2 · 24 mảnh: 12 CHỐT + 12 CHƯA ĐO tham số · vít tải Ø50/ống Ø56 ≥133 rpm · tháp ±180° trục Z=321 mm · cắm cờ 498,5 mm). Bạn muốn kiểm tra chi tiết nào?',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<'deep' | 'fast'>('deep');
  const scrollRef = useRef<HTMLDivElement>(null);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [...prev, { role: 'user', text: trimmed }]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/engineer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: trimmed,
          mode,
          partContext: contextPart
            ? {
                code: contextPart.code,
                name: contextPart.name,
                material: contextPart.material,
                dimensionsMm: contextPart.dimensionsMm,
                notes: contextPart.notes,
              }
            : null,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessages((prev) => [
          ...prev,
          { role: 'assistant', text: data.error || 'Không thể kết nối máy chủ phân tích kỹ thuật.' },
        ]);
      } else {
        setMessages((prev) => [...prev, { role: 'assistant', text: data.answer }]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: 'Lỗi mạng khi gọi trợ lý kỹ thuật. Vui lòng thử lại.' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open && pendingPrompt) {
      void sendMessage(pendingPrompt);
      onClearPendingPrompt();
    }
  }, [open, pendingPrompt]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  if (!open) return null;

  return (
    <aside className="fixed right-4 top-16 bottom-24 z-40 flex w-96 max-w-[calc(100vw-2rem)] flex-col rounded-xl border border-slate-200 bg-white shadow-xl">
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
        <div className="flex items-center gap-2">
          <Bot className="h-4 w-4 text-slate-800" />
          <div>
            <h2 className="text-sm font-bold text-slate-900">Kỹ sư AI · Bot 2 Mẫu B</h2>
            <p className="text-[11px] text-slate-500">Hỏi đáp thiết kế cơ khí & luật V4</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          aria-label="Đóng Kỹ sư AI"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Reasoning mode selector */}
      <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-4 py-2 text-xs">
        <span className="text-slate-500">Chế độ phân tích:</span>
        <div className="flex rounded-lg border border-slate-200 bg-white p-0.5">
          <button
            type="button"
            onClick={() => setMode('deep')}
            className={`flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition-colors ${
              mode === 'deep' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Sparkles className="h-3 w-3" />
            Chuyên sâu
          </button>
          <button
            type="button"
            onClick={() => setMode('fast')}
            className={`flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition-colors ${
              mode === 'fast' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Zap className="h-3 w-3" />
            Nhanh
          </button>
        </div>
      </div>

      {/* Chat messages */}
      <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-3 text-xs">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`rounded-lg px-3 py-2.5 leading-relaxed whitespace-pre-wrap ${
              m.role === 'user'
                ? 'ml-8 bg-slate-900 text-white'
                : 'mr-4 border border-slate-200 bg-slate-50 text-slate-800'
            }`}
          >
            {m.text}
          </div>
        ))}
        {loading && (
          <div className="mr-4 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-slate-500">
            Đang tính toán thông số kỹ thuật Mẫu B...
          </div>
        )}
      </div>

      {/* Quick prompts */}
      <div className="border-t border-slate-100 px-3 py-2">
        <div className="flex flex-col gap-1">
          {QUICK_PROMPTS.map((qp) => (
            <button
              key={qp}
              type="button"
              onClick={() => void sendMessage(qp)}
              disabled={loading}
              className="truncate rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-left text-[11px] text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            >
              {qp}
            </button>
          ))}
        </div>
      </div>

      {/* Input form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void sendMessage(input);
        }}
        className="flex items-center gap-2 border-t border-slate-200 p-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Nhập câu hỏi về Bot 2 Mẫu B..."
          className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-slate-400 focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="rounded-lg bg-slate-900 p-2 text-white hover:bg-slate-800 disabled:opacity-40"
          aria-label="Gửi câu hỏi"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </aside>
  );
}
