import SpinnerSmall from "@/Components/SpinnerSmall";
import useGold from "@/Hooks/useGold";
import coinImage from "./coin.png";
import usePlayer from "@/Hooks/usePlayer";
import { useState } from "react";
import Modal from "@/Components/Modal";
import { tw } from "@/Utils/tailwindIntel";
import GoldBuyItem from "./GoldBuyItem";
// import useWindowWidth from "@/Hooks/useWindowWidth";

function GoldWidget() {
  const { gold, isRefetching } = useGold();
  const [openGoldModal, setOpenGoldModal] = useState(false);
  const { player } = usePlayer();
  // const isMobile = useWindowWidth();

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
        className="w-[160px] h-20 rounded-lg p-5 cursor-pointer mb-4 flex flex-col justify-center group items-start
             bg-gradient-to-b from-[#FFE326] to-[#FFFFFF] border-[2px] border-pip-gray-200
             hover:scale-[1.03] hover:brightness-110 transition-all duration-600 
             animate-bounce-slow"
        onClick={() => setOpenGoldModal(true)}
      >
        <p
          className="font-super-comic text-xl text-white group-hover:scale-[1.10] text-nowrap transition-all duration-600"
          style={{
            textShadow: "0px 1px 0px #000",
            WebkitTextStrokeWidth: "1px",
            WebkitTextStrokeColor: "#000",
          }}
        >
          Buy Gold
        </p>
        <div className="flex items-center gap-2">
          {isRefetching ? (
            <div className="w-[10px] h-[10px] absolute top-[10px]">
              <SpinnerSmall />
            </div>
          ) : (
            <>
              <div className="font-funnel-medium text-nowrap">
                {" "}
                Balance: {formatGold(gold)}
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
