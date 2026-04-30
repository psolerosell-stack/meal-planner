import { useRef, useState } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { DEFAULT_RECIPES, type DayKey } from '@/lib/defaultData';
import useStore from '@/store';

interface Props {
  dayKey: DayKey | null;
  initialMeal: 'lunch' | 'dinner';
  open: boolean;
  onClose: () => void;
  onAskAI: (prompt: string) => void;
}

export default function RecipeSheet({ dayKey, initialMeal, open, onClose, onAskAI }: Props) {
  const weekMenu = useStore((s) => s.weekMenu);
  const [activeMeal, setActiveMeal] = useState<'lunch' | 'dinner'>(initialMeal);
  const startY = useRef(0);

  // Sync activeMeal when the sheet opens for a different meal
  const prevOpen = useRef(false);
  if (open && !prevOpen.current) {
    prevOpen.current = true;
    if (activeMeal !== initialMeal) setActiveMeal(initialMeal);
  }
  if (!open) prevOpen.current = false;

  if (!dayKey) return null;

  const day = weekMenu[dayKey];
  const mealName = activeMeal === 'lunch' ? day.lunch : day.dinner;
  const recipeKey = `${dayKey}_${activeMeal}`;
  const recipe = DEFAULT_RECIPES[recipeKey];

  const handlePointerDown = (e: React.PointerEvent) => { startY.current = e.clientY; };
  const handlePointerMove = (e: React.PointerEvent) => {
    if (e.clientY - startY.current > 60) onClose();
  };

  return (
    <Sheet open={open} onOpenChange={(o) => !o && onClose()}>
      <SheetContent
        side="bottom"
        className="rounded-t-[22px] bg-[var(--surf)] border-t border-[var(--border)] p-0"
        style={{ height: '90dvh' }}
      >
        {/* Drag handle */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          style={{ padding: '12px 0 8px', display: 'flex', justifyContent: 'center', cursor: 'grab', touchAction: 'none' }}
        >
          <div style={{ width: 36, height: 4, borderRadius: 2, background: 'var(--border)' }} />
        </div>

        <div style={{ overflowY: 'auto', height: 'calc(100% - 32px)', padding: '0 20px 40px' }}>
          {/* Lunch / Dinner switcher */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
            {(['lunch', 'dinner'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setActiveMeal(m)}
                style={{
                  flex: 1,
                  padding: '8px 0',
                  borderRadius: 10,
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: 12,
                  fontFamily: 'DM Mono, monospace',
                  background: activeMeal === m ? 'var(--clr-accent)' : 'var(--surf2)',
                  color: activeMeal === m ? 'var(--bg)' : 'var(--clr-muted)',
                  fontWeight: activeMeal === m ? 500 : 400,
                  transition: 'all 0.15s',
                }}
              >
                {m === 'lunch' ? '☀ Almuerzo' : '🌙 Cena'}
              </button>
            ))}
          </div>

          <SheetHeader className="mb-4">
            <SheetTitle style={{ fontFamily: 'Fraunces, serif', fontWeight: 300, fontSize: 20, color: 'var(--clr-text)', textAlign: 'left' }}>
              {mealName}
            </SheetTitle>
          </SheetHeader>

          {recipe ? (
            <>
              <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
                <div style={{ fontSize: 11, color: 'var(--clr-muted)' }}>⏱ {recipe.time}</div>
                <div style={{ fontSize: 11, color: 'var(--clr-muted)' }}>🔥 {recipe.kcal} kcal</div>
                <div style={{ fontSize: 11, color: 'var(--clr-muted)' }}>💪 {recipe.prot}g prot</div>
              </div>

              <h3 style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--clr-accent)', marginBottom: 8 }}>
                Ingredientes (2 personas)
              </h3>
              {recipe.ingr.map((ing, i) => (
                <div key={i} style={{ padding: '5px 0', borderBottom: '1px solid var(--border)', fontSize: 13, color: 'var(--clr-text)' }}>
                  · {ing}
                </div>
              ))}

              <h3 style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--clr-accent)', marginTop: 16, marginBottom: 8 }}>
                Preparación
              </h3>
              {recipe.steps.map((step, i) => (
                <div key={i} style={{ padding: '6px 0', borderBottom: '1px solid var(--border)', fontSize: 13, color: 'var(--clr-text)', lineHeight: 1.6 }}>
                  <span style={{ color: 'var(--clr-accent)', fontWeight: 500, marginRight: 8 }}>{i + 1}.</span>
                  {step}
                </div>
              ))}
            </>
          ) : (
            <p style={{ color: 'var(--clr-muted)', fontSize: 13 }}>Sin receta guardada. Pídela a la IA →</p>
          )}

          <Button
            variant="outline"
            className="w-full mt-6 border-[var(--clr-accent)]/30 text-[var(--clr-accent)] bg-transparent"
            onClick={() => {
              onAskAI(`Dame la receta completa detallada para: ${mealName}. Ingredientes para 2 personas y todos los pasos.`);
              onClose();
            }}
          >
            pedir receta completa a la IA ↗
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
