import { Request, Response } from "express";
import { fetchMenu } from "../services/menuService";

// GET:取得全部菜單資料
export const getMenuHandler = async (req: Request, res: Response) => {
  try {
    const data = await fetchMenu();
    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "無法取得菜單" });
  }
};
