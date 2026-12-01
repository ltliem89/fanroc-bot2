import { useState, useEffect, useRef } from 'react';
import { X, Send, Sparkles, Brain, Zap, Loader2 } from 'lucide-react';
import { PARTS_BY_ID } from '../data/robotSpec';

interface EngineerAssistantProps {
  open: boolean;
  selectedPartId: string | null;
  pendingPrompt: string | null;
  onClearPendingPrompt: () => void;
  onClose: () => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  meta?: string;
}

const QUICK_PROMPTS = [
  'Kiểm tra tổng hợp 12 lỗi P0 đã sửa và các hạng mục cần đo thực tế trước khi cắt laser V2.',
  'Tính năng lượng lò xo R10 (k=0,4 N/mm) khi nén 40 mm vs 80 mm và gợi ý góc bắn rãnh núi.',
  'Kiểm tra luật R01 (300×300×850 mm) ở trạng thái xuất phát và khi tay cờ Q11 vươn 200 mm.',
];

export function EngineerAssistant({
  open,
  selectedPartId,
  pendingPrompt,
  onClearPendingPrompt,
  onClose,
}: EngineerAssistantProps) {
  const [mode, setMode] = useState<'deep' | 'fast'>('deep');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        'Xin chào. Tôi nắm toàn bộ đặc tả CAD 3D của robot ThingBot FANROC "Maker Hút – Súng" (tọa độ mm, bảng phân rã §5, 12 lỗi P0 đã sửa và 7 thông số chờ đo V2). Bạn cần phân tích chi tiết, kiểm tra va chạm hay tính quỹ đạo bắn?',
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  async function sendQuestion(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setError(null);
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const selectedPart = selectedPartId ? PARTS_BY_ID[selectedPartId] : null;
      const res = await fetch('/api/engineer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: trimmed,
          selectedPart,
          mode,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'Không thể kết nối máy chủ phân tích kỹ thuật.');
      }
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: data.answer,
          meta:
            data.thinkingMode === 'HIGH'
              ? 'Phân tích chuyên sâu · Thinking HIGH'
              : 'Tra cứu nhanh',
        },
      ]);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Đã xảy ra lỗi không xác định.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (open && pendingPrompt) {
      const promptToSend = pendingPrompt;
      onClearPendingPrompt();
      void sendQuestion(promptToSend);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, pendingPrompt]);

  if (!open) return null;

  const activePart = selectedPartId ? PARTS_BY_ID[selectedPartId] : null;

  return (
    <aside
      aria-label="Trợ lý Kỹ sư AI ThingBot"
      className="fixed top-16 right-4 z-30 flex w-[390px] max-w-[calc(100vw-2rem)] h-[calc(100vh-11rem)] flex-col rounded-xl border border-slate-200 bg-white shadow-xl text-slate-900"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <Sparkles className="h-4 w-4 text-sky-600 shrink-0" />
          <div className="min-w-0">
            <h2 className="text-sm font-semibold text-slate-900 truncate">
              Kỹ sư Thiết kế AI
            </h2>
            <p className="text-xs text-slate-500 truncate">
              Đối chiếu đặc tả CAD & luật FANROC R01
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng trợ lý kỹ sư"
          className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Reasoning mode segmented selector */}
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 bg-slate-50 px-4 py-2">
        <span className="text-xs text-slate-500">Chế độ suy luận</span>
        <div className="flex items-center gap-1 rounded-lg bg-slate-200/75 p-0.5">
          <button
            type="button"
            onClick={() => setMode('deep')}
            className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'deep'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Brain className="h-3.5 w-3.5 text-sky-600" />
            Tư duy sâu
          </button>
          <button
            type="button"
            onClick={() => setMode('fast')}
            className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'fast'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Zap className="h-3.5 w-3.5 text-amber-500" />
            Nhanh
          </button>
        </div>
      </div>

      {/* Selected part context bar */}
      {activePart && (
        <div className="border-b border-slate-100 bg-sky-50/75 px-4 py-2 text-xs text-slate-700 flex items-center justify-between gap-2">
          <span className="truncate">
            Ngữ cảnh chi tiết: <strong className="font-mono">{activePart.code}</strong> ·{' '}
            {activePart.name}
          </span>
        </div>
      )}

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 select-text">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-[92%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                m.role === 'user'
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-800 border border-slate-200/70'
              }`}
            >
              {m.content}
            </div>
            {m.meta && (
              <span className="mt-1 px-1 text-[11px] text-slate-400">{m.meta}</span>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 rounded-xl bg-slate-50 border border-slate-200/70 px-3.5 py-2.5 text-xs text-slate-600">
            <Loader2 className="h-3.5 w-3.5 animate-spin text-sky-600" />
            <span>
              {mode === 'deep'
                ? 'Đang phân tích kỹ thuật chuyên sâu...'
                : 'Đang tra cứu thông số...'}
            </span>
          </div>
        )}

        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
            {error}
          </div>
        )}

        {/* Quick prompts on initial view */}
        {messages.length === 1 && !loading && (
          <div className="pt-2 space-y-2">
            <div className="text-[11px] font-medium text-slate-400">Gợi ý phân tích</div>
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => void sendQuestion(q)}
                className="block w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-left text-xs text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-colors cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Input form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void sendQuestion(input);
        }}
        className="flex items-center gap-2 border-t border-slate-100 p-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Hỏi về dung sai, va chạm, góc bắn, P0..."
          className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-slate-400 focus:bg-white focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          aria-label="Gửi câu hỏi"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-40 transition-colors cursor-pointer shrink-0"
        >
          <Send className="h-3.5 w-3.5" />
        </button>
      </form>
    </aside>
  );
}
