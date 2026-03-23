import express, { Application, Request, Response } from "express";

const app: Application = express();

app.use(express.json());

app.get("/api/health", (req: Request, res: Response) => {
  res.json({ message: "API running..." });
});

export default app;
