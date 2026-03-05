import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import api from "@/lib/axios";
import type { ApiError } from "@/types";

export function useAddToCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (bookId: number) => {
      const response = await api.post("/cart/items", { bookId });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      toast.success("Buku ditambahkan ke cart");
    },
    onError: (error: ApiError) => {
      const message =
        error.response?.data?.message || "Gagal menambahkan ke cart";
      toast.error(message);
    },
  });
}
