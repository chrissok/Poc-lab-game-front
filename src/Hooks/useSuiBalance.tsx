import { useCurrentAccount, useSuiClient } from "@mysten/dapp-kit";
import { useQuery } from "@tanstack/react-query";

function useSuiBalance() {
  const client = useSuiClient();
  const account = useCurrentAccount()!;

  const {
    data: sui,
    isLoading,
    refetch,
    isRefetching,
  } = useQuery({
    queryKey: ["SUI_BALANCE", account.address],
    queryFn: async () => {
      const resp = await client.getBalance({
        owner: account.address,
      });

      return Number(resp.totalBalance) / 1e9;
    },
  });

  return { sui, isLoading, refetch, isRefetching };
}

export default useSuiBalance;
