import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";
import type { CategoriesResponse } from "../types";

export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const response = await api.get<CategoriesResponse>("/categories");
      return response.data;
    },
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
}
