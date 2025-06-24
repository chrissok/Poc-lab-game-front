import Spinner from "@/Components/Spinner";
import StatBox from "./StatBox";
import FocusProgressBar from "./FocusProgressBar";
import EnergyProgressBar from "./EnergyProgressBar";
import dice from "./dice.png";
import GoldWidget from "./GoldWidget";
import avatar from "./bear.png";
import background from "./background.png";
import ClaimDailyRewardContainer from "./ClaimDailyRewardContainer";
import GoldBuyContainer from "./GoldBuyContainer";
import { Fonts } from "@/TwClassnames/Fonts";
import useFetchPlayer from "@/Hooks/useFetchPlayer";
import QuestSlots from "./QuestSlots/QuestSlots";
import { useNavigate } from "react-router-dom";
import MaterialsCard from "./MaterialsCard";

function Player() {
  const { player, isLoading: isLoadingPlayer } = useFetchPlayer();

  const navigate = useNavigate();

  if (isLoadingPlayer) {
    return <Spinner />;
  }

  if (!player) return false;

  return (
    <div className="h-full">
      <div
        className="absolute top-0 left-0 w-full h-full -z-10"
        style={{
          background: `url(${background}) center center / cover no-repeat fixed`,
          minHeight: "100vh",
          minWidth: "100vw",
        }}
      />
      <img
        src={avatar}
        alt="bear"
        width={465}
        height={648}
        className="absolute bottom-5 left-[36%]  [@media(min-resolution:1.25dppx)]:bottom-[-5%]
				 [@media(min-resolution:1.25dppx)]:scale-[85%] [@media(min-resolution:2dppx)]:bottom-[-11%]"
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
        <GoldWidget />
      </div>

      <div className="flex justify-between p-2 flex-col md:flex-row md:pt-10 md:mx-0 relative bottom-0 px-6">
        <div className="flex flex-col gap-y-2 [@media(min-resolution:1.25dppx)]:mt-[-40px]">
          <div className="flex flex-col">
            <div className="flex flex-col gap-y-4 [@media(min-resolution:1.25dppx)]:scale-[85%]">
              {Object.entries(player.stats).map(([key, value]) => (
                <StatBox stat={key} value={value?.toString() || ""} key={key} />
              ))}
            </div>
          </div>
        </div>
        <div className="flex-col [@media(min-resolution:1.25dppx)]:scale-[85%] [@media(min-resolution:1.25dppx)]:mt-[-40px]">
          <GoldBuyContainer />
          <div
            className="h-20 rounded-lg py-4 px-2 cursor-pointer my-4 flex flex-col justify-center group items-start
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
          </div>
          <div className="flex flex-col gap-y-4  h-full">
            <ClaimDailyRewardContainer />
          </div>
        </div>
      </div>
      <div className="absolute bottom-5 left-[35%] [@media(min-resolution:1.25dppx)]:scale-[85%]">
        <QuestSlots />
      </div>
      <div
        className="absolute bottom-5 right-[1%] [@media(min-resolution:1.25dppx)]:scale-[85%] 
			[@media(min-resolution:1.25dppx)]:left-[13%] [@media(min-resolution:1.25dppx)]:bottom-[3%] w-fit"
      >
        <MaterialsCard />
      </div>
    </div>
  );
}

export default Player;
