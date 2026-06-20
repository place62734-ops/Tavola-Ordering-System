import { Router } from "express";
import { getMenuHandler } from "../controllers/menuController";
import {
  createOrderHandler,
  getOrdersHandler,
  getSingleOrderHandler,
} from "../controllers/orderController";
import { geminiRecommendationHandler } from "../controllers/geminiController";

const router = Router();

router.post("/gemini/recommend", geminiRecommendationHandler);

router.get("/menu", getMenuHandler);
router.get("/orders", getOrdersHandler);
router.get("/orders/:id", getSingleOrderHandler);
router.post("/orders", createOrderHandler);

export default router;
