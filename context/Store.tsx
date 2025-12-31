import React, { createContext, useContext, useState, useEffect } from 'react';
import { Medicine, Sale, Supplier, Prescription, AppSettings, UserRole } from '../types';

interface StoreContextType {
  user: { name: string; role: UserRole } | null;
  login: (role: UserRole) => void;
  logout: () => void;
  
  medicines: Medicine[];
  addMedicine: (med: Medicine) => void;
  updateMedicine: (id: string, med: Partial<Medicine>) => void;
  deleteMedicine: (id: string) => void;
  
  sales: Sale[];
  addSale: (sale: Sale) => void;
  
  suppliers: Supplier[];
  prescriptions: Prescription[];
  addPrescription: (p: Prescription) => void;
  
  settings: AppSettings;
  updateSettings: (s: Partial<AppSettings>) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const INITIAL_MEDICINES: Medicine[] = [
  { id: '1', name: 'Paracétamol 500mg', category: 'Antidouleur', stock: 15, minStock: 5, price: 500, costPrice: 100, expiryDate: '2028-06-06', lotNumber: '123Z' },
  { id: '2', name: 'Amoxicilline 1g', category: 'Antibiotique', stock: 42, minStock: 10, price: 1500, costPrice: 800, expiryDate: '2026-12-12', lotNumber: 'AB99' },
  { id: '3', name: 'Vitamine C 1000mg', category: 'Vitamine', stock: 4, minStock: 10, price: 2000, costPrice: 1200, expiryDate: '2025-10-10', lotNumber: 'VITA1' },
  { id: '4', name: 'Ibuprofène 400mg', category: 'Antidouleur', stock: 100, minStock: 20, price: 800, costPrice: 300, expiryDate: '2027-01-20', lotNumber: 'IBU4' },
];

const INITIAL_SUPPLIERS: Supplier[] = [
  { id: '1', name: 'Zory Pharma', contact: 'Samuel', email: 'sam@zory.com', address: 'Accra, Ghana' },
];

const INITIAL_SETTINGS: AppSettings = {
  pharmacyName: 'Pharmac+ Pharmacy',
  address: '123 Health Street, Medical District',
  phone: '+1 (555) 123-4567',
  currency: 'XOF',
  receiptMessage: 'Thank you for choosing us!',
};

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<{ name: string; role: UserRole } | null>(null);
  const [medicines, setMedicines] = useState<Medicine[]>(INITIAL_MEDICINES);
  const [sales, setSales] = useState<Sale[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>(INITIAL_SUPPLIERS);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [settings, setSettings] = useState<AppSettings>(INITIAL_SETTINGS);

  const login = (role: UserRole) => setUser({ name: role === 'admin' ? 'Mode Admin' : 'Mode Caissier', role });
  const logout = () => setUser(null);

  const addMedicine = (med: Medicine) => setMedicines([...medicines, med]);
  const updateMedicine = (id: string, med: Partial<Medicine>) => {
    setMedicines(medicines.map(m => m.id === id ? { ...m, ...med } : m));
  };
  const deleteMedicine = (id: string) => setMedicines(medicines.filter(m => m.id !== id));

  const addSale = (sale: Sale) => {
    setSales([sale, ...sales]);
    // Decrease stock
    const newMeds = [...medicines];
    sale.items.forEach(item => {
      const medIndex = newMeds.findIndex(m => m.id === item.id);
      if (medIndex > -1) {
        newMeds[medIndex].stock -= item.quantity;
      }
    });
    setMedicines(newMeds);
  };

  const addPrescription = (p: Prescription) => setPrescriptions([p, ...prescriptions]);
  const updateSettings = (s: Partial<AppSettings>) => setSettings({ ...settings, ...s });

  return (
    <StoreContext.Provider value={{
      user, login, logout,
      medicines, addMedicine, updateMedicine, deleteMedicine,
      sales, addSale,
      suppliers,
      prescriptions, addPrescription,
      settings, updateSettings
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
};
