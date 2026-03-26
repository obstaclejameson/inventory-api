export interface Inventory {
  id: number;
  product_id: number;
  user_id: number;
  type: "IN" | "OUT";
  quantity: number;
}
