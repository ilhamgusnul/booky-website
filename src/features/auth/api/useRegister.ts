import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import api from "@/lib/axios";
import type { RegisterResponse } from "../types";
import type { RegisterFormData } from "../schemas";
import type { ApiError } from "@/types";

export function useRegister() {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: async (data: Omit<RegisterFormData, "confirmPassword">) => {
      const response = await api.post<RegisterResponse>("/auth/register", data);
      return response.data;
    },
    onSuccess: () => {
      toast.success("Registrasi berhasil. Silakan login.");
      navigate("/login");
    },
    onError: (error: ApiError) => {
      const message = error.response?.data?.message || "Registrasi gagal. Silakan coba lagi.";
      toast.error(message);
    },
  });
}
