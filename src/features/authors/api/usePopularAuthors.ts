import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";
import type { PopularAuthorsResponse } from "../types";

export function usePopularAuthors(limit: number = 4) {
  return useQuery({
    queryKey: ["popularAuthors", limit],
    queryFn: async () => {
      const response = await api.get<PopularAuthorsResponse>(
        "/authors/popular",
        {
          params: { limit },
        },
      );
      return response.data;
    },
    staleTime: 1000 * 60 * 5,
  });
}
