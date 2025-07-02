import Modal from "@/Components/Modal";
import useStartQuest from "@/Hooks/useStartQuest";
import { Events } from "@/TwClassnames/Events";
import { Fonts } from "@/TwClassnames/Fonts";
import { tw } from "@/Utils/tailwindIntel";
import { useState } from "react";
import QuestMenu from "../QuestMenu/QuestMenu";
import { Quest, quests } from "@/Constants/Quests";
import AnimationModal from "./AnimationModal";
import chestIcon from "./chest.png";
import useFetchPlayer from "@/Hooks/useFetchPlayer";
import useWindowWidth from "@/Hooks/useWindowWidth";
import useUserState from "@/Hooks/useUserState";
import QuestMenuMobile from "../QuestMenu/QuestMenuMobile";
import AnimationModalMobile from "./AnimationModalMobile";
import QuestDetails from "../QuestMenu/QuestDetails";
import NotEnoughFocusModal from "./NotEnoughFocusModal";
import NotEnoughEnergyModal from "./NotEnoughEnergyModal";
import ErrorModal from "@/Components/ErrorModal";
import SpinnerSmall from "@/Components/SpinnerSmall";

// Material interface to match the one in useStartQuest
interface Material {
  id: number;
  name: string;
  quantity: number;
  rarity: string;
}

