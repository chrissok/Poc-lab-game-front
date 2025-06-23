import Spinner from "@/Components/Spinner";
import usePlayer from "@/Hooks/usePlayer";
import StatBox from "./StatBox";
import batteryIcon from "./battery-icon.png";
import diceIcon from "./dice_small.png";
import background from "./background_mobile2.png";
import focusIcon from "./focus-icon.png";
import ClaimDailyRewardContainer from "./ClaimDailyRewardContainer";
import avatar from "./bear.png";
import QuestSlotsMobile from "./QuestSlots/QuestSlotsMobile";
import Modal from "@/Components/Modal";
import { tw } from "@/Utils/tailwindIntel";
import EnergyBuyItem from "./EnergyBuyItem";
import { useState } from "react";
import useGold from "@/Hooks/useGold";
import smallCoin from "./small_coin.png";
import FocusBuyItem from "./FocusBuyItem";
// import GoldWidgetMobile from "./GoldWidgetMobile";
import GoldBuyContainer from "./GoldBuyContainer";
import MaterialsCardMobile from "./MaterialsCardMobile";

function PlayerMobile() {
  const { player, isLoading: isLoadingPlayer } = usePlayer();
  const [openEnergyModal, setOpenEnergyModal] = useState(false);
  const [openFocusModal, setOpenFocusModal] = useState(false);

  const { gold } = useGold();

  if (isLoadingPlayer) {
    return <Spinner />;
  }

  if (!player) return false;

  return (
    <>
      <div className="relative flex flex-col h-[560px]">
        <img
          src={background}
          alt="Background"
          className="absolute top-0 left-0 object-cover h-full -z-10"
        />
        <img
          width={188}
          height={260}
          src={avatar}
          className="absolute bottom-0 left-1/3 z-0"
        />
        <div className="flex items-center justify-between relative p-2 z-20">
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
            <div
              onClick={() => setOpenEnergyModal(true)}
              className="bg-white rounded-full
						 h-5 w-5 flex items-center justify-center font-super-comic ml-1"
            >
              +
            </div>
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
              X{player.resources.rolls}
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
              X{player.resources.focus}
            </h3>
            <div
              onClick={() => setOpenFocusModal(true)}
              className="bg-white rounded-full
						 h-5 w-5 flex items-center justify-center font-super-comic ml-1"
            >
              +
            </div>
          </div>
        </div>
        <div className="flex flex-1 justify-between p-2 z-20">
          <div className="flex justify-between flex-col">
            <div className="flex flex-col gap-y-3">
              {Object.entries(player.stats).map(([key, value]) => (
                <StatBox stat={key} value={value?.toString() || ""} key={key} />
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2 scale-75 origin-top-right">
            {/* <GoldWidgetMobile /> */}
            <GoldBuyContainer />
            <ClaimDailyRewardContainer />
          </div>
        </div>

        <div className="absolute bottom-[1%] left-[1%] z-30">
          <MaterialsCardMobile />
        </div>
      </div>

      <div className="bg-[linear-gradient(172deg,_#B3D4FB_6.32%,_#F5FAFF_94.18%)] p-2">
        <QuestSlotsMobile />
      </div>
      <Modal
        isOpen={openEnergyModal}
        closeModal={() => setOpenEnergyModal(false)}
        wrapperStyle={tw`bg-white rounded-3xl w-[688px] h-fit`}
      >
        <p className="font-super-comic text-xl text-center py-4 border-b-[1px]">
          Buy Energy
        </p>
        <div className="bg-[rgba(239,_248,_255,_1)] py-2">
          <div className="flex flex-col w-fit mx-auto">
            <div className="font-funnel-medium text-pip-dark-400 text-sm">
              Your balance
            </div>
            <div className="flex items-center gap-1">
              <div className="font-super-comic text-3xl">{gold}</div>
              <img src={smallCoin} width={24} height={24} />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 m-4 gap-4">
          <EnergyBuyItem type="small" />
          <EnergyBuyItem type="medium" />
          <EnergyBuyItem type="large" />
        </div>
      </Modal>

      <Modal
        isOpen={openFocusModal}
        closeModal={() => setOpenFocusModal(false)}
        wrapperStyle={tw`bg-white rounded-3xl w-[688px] h-fit`}
      >
        <p className="font-super-comic text-xl text-center py-4 border-b-[1px]">
          Buy Focus
        </p>
        <div className="bg-[rgba(239,_248,_255,_1)] py-2">
          <div className="flex flex-col w-fit mx-auto">
            <div className="font-funnel-medium text-pip-dark-400 text-sm">
              Your balance
            </div>
            <div className="flex items-center gap-1">
              <div className="font-super-comic text-3xl">{gold}</div>
              <img src={smallCoin} width={24} height={24} />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 m-4 gap-4">
          <FocusBuyItem type="small" />
          <FocusBuyItem type="medium" />
          <FocusBuyItem type="large" />
        </div>
      </Modal>
    </>
  );
}

export default PlayerMobile;
