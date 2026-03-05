import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";
import type { CheckoutPayloadResponse } from "../types";

export function useCheckoutPayload() {
  return useQuery({
    queryKey: ["checkoutPayload"],
    queryFn: async () => {
      const response = await api.get<CheckoutPayloadResponse>("/cart/checkout");
      return response.data;
    },
  });
}