const SlotWithQuest = ({
  slot,
  quest,
  refetchFetchPlayer,
  refetchUserState,
}: {
  slot: number;
  quest: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  refetchFetchPlayer: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  refetchUserState: any;
}) => {
  const [openSwapModal, setOpenSwapModal] = useState(false);
  const [openAnimationModal, setOpenAnimationModal] = useState(false);
  const [openErrorModal, setOpenErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [materialReward, setMaterialReward] = useState<Material | undefined>();
  const [isLoading, setIsLoading] = useState(false);
  const { startQuest } = useStartQuest(quest, slot);
  const { player } = useFetchPlayer();
  const { isRefetching: isUserStateRefetching } = useUserState(player?.id);
  const isMobile = useWindowWidth();

  const questItem = quests.find((q) => q.quest_id === quest);

  const startQuestHandler = async (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>
  ) => {
    event.stopPropagation();
    setIsLoading(true);
    try {
      if (questItem?.quest_type === "instant") {
        const result = await startQuest(
          () => setOpenAnimationModal(true),
          true
        );
        if (result && "material" in result) {
          setMaterialReward(result.material);
        }
      } else {
        await startQuest();
      }
      await refetchFetchPlayer();
      await refetchUserState();
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to start quest";
      setErrorMessage(errorMessage);
      setOpenErrorModal(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSwapQuest = (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>
  ) => {
    event.stopPropagation();
    setOpenSwapModal(true);
  };

  // Handle loading state - show a loading version instead of returning null
  if (!player) {
    return (
      <>
        {isMobile ? (
          <div
            className="w-[123px] h-[124px] bg-gradient-to-b from-blue-200 to-white p-4
            backdrop-blur-lg rounded-2xl flex flex-col justify-center items-center"
          >
            <img src={chestIcon} width={40} height={42} />
            <div className="animate-pulse bg-gray-300 h-3 w-16 rounded mt-2"></div>
            <div className="animate-pulse bg-gray-300 h-5 w-12 rounded mt-1"></div>
          </div>
        ) : (
          <div
            className="w-[164px] h-[184px] bg-gradient-to-b from-blue-200 to-white p-4
            backdrop-blur-lg rounded-2xl flex flex-col justify-center items-center"
          >
            <img src={chestIcon} width={40} height={42} className="mb-2" />
            <div className="animate-pulse bg-gray-300 h-4 w-20 rounded mb-2"></div>
            <div className="animate-pulse bg-gray-300 h-6 w-16 rounded"></div>
          </div>
        )}
      </>
    );
  }

  const requiredEnergy = questItem?.requirements.fields.energy ?? 0;
  const requiredFocus = questItem?.requirements.fields.focus ?? 0;
  const hasEnoughEnergy =
    Number(player?.resources.energy) >= Number(requiredEnergy);
  const hasEnoughFocus =
    Number(player?.resources.focus) >= Number(requiredFocus);
  const canStartQuest = hasEnoughEnergy && hasEnoughFocus;
  const isButtonLoading = isLoading || isUserStateRefetching;

  return (
    <>
      {isMobile ? (
        <MobileSlot
          slot={slot}
          questItem={questItem}
          canStartQuest={canStartQuest}
          startQuestHandler={startQuestHandler}
          handleSwapQuest={handleSwapQuest}
          openSwapModal={openSwapModal}
          setOpenModal={setOpenSwapModal}
          openAnimationModal={openAnimationModal}
          setOpenAnimationModal={setOpenAnimationModal}
          openErrorModal={openErrorModal}
          setOpenErrorModal={setOpenErrorModal}
          errorMessage={errorMessage}
          materialReward={materialReward}
          isLoading={isButtonLoading}
        />
      ) : (
        <DesktopSlot
          slot={slot}
          questItem={questItem}
          canStartQuest={canStartQuest}
          startQuestHandler={startQuestHandler}
          handleSwapQuest={handleSwapQuest}
          openSwapModal={openSwapModal}
          setOpenModal={setOpenSwapModal}
          openAnimationModal={openAnimationModal}
          setOpenAnimationModal={setOpenAnimationModal}
          openErrorModal={openErrorModal}
          setOpenErrorModal={setOpenErrorModal}
          errorMessage={errorMessage}
          materialReward={materialReward}
          isLoading={isButtonLoading}
        />
      )}
    </>
  );
};

export default SlotWithQuest;

const DesktopSlot = ({
  slot,
  questItem,
  canStartQuest,
  startQuestHandler,
  handleSwapQuest,
  openSwapModal,
  setOpenModal,
  openAnimationModal,
  setOpenAnimationModal,
  openErrorModal,
  setOpenErrorModal,
  errorMessage,
  materialReward,
  isLoading,
}: {
  slot: number;
  questItem: Quest | undefined;
  canStartQuest: boolean;
  startQuestHandler: (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>
  ) => void;
  handleSwapQuest: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => void;
  openSwapModal: boolean;
  setOpenModal: (open: boolean) => void;
  openAnimationModal: boolean;
  setOpenAnimationModal: (open: boolean) => void;
  openErrorModal: boolean;
  setOpenErrorModal: (open: boolean) => void;
  errorMessage: string;
  materialReward: Material | undefined;
  isLoading: boolean;
}) => {
  const [openDetails, setOpenDetails] = useState(false);
  const [openNotEnoughModal, setOpenNotEnoughModal] = useState(false);

  return (
    <>
      <div
        className="w-[164px] h-[184px] bg-gradient-to-b from-blue-200 to-white p-4 cursor-pointer
        backdrop-blur-lg rounded-2xl flex flex-col justify-center items-center"
        onClick={(e) => {
          e.stopPropagation();
          setOpenDetails(true);
        }}
      >
        <img src={chestIcon} width={40} height={42} className="mb-2" />
        <p className={`${Fonts.pip.super_cartoon.h4} text-center text-sm`}>
          {questItem && questItem.name}
        </p>

        <div
          onClick={
            canStartQuest && !isLoading
              ? startQuestHandler
              : (e) => {
                  e.stopPropagation();
                  if (!isLoading) {
                    setOpenNotEnoughModal(true);
                  }
                }
          }
          className={`rounded-lg py-[5px] text-center relative
          ${
            !isLoading ? Events.Hover : ""
          } bg-pip-yellow-base hover:bg-[#E6E6E6]
          transition-all duration-300 ease-in-out w-[108px] mt-1 h-[30px]
          border-pip-yellow-dark border-[2px] flex items-center justify-center
          ${isLoading ? "cursor-not-allowed opacity-75" : "cursor-pointer"}`}
        >
          {canStartQuest && !isLoading && (
            <>
              <svg
                width="68"
                height="30"
                viewBox="0 0 68 30"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="absolute left-[0.7%]"
              >
                <g style={{ mixBlendMode: "hard-light" }}>
                  <rect
                    x="56.7422"
                    y="-71.8828"
                    width="13"
                    height="248"
                    transform="rotate(30 56.7422 -71.8828)"
                    fill="white"
                    fillOpacity="0.4"
                  />
                </g>
              </svg>
              <svg
                width="80"
                height="30"
                viewBox="0 0 80 30"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="absolute left-[0.7%]"
              >
                <g style={{ mixBlendMode: "hard-light" }}>
                  <rect
                    x="68.0005"
                    y="-65.3828"
                    width="13"
                    height="248"
                    transform="rotate(30 68.0005 -65.3828)"
                    fill="white"
                    fillOpacity="0.6"
                  />
                </g>
              </svg>
            </>
          )}
          {isLoading ? (
            <SpinnerSmall />
          ) : (
            <p className={`${Fonts.pip.body.small} text-pip-yellow-dark`}>
              Start
            </p>
          )}
        </div>

        <div
          className={`${!isLoading ? Events.Hover : ""} mt-2 ${
            !isLoading ? "cursor-pointer" : "cursor-not-allowed opacity-50"
          }`}
          onClick={!isLoading ? handleSwapQuest : undefined}
        >
          <p className={`${Fonts.pip.body.small}`}>Swap</p>
        </div>
      </div>

      <Modal
        isOpen={openSwapModal}
        closeModal={() => setOpenModal(false)}
        wrapperStyle={tw`bg-pip-white rounded-3xl mt-16 w-[940px] h-[805px] [@media(min-resolution:1.25dppx)]:scale-[80%]
					[@media(min-resolution:1.25dppx)]:h-[700px]`}
      >
        <QuestMenu
          slot={slot}
          swapQuestId={questItem?.quest_id}
          onSwap={() => setOpenModal(false)}
        />
      </Modal>

      <Modal
        isOpen={openAnimationModal}
        closeModal={() => setOpenAnimationModal(false)}
        wrapperStyle={tw`bg-white rounded-3xl w-[580px] h-fit [@media(min-resolution:1.25dppx)]:scale-[85%]`}
        disableClose
      >
        {openAnimationModal && (
          <AnimationModal
            questItem={questItem}
            onClose={() => setOpenAnimationModal(false)}
            materialReward={materialReward}
          />
        )}
      </Modal>

      <Modal
        isOpen={openDetails}
        closeModal={() => setOpenDetails(false)}
        wrapperStyle={tw`bg-white rounded-3xl w-[680px] h-fit pb-2 [@media(min-resolution:1.25dppx)]:scale-[85%]`}
      >
        <QuestDetails
          onClose={() => {
            setOpenDetails(false);
          }}
          questId={questItem?.quest_id || "1"}
          slot={slot}
          noButton={true}
        />
      </Modal>
      <Modal
        isOpen={openNotEnoughModal}
        closeModal={() => setOpenNotEnoughModal(false)}
        wrapperStyle={tw`bg-white rounded-3xl w-[480px] h-fit`}
      >
        {questItem?.quest_type === "timed" ? (
          <NotEnoughFocusModal />
        ) : (
          <NotEnoughEnergyModal />
        )}
      </Modal>
      <ErrorModal
        isOpen={openErrorModal}
        closeModal={() => setOpenErrorModal(false)}
        error={errorMessage}
      />
    </>
  );
};

const MobileSlot = ({
  slot,
  questItem,
  canStartQuest,
  startQuestHandler,
  handleSwapQuest,
  openSwapModal: openModal,
  setOpenModal,
  openAnimationModal,
  setOpenAnimationModal,
  openErrorModal,
  setOpenErrorModal,
  errorMessage,
  materialReward,
  isLoading,
}: {
  slot: number;
  questItem: Quest | undefined;
  canStartQuest: boolean;
  startQuestHandler: (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>
  ) => void;
  handleSwapQuest: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => void;
  openSwapModal: boolean;
  setOpenModal: (open: boolean) => void;
  openAnimationModal: boolean;
  setOpenAnimationModal: (open: boolean) => void;
  openErrorModal: boolean;
  setOpenErrorModal: (open: boolean) => void;
  errorMessage: string;
  materialReward: Material | undefined;
  isLoading: boolean;
}) => {
  const [openDetails, setOpenDetails] = useState(false);
  const [openNotEnoughModal, setOpenNotEnoughModal] = useState(false);
  return (
    <>
      <div
        className="w-[123px] h-[124px] border-[4px] border-pip-gray-200 bg-pip-white p-1
        backdrop-blur-lg rounded-2xl flex flex-col justify-center items-center"
        onClick={(e) => {
          e.stopPropagation();
          setOpenDetails(true);
        }}
      >
        <p
          className={`${Fonts.pip.super_cartoon.h4} text-center text-sm mt-1 overflow-y-auto`}
        >
          {questItem && questItem.name}
        </p>

        <div
          onClick={
            canStartQuest && !isLoading
              ? startQuestHandler
              : (e) => {
                  e.stopPropagation();
                  if (!isLoading) {
                    setOpenNotEnoughModal(true);
                  }
                }
          }
          className={`rounded-lg py-[5px] text-center relative
          ${
            !isLoading ? Events.Hover : ""
          } bg-pip-yellow-base hover:bg-[#E6E6E6]
          transition-all duration-300 ease-in-out w-[108px] mt-1 h-[30px]
          border-pip-yellow-dark border-[2px] flex items-center justify-center
          ${isLoading ? "cursor-not-allowed opacity-75" : "cursor-pointer"}`}
        >
          {canStartQuest && !isLoading && (
            <>
              <svg
                width="68"
                height="30"
                viewBox="0 0 68 30"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="absolute left-[0.7%]"
              >
                <g style={{ mixBlendMode: "hard-light" }}>
                  <rect
                    x="56.7422"
                    y="-71.8828"
                    width="13"
                    height="248"
                    transform="rotate(30 56.7422 -71.8828)"
                    fill="white"
                    fillOpacity="0.4"
                  />
                </g>
              </svg>
              <svg
                width="80"
                height="30"
                viewBox="0 0 80 30"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="absolute left-[0.7%]"
              >
                <g style={{ mixBlendMode: "hard-light" }}>
                  <rect
                    x="68.0005"
                    y="-65.3828"
                    width="13"
                    height="248"
                    transform="rotate(30 68.0005 -65.3828)"
                    fill="white"
                    fillOpacity="0.6"
                  />
                </g>
              </svg>
            </>
          )}
          {isLoading ? (
            <SpinnerSmall />
          ) : (
            <p className={`${Fonts.pip.body.small} text-pip-yellow-dark`}>
              Start
            </p>
          )}
        </div>

        <div
          className={`${!isLoading ? Events.Hover : ""} mt-2 ${
            !isLoading ? "cursor-pointer" : "cursor-not-allowed opacity-50"
          }`}
          onClick={!isLoading ? handleSwapQuest : undefined}
        >
          <p className={`${Fonts.pip.body.small}`}>Swap</p>
        </div>
      </div>

      <Modal
        isOpen={openModal}
        closeModal={() => setOpenModal(false)}
        wrapperStyle={tw`bg-pip-white rounded-3xl mt-16 w-[720px] h-[805px]`}
      >
        <QuestMenuMobile
          slot={slot}
          swapQuestId={questItem?.quest_id}
          onSwap={() => setOpenModal(false)}
        />
      </Modal>

      <Modal
        isOpen={openAnimationModal}
        closeModal={() => setOpenAnimationModal(false)}
        wrapperStyle={tw`bg-white rounded-3xl w-[350px] h-[600px]`}
      >
        {openAnimationModal && (
          <AnimationModalMobile
            questItem={questItem}
            materialReward={materialReward}
          />
        )}
      </Modal>

      <Modal
        isOpen={openDetails}
        closeModal={() => setOpenDetails(false)}
        wrapperStyle={tw`bg-white rounded-3xl w-[680px] h-fit pb-2`}
      >
        <QuestDetails
          onClose={() => {
            setOpenDetails(false);
          }}
          questId={questItem?.quest_id || "1"}
          slot={slot}
          noButton={true}
        />
      </Modal>

      <Modal
        isOpen={openNotEnoughModal}
        closeModal={() => setOpenNotEnoughModal(false)}
        wrapperStyle={tw`bg-white rounded-3xl w-[480px] h-fit`}
      >
        {questItem?.quest_type === "timed" ? (
          <NotEnoughFocusModal />
        ) : (
          <NotEnoughEnergyModal />
        )}
      </Modal>
      <ErrorModal
        isOpen={openErrorModal}
        closeModal={() => setOpenErrorModal(false)}
        error={errorMessage}
      />
    </>
  );
};
