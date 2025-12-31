import React, { useState } from 'react';
import { StoreProvider, useStore } from './context/Store';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import POS from './pages/POS';
import Reports from './pages/Reports';

// Login Component (Inline for simplicity in App.tsx)
const Login = () => {
  const { login } = useStore();
  const [mode, setMode] = useState<'admin' | 'cashier'>('admin');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simplified auth: any password works for demo
    login(mode);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-indigo-800 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl mx-auto flex items-center justify-center text-2xl font-bold mb-4">P+</div>
          <h1 className="text-2xl font-bold text-slate-800">Pharmac+</h1>
          <p className="text-slate-500">Système de gestion de pharmacie</p>
        </div>

        <div className="bg-slate-100 p-1 rounded-lg flex mb-6">
          <button 
            onClick={() => setMode('admin')}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition ${mode === 'admin' ? 'bg-white shadow text-slate-800' : 'text-slate-500'}`}
          >
            Administrateur
          </button>
          <button 
            onClick={() => setMode('cashier')}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition ${mode === 'cashier' ? 'bg-white shadow text-slate-800' : 'text-slate-500'}`}
          >
            Caissier
          </button>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Mot de passe</label>
            <input 
              type="password" 
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              placeholder="Entrez votre mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition">
            Se connecter
          </button>
        </form>
        <p className="text-center text-xs text-slate-400 mt-6">© 2025 Pharmac+. Développé par F.A.A.D</p>
      </div>
    </div>
  );
}

// Layout Wrapper
const AppShell = () => {
  const { user } = useStore();
  const [currentPage, setCurrentPage] = useState('dashboard');

  if (!user) return <Login />;

  // Cashier defaults to POS
  if (user.role === 'cashier' && currentPage !== 'pos' && currentPage !== 'history') {
      setCurrentPage('pos');
  }

  const renderPage = () => {
    switch(currentPage) {
      case 'dashboard': return <Dashboard />;
      case 'inventory': return <Inventory />;
      case 'pos': return <POS />;
      case 'reports': return <Reports />;
      // Placeholders for other pages to keep file count low while showing structure
      case 'history': return <div className="p-8"><h2 className="text-2xl font-bold">Historique des ventes</h2><p className="text-slate-500 mt-4">Feature: A list of previous transactions.</p></div>;
      case 'replenish': return <div className="p-8"><h2 className="text-2xl font-bold">Réapprovisionnement</h2><p className="text-slate-500 mt-4">Feature: Generate orders for low stock items.</p></div>;
      case 'suppliers': return <div className="p-8"><h2 className="text-2xl font-bold">Fournisseurs</h2><p className="text-slate-500 mt-4">Feature: Manage supplier contacts.</p></div>;
      case 'settings': return <div className="p-8"><h2 className="text-2xl font-bold">Paramètres</h2><p className="text-slate-500 mt-4">Feature: Configure pharmacy details and branding.</p></div>;
      case 'prescriptions': return <div className="p-8"><h2 className="text-2xl font-bold">Ordonnances</h2><p className="text-slate-500 mt-4">Feature: Digital prescription recording.</p></div>;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900">
      <Sidebar currentPage={currentPage} setPage={setCurrentPage} />
      <main className="ml-64 flex-1 h-screen overflow-y-auto">
        {renderPage()}
      </main>
    </div>
  );
}

const App: React.FC = () => {
  return (
    <StoreProvider>
      <AppShell />
    </StoreProvider>
  );
};

export default App;
