import React from 'react';
import { useStore } from '../context/Store';
import { Download, FileText, FileSpreadsheet } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const Reports: React.FC = () => {
  const { sales, settings } = useStore();

  const totalRevenue = sales.reduce((acc, sale) => acc + sale.total, 0);
  const averageTransaction = sales.length > 0 ? totalRevenue / sales.length : 0;

  // Mock data for chart
  const data = [
      { name: 'Lun', sales: 4000 },
      { name: 'Mar', sales: 3000 },
      { name: 'Mer', sales: 2000 },
      { name: 'Jeu', sales: 2780 },
      { name: 'Ven', sales: 1890 },
      { name: 'Sam', sales: 2390 },
      { name: 'Dim', sales: 3490 },
  ];

  const handleExport = (type: string) => {
      alert(`Exportation ${type} générée (simulation)`);
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-800">Rapports</h2>
        <p className="text-slate-500">Analysez les performances de votre pharmacie</p>
      </div>

      <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
        <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg flex items-center gap-2 hover:bg-slate-50">
            <Download size={18} /> Exporter PDF
        </button>
        <button onClick={() => handleExport('Stock')} className="px-4 py-2 bg-purple-600 text-white rounded-lg flex items-center gap-2 hover:bg-purple-700">
            <FileText size={18} /> Exporter rapport de stock
        </button>
        <button onClick={() => handleExport('Excel')} className="px-4 py-2 bg-emerald-600 text-white rounded-lg flex items-center gap-2 hover:bg-emerald-700">
            <FileSpreadsheet size={18} /> Exporter ventes Excel
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200 mb-8 flex flex-wrap gap-4 items-center">
          <div className="px-4 border-r border-slate-100">
              <p className="text-xs text-slate-500 uppercase">Période</p>
              <select className="font-medium text-slate-800 bg-transparent focus:outline-none cursor-pointer">
                  <option>Ventes quotidiennes</option>
                  <option>Hebdomadaire</option>
                  <option>Mensuel</option>
              </select>
          </div>
          <div className="px-4">
              <p className="text-xs text-slate-500 uppercase">Date</p>
              <p className="font-medium text-slate-800">06/10/2025</p>
          </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-emerald-50 p-6 rounded-xl border border-emerald-100">
            <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mb-4 font-bold">$</div>
            <p className="text-sm text-emerald-800 font-medium">Chiffre d'affaires total</p>
            <h3 className="text-2xl font-bold text-emerald-900">{settings.currency}{totalRevenue}</h3>
        </div>
        <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-4 font-bold">#</div>
            <p className="text-sm text-blue-800 font-medium">Total des transactions</p>
            <h3 className="text-2xl font-bold text-blue-900">{sales.length}</h3>
        </div>
        <div className="bg-purple-50 p-6 rounded-xl border border-purple-100">
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 mb-4 font-bold">%</div>
            <p className="text-sm text-purple-800 font-medium">Transaction moyenne</p>
            <h3 className="text-2xl font-bold text-purple-900">{settings.currency}{averageTransaction.toFixed(2)}</h3>
        </div>
        <div className="bg-orange-50 p-6 rounded-xl border border-orange-100">
            <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 mb-4 font-bold">+</div>
            <p className="text-sm text-orange-800 font-medium">Bénéfice réel</p>
            <h3 className="text-2xl font-bold text-orange-900">{settings.currency}{(totalRevenue * 0.3).toFixed(2)}</h3>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="font-semibold text-slate-800 mb-6">Évolution des ventes</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} />
                    <YAxis axisLine={false} tickLine={false} />
                    <Tooltip cursor={{fill: '#f1f5f9'}} />
                    <Bar dataKey="sales" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
            </ResponsiveContainer>
          </div>
      </div>
    </div>
  );
};

export default Reports;
