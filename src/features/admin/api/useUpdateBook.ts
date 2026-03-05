import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import api from "@/lib/axios";
import type { ApiError } from "@/types";

export function useUpdateBook() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: FormData }) => {
      const response = await api.put(`/books/${id}`, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminBooks"] });
      queryClient.invalidateQueries({ queryKey: ["bookDetail"] });
      toast.success("Buku berhasil diperbarui");
    },
    onError: (error: ApiError) => {
      const message = error.response?.data?.message || "Gagal memperbarui buku";
      toast.error(message);
    },
  });
}
