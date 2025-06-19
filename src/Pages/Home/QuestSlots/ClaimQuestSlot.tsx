import useClaimReceipt from "@/Hooks/useClaimReceipt";
import chestIcon from "./chest.png";
import { Events } from "@/TwClassnames/Events";
import { Fonts } from "@/TwClassnames/Fonts";
import useWindowWidth from "@/Hooks/useWindowWidth";
import AnimationModal from "./AnimationModal";
import { Quest, quests } from "@/Constants/Quests";
import { useState } from "react";
import Modal from "@/Components/Modal";
import useFetchPlayer from "@/Hooks/useFetchPlayer";
import { tw } from "@/Utils/tailwindIntel";
import useGold from "@/Hooks/useGold";

const ClaimQuestSlot = ({
  slot,
  receiptId,
  questId,
}: {
  slot: number;
  receiptId: string;
  questId: string;
}) => {
  const { claimReceipt } = useClaimReceipt(receiptId);

  const isMobile = useWindowWidth();

  const questItem = quests.find((q) => q.quest_id === questId);

  return (
    <>
      {isMobile ? (
        <MobileSlot claimReceipt={claimReceipt} quest={questItem} slot={slot} />
      ) : (
        <DesktopSlot
          claimReceipt={claimReceipt}
          quest={questItem}
          slot={slot}
        />
      )}
    </>
  );
};

export default ClaimQuestSlot;

function DesktopSlot({
  claimReceipt,
  quest,
  slot,
}: {
  claimReceipt: () => Promise<true | undefined>;
  slot: number;
  quest: Quest | undefined;
}) {
  const [openModal, setOpenModal] = useState(false);
  const { player, refetch } = useFetchPlayer();
  const { refetch: refetchGold } = useGold();

  const handleClaim = async () => {
    try {
      const response = await claimReceipt();
      if (response) {
        setOpenModal(true);
      }
      await Promise.all([refetch(), refetchGold()]);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <>
      <div
        className="w-[164px] h-[184px]
		bg-gradient-to-b from-blue-200 to-white p-4
		backdrop-blur-lg rounded-2xl flex flex-col justify-center items-center"
      >
        <img src={chestIcon} width={40} height={42} className="mb-2" />

        <div
          onClick={handleClaim}
          className={`bg-pip-yellow-base mt-2 rounded-lg py-[5px] text-center hover:bg-[#E6E6E6] ${Events.Hover} transition-all duration-300 ease-in-out
				w-[104px]	h-[30px] border-pip-yellow-dark border-[2px] relative flex items-center justify-center`}
        >
          <p className={`${Fonts.pip.body.small} text-pip-yellow-dark`}>
            Claim Reward
          </p>
        </div>
      </div>
      <Modal
        closeModal={async () => {
          localStorage.removeItem(
            `${player?.id}_quest_slot_${slot}_receipt_id`
          );
          setOpenModal(false);
          await refetch();
          await refetchGold();
        }}
        isOpen={openModal}
        wrapperStyle={tw`bg-white rounded-3xl w-[480px] h-fit [@media(min-resolution:1.25dppx)]:scale-[85%]`}
        disableClose
      >
        {openModal && (
          <AnimationModal
            questItem={quest}
            onClose={async () => {
              localStorage.removeItem(
                `${player?.id}_quest_slot_${slot}_receipt_id`
              );
              await refetch();
              await refetchGold();
            }}
          />
        )}
      </Modal>
    </>
  );
}

function MobileSlot({
  claimReceipt,
  quest,
  slot,
}: {
  claimReceipt: () => Promise<true | undefined>;
  quest: Quest | undefined;
  slot: number;
}) {
  const [openModal, setOpenModal] = useState(false);
  const { player, refetch } = useFetchPlayer();

  const handleClaim = async () => {
    try {
      const response = await claimReceipt();
      if (response) {
        setOpenModal(true);
      }
      await refetch();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <div
        className="w-[123px] h-[124px]
		border-[4px] border-pip-gray-200 bg-pip-white p-4
		backdrop-blur-lg rounded-2xl flex flex-col justify-center items-center"
      >
        <img src={chestIcon} width={40} height={42} className="" />

        <div
          onClick={handleClaim}
          className={`bg-pip-yellow-base mt-2 rounded-lg py-[5px] text-center hover:bg-[#E6E6E6] ${Events.Hover} transition-all duration-300 ease-in-out
				w-[104px]	h-[30px] border-pip-yellow-dark border-[2px] relative flex items-center justify-center`}
        >
          <p className={`${Fonts.pip.body.small} text-pip-yellow-dark`}>
            Claim Reward
          </p>
        </div>
      </div>
      <Modal
        closeModal={async () => {
          setOpenModal(false);
          localStorage.removeItem(
            `${player?.id}_quest_slot_${slot}_receipt_id`
          );
        }}
        isOpen={openModal}
      >
        {openModal && (
          <AnimationModal
            questItem={quest}
            onClose={async () => {
              localStorage.removeItem(
                `${player?.id}_quest_slot_${slot}_receipt_id`
              );
            }}
          />
        )}
      </Modal>
    </>
  );
}
