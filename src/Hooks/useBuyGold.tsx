import { Transaction } from "@mysten/sui/transactions";
import {
  useSignTransaction,
  useSuiClient,
  useCurrentAccount,
} from "@mysten/dapp-kit";
import { goldManagerId, buyGoldStruct } from "@/smartContractInterface"; // Changed to function reference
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
      const requiredCost = amount * 1_000_000_000; // 1 SUI = 1e9 MIST

      // Get all SUI coins and select ones with sufficient balance
      const { data: coins } = await client.getCoins({
        owner: account.address,
        coinType: "0x2::sui::SUI",
      });

      // Check if user has enough balance
      const totalBalance = coins.reduce(
        (sum, coin) => sum + Number(coin.balance),
        0
      );
      if (totalBalance < requiredCost) {
        throw new Error("Insufficient SUI balance");
      }

      const tx = new Transaction();

      // Use the first coin as gas payment (will handle merging if needed)
      const [paymentCoin] = tx.splitCoins(tx.gas, [
        tx.pure.u64(requiredCost.toString()),
      ]);

      // Main transaction logic - verify argument order matches contract function
      tx.moveCall({
        target: buyGoldStruct, // Should be formatted as "package::module::function"
        arguments: [
          tx.object(goldManagerId), // Typically the first argument is the admin/cap object
          paymentCoin, // Payment coin should match contract parameter order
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

  return { buyGold }; // Fixed function name
}

export default useBuyGold;
