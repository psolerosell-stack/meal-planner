import type { Message as MessageType } from '@/store';

function parseMarkdown(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong style="color:var(--clr-accent)">$1</strong>')
    .replace(/^### (.+)$/gm, '<span style="color:var(--clr-accent);font-size:10px;text-transform:uppercase;letter-spacing:0.06em;display:block;margin-top:8px">$1</span>')
    .replace(/^- (.+)$/gm, '<span style="display:block;padding:3px 0;border-bottom:1px solid var(--border)">· $1</span>')
    .replace(/\n/g, '<br />');
}

export default function Message({ role, content }: MessageType) {
  const isUser = role === 'user';
  const isError = role === 'error';

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: isUser ? 'flex-end' : 'flex-start',
        marginBottom: 10,
      }}
    >
      <div
        style={{
          maxWidth: '82%',
          padding: '10px 14px',
          borderRadius: isUser ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
          background: isUser
            ? 'var(--clr-accent)'
            : isError
            ? 'color-mix(in srgb, var(--clr-danger) 15%, var(--surf))'
            : 'var(--surf2)',
          color: isUser ? 'var(--bg)' : isError ? 'var(--clr-danger)' : 'var(--clr-text)',
          fontSize: 13,
          lineHeight: 1.6,
          wordBreak: 'break-word',
        }}
        dangerouslySetInnerHTML={
          isUser ? undefined : { __html: parseMarkdown(content) }
        }
      >
        {isUser ? content : undefined}
      </div>
    </div>
  );
}
