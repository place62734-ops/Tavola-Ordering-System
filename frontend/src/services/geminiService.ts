import api from "@/services/api";

export const geminiRecommendations = async (userInput: string): Promise<string[]> => {
  const { data } = await api.post("/gemini/recommend", { userInput });
  return data.recommendations;
};
