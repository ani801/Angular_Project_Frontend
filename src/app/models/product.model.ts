// Shape of a product record as returned by the Rails API
export interface Product {
  id: number;
  name: string;
  description?: string;
  price: number;
  inventory_count: number;
  category_id?: number;
  seller_id: number;
  image_url?: string;
  category?: { id: number; name: string };
  seller?: { id: number; name: string };
}
