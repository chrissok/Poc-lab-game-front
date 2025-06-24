import { Transaction } from "@mysten/sui/transactions";
import { useSignTransaction, useSuiClient } from "@mysten/dapp-kit";
import {
  startQuestId,
  goldManagerId,
  questManagerId,
  SUI_RANDOM_OBJECT_ID,
} from "@/smartContractInterface";
import { SUI_CLOCK_OBJECT_ID } from "@mysten/sui/utils";
import useReceipt from "./useReceipt";
import useFetchPlayer from "./useFetchPlayer";
import useGold from "./useGold";
import useUserState from "./useUserState";

function useStartQuest(questId: string, slot?: number) {
  const client = useSuiClient();
  const { player, refetch: refetchPlayer } = useFetchPlayer();
  const { mutateAsync: signTransaction } = useSignTransaction();
  const { refetch: refetchReceipt } = useReceipt();
  const { refetch: refetchGold } = useGold();
  const {
    updateUserStateAsync,
    refetch: refetchUserState,
    userState,
  } = useUserState(player?.id);

  const startQuest = async (
    openAnimation?: VoidFunction,
    isInstant?: boolean
  ) => {
    try {
      const tx = new Transaction();
      console.log("Initializing startQuest transaction...");
      if (!player) return;
      console.log(player.id, "player.id");

      tx.moveCall({
        target: startQuestId,
        arguments: [
          tx.object(questManagerId), // manager: &Manager
          tx.object(player.id), // player: &mut Player
          tx.pure.u64(questId), // quest_id: u64
          tx.object(goldManagerId), // gold_manager: &mut GOLDManager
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
      if (executeResult && executeResult.effects?.created && !isInstant) {
        if (typeof window !== "undefined") {
          const receiptId =
            executeResult.effects?.created[0].reference.objectId;

          // Convert slot number to string key and find the slot that matches the quest ID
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

          // Find which slot contains the quest ID and update only that slot
          const slotKey = slot ? getSlotKey(slot) : null;
          const questIdNum = parseInt(questId);

          if (userState && slotKey) {
            await updateUserStateAsync({
              address: player.id,
              first_slot: userState.first_slot,
              second_slot: userState.second_slot,
              third_slot: userState.third_slot,
              [slotKey]: {
                quest_id: questIdNum,
                receipt_id: receiptId,
              },
            });
          }

          await refetchReceipt();
          await refetchPlayer();
          await refetchUserState();
        }
      }

      if (isInstant && openAnimation) {
        openAnimation();
        await refetchPlayer();
        await refetchGold();
      }

      // Report transaction effects to the wallet and refresh any local state if needed.
      reportTransactionEffects(executeResult.rawEffects!.toString());
    } catch (err) {
      console.error("Error during startQuest transaction:", err);
    }
  };

  return { startQuest };
}

export default useStartQuest;
