import { quests } from "@/Constants/Quests";
import { Events } from "@/TwClassnames/Events";
import { Fonts } from "@/TwClassnames/Fonts";
import GoBackButton from "./GoBackButton";
import goldIcon from "../../Home/big-coin.png";
import lemon from "../../Home/lemon.png";
import salt from "../../Home/salt.png";
import chilly from "../../Home/chilly.png";
import sweet from "../../Home/sweet.png";
import xpIcon from "./flame.png";
import diceIcon from "./dice.png";
import focusBig from "./focus-big.png";
import diamond from "../LevelUp/diamond.png";
import bigBattery from "./big-battery.png";
import { tw } from "@/Utils/tailwindIntel";
import useFetchPlayer from "@/Hooks/useFetchPlayer";
import useUserState from "@/Hooks/useUserState";
import { v4 as uuidv4 } from "uuid";
import SpinnerSmall from "@/Components/SpinnerSmall";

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

function QuestDetails({
  onClose,
  questId,
  slot,
  disable = false,
  noButton = false,
  goBack,
}: {
  onClose: VoidFunction;
  goBack?: VoidFunction;
  questId: string;
  slot: number;
  disable?: boolean;
  noButton?: boolean;
}) {
  const { player } = useFetchPlayer();
  const { userState, updateUserStateAsync, refetch, isLoading, isRefetching } =
    useUserState(player?.id);

  // Function to add the quest to user state
  const addQuestToUserState = async (id: string) => {
    if (!player?.id || !userState) return;

    // Create the update data with current state and only modify the specific slot
    const updateData = {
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
    };

    await updateUserStateAsync(updateData);
  };

  const quest = quests.find((q) => q.quest_id === questId);

  // Handler that saves the quest then starts the quest
  const addToSlot = async () => {
    await addQuestToUserState(questId);
    await refetch();
    onClose();
  };

  // Check if we're in a loading state
  const isButtonLoading = isLoading || isRefetching;

  return (
    <div className="flex flex-col h-full">
      <div className="px-4">
        <div className="flex justify-between w-full pt-4">
          {!noButton && (
            <div className="" onClick={goBack || onClose}>
              <GoBackButton />
            </div>
          )}
          {quest && (
            <div className="justify-center w-full flex flex-col items-center">
              <h1 className={`${Fonts.pip.super_cartoon.h2} text-center`}>
                {quest.name}
              </h1>
              <div className="flex items-center gap-2 mt-1">
                <span
                  className={`${Fonts.pip.super_cartoon.h4} text-pip-yellow-dark`}
                >
                  {quest.quest_type === "instant"
                    ? "Instant Quest"
                    : "Timed Quest"}
                </span>
                {quest.quest_type === "timed" && (
                  <span
                    className={`${Fonts.pip.super_cartoon.h4} text-pip-yellow-dark`}
                  >
                    • {Math.floor(Number(quest.duration) / (1000 * 60 * 60))}{" "}
                    {Math.floor(Number(quest.duration) / (1000 * 60 * 60)) === 1
                      ? "hour"
                      : "hours"}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
        {quest && (
          <div className="relative w-full max-h-[180px] mt-3 rounded-2xl overflow-hidden flex items-center justify-center">
            <img
              className="w-full h-[180px] object-cover"
              src={quest.img}
              alt={`${quest.name} quest`}
            />
            <div
              className="absolute inset-0 flex items-center justify-center px-4"
              style={{ pointerEvents: "none" }}
            >
              <p
                className="font-super-comic text-center text-gray-700 bg-white bg-opacity-80 rounded-xl px-4 py-2 text-lg shadow-md"
                style={{ pointerEvents: "auto" }}
              >
                {quest.description}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto px-4">
        <div className="mt-3 w-full gap-y-1 flex flex-col items-center">
          <h2 className={Fonts.pip.h3.bold}>Rewards</h2>
          <div className="flex flex-wrap gap-3 mt-1">
            {quest &&
              Object.entries(quest.rewards.fields).map(([key, value]) => (
                <div
                  className="rounded-xl border-[2px] border-gray-200 bg-pip-white w-[148px] h-[175px] p-2"
                  key={uuidv4()}
                >
                  <div
                    className={`h-[120px] flex justify-center items-center rounded-lg bg-pip-rose-tint mb-2 ${
                      rewardsStyles[key as keyof typeof rewardsStyles]?.bg
                    }`}
                  >
                    <img
                      src={
                        rewardsStyles[key as keyof typeof rewardsStyles]?.icon
                      }
                      alt="reward icon"
                    />
                  </div>
                  <div
                    style={{
                      WebkitTextStrokeWidth: "2px",
                      WebkitTextStrokeColor: "#FFF",
                    }}
                    className={`font-super-comic text-nowrap justify-center text-xl [text-shadow:0px_3px_0px_#F06D0D] text-center flex items-center`}
                  >
                    +{value}
                    {key}
                  </div>
                </div>
              ))}
          </div>
        </div>

        <div className="mt-3 w-full gap-y-1 flex flex-col items-center">
          <h2 className={Fonts.pip.h3.bold}>Requirements</h2>
          <div className="flex flex-wrap gap-3 mt-1 justify-center w-full">
            {quest &&
              Object.entries(quest.requirements.fields).map(
                ([key, value]) =>
                  Number(value) > 1 && (
                    <div
                      className="rounded-xl border-[2px] border-gray-200 bg-pip-white w-[138px] h-[175px] p-2"
                      key={uuidv4()}
                    >
                      <div
                        className={`h-[120px] flex justify-center items-center rounded-lg mb-2 ${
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
                          WebkitTextStrokeWidth: "1px",
                          WebkitTextStrokeColor: "#FFF",
                        }}
                        className={`${Fonts.pip.super_cartoon.h4} text-sm justify-center
                       [text-shadow:0px_3px_0px_#F06D0D] text-center flex items-center`}
                      >
                        {value} {key}
                      </div>
                    </div>
                  )
              )}
          </div>
        </div>
      </div>

      {!noButton && (
        <div className="relative px-4 py-3 mt-auto">
          <div
            className={` p-3 rounded-lg border-[2px] border-pip-yellow-dark
					  ${
              disable || isButtonLoading
                ? "bg-pip-gray-200 cursor-not-allowed"
                : `${Events.Hover} hover:bg-pip-yellow-tint bg-pip-yellow-base`
            }`}
            onClick={disable || isButtonLoading ? undefined : addToSlot}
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
      )}
    </div>
  );
}

export default QuestDetails;
