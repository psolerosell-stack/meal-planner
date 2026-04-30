import { useLocation, useNavigate } from 'react-router-dom';

const TABS = [
  { path: '/chat',   label: 'Chat',   icon: '💬' },
  { path: '/menu',   label: 'Menú',   icon: '📅' },
  { path: '/lista',  label: 'Lista',  icon: '🛒' },
  { path: '/nevera', label: 'Nevera', icon: '🧊' },
];

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav
      style={{
        flexShrink: 0,
        height: 'calc(var(--nav-h) + var(--safe-bottom))',
        paddingBottom: 'var(--safe-bottom)',
        background: 'var(--surf)',
        borderTop: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'stretch',
      }}
    >
      {TABS.map((tab) => {
        const active = location.pathname === tab.path;
        return (
          <button
            key={tab.path}
            onClick={() => navigate(tab.path)}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 3,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              minHeight: 48,
              color: active ? 'var(--clr-accent)' : 'var(--clr-muted)',
              transition: 'color 0.15s',
            }}
          >
            <span style={{ fontSize: 20 }}>{tab.icon}</span>
            <span style={{ fontSize: 10, fontWeight: active ? 500 : 400 }}>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
