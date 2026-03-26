import { Response, Router } from "express";
import { AuthRequest } from "../types/express";
import { authenticate } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/role.middleware";

const router = Router();

router.get("/protected", authenticate, (req: AuthRequest, res: Response) => {
  res.json({ message: "You are authenticated." });
});

router.get(
  "/admin",
  authenticate,
  authorize(1),
  (req: AuthRequest, res: Response) => {
    res.json({ message: "Admin access granted" });
  },
);

export default router;
