import { Product } from './product.model';

// A single line item in a placed order — unit_price is a snapshot, never linked live to product.price
export interface OrderItem {
  id: number;
  order_id: number;
  product_id: number;
  quantity: number;
  unit_price: number;
  product?: Product;
}

// A placed order belonging to a buyer
export interface Order {
  id: number;
  buyer_id: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  total_price: number;
  created_at: string;
  order_items?: OrderItem[];
}
