import { Router } from "express";
import { getMenu } from "../controllers/menuController";
import { createOrder } from "../controllers/orderController";

const router = Router();

router.get("/menu", getMenu);

router.post("/orders", createOrder);

export default router;
