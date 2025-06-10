import SpinnerSmall from "@/Components/SpinnerSmall";
import useGold from "@/Hooks/useGold";
import coinImage from "./coin.png";
import usePlayer from "@/Hooks/usePlayer";
import { useState } from "react";
import Modal from "@/Components/Modal";
import { tw } from "@/Utils/tailwindIntel";
import GoldBuyItem from "./GoldBuyItem";
import useWindowWidth from "@/Hooks/useWindowWidth";
import useSuiBalance from "@/Hooks/useSuiBalance";

function GoldWidget() {
  const { gold, isRefetching } = useGold();
  const [openGoldModal, setOpenGoldModal] = useState(false);
  const { player } = usePlayer();
  const isMobile = useWindowWidth();

  const { sui } = useSuiBalance();

  const formatGold = (goldAmount: number) => {
    if (goldAmount >= 1e6) {
      return `${Math.floor(goldAmount / 1e6)}M`;
    } else if (goldAmount >= 1e5) {
      return `${Math.floor(goldAmount / 1e3)}k`;
    } else {
      return goldAmount;
    }
  };

  if (!player) return null;

  return (
    <>
      <div
        className={`p-2 py-6 pl-6 mb-2 flex rounded-[50px] items-center border-[2px] border-b-[white]
			border-slate-700	 bg-pip-white ${
        isMobile ? "w-[130px]" : "w-[172px]"
      } justify-center h-[40px] relative`}
      >
        <div className="group" onClick={() => setOpenGoldModal(true)}>
          <span
            className="font-super-comic text-2xl absolute bottom-[-14px] right-[-3px]
						 group-hover:text-pip-dark-400 group-hover:cursor-pointer group-hover:scale-105 transition-all duration-300"
            style={{
              textShadow: "0px 1px 0px #000",
              WebkitTextStrokeWidth: "1px",
              WebkitTextStrokeColor: "#FFF",
            }}
          >
            +
          </span>
          <div
            className="absolute bottom-[-16px] left-[5px] font-super-comic group-hover:text-pip-dark-400
						text-2xl text-nowrap group-hover:cursor-pointer group-hover:scale-105 transition-all duration-300"
            style={{
              textShadow: "0px 1px 0px #000",
              WebkitTextStrokeWidth: "1px",
              WebkitTextStrokeColor: "#FFF",
            }}
          >
            Buy Gold
          </div>
        </div>
        <div className="flex items-center gap-2">
          {isRefetching ? (
            <div className="w-[10px] h-[10px] absolute top-[10px]">
              <SpinnerSmall />
            </div>
          ) : (
            <>
              <div className="font-funnel-bold text-2xl">
                {formatGold(gold)}
              </div>
              <img src={coinImage} className="object-cover" />
            </>
          )}
        </div>
      </div>
      <Modal
        isOpen={openGoldModal}
        closeModal={() => setOpenGoldModal(false)}
        wrapperStyle={tw`bg-white rounded-3xl w-[688px] h-fit`}
      >
        <p className="font-super-comic text-xl text-center py-4 border-b-[1px]">
          Buy Gold
        </p>
        <div className="bg-[rgba(239,_248,_255,_1)] py-2">
          <div className="flex flex-col w-fit mx-auto">
            <div className="font-funnel-medium text-pip-dark-400 text-sm">
              Your balance
            </div>
            <div className="flex items-center gap-1">
              <div className="font-super-comic text-3xl">{gold}</div>
              <img src={coinImage} width={24} height={24} />
            </div>
          </div>
        </div>
        {typeof sui === "number" && sui < 1_000_000_000 ? (
          <div className="font-funnel-bold text-red-500 py-5 text-center">
            Insufficient balance to cover payment and gas.{" "}
            <a
              href="https://my.slush.app/BuySellBottomSheet"
              className="text-blue-600"
              target="_blank"
            >
              How to buy sui
            </a>
          </div>
        ) : null}
        <div className="grid grid-cols-3 m-4 gap-4 xs	:grid-cols-2">
          <GoldBuyItem goldAmount={100} suiAmount={1} />
          <GoldBuyItem goldAmount={200} suiAmount={2} />
          <GoldBuyItem goldAmount={300} suiAmount={5} />
          <GoldBuyItem goldAmount={3000} suiAmount={10} />
        </div>
      </Modal>
    </>
  );
}

export default GoldWidget;
