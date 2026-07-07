import { useEffect } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest } from "../lib/api";
import { useAuthStore } from "../stores/authStore";
import type { AuthResponse, LoginPayload, RegisterPayload, User } from "../types/auth";

export const useLogin = () => {
  const setAuth = useAuthStore((state) => state.setAuth);

  return useMutation({
    mutationFn: (payload: LoginPayload) =>
      apiRequest<AuthResponse>("/auth/login", {
        method: "POST",
        body: JSON.stringify(payload)
      }),
    onSuccess: (data) => setAuth(data.token, data.user)
  });
};

export const useRegister = () => {
  const setAuth = useAuthStore((state) => state.setAuth);

  return useMutation({
    mutationFn: (payload: RegisterPayload) =>
      apiRequest<AuthResponse>("/auth/register", {
        method: "POST",
        body: JSON.stringify(payload)
      }),
    onSuccess: (data) => setAuth(data.token, data.user)
  });
};

export const useLogout = () => {
  const clearAuth = useAuthStore((state) => state.clearAuth);

  return useMutation({
    mutationFn: () =>
      apiRequest<never>("/auth/logout", {
        method: "POST"
      }),
    onSettled: () => clearAuth()
  });
};

export const useCurrentUser = () => {
  const token = useAuthStore((state) => state.token);

  return useQuery({
    queryKey: ["current-user"],
    queryFn: () => apiRequest<{ user: User }>("/auth/me"),
    enabled: Boolean(token)
  });
};

export const useAuthBootstrap = () => {
  const token = useAuthStore((state) => state.token);
  const setUser = useAuthStore((state) => state.setUser);
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const currentUser = useCurrentUser();

  useEffect(() => {
    if (currentUser.data?.user) {
      setUser(currentUser.data.user);
    }
  }, [currentUser.data?.user, setUser]);

  useEffect(() => {
    if (token && currentUser.isError) {
      clearAuth();
    }
  }, [clearAuth, currentUser.isError, token]);
};
