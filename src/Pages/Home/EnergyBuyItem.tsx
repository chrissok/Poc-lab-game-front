import { Fonts } from "@/TwClassnames/Fonts";
import bigBattery from "./big-battery.png";
import { Events } from "@/TwClassnames/Events";
import smallCoin from "./small_coin.png";
import useRefreshEnergy from "@/Hooks/useRefreshEnergy";
import useWindowWidth from "@/Hooks/useWindowWidth";
import useFetchPlayer from "@/Hooks/useFetchPlayer";
import useGold from "@/Hooks/useGold";
import { useState } from "react";
import ErrorModal from "@/Components/ErrorModal";
import SuccessModal from "@/Components/SuccessModal";

type EnergyTypes = "small" | "medium" | "large";

const amount = { small: "25", medium: "50", large: "100" };
const cost = { small: "30", medium: "50", large: "90" };

function EnergyBuyItem({ type }: { type: EnergyTypes }) {
  const { refreshEnergy } = useRefreshEnergy();
  const { gold } = useGold();
  const { player } = useFetchPlayer();

  const [openSuccessModal, setOpenSuccessModal] = useState(false);
  const [openErrorModal, setOpenErrorModal] = useState(false);
  const [error, setError] = useState("");

  const isMobile = useWindowWidth();

  const handleClick = async () => {
    try {
      setError("");
      await refreshEnergy(type);
      setOpenSuccessModal(true);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      setOpenErrorModal(true);
      setError(error.message);
    }
  };

  const canBuy =
    player?.resources.energy !== undefined &&
    player?.resources.energy < 100 &&
    gold > cost[type];

  return (
    <>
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
          className={`mt-2 rounded-lg text-center transition-all duration-300 ease-in-out relative w-full h-[34px] border-[2px] flex items-center justify-center
          ${
            canBuy
              ? `bg-pip-yellow-base hover:bg-[#E6E6E6] ${Events.Hover} border-pip-yellow-dark`
              : "bg-gray-300 border-gray-400 cursor-not-allowed opacity-75"
          }`}
          onClick={canBuy ? handleClick : undefined}
        >
          {/* Shine effects only when enabled */}
          {canBuy && (
            <>
              <svg
                width="101"
                height="34"
                // ... existing props ...
                className="absolute left-[0.7%]"
              >
                {/* ... existing content ... */}
              </svg>
              <svg
                width="113"
                height="34"
                // ... existing props ...
                className="absolute left-[1%]"
              >
                {/* ... existing content ... */}
              </svg>
            </>
          )}
          {isMobile ? (
            <div className="flex items-center gap-1">
              <div
                className={`${Fonts.Headings.Subtitle.Book} ${
                  canBuy ? "text-pip-yellow-dark" : "text-gray-500"
                } py-2`}
              >
                Buy for {cost[type]}
              </div>
              <img
                src={smallCoin}
                width={18}
                height={18}
                className={canBuy ? "" : "opacity-60"}
              />
            </div>
          ) : (
            <div className="flex items-center gap-1">
              <div
                className={`${Fonts.Headings.Subtitle.Book} ${
                  canBuy ? "text-pip-yellow-dark" : "text-gray-500"
                } py-2`}
              >
                Buy for {cost[type]}
              </div>
              <img
                src={smallCoin}
                width={18}
                height={18}
                className={canBuy ? "" : "opacity-60"}
              />
            </div>
          )}
        </div>
      </div>
      <div className="absolute">
        <ErrorModal
          closeModal={() => setOpenErrorModal(false)}
          error={error}
          isOpen={openErrorModal}
        />
      </div>
      <div className="absolute">
        <SuccessModal
          closeModal={() => setOpenSuccessModal(false)}
          text="Purchase Complete!"
          isOpen={openSuccessModal}
          img={bigBattery}
          imgWidth={130}
        />
      </div>
    </>
  );
}

export default EnergyBuyItem;
