import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "../lib/api";
import { useAuthStore } from "../stores/authStore";
import type { PRSubmission, SubmitPrPayload } from "../types/pr";

export const prSubmissionsQueryKey = ["pr-submissions"];

export const useMyPrSubmissions = () => {
  const token = useAuthStore((state) => state.token);

  return useQuery({
    queryKey: prSubmissionsQueryKey,
    queryFn: () => apiRequest<{ submissions: PRSubmission[] }>("/prs/mine"),
    enabled: Boolean(token)
  });
};

export const useMyPrSubmission = (submissionId?: string) => {
  const token = useAuthStore((state) => state.token);

  return useQuery({
    queryKey: [...prSubmissionsQueryKey, submissionId],
    queryFn: () => apiRequest<{ submission: PRSubmission }>(`/prs/mine/${submissionId}`),
    enabled: Boolean(token && submissionId)
  });
};

export const useSubmitPr = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: SubmitPrPayload) => {
      const formData = new FormData();
      formData.append("exerciseId", payload.exerciseId);
      formData.append("weight", String(payload.weight));
      formData.append("reps", String(payload.reps));
      formData.append("video", payload.video);

      return apiRequest<{ submission: PRSubmission }>("/prs", {
        method: "POST",
        body: formData
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: prSubmissionsQueryKey });
    }
  });
};
