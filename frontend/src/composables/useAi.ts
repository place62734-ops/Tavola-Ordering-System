import { ref } from "vue";
import { geminiRecommendations } from "@/services/geminiService";

export const useAI = () => {
  const recommendations = ref<string[]>([]);
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  const getRecommendations = async (userInput: string) => {
    isLoading.value = true;
    error.value = null;
    recommendations.value = [];

    try {
      recommendations.value = await geminiRecommendations(userInput);
    } catch {
      error.value = "推薦失敗，請稍後再試";
    } finally {
      isLoading.value = false;
    }
  };

  return { recommendations, isLoading, error, getRecommendations };
};
