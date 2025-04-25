import Spinner from "@/Components/Spinner";
import usePlayer from "@/Hooks/usePlayer";
import StatBox from "./StatBox";
import { Fonts } from "@/TwClassnames/Fonts";
import FlameSVG from "./FlameSVG";
import batteryIcon from "./battery-icon.png";
import diceIcon from "./dice_small.png";
import focusIcon from "./focus-icon.png";
import { Events } from "@/TwClassnames/Events";
import useClaimDailyReward from "@/Hooks/useClaimDailyReward";
import useGetClaims from "@/Hooks/useGetClaims";

function PlayerMobile() {
  const { player, isLoading: isLoadingPlayer } = usePlayer();
  const { claimDailyReward } = useClaimDailyReward();
  const { claims } = useGetClaims();

  console.log(claims);

  if (isLoadingPlayer) {
    return <Spinner />;
  }

  if (!player) return false;

  const handleClaimDailyReward = async () => {
    await claimDailyReward();
  };

  return (
    <>
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <img src={batteryIcon} className="w-[22px] h-[41px]" />
          <h3
            className={`font-super-comic text-xl`}
            style={{
              textShadow: "0px 1px 0px #000",
              WebkitTextStrokeWidth: "2px",
              WebkitTextStrokeColor: "#FFF",
            }}
          >
            X{player.resources.energy}
          </h3>
        </div>
        <div className="flex items-center">
          <img src={diceIcon} className="w-[41px] h-[41px]" />
          <h3
            className={`font-super-comic text-xl`}
            style={{
              textShadow: "0px 1px 0px #000",
              WebkitTextStrokeWidth: "2px",
              WebkitTextStrokeColor: "#FFF",
            }}
          >
            X{player.resources.energy}
          </h3>
        </div>
        <div className="flex items-center">
          <img src={focusIcon} className="w-[29px] h-[41px]" />
          <h3
            className={`font-super-comic text-xl`}
            style={{
              textShadow: "0px 1px 0px #000",
              WebkitTextStrokeWidth: "2px",
              WebkitTextStrokeColor: "#FFF",
            }}
          >
            X{player.resources.energy}
          </h3>
        </div>
      </div>
      <div className="flex justify-between flex-col">
        <div className="flex flex-col">
          {Object.entries(player.stats).map(([key, value]) => (
            <StatBox stat={key} value={value.toString()} key={key} />
          ))}
        </div>
        <div className="flex mt-5 ml-5">
          <div className="w-[200px] h-[238.5px]">
            {/* <img
              src={avatarImage}
              width={200}
              height={238.5}
              className="object-cover"
            /> */}
          </div>
          <div className="p-5">
            <div
              className={`w-[73px] h-[73px] bg-shadow relative rounded-full hover:bg-shadow2 ${Events.Hover}`}
              onClick={handleClaimDailyReward}
            >
              <div className="absolute right-[-15%] top-[-20%]">
                <FlameSVG />
              </div>
            </div>
            <p className={`${Fonts.Text.Medium} pl-2`}>Claim</p>
          </div>
        </div>
        <div className="flex flex-col gap-y-4 ml-2">
          <div className="flex items-center gap-1">
            <p className={Fonts.Headings.Title.Bold}>Energy:</p>
            <p className={Fonts.Headings.Title.Book}>
              {player.resources.energy}
            </p>
          </div>
          <div className="flex items-center gap-1">
            <p className={Fonts.Headings.Title.Bold}>Focus:</p>
            <p className={Fonts.Headings.Title.Book}>
              {player.resources.focus}
            </p>
          </div>
          <div className="flex items-center gap-1">
            <p className={Fonts.Headings.Title.Bold}>Rolls:</p>
            <p className={Fonts.Headings.Title.Book}>
              {player.resources.rolls}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default PlayerMobile;
