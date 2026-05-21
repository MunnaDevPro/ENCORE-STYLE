export interface Product {
  id: number;
  name: string;
  price: number;
  discountPrice?: number;
  image: string;
  category: string;
  stock: number;
  featured: boolean;
}

export interface CartItem {
  id: number;
  name: string;
  price: number;
  discountPrice?: number;
  image: string;
  quantity: number;
}

export interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: number;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress: string;
  deliveryType: string;
  deliveryCharge: number;
  items: OrderItem[];
  subtotal: number;
  total: number;
  paymentMethod: string;
  status: 'Pending' | 'Processing' | 'Delivered' | 'Cancelled';
  date: string;
}

export interface Customer {
  name: string;
  email: string;
  phone: string;
  address: string;
  orders: number;
  totalSpent: number;
  joinedDate: string;
}
