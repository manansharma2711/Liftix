import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "../lib/api";
import { useAuthStore } from "../stores/authStore";
import type { Profile, UpdateBodyWeightPayload, UpdateProfilePayload, WeightHistory } from "../types/profile";
import type { User } from "../types/auth";

export const profileQueryKey = ["profile"];

export const useProfile = () => {
  const token = useAuthStore((state) => state.token);

  return useQuery({
    queryKey: profileQueryKey,
    queryFn: () => apiRequest<{ profile: Profile }>("/profile"),
    enabled: Boolean(token)
  });
};

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();
  const setUser = useAuthStore((state) => state.setUser);

  return useMutation({
    mutationFn: (payload: UpdateProfilePayload) =>
      apiRequest<{ user: User }>("/profile", {
        method: "PATCH",
        body: JSON.stringify(payload)
      }),
    onSuccess: (data) => {
      setUser(data.user);
      queryClient.invalidateQueries({ queryKey: profileQueryKey });
      queryClient.invalidateQueries({ queryKey: ["current-user"] });
    }
  });
};

export const useUploadProfilePicture = () => {
  const queryClient = useQueryClient();
  const setUser = useAuthStore((state) => state.setUser);

  return useMutation({
    mutationFn: (file: File) => {
      const formData = new FormData();
      formData.append("profilePicture", file);

      return apiRequest<{ user: User }>("/profile/picture", {
        method: "POST",
        body: formData
      });
    },
    onSuccess: (data) => {
      setUser(data.user);
      queryClient.invalidateQueries({ queryKey: profileQueryKey });
      queryClient.invalidateQueries({ queryKey: ["current-user"] });
    }
  });
};

export const useUpdateBodyWeight = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateBodyWeightPayload) =>
      apiRequest<{ weightHistory: WeightHistory }>("/profile/body-weight", {
        method: "POST",
        body: JSON.stringify(payload)
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: profileQueryKey });
    }
  });
};
