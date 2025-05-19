import { Fonts } from "@/TwClassnames/Fonts";
import bigBattery from "./big-battery.png";
import { Events } from "@/TwClassnames/Events";
import smallCoin from "./small_coin.png";
import useRefreshEnergy from "@/Hooks/useRefreshEnergy";
import useWindowWidth from "@/Hooks/useWindowWidth";

type EnergyTypes = "small" | "medium" | "large";

const amount = { small: "25", medium: "50", large: "100" };
const cost = { small: "30", medium: "50", large: "90" };

function EnergyBuyItem({ type }: { type: EnergyTypes }) {
  const { refreshEnergy } = useRefreshEnergy();

  const isMobile = useWindowWidth();

  const handleClick = async () => {
    await refreshEnergy(type);
  };

  return (
    <div
      className={`bg-[rgba(248,_255,_241,_1)] ${
        isMobile ? "px-1 py-3" : "px-4 py-8 "
      }flex flex-col items-center border-[2px]
		 border-pip-gray-200 rounded-xl`}
    >
      {isMobile ? (
        <img src={bigBattery} width={30} height={80} className="mx-auto" />
      ) : (
        <img src={bigBattery} width={62} height={114} />
      )}
      <div
        className="font-super-comic text-3xl"
        style={{
          textShadow: "0px 1px 0px #000",
          WebkitTextStrokeWidth: "2px",
          WebkitTextStrokeColor: "#FFF",
        }}
      >
        +{amount[type]}
      </div>

      <div
        className={`bg-pip-yellow-base mt-2 rounded-lg text-center
								hover:bg-[#E6E6E6] ${Events.Hover}
							transition-all duration-300 ease-in-out relative
						w-full h-[34px] border-pip-yellow-dark border-[2px]s flex items-center justify-center`}
        onClick={handleClick}
      >
        <svg
          width="101"
          height="34"
          viewBox="0 0 101 34"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute left-[0.7%]"
        >
          <g style={{ mixBlendMode: "hard-light" }}>
            <rect
              x="89.7417"
              y="-69.8828"
              width="13"
              height="248"
              transform="rotate(30 89.7417 -69.8828)"
              fill="white"
              fillOpacity="0.4"
            />
          </g>
        </svg>

        <svg
          width="113"
          height="34"
          viewBox="0 0 113 34"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute left-[1%]"
        >
          <g style={{ mixBlendMode: "hard-light" }}>
            <rect
              x="101"
              y="-63.3828"
              width="13"
              height="248"
              transform="rotate(30 101 -63.3828)"
              fill="white"
              fillOpacity="0.6"
            />
          </g>
        </svg>

        {isMobile ? (
          <div className="flex items-center gap-1">
            <div
              className={`${Fonts.Headings.Subtitle.Book} text-pip-yellow-dark py-2`}
            >
              Buy for {cost[type]}
            </div>
            <img src={smallCoin} width={18} height={18} />
          </div>
        ) : (
          <div className="flex items-center gap-1">
            <div
              className={`${Fonts.Headings.Subtitle.Book} text-pip-yellow-dark py-2`}
            >
              Buy for {cost[type]}
            </div>
            <img src={smallCoin} width={18} height={18} />
          </div>
        )}
      </div>
    </div>
  );
}

export default EnergyBuyItem;
