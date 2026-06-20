import { Request, Response } from "express";
import { insertOrder, fetchOrders } from "../services/orderService";

// GET:取得全部訂單資料
export const getOrdersHandler = async (req: Request, res: Response) => {
  try {
    const orders = await fetchOrders();
    res.json(orders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "無法取得訂單" });
  }
};

// GET:取得單一訂單資料
export const getSingleOrderHandler = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const orders = await fetchOrders();
    const order = orders.find((o) => o.id === id);
    if (!order) {
      return res.status(404).json({ error: "訂單不存在" });
    }
    res.json(order);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "無法取得訂單" });
  }
};

// POST:建立新訂單
export const createOrderHandler = async (req: Request, res: Response) => {
  try {
    const { items, form, total } = req.body;
    const order = await insertOrder(items, form, total);
    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ error: "建立訂單失敗" });
  }
};
