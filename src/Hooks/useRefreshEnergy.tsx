import { Transaction } from "@mysten/sui/transactions";
import {
  useSignTransaction,
  useSuiClient,
  useCurrentAccount,
} from "@mysten/dapp-kit";
import {
  goldManagerId,
  refreshEnergyStruct,
  goldCoinType,
} from "@/smartContractInterface";
import { SUI_CLOCK_OBJECT_ID } from "@mysten/sui/utils";
import useGold from "./useGold";
import useFetchPlayer from "./useFetchPlayer";

const cost = { small: 30, medium: 50, large: 90 };

function useRefreshEnergy() {
  const client = useSuiClient();
  const { player, refetch: refetchPlayer } = useFetchPlayer();
  const { refetch: refetchGold } = useGold();
  const { mutateAsync: signTransaction } = useSignTransaction();
  const account = useCurrentAccount();

  const refreshEnergy = async (energyType: "small" | "medium" | "large") => {
    try {
      if (!player || !account) throw new Error("Player or account not found");
      const requiredCost = BigInt(cost[energyType]);

      // Fetch player's gold coins
      const { data: coins } = await client.getCoins({
        owner: account.address,
        coinType: goldCoinType,
      });

      // Check total balance
      const totalBalance = coins.reduce(
        (sum, c) => sum + BigInt(c.balance),
        0n
      );
      if (totalBalance < requiredCost) {
        throw new Error("Insufficient gold balance");
      }

      const tx = new Transaction();
      let operationCoinId: string;

      // Check if we need to merge coins
      const hasAdequateCoin = coins.some(
        (c) => BigInt(c.balance) >= requiredCost
      );

      if (!hasAdequateCoin) {
        // Merge all coins into the first one
        const [primaryCoin, ...coinsToMerge] = coins;
        operationCoinId = primaryCoin.coinObjectId;

        coinsToMerge.forEach((coin) => {
          tx.moveCall({
            target: "0x2::coin::join",
            typeArguments: [goldCoinType],
            arguments: [
              tx.object(primaryCoin.coinObjectId),
              tx.object(coin.coinObjectId),
            ],
          });
        });
      } else {
        // Use the first adequate coin
        const adequateCoin = coins.find(
          (c) => BigInt(c.balance) >= requiredCost
        )!;
        operationCoinId = adequateCoin.coinObjectId;
      }

      // Split required amount from the operation coin
      const [goldCoin] = tx.splitCoins(tx.object(operationCoinId), [
        tx.pure.u64(requiredCost.toString()),
      ]);

      // Main transaction logic
      tx.moveCall({
        target: refreshEnergyStruct(energyType),
        arguments: [
          tx.object(player.id),
          goldCoin,
          tx.object(goldManagerId),
          tx.object(SUI_CLOCK_OBJECT_ID),
        ],
      });

      // Sign and execute
      const { bytes, signature } = await signTransaction({
        transaction: tx,
        chain: "sui:testnet",
      });

      await client.executeTransactionBlock({
        transactionBlock: bytes,
        signature,
        options: { showEffects: true },
      });

      await refetchPlayer();
      await refetchGold();
    } catch (err) {
      console.error("Transaction failed:", err);
      throw err;
    }
  };

  return { refreshEnergy };
}

export default useRefreshEnergy;
