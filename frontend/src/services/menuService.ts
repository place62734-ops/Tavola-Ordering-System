import api from "./api";
import type { MenuItem } from "@/types";

export const getMenu = (): Promise<MenuItem[]> => {
  return api.get("/menu").then((res) => res.data);
};
