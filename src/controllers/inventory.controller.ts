import { Response } from "express";
import { AuthRequest } from "../types/express";
import { addStock, removeStock } from "../services/inventory.service";

export const stockIn = async (req: AuthRequest, res: Response) => {
  try {
    const { productId, quantity } = req.body;
    const userId = req.user!.userId;

    const result = await addStock(productId, userId, quantity);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ message: `Error adding stock: ${error.message}` });
  }
};

export const stockOut = async (req: AuthRequest, res: Response) => {
  try {
    const { productId, quantity } = req.body;
    const userId = req.user!.userId;

    const result = await removeStock(productId, userId, quantity);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ message: `Error removing stock: ${error.message}` });
  }
};
