import { Link, Navigate, NavLink, Outlet, Route, Routes } from 'react-router';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Icon } from '@/components/ui/Icon';
import { useToday } from '@/lib/use-today';
import { CardsPage } from '@/routes/CardsPage';
import { CardDetailPage } from '@/routes/CardDetailPage';
import { HomePage } from '@/routes/HomePage';
import { SettingsPage } from '@/routes/SettingsPage';
import { PwaInstallPrompt } from '@/components/features/PwaInstallPrompt';
import { PwaUpdatePrompt } from '@/components/features/PwaUpdatePrompt';

export type AppOutletContext = {
  today: Date;
};

function AppLayout() {
  const today = useToday();

  return (
    <div className="app-frame">
      <header className="app-header">
        <Link to="/" className="app-brand" aria-label="Best Card — início">
          <span className="app-brand__mark" aria-hidden="true">
            B
          </span>
          <span>Best Card</span>
        </Link>
        <NavLink to="/configuracoes" className="app-header__settings" aria-label="Configurações">
          <Icon name="settings" />
        </NavLink>
      </header>

      <main className="app-content">
        <PwaInstallPrompt />
        <PwaUpdatePrompt />
        <Outlet context={{ today } satisfies AppOutletContext} />
      </main>

      <nav className="bottom-navigation" aria-label="Navegação principal">
        <NavLink to="/" end className={({ isActive }) => `nav-item ${isActive ? 'is-active' : ''}`}>
          <Icon name="home" />
          <span>Início</span>
        </NavLink>
        <NavLink
          to="/cartoes"
          className={({ isActive }) => `nav-item ${isActive ? 'is-active' : ''}`}
        >
          <Icon name="cards" />
          <span>Cartões</span>
        </NavLink>
        <NavLink
          to="/configuracoes"
          className={({ isActive }) => `nav-item ${isActive ? 'is-active' : ''}`}
        >
          <Icon name="settings" />
          <span>Ajustes</span>
        </NavLink>
      </nav>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/cartoes" element={<CardsPage />} />
          <Route path="/cartoes/:id" element={<CardDetailPage />} />
          <Route path="/configuracoes" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/cartoes" replace />} />
        </Route>
      </Routes>
    </ThemeProvider>
  );
}
