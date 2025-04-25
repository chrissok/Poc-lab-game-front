import { Transaction } from "@mysten/sui/transactions";
import { useSignTransaction, useSuiClient } from "@mysten/dapp-kit";
import {
  rollDicesId,
  SUI_RANDOM_OBJECT_ID,
  towerObjectId,
} from "@/smartContractInterface";
import { SUI_CLOCK_OBJECT_ID } from "@mysten/sui/utils";
import useFetchPlayer from "./useFetchPlayer";

interface PlayerMovedEvent {
  type: string;
  parsedJson: {
    landing_floor_type: number;
    new_position: string;
    player_id: string;
    roll: string;
  };
}

function useRollDices() {
  const client = useSuiClient();
  const { player, refetch } = useFetchPlayer();
  const { mutateAsync: signTransaction } = useSignTransaction();

  const rollDices = async (amount: number) => {
    try {
      const tx = new Transaction();
      console.log("Initializing rollDice transaction...");
      if (!player) return;
      console.log(player.id, "player.id");

      tx.moveCall({
        target: rollDicesId,
        arguments: [
          tx.object(towerObjectId), // manager: &Manager
          tx.object(player.id), // player: &mut Player
          tx.pure.u64(amount), // amount: u64
          tx.object(import.meta.env.VITE_TOWER_MANAGER_ADDRESS), // DEPRECATED
          tx.object(SUI_RANDOM_OBJECT_ID), // random: &Random
          tx.object(SUI_CLOCK_OBJECT_ID), // clock: &Clock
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
        options: { showRawEffects: true, showEffects: true, showEvents: true },
      });

      console.log("Execution result:", executeResult);
      // Report transaction effects to the wallet and refresh any local state if needed.
      reportTransactionEffects(executeResult.rawEffects!.toString());
      refetch();
      if (executeResult.events && executeResult.events.length > 0) {
        return executeResult.events[0] as PlayerMovedEvent;
      }
      // eslint-disable-next-line @typescript-eslint/no-unused-vars, @typescript-eslint/no-explicit-any
    } catch (err: any) {
      throw new Error("Error during rollDice transaction");
    }
  };

  return { rollDices };
}

export default useRollDices;
