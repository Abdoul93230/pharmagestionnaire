import React, { useState } from 'react';
import { useStore } from '../context/Store';
import { Plus, Search, Filter, Edit2, Trash2 } from 'lucide-react';
import { Medicine } from '../types';

const Inventory: React.FC = () => {
  const { medicines, addMedicine, deleteMedicine, settings } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  
  // New medicine state
  const [newMed, setNewMed] = useState<Partial<Medicine>>({
    name: '', category: '', stock: 0, minStock: 5, price: 0, costPrice: 0, expiryDate: '', lotNumber: ''
  });

  const handleSave = () => {
    if (newMed.name && newMed.price) {
        addMedicine({
            id: Date.now().toString(),
            name: newMed.name,
            category: newMed.category || 'General',
            stock: Number(newMed.stock),
            minStock: Number(newMed.minStock),
            price: Number(newMed.price),
            costPrice: Number(newMed.costPrice),
            expiryDate: newMed.expiryDate || '2025-01-01',
            lotNumber: newMed.lotNumber || '000'
        } as Medicine);
        setShowModal(false);
        setNewMed({});
    }
  };

  const filteredMeds = medicines.filter(m => 
    m.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    m.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Gestion des stocks</h2>
          <p className="text-slate-500">Gérez votre inventaire de pharmacie</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition shadow-sm"
        >
          <Plus size={20} />
          Ajouter un médicament
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Rechercher médicaments..." 
              className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="px-4 py-2 border border-slate-200 rounded-lg flex items-center gap-2 text-slate-600 hover:bg-slate-50">
            <Filter size={20} />
            Toutes les catégories
          </button>
        </div>

        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-medium">
            <tr>
              <th className="px-6 py-4">Médicament</th>
              <th className="px-6 py-4">Catégorie</th>
              <th className="px-6 py-4">Lot</th>
              <th className="px-6 py-4">Stock</th>
              <th className="px-6 py-4">Prix</th>
              <th className="px-6 py-4">Expiration</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredMeds.map(med => (
              <tr key={med.id} className="hover:bg-slate-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs">
                        {med.name.substring(0, 2).toUpperCase()}
                    </div>
                    <span className="font-medium text-slate-800">{med.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4"><span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs">{med.category}</span></td>
                <td className="px-6 py-4 text-slate-500 text-sm">{med.lotNumber}</td>
                <td className="px-6 py-4">
                    <span className={`font-medium ${med.stock <= med.minStock ? 'text-red-600' : 'text-emerald-600'}`}>
                        {med.stock} unités
                    </span>
                </td>
                <td className="px-6 py-4 text-slate-800 font-medium">{settings.currency}{med.price}</td>
                <td className="px-6 py-4 text-slate-500 text-sm">{med.expiryDate}</td>
                <td className="px-6 py-4 text-right flex justify-end gap-2">
                    <button className="p-2 text-slate-400 hover:text-blue-600"><Edit2 size={16} /></button>
                    <button onClick={() => deleteMedicine(med.id)} className="p-2 text-slate-400 hover:text-red-600"><Trash2 size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl w-full max-w-2xl p-6 shadow-xl">
             <h3 className="text-xl font-bold mb-6">Ajouter un médicament</h3>
             <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Nom du médicament *</label>
                    <input className="w-full border p-2 rounded" value={newMed.name} onChange={e => setNewMed({...newMed, name: e.target.value})} />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Catégorie *</label>
                    <select className="w-full border p-2 rounded" value={newMed.category} onChange={e => setNewMed({...newMed, category: e.target.value})}>
                        <option value="">Sélectionner</option>
                        <option value="Antidouleur">Antidouleur</option>
                        <option value="Antibiotique">Antibiotique</option>
                        <option value="Vitamine">Vitamine</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Numéro de lot</label>
                    <input className="w-full border p-2 rounded" value={newMed.lotNumber} onChange={e => setNewMed({...newMed, lotNumber: e.target.value})} />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Quantité en stock *</label>
                    <input type="number" className="w-full border p-2 rounded" value={newMed.stock} onChange={e => setNewMed({...newMed, stock: Number(e.target.value)})} />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Date d'expiration *</label>
                    <input type="date" className="w-full border p-2 rounded" value={newMed.expiryDate} onChange={e => setNewMed({...newMed, expiryDate: e.target.value})} />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Prix unitaire *</label>
                    <input type="number" className="w-full border p-2 rounded" value={newMed.price} onChange={e => setNewMed({...newMed, price: Number(e.target.value)})} />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Prix d'achat *</label>
                    <input type="number" className="w-full border p-2 rounded" value={newMed.costPrice} onChange={e => setNewMed({...newMed, costPrice: Number(e.target.value)})} />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Stock minimum *</label>
                    <input type="number" className="w-full border p-2 rounded" value={newMed.minStock} onChange={e => setNewMed({...newMed, minStock: Number(e.target.value)})} />
                </div>
             </div>
             <div className="flex justify-end gap-3 mt-6">
                <button onClick={() => setShowModal(false)} className="px-4 py-2 border rounded text-slate-600 hover:bg-slate-50">Annuler</button>
                <button onClick={handleSave} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Enregistrer</button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inventory;
