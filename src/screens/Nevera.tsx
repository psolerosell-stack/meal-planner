import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import useStore from '@/store';
import { callClaude } from '@/lib/api';
import { SYSTEM_PROMPT } from '@/lib/systemPrompt';

function parseMarkdown(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong style="color:var(--clr-accent)">$1</strong>')
    .replace(/^### (.+)$/gm, '<span style="color:var(--clr-accent);font-size:10px;text-transform:uppercase;letter-spacing:0.06em;display:block;margin-top:8px">$1</span>')
    .replace(/^- (.+)$/gm, '<span style="display:block;padding:3px 0;border-bottom:1px solid var(--border)">· $1</span>')
    .replace(/\n/g, '<br />');
}

export default function Nevera() {
  const { neveraItems, addNeveraItems, removeNeveraItem } = useStore();
  const [inputVal, setInputVal] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState('');

  function handleAdd() {
    const items = inputVal.split(',').map((s) => s.trim()).filter(Boolean);
    if (!items.length) return;
    addNeveraItems(items);
    setInputVal('');
  }

  async function handlePropose() {
    if (!neveraItems.length) return;
    setIsLoading(true);
    setResult('');
    try {
      const prompt = `Tengo estos ingredientes en casa: ${neveraItems.join(', ')}. Propón 3-4 recetas saludables y proteicas que pueda hacer con ellos, siguiendo los perfiles nutricionales de Pol e Ines. Para cada receta: nombre, tiempo, kcal/prot aproximados y pasos breves.`;
      const reply = await callClaude([{ role: 'user', content: prompt }], SYSTEM_PROMPT);
      setResult(reply);
    } catch {
      setResult('Error al conectar con la IA. Comprueba tu API key.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflowY: 'auto',
        background: 'var(--bg)',
        padding: '14px 14px',
        paddingBottom: 'calc(var(--nav-h) + var(--safe-bottom) + 14px)',
      }}
    >
      <Card className="bg-[var(--surf)] border-[var(--border)] mb-3">
        <CardHeader className="pb-2">
          <h2 style={{ fontFamily: 'Fraunces, serif', fontSize: 17, fontWeight: 300, color: 'var(--clr-text)', margin: 0 }}>
            ¿qué tienes en casa?
          </h2>
          <p style={{ fontSize: 12, color: 'var(--clr-muted)', lineHeight: 1.6, margin: '4px 0 0' }}>
            Añade ingredientes (separados por coma) y te propongo recetas adaptadas.
          </p>
        </CardHeader>
        <CardContent>
          <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
            <Input
              placeholder="pollo, espárragos, huevos..."
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
              className="bg-[var(--surf2)] border-[var(--border)] text-[var(--clr-text)] placeholder:text-[var(--clr-muted)]"
              style={{ fontSize: 16 }}
            />
            <Button
              variant="outline"
              onClick={handleAdd}
              className="border-[var(--border)] text-[var(--clr-text)] flex-shrink-0"
            >
              +
            </Button>
          </div>

          {/* Ingredient chips */}
          {neveraItems.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
              {neveraItems.map((item) => (
                <div
                  key={item}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: 12,
                    padding: '5px 10px',
                    borderRadius: 99,
                    background: 'var(--surf2)',
                    border: '1px solid var(--border)',
                    color: 'var(--clr-text)',
                  }}
                >
                  {item}
                  <button
                    onClick={() => removeNeveraItem(item)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--clr-muted)',
                      fontSize: 14,
                      cursor: 'pointer',
                      lineHeight: 1,
                      padding: 0,
                    }}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}

          <Button
            className="w-full bg-[var(--clr-accent)]/9 text-[var(--clr-accent)] border border-[var(--clr-accent)]/30 hover:bg-[var(--clr-accent)]/20"
            variant="outline"
            onClick={handlePropose}
            disabled={isLoading || neveraItems.length === 0}
          >
            {isLoading ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Spinner /> pensando...
              </span>
            ) : (
              'proponer recetas'
            )}
          </Button>
        </CardContent>
      </Card>

      {result && (
        <Card className="bg-[var(--surf)] border-[var(--border)]">
          <CardContent className="pt-4">
            <div
              style={{ fontSize: 13, lineHeight: 1.7, color: 'var(--clr-text)' }}
              dangerouslySetInnerHTML={{ __html: parseMarkdown(result) }}
            />
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function Spinner() {
  return (
    <span
      style={{
        width: 14,
        height: 14,
        border: '2px solid var(--clr-accent)',
        borderTopColor: 'transparent',
        borderRadius: '50%',
        display: 'inline-block',
        animation: 'spin 0.7s linear infinite',
      }}
    />
  );
}
