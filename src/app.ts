import express, { Application, Request, Response } from "express";
import authRoutes from "./routes/auth.routes";
import productRoutes from "./routes/product.routes";
import inventoryRoutes from "./routes/inventory.routes";

const app: Application = express();

app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/inventory", inventoryRoutes);

app.get("/api/health", (req: Request, res: Response) => {
  res.json({ message: "API running..." });
});

export default app;
