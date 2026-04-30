import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import TopBar from '@/components/TopBar';
import BottomNav from '@/components/BottomNav';
import Chat from '@/screens/Chat';
import Menu from '@/screens/Menu';
import Lista from '@/screens/Lista';
import Nevera from '@/screens/Nevera';

export default function App() {
  return (
    <Router basename="/meal-planner">
      <div
        style={{
          height: '100dvh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          background: 'var(--bg)',
        }}
      >
        <TopBar />
        <main style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
          <Routes>
            <Route path="/" element={<Navigate to="/chat" replace />} />
            <Route path="/chat"   element={<Chat />} />
            <Route path="/menu"   element={<Menu />} />
            <Route path="/lista"  element={<Lista />} />
            <Route path="/nevera" element={<Nevera />} />
          </Routes>
        </main>
        <BottomNav />
        <Toaster
          theme="dark"
          position="bottom-center"
          style={{ bottom: 'calc(var(--nav-h) + var(--safe-bottom) + 12px)' }}
        />
      </div>
    </Router>
  );
}
