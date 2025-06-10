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
import useSuiBalance from "@/Hooks/useSuiBalance";
import { useNavigate } from "react-router-dom";
import suiImage from "./sui-sui-logo.svg";
function Player() {
  const { player, isLoading: isLoadingPlayer } = useFetchPlayer();
  const { sui } = useSuiBalance();

  const navigate = useNavigate();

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
            <img
              src={dice}
              width={44}
              height={45}
              className="hover:scale-125 transition-all duration-300 cursor-pointer"
              onClick={() => navigate("/tower")}
            />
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
        <div
          className="w-[160px] h-20 rounded-lg py-4 px-2 cursor-pointer mb-4 flex flex-col justify-center group items-start
             bg-gradient-to-b from-blue-500  to-blue-200 border-[2px] border-blue-800
             hover:scale-[1.03] hover:brightness-110 transition-all duration-600"
          onClick={() =>
            window.open(
              "https://my.slush.app/BuySellBottomSheet",
              "_blank",
              "noopener,noreferrer"
            )
          }
        >
          <p
            className="font-super-comic text-xl text-white w-full text-center group-hover:scale-[1.10] transition-all duration-600"
            style={{
              textShadow: "0px 1px 0px #000",
              WebkitTextStrokeWidth: "1px",
              WebkitTextStrokeColor: "#000",
            }}
          >
            Buy SUI
          </p>
          <div className="flex items-center gap-2">
            <p className="font-funnel-medium text-nowrap">
              Balance: {sui?.toFixed(4)}
            </p>
            <img src={suiImage} width={14} height={14} />
          </div>
        </div>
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
        <div className="flex-col">
          <GoldWidget />
          <div className="flex flex-col gap-y-4"></div>
          <div className="flex flex-col gap-y-4">
            <ClaimDailyRewardContainer />
          </div>
        </div>
      </div>
      <div className="absolute bottom-5 left-[35%]">
        <QuestSlots />
      </div>
    </div>
  );
}

export default Player;
