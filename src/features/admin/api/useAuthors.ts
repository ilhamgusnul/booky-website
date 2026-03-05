import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

interface Author {
  id: number;
  name: string;
  bio?: string;
}

interface AuthorsResponse {
  success: boolean;
  message: string;
  data: {
    authors: Author[];
  };
}

export function useAuthors(q?: string) {
  return useQuery({
    queryKey: ["authors", q],
    queryFn: async () => {
      const response = await api.get<AuthorsResponse>("/authors", {
        params: q ? { q } : undefined,
      });
      return response.data;
    },
  });
}
