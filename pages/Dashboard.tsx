import React from 'react';
import { useStore } from '../context/Store';
import { Package, ShoppingCart, Users, DollarSign, AlertTriangle, AlertCircle, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const Dashboard: React.FC = () => {
  const { medicines, sales, suppliers, settings } = useStore();

  const totalStock = medicines.length;
  const totalSalesCount = sales.length;
  const totalSuppliers = suppliers.length;
  
  // Calculate revenue from all sales
  const totalRevenue = sales.reduce((acc, sale) => acc + sale.total, 0);

  // Expiring soon (mock logic: expiry date within 30 days)
  const today = new Date();
  const expiringCount = medicines.filter(m => {
    const exp = new Date(m.expiryDate);
    const diffTime = Math.abs(exp.getTime() - today.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 30 && diffDays > 0;
  }).length;

  const lowStockCount = medicines.filter(m => m.stock <= m.minStock).length;

  // Chart Data: Sales per product category
  const salesByCategory: Record<string, number> = {};
  sales.forEach(sale => {
    sale.items.forEach(item => {
      salesByCategory[item.category] = (salesByCategory[item.category] || 0) + (item.price * item.quantity);
    });
  });
  
  const chartData = Object.keys(salesByCategory).map(key => ({
    name: key,
    value: salesByCategory[key]
  }));
  
  const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#14b8a6', '#f59e0b'];

  const StatCard = ({ title, value, icon: Icon, color, subValue }: any) => (
    <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
        <h3 className={`text-2xl font-bold ${color}`}>{value}</h3>
        {subValue && <p className="text-xs text-slate-400 mt-1">{subValue}</p>}
      </div>
      <div className={`p-3 rounded-lg bg-opacity-10 ${color.replace('text', 'bg')}`}>
        <Icon size={24} className={color} />
      </div>
    </div>
  );

  return (
    <div className="p-8 space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Tableau de bord</h2>
          <p className="text-slate-500">Overview</p>
        </div>
        <div className="text-right">
            <p className="text-sm font-medium text-slate-900">
                {new Date().toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Médicaments" value={totalStock} icon={Package} color="text-indigo-600" />
        <StatCard title="Sales" value={totalSalesCount} icon={ShoppingCart} color="text-green-600" />
        <StatCard title="Fournisseurs" value={totalSuppliers} icon={Users} color="text-purple-600" />
        <StatCard title="Revenue" value={`${settings.currency}${totalRevenue.toFixed(2)}`} icon={DollarSign} color="text-emerald-600" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <StatCard title="Alerte d'expiration" value={expiringCount} icon={AlertTriangle} color="text-orange-600" subValue="Medicaments expirant bientôt" />
        <StatCard title="Stock faible" value={lowStockCount} icon={AlertCircle} color="text-red-600" subValue="Articles à réapprovisionner" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-6">
             <h3 className="font-semibold text-slate-800">Répartition des ventes par catégorie</h3>
          </div>
          <div className="h-64">
            {chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} />
                    <YAxis axisLine={false} tickLine={false} />
                    <Tooltip cursor={{fill: 'transparent'}} />
                    <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                    </Bar>
                </BarChart>
                </ResponsiveContainer>
            ) : (
                <div className="h-full flex items-center justify-center text-slate-400">
                    Aucune donnée de vente
                </div>
            )}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <h3 className="font-semibold text-slate-800 mb-4">Recent Sales</h3>
          <div className="space-y-4">
             {sales.length === 0 ? (
                 <p className="text-sm text-slate-500 text-center py-8">No recent sales</p>
             ) : (
                 sales.slice(0, 5).map(sale => (
                     <div key={sale.id} className="flex justify-between items-center py-3 border-b border-slate-50 last:border-0">
                         <div>
                             <p className="text-sm font-medium text-slate-800">Vente #{sale.id.slice(0, 8)}</p>
                             <p className="text-xs text-slate-500">{new Date(sale.date).toLocaleDateString()}</p>
                         </div>
                         <span className="text-emerald-600 font-medium text-sm">
                             +{settings.currency}{sale.total}
                         </span>
                     </div>
                 ))
             )}
          </div>
          {sales.length > 0 && (
             <button className="w-full mt-4 flex items-center justify-center gap-2 text-sm text-blue-600 font-medium hover:bg-blue-50 py-2 rounded-lg transition">
                 <TrendingUp size={16} />
                 Voir tout
             </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
