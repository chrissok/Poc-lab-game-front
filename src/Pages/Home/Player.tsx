import Spinner from "@/Components/Spinner";
import StatBox from "./StatBox";
import FocusProgressBar from "./FocusProgressBar";
import EnergyProgressBar from "./EnergyProgressBar";
import dice from "./dice.png";
import GoldWidget from "./GoldWidget";
import avatar from "./bear.png";
import background from "./background.png";
import ClaimDailyRewardContainer from "./ClaimDailyRewardContainer";
import { Fonts } from "@/TwClassnames/Fonts";
import useFetchPlayer from "@/Hooks/useFetchPlayer";
import QuestSlots from "./QuestSlots/QuestSlots";

function Player() {
  const { player, isLoading: isLoadingPlayer } = useFetchPlayer();

  if (isLoadingPlayer) {
    return <Spinner />;
  }

  if (!player) return false;

  return (
    <div className="h-full">
      <img
        src={background}
        alt="Background"
        className="absolute top-0 left-0 w-screen h-screen object-cover -z-10"
      />
      <img
        src={avatar}
        alt="bear"
        width={465}
        height={648}
        className="absolute bottom-5 left-[36%]"
      />
      <div className="flex items-center justify-between relative mx-6">
        <div className=""></div>
        <div className="flex items-center gap-16 ml-28">
          <FocusProgressBar />
          <div className="flex flex-col items-center ">
            <img src={dice} width={44} height={45} />
            <p
              className={`absolute ${Fonts.pip.super_cartoon.h4} top-[60%]`}
              style={{
                textShadow: "0px 1px 0px #000",
                WebkitTextStrokeWidth: "2px",
                WebkitTextStrokeColor: "#FFF",
              }}
            >
              X{player.resources.rolls}
            </p>
          </div>

          <EnergyProgressBar />
        </div>
        <GoldWidget />
      </div>

      <div className="flex justify-between p-2 flex-col md:flex-row md:pt-10 md:mx-0 relative bottom-0 px-6">
        <div className="flex flex-col gap-y-2">
          <div className="flex flex-col">
            <div className="flex flex-col gap-y-4">
              {Object.entries(player.stats).map(([key, value]) => (
                <StatBox stat={key} value={value?.toString() || ""} key={key} />
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-y-4">
          <ClaimDailyRewardContainer />
        </div>
      </div>
      <div className="absolute bottom-5 left-[35%]">
        <QuestSlots />
      </div>
    </div>
  );
}

export default Player;
