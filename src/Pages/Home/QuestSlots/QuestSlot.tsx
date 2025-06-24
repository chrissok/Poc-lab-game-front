import QuestStateHandler from "./QuestStateHandler";
import useFetchPlayer from "@/Hooks/useFetchPlayer";
import useUserState from "@/Hooks/useUserState";

function QuestSlot({
  slot,
  allSlotsEmpty,
}: {
  slot: number;
  allSlotsEmpty: boolean;
}) {
  const { player } = useFetchPlayer();
  const { userState } = useUserState(player?.id);

  // Get quest ID and receipt ID from user state based on slot
  const getQuestDataFromSlot = (
    slotNumber: number
  ): { questId?: string; receiptId?: string } => {
    if (!userState) return {};

    let questId: number | null;
    let receiptId: string | null | undefined;

    switch (slotNumber) {
      case 1:
        questId = userState.first_slot?.quest_id;
        receiptId = userState.first_slot?.receipt_id;
        break;
      case 2:
        questId = userState.second_slot?.quest_id;
        receiptId = userState.second_slot?.receipt_id;
        break;
      case 3:
        questId = userState.third_slot?.quest_id;
        receiptId = userState.third_slot?.receipt_id;
        break;
      default:
        return {};
    }

    // Convert number to string, return undefined if null
    return {
      questId: questId !== null ? questId.toString() : undefined,
      receiptId: receiptId !== null ? receiptId : undefined,
    };
  };

  const { questId, receiptId } = getQuestDataFromSlot(slot);

  return (
    <>
      <QuestStateHandler
        isQuestCompleted={false}
        slot={slot}
        questId={questId}
        receiptId={receiptId}
        allSlotsEmpty={allSlotsEmpty}
      />
    </>
  );
}

export default QuestSlot;
