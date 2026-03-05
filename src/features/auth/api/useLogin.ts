import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import api from "@/lib/axios";
import { useAppDispatch } from "@/store/hooks";
import { setCredentials } from "@/features/auth/slices/authSlice";
import type { LoginResponse } from "../types";
import type { LoginFormData } from "../schemas";
import type { ApiError } from "@/types";

export function useLogin() {
  const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: async (data: LoginFormData) => {
      const response = await api.post<LoginResponse>("/auth/login", data);
      return response.data;
    },
    onSuccess: (data) => {
      dispatch(
        setCredentials({
          token: data.data.token,
          user: data.data.user,
        }),
      );
      toast.success("Login berhasil");
    },
    onError: (error: ApiError) => {
      const message =
        error.response?.data?.message || "Login gagal. Silakan coba lagi.";
      toast.error(message);
    },
  });
}
