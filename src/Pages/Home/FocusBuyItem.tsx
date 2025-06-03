import { Fonts } from "@/TwClassnames/Fonts";
import focusPotion from "./focus-big.png";
import { Events } from "@/TwClassnames/Events";
import smallCoin from "./small_coin.png";
import useWindowWidth from "@/Hooks/useWindowWidth";
import useRefreshFocus from "@/Hooks/useRefreshFocus";
import ErrorModal from "@/Components/ErrorModal";
import SuccessModal from "@/Components/SuccessModal";
import { useState } from "react";
import useGold from "@/Hooks/useGold";
import useFetchPlayer from "@/Hooks/useFetchPlayer";

type FocusTypes = "small" | "medium" | "large";

const amount = { small: "25", medium: "50", large: "100" };
const cost = { small: "30", medium: "50", large: "90" };

function FocusBuyItem({ type }: { type: FocusTypes }) {
  const { refreshFocus } = useRefreshFocus();
  const { gold } = useGold();
  const { player } = useFetchPlayer();

  const isMobile = useWindowWidth();

  const [openSuccessModal, setOpenSuccessModal] = useState(false);
  const [openErrorModal, setOpenErrorModal] = useState(false);
  const [error, setError] = useState("");

  const handleClick = async () => {
    try {
      setError("");
      await refreshFocus(type);
      setOpenSuccessModal(true);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      setOpenErrorModal(true);
      setError(error.message);
    }
  };

  const canBuy =
    player?.resources.focus &&
    player?.resources.focus < 100 &&
    gold > cost[type];

  return (
    <>
      <div
        className={`bg-[#fbf1ff] ${
          isMobile ? "px-1 py-3" : "px-4 py-8 "
        }flex flex-col items-center border-[2px]
			border-pip-gray-200 rounded-xl`}
      >
        {isMobile ? (
          <img src={focusPotion} width={30} height={80} className="mx-auto" />
        ) : (
          <img src={focusPotion} width={62} height={114} />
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
          img={focusPotion}
        />
      </div>
    </>
  );
}

export default FocusBuyItem;
