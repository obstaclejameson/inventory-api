import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/role.middleware";
import { create, getAll } from "../controllers/product.controller";

const router = Router();

router.post("/", authenticate, authorize(1), create);
router.get("/", authenticate, getAll);

export default router;
