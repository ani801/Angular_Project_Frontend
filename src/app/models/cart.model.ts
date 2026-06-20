import { Product } from './product.model';

// A single product line inside a buyer's cart
export interface CartItem {
  id: number;
  cart_id: number;
  product_id: number;
  quantity: number;
  product?: Product;
}

// A buyer's single cart — one per buyer, created on first item add
export interface Cart {
  id: number;
  buyer_id: number;
  cart_items: CartItem[];
}
