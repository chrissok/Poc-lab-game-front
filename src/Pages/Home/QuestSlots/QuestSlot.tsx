import { useState, useEffect } from "react";
import useReceipt from "@/Hooks/useReceipt";
import QuestStateHandler from "./QuestStateHandler";
import useFetchPlayer from "@/Hooks/useFetchPlayer";

function QuestSlot({
  slot,
  allSlotsEmpty,
}: {
  slot: number;
  allSlotsEmpty: boolean;
}) {
  const { receipts } = useReceipt();
  const { player } = useFetchPlayer();

  const questSlotKey = `${player?.id}_quest_slot_${slot}`;
  const questSlotReceiptKey = `${player?.id}_quest_slot_${slot}_receipt_id`;

  const [storedQuest, setStoredQuest] = useState(() =>
    localStorage.getItem(questSlotKey)
  );
  const [storedReceiptId, setStoredReceiptId] = useState(() =>
    localStorage.getItem(questSlotReceiptKey)
  );

  useEffect(() => {
    const checkStorage = () => {
      const newStoredQuest = localStorage.getItem(questSlotKey);
      const newStoredReceiptId = localStorage.getItem(questSlotReceiptKey);

      setStoredQuest((prev) => {
        if (prev !== newStoredQuest) {
          console.log(`Quest changed: ${prev} → ${newStoredQuest}`);
        }
        return newStoredQuest;
      });

      setStoredReceiptId((prev) => {
        if (prev !== newStoredReceiptId) {
          console.log(`Receipt changed: ${prev} → ${newStoredReceiptId}`);
        }
        return newStoredReceiptId;
      });
    };

    checkStorage(); // Run immediately
    const interval = setInterval(checkStorage, 1000); // Check every second

    return () => clearInterval(interval);
  }, [questSlotKey, questSlotReceiptKey]); // Removed storedQuest and storedReceiptId to avoid stale state issues

  const questReceipt = receipts?.find(
    (receipt) => receipt?.id.id === storedReceiptId
  );

  const currentTime = Date.now();
  const isQuestCompleted =
    questReceipt &&
    currentTime >= questReceipt.timestamp + questReceipt.duration;

  return (
    <>
      <QuestStateHandler
        isQuestCompleted={isQuestCompleted ? isQuestCompleted : false}
        slot={slot}
        questId={storedQuest || undefined}
        receiptId={storedReceiptId || undefined}
        allSlotsEmpty={allSlotsEmpty}
      />
    </>
  );
}

export default QuestSlot;
