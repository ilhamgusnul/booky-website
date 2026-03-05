import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";
import type { ProfileResponse } from "../types";

export function useMyProfile() {
  return useQuery({
    queryKey: ["myProfile"],
    queryFn: async () => {
      const response = await api.get<ProfileResponse>("/me");
      return response.data;
    },
  });
}
