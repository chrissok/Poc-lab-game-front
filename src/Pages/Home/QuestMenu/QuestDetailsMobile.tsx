import { quests } from "@/Constants/Quests";
import { Events } from "@/TwClassnames/Events";
import { Fonts } from "@/TwClassnames/Fonts";
import GoBackButton from "./GoBackButton";
import goldIcon from "../../Home/big-coin.png";
import xpIcon from "./flame.png";
import diceIcon from "./dice.png";
import { tw } from "@/Utils/tailwindIntel";
import useFetchPlayer from "@/Hooks/useFetchPlayer";
import useUserState from "@/Hooks/useUserState";
import focusBig from "./focus-big.png";
import diamond from "../LevelUp/diamond.png";
import bigBattery from "./big-battery.png";
import lemon from "../../Home/lemon.png";
import salt from "../../Home/salt.png";
import chilly from "../../Home/chilly.png";
import sweet from "../../Home/sweet.png";
import ErrorModal from "@/Components/ErrorModal";
import SpinnerSmall from "@/Components/SpinnerSmall";
import { useState } from "react";

const rewardsStyles = {
  gold: { bg: tw`bg-pip-yellow-tint`, icon: goldIcon },
  rolls: { bg: tw`bg-pip-white`, icon: diceIcon },
  xp: { bg: "bg-pip-rose-tint", icon: xpIcon },
};

const requirementStyles = {
  energy: { bg: tw`bg-blue-100`, icon: bigBattery },
  focus: { bg: tw`bg-violet-200`, icon: focusBig },
  spicy: { bg: tw`bg-pip-red-tint`, icon: chilly },
  sweetness: { bg: tw`bg-pip-rose-tint`, icon: sweet },
  saltiness: { bg: tw`bg-blue-50`, icon: salt },
  sourness: { bg: tw`bg-pip-yellow-tint`, icon: lemon },
  level: { bg: tw`bg-slate-300`, icon: diamond },
};

