import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import api from "@/lib/axios";
import type { ApiError } from "@/types";

interface BorrowBookRequest {
  bookId: number;
  days: number;
}

export function useBorrowBook() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: BorrowBookRequest) => {
      const response = await api.post("/loans", data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookDetail"] });
      toast.success("Buku berhasil dipinjam!");
    },
    onError: (error: ApiError) => {
      const message = error.response?.data?.message || "Gagal meminjam buku";
      toast.error(message);
    },
  });
}
