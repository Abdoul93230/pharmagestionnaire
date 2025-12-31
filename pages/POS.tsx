import React, { useState } from 'react';
import { useStore } from '../context/Store';
import { Search, ShoppingCart, Trash2, CreditCard, Banknote, Smartphone } from 'lucide-react';
import { CartItem, Medicine } from '../types';

const POS: React.FC = () => {
  const { medicines, addSale, settings, user } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [successMsg, setSuccessMsg] = useState('');

  const addToCart = (med: Medicine) => {
    const existing = cart.find(item => item.id === med.id);
    if (existing) {
        if (existing.quantity < med.stock) {
            setCart(cart.map(item => item.id === med.id ? { ...item, quantity: item.quantity + 1 } : item));
        } else {
            alert('Stock insuffisant');
        }
    } else {
        if (med.stock > 0) {
            setCart([...cart, { ...med, quantity: 1 }]);
        } else {
            alert('Rupture de stock');
        }
    }
  };

  const removeFromCart = (id: string) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(cart.map(item => {
        if (item.id === id) {
            const newQty = Math.max(1, item.quantity + delta);
            if (newQty > item.stock) return item;
            return { ...item, quantity: newQty };
        }
        return item;
    }));
  };

  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    
    addSale({
        id: Math.random().toString(36).substr(2, 9),
        date: new Date().toISOString(),
        items: cart,
        total: cartTotal,
        paymentMethod: 'Espèces',
        cashierName: user?.name || 'Unknown'
    });
    
    setCart([]);
    setSuccessMsg('Vente traitée avec succès !');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const filteredMeds = medicines.filter(m => m.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="h-screen flex bg-slate-50 overflow-hidden">
      {/* Product Selection Area */}
      <div className="flex-1 flex flex-col p-6 pr-2 h-full">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-800">Point de vente</h2>
          <p className="text-slate-500">Traitez les ventes et gérez les transactions</p>
        </div>

        {successMsg && (
            <div className="mb-4 bg-green-100 text-green-700 p-3 rounded-lg flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                {successMsg}
            </div>
        )}

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm mb-4">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input 
                    type="text" 
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Rechercher médicaments..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
                <button className="px-3 py-1 bg-slate-800 text-white rounded-full text-sm whitespace-nowrap">Toutes les catégories</button>
                <button className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-sm hover:bg-slate-200 whitespace-nowrap">Antidouleur</button>
                <button className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-sm hover:bg-slate-200 whitespace-nowrap">Antibiotiques</button>
            </div>
        </div>

        <div className="flex-1 overflow-y-auto grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-20">
            {filteredMeds.map(med => (
                <div 
                    key={med.id} 
                    onClick={() => addToCart(med)}
                    className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm cursor-pointer hover:border-blue-500 transition group"
                >
                    <div className="w-10 h-10 rounded bg-blue-50 text-blue-600 flex items-center justify-center font-bold mb-3 group-hover:bg-blue-600 group-hover:text-white transition">
                        {med.name.substring(0, 2).toUpperCase()}
                    </div>
                    <h4 className="font-semibold text-slate-800 text-sm mb-1 truncate">{med.name}</h4>
                    <p className="text-xs text-slate-500 mb-2">{med.category}</p>
                    <div className="flex justify-between items-center">
                        <span className="font-bold text-slate-900">{settings.currency}{med.price}</span>
                        <span className={`text-xs px-2 py-0.5 rounded ${med.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                            Stock: {med.stock}
                        </span>
                    </div>
                </div>
            ))}
        </div>
      </div>

      {/* Cart Sidebar */}
      <div className="w-96 bg-white border-l border-slate-200 h-full flex flex-col shadow-lg">
        <div className="p-6 border-b border-slate-100">
            <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <ShoppingCart className="text-blue-600" />
                Panier
            </h3>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-400">
                    <ShoppingCart size={48} className="mb-2 opacity-20" />
                    <p>Panier vide</p>
                </div>
            ) : (
                cart.map(item => (
                    <div key={item.id} className="bg-slate-50 p-3 rounded-lg flex justify-between items-center">
                        <div className="flex-1">
                            <h5 className="font-medium text-slate-800 text-sm">{item.name}</h5>
                            <p className="text-xs text-slate-500">{settings.currency}{item.price} x {item.quantity}</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="flex items-center gap-2 bg-white rounded border px-1">
                                <button onClick={(e) => {e.stopPropagation(); updateQuantity(item.id, -1)}} className="px-1 text-slate-600">-</button>
                                <span className="text-xs font-medium w-4 text-center">{item.quantity}</span>
                                <button onClick={(e) => {e.stopPropagation(); updateQuantity(item.id, 1)}} className="px-1 text-slate-600">+</button>
                            </div>
                            <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-600"><Trash2 size={16} /></button>
                        </div>
                    </div>
                ))
            )}
        </div>

        <div className="p-6 border-t border-slate-100 bg-slate-50">
            <div className="flex justify-between items-center mb-4">
                <span className="text-slate-500">Total</span>
                <span className="text-2xl font-bold text-slate-800">{settings.currency}{cartTotal.toFixed(2)}</span>
            </div>
            
            <div className="grid grid-cols-3 gap-2 mb-4">
                <button className="flex flex-col items-center justify-center p-2 bg-white border border-blue-500 text-blue-600 rounded-lg text-xs font-medium">
                    <Banknote size={16} className="mb-1"/> Espèces
                </button>
                <button className="flex flex-col items-center justify-center p-2 bg-white border border-slate-200 text-slate-500 rounded-lg text-xs font-medium hover:bg-slate-50">
                    <CreditCard size={16} className="mb-1"/> Carte
                </button>
                <button className="flex flex-col items-center justify-center p-2 bg-white border border-slate-200 text-slate-500 rounded-lg text-xs font-medium hover:bg-slate-50">
                    <Smartphone size={16} className="mb-1"/> Mobile
                </button>
            </div>

            <button 
                onClick={handleCheckout}
                disabled={cart.length === 0}
                className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
                Traiter le paiement
            </button>
        </div>
      </div>
    </div>
  );
};

export default POS;
