import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import api from "@/lib/axios";
import type { BorrowFromCartRequest, BorrowResponse } from "../types";
import type { ApiError } from "@/types";

export function useBorrowFromCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: BorrowFromCartRequest) => {
      const response = await api.post<BorrowResponse>("/loans/from-cart", data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      queryClient.invalidateQueries({ queryKey: ["checkoutPayload"] });
    },
    onError: (error: ApiError) => {
      const message = error.response?.data?.message || "Gagal meminjam buku";
      toast.error(message);
    },
  });
}
