import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware";
import { stockIn, stockOut } from "../controllers/inventory.controller";

const router = Router();

router.post("/in", authenticate, stockIn);
router.post("/out", authenticate, stockOut);

export default router;
