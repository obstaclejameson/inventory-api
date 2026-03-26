import dotenv from "dotenv";
dotenv.config();

import app from "./app";
import pool from "./config/db";

const PORT = process.env.PORT || 5000;

const startServer = async (): Promise<void> => {
  try {
    await pool.query("SELECT 1");
    console.log("Database connected.");

    app.listen(PORT, () => console.log("Server running on port:", PORT));
  } catch (error) {
    console.log("Database connection error:", error);
  }
};

startServer();
