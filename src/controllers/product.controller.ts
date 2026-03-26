import { Response } from "express";
import { AuthRequest } from "../types/express";
import { addProduct, listProducts } from "../services/product.service";

export const create = async (req: AuthRequest, res: Response) => {
  try {
    const { name, description, price } = req.body;
    const product = await addProduct(name, description, price);
    res.status(201).json(product);
  } catch (error: any) {
    res.status(400).json({ message: `Error adding product: ${error.message}` });
  }
};

export const getAll = async (req: AuthRequest, res: Response) => {
  const products = await listProducts();
  res.json(products);
};
