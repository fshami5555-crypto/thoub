export interface Product {
  id: number;
  name: string;
  price: number;
  imageUrl: string[];
  category: string;
  description: string;
  colors: string[];
  specifications: { [key: string]: string };
}

export interface User {
  name: string;
  phone: string;
  isAdmin?: boolean;
}

export interface Banner {
  id: number;
  imageUrl: string;
  title: string;
  subtitle: string;
}

export interface LoginBackground {
  id: number;
  imageUrl: string;
}

export type OrderStatus = 'pending' | 'processing' | 'completed' | 'cancelled';

export interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  customerPhone: string;
  items: OrderItem[];
  total: number;
  date: string;
  status: OrderStatus;
}

export interface InvoiceData {
    customer: { name: string; phone: string; address: string };
    items: { name: string; price: number; quantity: number }[];
    total: number;
    invoiceNumber: string;
    date: string;
}

export interface Database {
    users: User[];
    products: Product[];
    banners: Banner[];
    loginBackgrounds: LoginBackground[];
    categories: string[];
    favorites: Record<string, number[]>; 
    invoices: InvoiceData[];
    orders: Order[];
}
