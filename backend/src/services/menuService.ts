import { createClient } from "@supabase/supabase-js";
import type { MenuItem } from "../types";

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

export const fetchMenu = async (): Promise<MenuItem[]> => {
  const { data, error } = await supabase.from("menu_items").select("*");

  if (error) throw error;
  return data;
};
