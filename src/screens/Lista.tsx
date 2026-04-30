import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import useStore from '@/store';
import type { GroceryItem } from '@/lib/defaultData';

const TAG_STYLES: Record<string, string> = {
  b: 'bg-[var(--clr-accent)]/12 text-[var(--clr-accent)] border-0',
  s: 'bg-[var(--clr-warn)]/12 text-[var(--clr-warn)] border-0',
  c: 'bg-[var(--clr-danger)]/12 text-[var(--clr-danger)] border-0',
};
const TAG_LABELS: Record<string, string> = { b: 'batch', s: 'temp', c: 'capricho' };

export default function Lista() {
  const { groceryList, toggleItem, addItem, clearDone } = useStore();
  const [search, setSearch] = useState('');
  const [newItem, setNewItem] = useState('');

  const allItems = useMemo(() => Object.values(groceryList).flat(), [groceryList]);
  const done = allItems.filter((i) => i.done).length;
  const total = allItems.length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  function handleAddItem() {
    const name = newItem.trim();
    if (!name) return;
    addItem('Otros', { n: name, q: '', tags: [] });
    setNewItem('');
  }

  const filteredList = useMemo((): Record<string, GroceryItem[]> => {
    if (!search.trim()) return groceryList;
    const q = search.toLowerCase();
    const entries = Object.entries(groceryList)
      .map(([cat, items]): [string, GroceryItem[]] => [cat, items.filter((i) => i.n.toLowerCase().includes(q))])
      .filter(([, items]) => items.length > 0);
    return Object.fromEntries(entries) as Record<string, GroceryItem[]>;
  }, [groceryList, search]);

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
      {/* Sticky header */}
      <div
        style={{
          position: 'sticky',
          top: -14,
          paddingTop: 14,
          paddingBottom: 10,
          background: 'var(--bg)',
          zIndex: 10,
          marginTop: -14,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--clr-muted)', marginBottom: 6 }}>
          <span>{done} de {total} productos</span>
          <Button
            variant="ghost"
            size="sm"
            className="text-[var(--clr-muted)] h-auto p-0 text-xs hover:text-[var(--clr-danger)]"
            onClick={clearDone}
          >
            borrar marcados
          </Button>
        </div>
        <Progress value={pct} className="h-[3px] mb-3" />
        <Input
          placeholder="🔍 buscar..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-[var(--surf)] border-[var(--border)] mb-2 text-[var(--clr-text)] placeholder:text-[var(--clr-muted)]"
          style={{ fontSize: 16 }}
        />
        <div style={{ display: 'flex', gap: 8 }}>
          <Input
            placeholder="añadir producto..."
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAddItem()}
            className="bg-[var(--surf)] border-[var(--border)] text-[var(--clr-text)] placeholder:text-[var(--clr-muted)]"
            style={{ fontSize: 16 }}
          />
          <Button
            variant="outline"
            onClick={handleAddItem}
            className="border-[var(--border)] text-[var(--clr-text)] flex-shrink-0"
          >
            +
          </Button>
        </div>
      </div>

      {/* Categories */}
      {Object.entries(filteredList).map(([cat, items]) => (
        <div key={cat} style={{ marginBottom: 20 }}>
          <h3 style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--clr-accent)', marginBottom: 8 }}>
            {cat}
          </h3>
          {items.map((item) => (
            <div
              key={item.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '11px 0',
                borderBottom: '1px solid var(--border)',
              }}
            >
              {/* Custom checkbox */}
              <div
                onClick={() => toggleItem(cat, item.id)}
                style={{
                  width: 22,
                  height: 22,
                  border: `1.5px solid ${item.done ? 'var(--clr-accent)' : 'var(--border)'}`,
                  borderRadius: 6,
                  flexShrink: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 12,
                  cursor: 'pointer',
                  background: item.done ? 'var(--clr-accent)' : 'transparent',
                  color: item.done ? 'var(--bg)' : 'transparent',
                  minHeight: 22,
                  minWidth: 22,
                  transition: 'all 0.15s',
                }}
              >
                ✓
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <span
                  style={{
                    fontSize: 13,
                    color: item.done ? 'var(--clr-muted)' : 'var(--clr-text)',
                    textDecoration: item.done ? 'line-through' : 'none',
                  }}
                >
                  {item.n}
                </span>
                {item.tags.map((t) => (
                  <Badge key={t} className={`text-[9px] px-[5px] py-[1px] ml-1 ${TAG_STYLES[t]}`}>
                    {TAG_LABELS[t]}
                  </Badge>
                ))}
              </div>

              {item.q && (
                <span style={{ fontSize: 11, color: 'var(--clr-muted)', flexShrink: 0 }}>{item.q}</span>
              )}
            </div>
          ))}
        </div>
      ))}

      {Object.keys(filteredList).length === 0 && (
        <p style={{ textAlign: 'center', color: 'var(--clr-muted)', fontSize: 13, marginTop: 32 }}>
          No hay productos{search ? ' con ese nombre' : ''}.
        </p>
      )}
    </div>
  );
}
