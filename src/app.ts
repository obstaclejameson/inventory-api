import express, { Application, Request, Response } from "express";
import authRoutes from "./routes/auth.routes";

const app: Application = express();

app.use(express.json());
app.use("/api/auth", authRoutes);

app.get("/api/health", (req: Request, res: Response) => {
  res.json({ message: "API running..." });
});

export default app;
