import React from 'react';
import { 
  LayoutDashboard, Package, ShoppingCart, History, 
  Truck, Users, FileText, Settings, FileSpreadsheet, LogOut 
} from 'lucide-react';
import { useStore } from '../context/Store';

interface SidebarProps {
  currentPage: string;
  setPage: (page: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentPage, setPage }) => {
  const { user, logout } = useStore();
  const isAdmin = user?.role === 'admin';

  const menuItems = [
    { id: 'dashboard', label: 'Tableau de bord', icon: LayoutDashboard, adminOnly: true },
    { id: 'inventory', label: 'Gestion des stocks', icon: Package, adminOnly: true },
    { id: 'pos', label: 'Point de vente', icon: ShoppingCart, adminOnly: false },
    { id: 'history', label: 'Historique des ventes', icon: History, adminOnly: false },
    { id: 'replenish', label: 'Réapprovisionnement', icon: Truck, adminOnly: true },
    { id: 'suppliers', label: 'Fournisseurs', icon: Users, adminOnly: true },
    { id: 'reports', label: 'Rapports', icon: FileText, adminOnly: true },
    { id: 'settings', label: 'Paramètres', icon: Settings, adminOnly: true },
    { id: 'prescriptions', label: 'Prescriptions', icon: FileSpreadsheet, adminOnly: true },
  ];

  return (
    <div className="w-64 bg-white border-r border-slate-200 h-screen flex flex-col fixed left-0 top-0">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">P+</div>
          <h1 className="text-xl font-bold text-slate-800">Pharmac+</h1>
        </div>
        <p className="text-xs text-slate-500 font-medium ml-10">{user?.name}</p>
      </div>

      <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          if (item.adminOnly && !isAdmin) return null;
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setPage(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                isActive 
                  ? 'bg-blue-50 text-blue-600' 
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <item.icon size={20} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-200">
        <button 
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg text-sm font-medium transition-colors"
        >
          <LogOut size={20} />
          Déconnexion
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
