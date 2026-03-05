import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import api from "@/lib/axios";
import type { CreateReviewRequest } from "@/features/reviews/types";
import type { ApiError } from "@/types";

export function useCreateReview() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateReviewRequest) => {
      const response = await api.post("/reviews", data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myReviews"] });
      queryClient.invalidateQueries({ queryKey: ["bookReviews"] });
      queryClient.invalidateQueries({ queryKey: ["bookDetail"] });
      toast.success("Review berhasil dikirim");
    },
    onError: (error: ApiError) => {
      const message = error.response?.data?.message || "Gagal mengirim review";
      toast.error(message);
    },
  });
}
