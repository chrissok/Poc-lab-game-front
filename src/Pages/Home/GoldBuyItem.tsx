import { Fonts } from "@/TwClassnames/Fonts";
import bigCoin from "./shiny-coin.png";
import { Events } from "@/TwClassnames/Events";
import useBuyGold from "@/Hooks/useBuyGold";
import { useState } from "react";
import ErrorModal from "@/Components/ErrorModal";
import SuccessModal from "@/Components/SuccessModal";
import useSuiBalance from "@/Hooks/useSuiBalance";

function GoldBuyItem({
  goldAmount,
  suiAmount,
}: {
  goldAmount: number;
  suiAmount: number;
}) {
  const { buyGold } = useBuyGold();
  const { sui, isRefetching, isLoading, refetch: refetchSui } = useSuiBalance();
  const [openSuccessModal, setOpenSuccessModal] = useState(false);
  const [openErrorModal, setOpenErrorModal] = useState(false);
  const [error, setError] = useState("");

  const handleClick = async () => {
    if (isLoading || isRefetching || !canBuy) return;

    try {
      await buyGold(suiAmount);
      await refetchSui();
      setOpenSuccessModal(true);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      setError(error.message);
      setOpenErrorModal(true);
    }
  };

  const canBuy = sui && sui > suiAmount;
  const isDisabled = isLoading || isRefetching || !canBuy;

  return (
    <>
      <div className="bg-[rgba(255,_248,_77,_1)] px-4 py-8 flex flex-col items-center rounded-xl">
        <img src={bigCoin} width={120} height={120} alt="Gold Coin" />
        <div
          className="font-super-comic text-3xl"
          style={{
            textShadow: "0px 1px 0px #000",
            WebkitTextStrokeWidth: "2px",
            WebkitTextStrokeColor: "#FFF",
          }}
        >
          +{goldAmount}
        </div>

        <button
          disabled={isDisabled}
          className={`mt-2 rounded-lg text-center w-full h-[34px]
          transition-all duration-300 ease-in-out relative
          border-[2px] flex items-center justify-center
          ${
            isDisabled
              ? "bg-gray-400 cursor-not-allowed"
              : `bg-[#0075FF] hover:bg-[#175CD3] ${Events.Hover} border-[#175CD3]`
          }`}
          onClick={handleClick}
        >
          {/* Background shine effects */}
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
                fillOpacity={isDisabled ? "0.2" : "0.4"}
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
                fillOpacity={isDisabled ? "0.3" : "0.6"}
              />
            </g>
          </svg>

          {/* Button content */}
          <div className="flex items-center gap-1">
            {isLoading || isRefetching ? (
              <div className="flex items-center justify-center">
                <svg
                  className="animate-spin h-5 w-5 text-white mr-2"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                <span className={`${Fonts.Headings.Subtitle.Book} text-white`}>
                  Processing...
                </span>
              </div>
            ) : (
              <div
                className={`${Fonts.Headings.Subtitle.Book} text-white py-2`}
              >
                Buy for {suiAmount} SUI
              </div>
            )}
          </div>
        </button>
      </div>
      {openErrorModal && (
        <ErrorModal
          isOpen={openErrorModal}
          closeModal={() => {
            setOpenErrorModal(false);
            setError("");
          }}
          error={error}
        />
      )}
      {openSuccessModal && (
        <SuccessModal
          isOpen={openSuccessModal}
          closeModal={() => setOpenSuccessModal(false)}
          text="Purchase Successful"
        />
      )}
    </>
  );
}

export default GoldBuyItem;
