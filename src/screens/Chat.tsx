import { useRef, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import Message from '@/components/Message';
import TypingIndicator from '@/components/TypingIndicator';
import { useChat } from '@/hooks/useChat';
import { QUICK_ACTIONS } from '@/lib/defaultData';

export default function Chat() {
  const { messages, isLoading, sendMessage } = useChat();
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  function handleSend() {
    const text = input.trim();
    if (!text) return;
    setInput('');
    if (inputRef.current) {
      inputRef.current.style.height = '';
    }
    sendMessage(text);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  function handleQuickSend(prompt: string) {
    sendMessage(prompt);
  }

  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', background: 'var(--bg)' }}>
      {/* Messages area */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          WebkitOverflowScrolling: 'touch' as React.CSSProperties['WebkitOverflowScrolling'],
          padding: '14px 14px 0',
        }}
      >
        {messages.length === 0 && (
          <div style={{ textAlign: 'center', paddingTop: 48 }}>
            <p style={{ fontFamily: 'Fraunces, serif', fontSize: 22, fontWeight: 300, color: 'var(--clr-text)', marginBottom: 8 }}>
              Hola, Pol & Ines 👋
            </p>
            <p style={{ fontSize: 12, color: 'var(--clr-muted)', lineHeight: 1.6 }}>
              Soy vuestro asistente personal de cocina.<br />
              Pregúntame sobre recetas, menús o la lista de la compra.
            </p>
          </div>
        )}
        {messages.map((msg) => (
          <Message key={msg.id} {...msg} />
        ))}
        {isLoading && <TypingIndicator />}
        <div ref={bottomRef} />
      </div>

      {/* Quick action chips */}
      <div
        style={{
          flexShrink: 0,
          display: 'flex',
          gap: 6,
          padding: '8px 14px',
          overflowX: 'auto',
        }}
      >
        {QUICK_ACTIONS.map((action) => (
          <Button
            key={action.label}
            variant="outline"
            size="sm"
            className="flex-shrink-0 rounded-full text-[var(--clr-muted)] border-[var(--border)] whitespace-nowrap text-xs"
            onClick={() => handleQuickSend(action.prompt)}
            disabled={isLoading}
          >
            {action.label}
          </Button>
        ))}
        <Button
          variant="ghost"
          size="sm"
          className="flex-shrink-0 rounded-full text-[var(--clr-accent)] whitespace-nowrap text-xs"
          onClick={() => navigate('/menu')}
        >
          ver menú →
        </Button>
      </div>

      {/* Input bar */}
      <div
        style={{
          flexShrink: 0,
          display: 'flex',
          gap: 8,
          alignItems: 'flex-end',
          padding: '8px 12px',
          paddingBottom: 'calc(var(--nav-h) + var(--safe-bottom) + 8px)',
          background: 'var(--surf)',
          borderTop: '1px solid var(--border)',
        }}
      >
        <Textarea
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Escribe aquí..."
          rows={1}
          style={{ fontSize: 16 }}
          className="flex-1 rounded-[22px] bg-[var(--surf2)] border-[var(--border)] resize-none max-h-[100px] px-4 py-[10px] text-[var(--clr-text)] placeholder:text-[var(--clr-muted)]"
          onInput={(e) => {
            const el = e.currentTarget;
            el.style.height = '';
            el.style.height = Math.min(el.scrollHeight, 100) + 'px';
          }}
        />
        <Button
          size="icon"
          onClick={handleSend}
          disabled={isLoading || !input.trim()}
          className="rounded-full bg-[var(--clr-accent)] text-[var(--bg)] w-10 h-10 flex-shrink-0 hover:bg-[var(--clr-accent)]/90 disabled:opacity-40"
        >
          ↑
        </Button>
      </div>
    </div>
  );
}
