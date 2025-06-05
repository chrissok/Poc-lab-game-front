import { Transaction } from "@mysten/sui/transactions";
import {
  useSignTransaction,
  useSuiClient,
  useCurrentAccount,
} from "@mysten/dapp-kit";
import { goldManagerId, buyGoldStruct } from "@/smartContractInterface";
import useGold from "./useGold";
import useFetchPlayer from "./useFetchPlayer";

function useBuyGold() {
  const client = useSuiClient();
  const { player, refetch: refetchPlayer } = useFetchPlayer();
  const { refetch: refetchGold } = useGold();
  const { mutateAsync: signTransaction } = useSignTransaction();
  const account = useCurrentAccount();

  const buyGold = async (amount: number) => {
    try {
      if (!player || !account) throw new Error("Player or account not found");

      // Use BigInt for precise arithmetic
      const requiredCost = amount * 1_000_000_000;

      const GAS_BUDGET = 50_000_000; // Reserve 0.05 SUI for gas

      // Get all SUI coins
      const { data: coins } = await client.getCoins({
        owner: account.address,
        coinType: "0x2::sui::SUI",
      });
      // Calculate total balance
      // const totalBalance = coins.reduce(
      //   (sum, coin) => sum + BigInt(coin.balance),
      //   0n
      // );

      // Check sufficient balance (payment + gas)
      // if (totalBalance < requiredCost + GAS_BUDGET) {
      //   throw new Error("Insufficient balance to cover payment and gas");
      // }
      const tx = new Transaction();

      tx.setGasBudget(Number(GAS_BUDGET));

      const [primaryCoin, ...coinsToMerge] = coins;
      const primaryCoinRef = tx.object(primaryCoin.coinObjectId);

      console.log(coinsToMerge);

      // Split required amount from primary coin
      const [splitCoin] = tx.splitCoins(primaryCoinRef, [
        tx.pure.u64(requiredCost.toString()),
        GAS_BUDGET,
      ]);

      console.log(splitCoin, "splitCoin");

      // Use the split coin for payment
      const goldBought = tx.moveCall({
        target: buyGoldStruct,
        arguments: [tx.object(goldManagerId), splitCoin],
      });

      tx.transferObjects([goldBought], tx.pure.address(account.address));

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
      throw new Error(
        err instanceof Error ? err.message : "Transaction failed"
      );
    }
  };

  return { buyGold };
}

export default useBuyGold;
