import { GoogleGenAI } from "@google/genai";
import { MenuItem } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

export const getAIRecommendation = async (
  userInput: string,
  menuItems: MenuItem[],
): Promise<string[]> => {
  const menuList = menuItems.map((item) => item.name).join("、");

  const prompt = `
你是一個餐廳點餐助理。以下是今日菜單：${menuList}。
顧客說：「${userInput}」
請根據顧客需求推薦 2-3 道菜，只回傳 JSON 陣列，不要有其他文字。
格式範例：["紅酒牛肉燉飯", "奶油培根義大利麵"]
  `.trim();

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

  const text = response.text;
  if (!text) throw new Error("Gemini 回傳空內容");

  const clean = text.replace(/```json|```/g, "").trim();
  return JSON.parse(clean);
};
