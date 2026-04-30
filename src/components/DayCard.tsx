import { useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import useStore from '@/store';
import { DAY_NAMES, type DayData, type DayKey } from '@/lib/defaultData';

interface Props {
  dayKey: DayKey;
  data: DayData;
  onTap: (meal: 'lunch' | 'dinner') => void;
}

export default function DayCard({ dayKey, data, onTap }: Props) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: dayKey });
  const updateMeal = useStore((s) => s.updateMeal);
  const [editingField, setEditingField] = useState<'lunch' | 'dinner' | null>(null);

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    scale: isDragging ? '1.02' : '1',
    touchAction: 'none',
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={[
        'rounded-[18px] overflow-hidden cursor-grab active:cursor-grabbing',
        data.batch
          ? 'border-l-[3px] border-l-[var(--clr-accent)] bg-[var(--surf)]'
          : 'border border-[var(--border)] bg-[var(--surf)]',
        isDragging ? 'border border-[var(--clr-accent)]' : '',
      ].join(' ')}
    >
      <div style={{ display: 'flex', alignItems: 'center', padding: '13px 14px', gap: 10 }}>
        <span
          style={{
            fontFamily: 'Fraunces, serif',
            fontSize: 15,
            fontWeight: 300,
            minWidth: 80,
            color: 'var(--clr-text)',
            flexShrink: 0,
          }}
        >
          {DAY_NAMES[dayKey]}
        </span>

        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Almuerzo */}
          {editingField === 'lunch' ? (
            <Input
              autoFocus
              defaultValue={data.lunch}
              onBlur={(e) => {
                updateMeal(dayKey, 'lunch', e.target.value);
                setEditingField(null);
              }}
              onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
              className="h-7 text-xs mb-1"
              style={{ fontSize: 13 }}
              onClick={(e) => e.stopPropagation()}
            />
          ) : (
            <span
              onClick={(e) => { e.stopPropagation(); onTap('lunch'); }}
              onDoubleClick={(e) => { e.stopPropagation(); setEditingField('lunch'); }}
              style={{ fontSize: 11, color: '#8ee8b8', display: 'block', lineHeight: 1.5, cursor: 'pointer', padding: '2px 0' }}
            >
              ☀ {data.lunch}
            </span>
          )}

          {/* Cena */}
          {editingField === 'dinner' ? (
            <Input
              autoFocus
              defaultValue={data.dinner}
              onBlur={(e) => {
                updateMeal(dayKey, 'dinner', e.target.value);
                setEditingField(null);
              }}
              onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
              className="h-7 text-xs mt-1"
              style={{ fontSize: 13 }}
              onClick={(e) => e.stopPropagation()}
            />
          ) : (
            <span
              onClick={(e) => { e.stopPropagation(); onTap('dinner'); }}
              onDoubleClick={(e) => { e.stopPropagation(); setEditingField('dinner'); }}
              style={{ fontSize: 11, color: '#9ecfef', display: 'block', lineHeight: 1.5, marginTop: 2, cursor: 'pointer', padding: '2px 0' }}
            >
              🌙 {data.dinner}
            </span>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 3, flexShrink: 0 }}>
          {data.batch && (
            <Badge className="bg-[var(--clr-accent)]/10 text-[var(--clr-accent)] border-0 text-[9px] px-[7px]">
              batch
            </Badge>
          )}
          {data.quick && (
            <Badge className="bg-[var(--clr-info)]/10 text-[var(--clr-info)] border-0 text-[9px] px-[7px]">
              rápido
            </Badge>
          )}
        </div>
      </div>
    </div>
  );
}