function QuestDetailsMobile({
  onClose,
  questId,
  slot,
  disable,
  goBack,
}: {
  onClose: VoidFunction;
  goBack?: VoidFunction;
  questId: string;
  slot: number;
  disable: boolean;
}) {
  const { player } = useFetchPlayer();
  const { userState, updateUserStateAsync, refetch, isLoading, isRefetching } =
    useUserState(player?.id);
  const [error, setError] = useState<string | null>(null);

  // Function to add the quest to user state
  const addQuestToUserState = async (id: string) => {
    if (!player?.id || !userState) return;

    try {
      await updateUserStateAsync({
        address: player.id,
        first_slot:
          slot === 1
            ? { quest_id: parseInt(id) }
            : userState.first_slot
            ? userState.first_slot
            : { quest_id: null },
        second_slot:
          slot === 2
            ? { quest_id: parseInt(id) }
            : userState.second_slot
            ? userState.second_slot
            : { quest_id: null },
        third_slot:
          slot === 3
            ? { quest_id: parseInt(id) }
            : userState.third_slot
            ? userState.third_slot
            : { quest_id: null },
      });
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Failed to add quest to slot"
      );
    }
  };

  const quest = quests.find((q) => q.quest_id === questId);

  // Handler that saves the quest then starts the quest
  const addToSlot = async () => {
    await addQuestToUserState(questId);
    await refetch();
    if (!error) {
      onClose();
    }
  };

  // Check if we're in a loading state
  const isButtonLoading = isLoading || isRefetching;
  const isButtonDisabled = disable || isButtonLoading;

  return (
    <div className="px-4 h-screen overflow-y-scroll">
      <ErrorModal
        error={error || ""}
        isOpen={!!error}
        closeModal={() => setError(null)}
        zIndex={1000}
      />
      <div className="flex justify-between w-[300px]">
        <div className="pt-4" onClick={goBack || onClose}>
          <GoBackButton />
        </div>
        {quest && (
          <div className="justify-center w-full flex mt-1">
            <h1 className={`${Fonts.pip.super_cartoon.h2} text-center`}>
              {quest.name}
            </h1>
          </div>
        )}
      </div>
      <div className="mt-3 w-full gap-y-1 flex flex-col items-center">
        <h2 className={Fonts.pip.h3.bold}>Rewards</h2>
        <div className="flex flex-wrap gap-3 mt-1">
          {quest &&
            Object.entries(quest.rewards.fields).map(([key, value]) => (
              <div
                className="rounded-xl border-[2px] border-gray-200 bg-pip-white w-[100px] h-[120px] p-2"
                key={key}
              >
                <div
                  className={`h-[80px] flex justify-center items-center rounded-lg bg-pip-rose-tint mb-2 ${
                    rewardsStyles[key as keyof typeof rewardsStyles]?.bg
                  }`}
                >
                  <img
                    src={rewardsStyles[key as keyof typeof rewardsStyles]?.icon}
                    alt="reward icon"
                  />
                </div>
                <div
                  style={{
                    WebkitTextStrokeWidth: "2px",
                    WebkitTextStrokeColor: "#FFF",
                  }}
                  className={`font-super-comic text-nowrap [text-shadow:0px_3px_0px_#F06D0D] text-center flex items-center`}
                >
                  +{value}
                  {key}
                </div>
              </div>
            ))}
        </div>
      </div>

      <div className="mt-5 w-full gap-y-1 flex flex-col items-center">
        <h2 className={"font-funnel-bold text-xl my-2"}>Requirements</h2>
        <div className="flex flex-wrap gap-5 mt-1">
          {quest &&
            Object.entries(quest.requirements.fields).map(
              ([key, value], index) => (
                <>
                  {Number(value) > 1 && (
                    <div
                      className="rounded-xl border-[2px] border-gray-200 bg-pip-white w-[100px] h-[120px] p-2"
                      key={index}
                    >
                      <div
                        className={`h-[100px] flex justify-center items-center rounded-lg  mb-2 ${
                          requirementStyles[
                            key as keyof typeof requirementStyles
                          ]?.bg
                        }`}
                      >
                        <img
                          src={
                            requirementStyles[
                              key as keyof typeof requirementStyles
                            ]?.icon
                          }
                          alt="reward icon"
                        />
                      </div>
                      <div
                        style={{
                          WebkitTextStrokeWidth: "2px",
                          WebkitTextStrokeColor: "#FFF",
                        }}
                        className={`font-super-comic justify-center text-nowrap
												 [text-shadow:0px_3px_0px_#F06D0D] text-center flex items-center`}
                      >
                        +{value}
                        {key}
                      </div>
                    </div>
                  )}
                </>
              )
            )}
        </div>
      </div>

      <div className="relative  self-end mt-10">
        <div
          className={` p-3 rounded-lg my-3 border-[2px] border-pip-yellow-dark
					  ${
              isButtonDisabled
                ? "bg-pip-gray-200 cursor-not-allowed"
                : `${Events.Hover} hover:bg-pip-yellow-tint bg-pip-yellow-base`
            }`}
          onClick={isButtonDisabled ? undefined : addToSlot}
        >
          <div className="flex items-center justify-center gap-2">
            {isButtonLoading && <SpinnerSmall />}
            <p
              className={`${Fonts.pip.h3.bold} text-pip-yellow-dark text-center`}
            >
              {isButtonLoading ? "Adding to slot..." : "Add to quest slot"}
            </p>
          </div>
        </div>

        <svg
          width="136"
          height="50"
          viewBox="0 0 136 50"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute top-0 right-[20%]"
        >
          <g style={{ mixBlendMode: "hard-light" }}>
            <rect
              x="124"
              y="-63.3501"
              width="13"
              height="248"
              transform="rotate(30 124 -63.3501)"
              fill="white"
              fillOpacity="0.6"
            />
          </g>
        </svg>

        <svg
          width="136"
          height="50"
          viewBox="0 0 136 50"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute top-0 right-[17%]"
        >
          <g style={{ mixBlendMode: "hard-light" }}>
            <rect
              x="124.742"
              y="-69.8501"
              width="13"
              height="248"
              transform="rotate(30 124.742 -69.8501)"
              fill="white"
              fillOpacity="0.4"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}

export default QuestDetailsMobile;
