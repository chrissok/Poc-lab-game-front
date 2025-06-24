import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getUserState,
  postUserState,
  UserStateData,
} from "@/Actions/UserState";

function useUserState(userId?: string) {
  const queryClient = useQueryClient();

  // Query hook for fetching user state
  const {
    data: userState,
    isLoading,
    error,
    refetch,
    isRefetching,
  } = useQuery({
    queryKey: ["userState", userId],
    queryFn: () => {
      if (!userId) throw new Error("User ID is required");
      return getUserState(userId);
    },
    enabled: !!userId,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });

  // Mutation hook for posting user state
  const {
    mutate: updateUserState,
    mutateAsync: updateUserStateAsync,
    isPending: isUpdating,
    error: updateError,
  } = useMutation({
    mutationFn: (userState: UserStateData) => postUserState(userState),
    onSuccess: (data, variables) => {
      // Invalidate and refetch user state data
      queryClient.invalidateQueries({
        queryKey: ["userState", variables.address],
      });
    },
    onError: (error) => {
      console.error("Failed to update user state:", error);
    },
  });

  return {
    // Query state
    userState,
    isLoading,
    error,
    refetch,
    isRefetching,

    // Mutation state
    updateUserState,
    updateUserStateAsync,
    isUpdating,
    updateError,
  };
}

export default useUserState;
