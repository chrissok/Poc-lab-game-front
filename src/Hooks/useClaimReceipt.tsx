import { Transaction } from "@mysten/sui/transactions";
import { useSignTransaction, useSuiClient } from "@mysten/dapp-kit";
import {
  goldManagerId,
  claimReceiptStruct,
  tradingId,
  SUI_RANDOM_OBJECT_ID,
} from "@/smartContractInterface";
import { SUI_CLOCK_OBJECT_ID } from "@mysten/sui/utils";
import useFetchPlayer from "./useFetchPlayer";
import useUserState from "./useUserState";
import useGold from "./useGold";

function useClaimReceipt(receiptId: string, slot?: number) {
  const client = useSuiClient();
  const { player, refetch: refetchPlayer } = useFetchPlayer();
  const { mutateAsync: signTransaction } = useSignTransaction();
  const {
    updateUserStateAsync,
    userState,
    refetch: refetchUserState,
  } = useUserState(player?.id);
  const { refetch: refetchGold } = useGold();

  const claimReceipt = async () => {
    try {
      const tx = new Transaction();
      console.log("Initializing claimReceipt transaction...");
      if (!player) return;

      tx.moveCall({
        target: claimReceiptStruct,
        arguments: [
          tx.object(receiptId), // quest_id: u64
          tx.object(player.id), // player: &mut Player
          tx.object(goldManagerId), // gold_manager: &mut GOLDManager
          tx.object(tradingId), // trading: &mut Trading
          tx.object(SUI_RANDOM_OBJECT_ID), // random: &Random
          tx.object(SUI_CLOCK_OBJECT_ID), // clock: &Clock
          // The TxContext (ctx) is automatically handled by the Move runtime.
        ],
      });

      const { bytes, signature, reportTransactionEffects } =
        await signTransaction({
          transaction: tx,
          chain: "sui:testnet",
        });

      console.log("Transaction signed:", { bytes, signature });

      const executeResult = await client.executeTransactionBlock({
        transactionBlock: bytes,
        signature,
        options: { showRawEffects: true, showEffects: true },
      });

      console.log("Execution result:", executeResult);
      if (executeResult && executeResult.effects?.deleted) {
        if (typeof window !== "undefined") {
          // Update user state to set receipt_id to null for the slot
          if (slot && userState) {
            const getSlotKey = (slotNumber: number): string => {
              switch (slotNumber) {
                case 1:
                  return "first_slot";
                case 2:
                  return "second_slot";
                case 3:
                  return "third_slot";
                default:
                  return "first_slot";
              }
            };

            const slotKey = getSlotKey(slot);
            const currentSlotData = userState[
              slotKey as keyof typeof userState
            ] as { quest_id: number | null; receipt_id?: string | null };

            await updateUserStateAsync({
              address: player.id,
              first_slot: userState.first_slot,
              second_slot: userState.second_slot,
              third_slot: userState.third_slot,
              [slotKey]: {
                quest_id: currentSlotData.quest_id,
                receipt_id: null,
              },
            });
            await refetchUserState();
            await refetchPlayer();
            await refetchGold();
          }
          return true;
        }
      }

      // Report transaction effects to the wallet and refresh any local state if needed.
      reportTransactionEffects(executeResult.rawEffects!.toString());
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to claim quest reward";
      throw new Error(errorMessage);
    }
  };

  return { claimReceipt };
}

export default useClaimReceipt;
