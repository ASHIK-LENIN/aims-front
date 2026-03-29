import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import PMChecklistPage from './pages/PMChecklistPage';
import { Page } from './types';

const AppContent: React.FC = () => {
  const { user } = useAuth();
  const [page, setPage] = useState<Page>('login');

  const navigate = (p: Page) => {
    if (p !== 'login' && !user) { setPage('login'); return; }
    setPage(p);
  };

  if (!user || page === 'login') return <LoginPage onNavigate={navigate} />;
  if (page === 'pm-checklist') return <PMChecklistPage onNavigate={navigate} />;
  return <DashboardPage onNavigate={navigate} />;
};

const App: React.FC = () => (
  <AuthProvider>
    <AppContent />
  </AuthProvider>
);

export default App;
