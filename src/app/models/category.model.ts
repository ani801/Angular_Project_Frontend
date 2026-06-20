// Shape of a global category record — shared across all sellers
export interface Category {
  id: number;
  name: string;
  creator_id?: number;
  usage_count: number;
}
