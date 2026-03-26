import pool from "../config/db";
import { Inventory } from "../types/inventory";

export const createInventoryLog = async (
  productId: number,
  userId: number,
  type: "IN" | "OUT",
  quantity: number,
  client: any,
): Promise<Inventory> => {
  const { rows } = await client.query(
    "INSERT INTO inventory_logs (product_id, user_id, type, quantity) VALUES ($1, $2, $3, $4) RETURNING *",
    [productId, userId, type, quantity],
  );

  return rows[0];
};

export const getProductStock = async (
  productId: number,
  client: any,
): Promise<number> => {
  const { rows } = await client.query(
    `SELECT type, quantity FROM inventory_logs WHERE product_id = $1 FOR UPDATE`,
    [productId],
  );

  const stock = rows.reduce((total: number, row: any) => {
    return row.type === "IN" ? total + row.quantity : total - row.quantity;
  }, 0);

  // return Number(rows[0].stock);
  return stock;
};
