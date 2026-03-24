import pool from "../config/db";
import { User } from "../types/User";

export const findUserByEmail = async (email: string): Promise<User | null> => {
  try {
    const result = await pool.query(`SELECT * FROM users WHERE email = $1`, [
      email,
    ]);
    return result.rows[0] || null;
  } catch (error) {
    console.log("Error fetching user:", error);
    return null;
  }
};

export const createUser = async (
  name: string,
  email: string,
  password: string,
  role_id: number,
): Promise<User> => {
  const user = await pool.query(
    `INSERT INTO users (name,email,password,role_id) VALUES ($1, $2, $3, $4) RETURNING *`,
    [name, email, password, role_id],
  );

  return user.rows[0];
};
