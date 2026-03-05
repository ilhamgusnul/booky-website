import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";
import type { CartResponse } from "../types";

export function useCart(enabled = true) {
  return useQuery({
    queryKey: ["cart"],
    queryFn: async () => {
      const response = await api.get<CartResponse>("/cart");
      return response.data;
    },
    enabled,
  });
}
