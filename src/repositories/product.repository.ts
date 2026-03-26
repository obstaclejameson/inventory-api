import pool from "../config/db";
import { Product } from "../types/product";

export const createProduct = async (
  name: string,
  description: string,
  price: string,
): Promise<Product> => {
  const result = await pool.query(
    "INSERT INTO products (name,description,price) VALUES ($1,$2,$3) RETURNING *",
    [name, description, price],
  );

  return result.rows[0];
};

export const getAllProducts = async (): Promise<Product[]> => {
  const { rows } = await pool.query("SELECT * FROM products ORDER BY id DESC");

  return rows;
};
