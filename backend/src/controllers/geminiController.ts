import { Request, Response } from "express";
import { fetchMenu } from "../services/menuService";
import { getAIRecommendation } from "../services/geminiService";

export const geminiRecommendationHandler = async (
  req: Request,
  res: Response,
) => {
  try {
    const { userInput } = req.body;
    if (!userInput) {
      return res.status(400).json({ error: "請輸入需求" });
    }

    const menu = await fetchMenu(); // 從 Supabase 拿即時菜單
    const recommendations = await getAIRecommendation(userInput, menu);
    res.json({ recommendations });
  } catch (err) {
    res.status(500).json({ error: "AI 推薦失敗" });
  }
};
