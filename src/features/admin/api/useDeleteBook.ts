import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import api from "@/lib/axios";
import type { ApiError } from "@/types";

export function useDeleteBook() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (bookId: number) => {
      const response = await api.delete(`/books/${bookId}`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminBooks"] });
      toast.success("Buku berhasil dihapus");
    },
    onError: (error: ApiError) => {
      const message = error.response?.data?.message || "Gagal menghapus buku";
      toast.error(message);
    },
  });
}
