import { useLocation } from 'react-router-dom';

const TITLES: Record<string, string> = {
  '/chat':   'Asistente IA',
  '/menu':   'Menú semanal',
  '/lista':  'Lista de la compra',
  '/nevera': 'Mi nevera',
};

export default function TopBar() {
  const location = useLocation();
  const title = TITLES[location.pathname] ?? 'Meal Planner';

  return (
    <header
      style={{
        flexShrink: 0,
        paddingTop: 'calc(var(--safe-top) + 12px)',
        paddingBottom: 12,
        paddingLeft: 16,
        paddingRight: 16,
        background: 'var(--surf)',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <span
        style={{
          fontFamily: 'Fraunces, serif',
          fontSize: 18,
          fontWeight: 300,
          color: 'var(--clr-text)',
          letterSpacing: '-0.01em',
        }}
      >
        {title}
      </span>
      <span style={{ fontSize: 11, color: 'var(--clr-muted)' }}>Pol & Ines</span>
    </header>
  );
}
