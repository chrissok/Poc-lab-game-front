import { coinWithBalance, Transaction } from "@mysten/sui/transactions";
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

      const tx = new Transaction();
      tx.setSender(account.address);

      tx.setGasBudget(Number(GAS_BUDGET));

      // Use the split coin for payment
      const goldBought = tx.moveCall({
        target: buyGoldStruct,
        arguments: [
          tx.object(goldManagerId),
          coinWithBalance({ balance: requiredCost }),
        ],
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
