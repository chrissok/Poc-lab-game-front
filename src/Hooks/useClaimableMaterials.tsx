import { useCurrentAccount } from "@mysten/dapp-kit";
import { useQuery } from "@tanstack/react-query";
import {
  fetchClaimableMaterials,
  ClaimableMaterial,
} from "@/Actions/ClaimableMaterials";

export const useClaimableMaterials = () => {
  const account = useCurrentAccount()!;

  const {
    data: claimableMaterials,
    isLoading,
    error,
    refetch,
    isRefetching,
  } = useQuery<ClaimableMaterial[]>({
    queryKey: ["claimableMaterials", account.address],
    queryFn: () => fetchClaimableMaterials(account.address),
    enabled: !!account.address,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });

  return {
    claimableMaterials,
    isLoading,
    error,
    refetch,
    isRefetching,
  };
};
