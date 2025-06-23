import { useState } from "react";
import Modal from "@/Components/Modal";
import { tw } from "@/Utils/tailwindIntel";
import GoldBuyItem from "./GoldBuyItem";
import useGold from "@/Hooks/useGold";
import useSuiBalance from "@/Hooks/useSuiBalance";
import coinImage from "./big-coin.png";
import { Events } from "@/TwClassnames/Events";
import suiImage from "./sui-sui-logo.svg";

function GoldBuyContainer() {
  const [openGoldModal, setOpenGoldModal] = useState(false);
  const { gold } = useGold();
  const { sui } = useSuiBalance();

  return (
    <>
      <div
        className={`p-2 sm:p-4 bg-gradient-to-b from-[#FFE326] to-[#FFFFFF] flex-col 
          items-center w-[120px] h-[160px] sm:w-[152px] sm:h-[200px] border-[2px] border-pip-gray-200
          group ${Events.Hover}
          rounded-2xl relative
          animate-glow`}
        style={{
          boxShadow: "0 0 15px rgba(255, 255, 0, 0.7)",
          animation: "glow 2s ease-in-out infinite",
        }}
        onClick={() => setOpenGoldModal(true)}
      >
        <style>
          {`
            @keyframes glow {
              0% {
                box-shadow: 0 0 15px rgba(255, 255, 0, 0.7);
              }
              50% {
                box-shadow: 0 0 25px rgba(255, 255, 0, 0.9);
              }
              100% {
                box-shadow: 0 0 15px rgba(255, 255, 0, 0.7);
              }
            }
          `}
        </style>
        <div className="absolute top-0 left-0">
          <svg
            width="70"
            height="119"
            viewBox="0 0 70 119"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="rounded-tl-lg"
          >
            <g style={{ mixBlendMode: "hard-light" }}>
              <rect
                x="60.5547"
                y="-65.8076"
                width="13"
                height="248"
                transform="rotate(45 60.5547 -65.8076)"
                fill="white"
                fillOpacity="0.9"
              />
            </g>
          </svg>
        </div>
        <div className="flex justify-center mt-5">
          <img
            src={coinImage}
            className="animate-float"
            style={{
              animation: "float 3s ease-in-out infinite",
            }}
          />
        </div>
        <style>
          {`
            @keyframes float {
              0% {
                transform: translateY(0px);
              }
              50% {
                transform: translateY(-5px);
              }
              100% {
                transform: translateY(0px);
              }
            }
          `}
        </style>
        <div
          className={`bg-pip-yellow-base group-hover:bg-[#E6E6E6] border-pip-yellow-dark
            rounded-lg mt-3 sm:mt-6 text-center transition-all duration-300 ease-in-out
            h-fit border-[2px] relative flex items-center justify-center`}
        >
          <p className={`text-[14px] font-bold text-pip-yellow-dark`}>
            Buy Gold
          </p>
          <div className="absolute top-0 left-0">
            <svg
              width="52"
              height="30"
              viewBox="0 0 52 30"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g style={{ mixBlendMode: "hard-light" }}>
                <rect
                  x="40"
                  y="-65.3828"
                  width="13"
                  height="248"
                  transform="rotate(30 40 -65.3828)"
                  fill="white"
                  fillOpacity="0.6"
                />
              </g>
            </svg>
          </div>
        </div>
      </div>

      <Modal
        isOpen={openGoldModal}
        closeModal={() => setOpenGoldModal(false)}
        wrapperStyle={tw`bg-white rounded-3xl w-[688px] h-fit [@media(min-resolution:1.25dppx)]:scale-[85%]`}
      >
        <p className="font-super-comic text-xl text-center py-4 border-b-[1px]">
          Buy Gold
        </p>
        <div className="bg-[rgba(239,_248,_255,_1)] py-2">
          <div className="flex justify-center gap-8">
            <div className="flex flex-col w-fit">
              <div className="font-funnel-medium text-pip-dark-400 text-sm">
                Gold Balance
              </div>
              <div className="flex items-center gap-1">
                <div className="font-super-comic text-3xl">{gold}</div>
                <img src={coinImage} width={24} height={24} />
              </div>
            </div>
            <div className="flex flex-col w-fit">
              <div className="font-funnel-medium text-pip-dark-400 text-sm">
                SUI Balance
              </div>
              <div className="flex items-center gap-1">
                <div className="font-super-comic text-3xl">
                  {sui ? sui.toFixed(2) : "0"}
                </div>
                <img src={suiImage} width={24} height={24} />
              </div>
            </div>
          </div>
        </div>
        {typeof sui === "number" && sui < 1_000_000_000 ? (
          <div className="font-funnel-bold text-red-500 py-5 text-center">
            Insufficient balance to cover payment and gas.{" "}
            <a
              href="https://www.binance.com/en/how-to-buy/sui"
              className="text-blue-600"
              target="_blank"
            >
              How to buy sui
            </a>
          </div>
        ) : null}
        <div className="grid grid-cols-3 m-4 gap-4 xs:grid-cols-2">
          <GoldBuyItem goldAmount={100} suiAmount={1} />
          <GoldBuyItem goldAmount={200} suiAmount={2} />
          <GoldBuyItem goldAmount={300} suiAmount={5} />
          <GoldBuyItem goldAmount={3000} suiAmount={10} />
        </div>
      </Modal>
    </>
  );
}

export default GoldBuyContainer;
