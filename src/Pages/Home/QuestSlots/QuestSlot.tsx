import useFetchPlayer from "@/Hooks/useFetchPlayer";
import useUserState from "@/Hooks/useUserState";
import useReceipt from "@/Hooks/useReceipt";
import ClaimQuestSlot from "./ClaimQuestSlot";
import QuestInProgress from "./QuestInProgress";
import SlotWithQuest from "./SlotWithQuest";
import EmptyQuestSlot from "./EmptyQuestSlot";
import Modal from "@/Components/Modal";
import AnimationModal from "./AnimationModal";
import { quests } from "@/Constants/Quests";
import { tw } from "@/Utils/tailwindIntel";
import { useState } from "react";
import useGold from "@/Hooks/useGold";

function QuestSlot({
  slot,
  allSlotsEmpty,
}: {
  slot: number;
  allSlotsEmpty: boolean;
}) {
  const { player, refetch: refetchPlayer } = useFetchPlayer();
  const { userState, refetch: refetchUserState } = useUserState(player?.id);
  const { refetch: refetchGold } = useGold();
  const { receipts } = useReceipt();
  const [openClaimSuccessModal, setOpenClaimSuccessModal] = useState(false);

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

  const quest = quests.find((q) => q.quest_id === questId);

  const questReceipt = receipts?.find(
    (receipt) => receipt?.id.id === receiptId
  );

  // Calculate if quest is completed based on receipt data
  const calculateQuestCompletion = (): boolean => {
    if (!receiptId || !receipts) return false;
    if (!questReceipt) return false;

    const durationMs = Number(questReceipt.duration);
    const timestamp = Number(questReceipt.timestamp);
    const now = Date.now();
    const elapsed = now - timestamp;

    return elapsed >= durationMs;
  };

  const isQuestCompleted = calculateQuestCompletion();

  // Determine what to render based on the state
  const renderSlotContent = () => {
    // Case 1: No quest assigned - show empty slot
    if (!questId) {
      return <EmptyQuestSlot slot={slot} allSlotsEmpty={allSlotsEmpty} />;
    }

    // Case 2: Quest assigned but no receipt - show quest selection
    if (questId && !receiptId) {
      return (
        <SlotWithQuest
          slot={slot}
          quest={questId}
          refetchFetchPlayer={refetchPlayer}
          refetchUserState={refetchUserState}
        />
      );
    }

    // Case 3: Quest assigned with receipt
    if (questId && receiptId) {
      // Check if receipt exists in receipts array (backend sync check)
      if (!questReceipt) {
        // Receipt not found in receipts - backend not synced yet, show quest in progress
        return (
          <QuestInProgress
            timestamp={Date.now()} // Use current time as fallback
            duration={quest?.duration || "0"}
            slot={slot}
            receiptId={receiptId}
            questId={questId}
          />
        );
      }

      // Case 3a: Quest completed - show claim button
      if (isQuestCompleted) {
        return (
          <ClaimQuestSlot
            slot={slot}
            receiptId={receiptId}
            setOpenSuccessModal={setOpenClaimSuccessModal}
          />
        );
      }

      // Case 3b: Quest in progress - show progress
      return (
        <QuestInProgress
          timestamp={questReceipt.timestamp}
          duration={questReceipt.duration}
          slot={slot}
          receiptId={receiptId}
          questId={questId}
        />
      );
    }

    return <EmptyQuestSlot slot={slot} allSlotsEmpty={allSlotsEmpty} />;
  };

  // Always render something - if data is still loading, show empty slot
  if (!player || !userState) {
    return <EmptyQuestSlot slot={slot} allSlotsEmpty={allSlotsEmpty} />;
  }

  // Find the quest data for the current questId
  const currentQuest = questId
    ? quests.find((q) => q.quest_id === questId)
    : undefined;

  return (
    <>
      {renderSlotContent()}

      {/* Claim Success Modal */}
      <Modal
        closeModal={() => setOpenClaimSuccessModal(false)}
        isOpen={openClaimSuccessModal}
        wrapperStyle={tw`bg-white rounded-3xl w-[580px] h-fit [@media(min-resolution:1.25dppx)]:scale-[85%]`}
        disableClose
      >
        {openClaimSuccessModal && currentQuest && (
          <AnimationModal
            questItem={currentQuest}
            onClose={async () => {
              setOpenClaimSuccessModal(false);
              await refetchPlayer();
              await refetchUserState();
              await refetchGold();
            }}
          />
        )}
      </Modal>
    </>
  );
}

export default QuestSlot;
