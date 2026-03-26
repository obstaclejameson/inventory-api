import pool from "../config/db";
import {
  createInventoryLog,
  getProductStock,
} from "../repositories/inventory.repository";

export const addStock = async (
  productId: number,
  userId: number,
  quantity: number,
) => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const result = await createInventoryLog(
      productId,
      userId,
      "IN",
      quantity,
      client,
    );

    await client.query("COMMIT");
    return result;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

export const removeStock = async (
  productId: number,
  userId: number,
  quantity: number,
) => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const currentStock = await getProductStock(productId, client);

    if (currentStock < quantity) {
      throw new Error("Insufficient stock");
    }

    const result = await createInventoryLog(
      productId,
      userId,
      "OUT",
      quantity,
      client,
    );

    await client.query("COMMIT");

    return result;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};
