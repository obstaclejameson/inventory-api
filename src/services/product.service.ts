import {
  createProduct,
  getAllProducts,
} from "../repositories/product.repository";

export const addProduct = async (
  name: string,
  description: string,
  price: string,
) => {
  return await createProduct(name, description, price);
};

export const listProducts = async () => {
  return await getAllProducts();
};
