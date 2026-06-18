import { Router } from "express";
import { getMenu } from "../controllers/menuController";
import {
  createOrder,
  getOrders,
  getSingleOrder,
} from "../controllers/orderController";

const router = Router();

router.get("/menu", getMenu);
router.get("/orders", getOrders);
router.get("/orders/:id", getSingleOrder);
router.post("/orders", createOrder);

export default router;
