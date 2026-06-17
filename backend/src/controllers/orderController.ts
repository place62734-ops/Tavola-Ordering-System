// backend/src/controllers/orderController.ts

import { Request, Response } from "express";
import { insertOrder } from "../services/OrderService";

export const createOrder = async (req: Request, res: Response) => {
  try {
    const { items, form, total } = req.body;
    const order = await insertOrder(items, form, total);
    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ error: "建立訂單失敗" });
  }
};
