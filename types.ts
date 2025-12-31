export type UserRole = 'admin' | 'cashier';

export interface Medicine {
  id: string;
  name: string;
  category: string;
  stock: number;
  minStock: number;
  price: number; // Selling price
  costPrice: number; // Buying price
  expiryDate: string;
  lotNumber: string;
}

export interface CartItem extends Medicine {
  quantity: number;
}

export interface Sale {
  id: string;
  date: string; // ISO string
  items: CartItem[];
  total: number;
  paymentMethod: 'Espèces' | 'Carte' | 'Mobile Money';
  cashierName: string;
}

export interface Supplier {
  id: string;
  name: string;
  contact: string;
  email: string;
  address: string;
}

export interface Prescription {
  id: string;
  patientName: string;
  doctorName: string;
  date: string;
  medicines: { name: string; dosage: string; quantity: number }[];
}

export interface AppSettings {
  pharmacyName: string;
  address: string;
  phone: string;
  currency: string;
  receiptMessage: string;
}
