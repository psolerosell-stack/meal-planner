import { useState, useRef } from 'react';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import DayCard from '@/components/DayCard';
import RecipeSheet from '@/components/RecipeSheet';
import useStore from '@/store';
import { DAY_KEYS, type DayKey } from '@/lib/defaultData';
import { callClaude } from '@/lib/api';
import { SYSTEM_PROMPT } from '@/lib/systemPrompt';

export default function Menu() {
  const { weekMenu, swapDays, addMessage } = useStore();
  const [sheetDay, setSheetDay] = useState<DayKey | null>(null);
  const [sheetMeal, setSheetMeal] = useState<'lunch' | 'dinner'>('lunch');
  const [isGenerating, setIsGenerating] = useState(false);
  const lastSwapRef = useRef<{ a: DayKey; b: DayKey } | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { delay: 500, tolerance: 10 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 500, tolerance: 10 } })
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const dayA = active.id as DayKey;
    const dayB = over.id as DayKey;
    lastSwapRef.current = { a: dayA, b: dayB };
    swapDays(dayA, dayB);

    toast('Días intercambiados', {
      action: {
        label: 'Deshacer',
        onClick: () => {
          const s = lastSwapRef.current;
          if (s) swapDays(s.b, s.a);
        },
      },
      duration: 3000,
    });
  }

  async function handleGenerateMenu() {
    setIsGenerating(true);
    try {
      const prompt = 'Genera el menú semanal completo (lunes a domingo) para Pol e Ines. Para cada día indica almuerzo y cena. Marca los días con batch cooking del domingo y las cenas rápidas ≤15 min. Sé conciso, un plato por comida.';
      const reply = await callClaude([{ role: 'user', content: prompt }], SYSTEM_PROMPT);
      addMessage({ role: 'assistant', content: reply });
      toast('Menú generado — revisa el chat para los detalles');
    } catch {
      toast.error('Error al generar el menú. Revisa tu API key.');
    } finally {
      setIsGenerating(false);
    }
  }

  function handleAskAI(prompt: string) {
    addMessage({ role: 'user', content: prompt });
    callClaude([{ role: 'user', content: prompt }], SYSTEM_PROMPT)
      .then((reply) => addMessage({ role: 'assistant', content: reply }))
      .catch(() => addMessage({ role: 'error', content: 'Error al conectar con la IA.' }));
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
      {/* Sticky generate button */}
      <div
        style={{
          position: 'sticky',
          top: -14,
          paddingTop: 14,
          paddingBottom: 12,
          background: 'var(--bg)',
          zIndex: 10,
          marginTop: -14,
        }}
      >
        <Button
          variant="outline"
          className="w-full border-[var(--clr-accent)]/30 text-[var(--clr-accent)] bg-[var(--clr-accent)]/8 hover:bg-[var(--clr-accent)]/15"
          onClick={handleGenerateMenu}
          disabled={isGenerating}
        >
          {isGenerating ? (
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Spinner /> generando menú...
            </span>
          ) : (
            '✦ generar menú con IA'
          )}
        </Button>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={[...DAY_KEYS]} strategy={verticalListSortingStrategy}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {DAY_KEYS.map((day) => (
              <DayCard
                key={day}
                dayKey={day}
                data={weekMenu[day]}
                onTap={(meal) => { setSheetMeal(meal); setSheetDay(day); }}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <p style={{ fontSize: 10, color: 'var(--clr-muted)', textAlign: 'center', marginTop: 16 }}>
        Mantén pulsado para arrastrar · Doble tap para editar
      </p>

      <RecipeSheet
        dayKey={sheetDay}
        initialMeal={sheetMeal}
        open={sheetDay !== null}
        onClose={() => setSheetDay(null)}
        onAskAI={handleAskAI}
      />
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
    >
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </span>
  );
}
