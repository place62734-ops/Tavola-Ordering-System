import { GoogleGenAI } from "@google/genai";
import { MenuItem } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

export const getAIRecommendation = async (
  userInput: string,
  menuItems: MenuItem[],
): Promise<string[]> => {
  const menuList = menuItems
    .filter((item) => item.is_available) // 只給有供應的
    .map(
      (item) =>
        `${item.name}，${item.description}，${item.is_recommended ? "本店招牌" : ""}，標籤：${item.tags.join("、")}`,
    )
    .join("\n");

  const prompt = `
你是一個餐廳點餐助理。以下是今日菜單：${menuList}。
顧客說：「${userInput}」
規則：
1. 如果顧客的需求與點餐、食物、口味完全無關，請回傳 {"error": "請輸入與點餐相關的需求"}
2. 如果相關，請推薦 2-3 道菜，只回傳 JSON 陣列，不要有其他文字
格式範例：["青醬松子貓耳麵", "奶油培根義大利麵"]
`.trim();

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

  const text = response.text;
  if (!text) throw new Error("Gemini 回傳空內容");

  const clean = text.replace(/```json|```/g, "").trim();
  const parsed = JSON.parse(clean);

  if (parsed.error) throw new Error(parsed.error);

  return parsed;
};
