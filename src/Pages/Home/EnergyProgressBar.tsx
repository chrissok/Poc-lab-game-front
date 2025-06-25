import usePlayer from "@/Hooks/usePlayer";
import { Fonts } from "@/TwClassnames/Fonts";
import energyIcon from "./energy-icon.png";
import smallCoin from "./small_coin.png";
import { useState } from "react";
import Modal from "@/Components/Modal";
import { tw } from "@/Utils/tailwindIntel";
import useGold from "@/Hooks/useGold";
import EnergyBuyItem from "./EnergyBuyItem";

const MAX_ENERGY = 100; // Replace with dynamic max if needed

function EnergyProgressBar() {
  const { player } = usePlayer();

  const energy = player.resources.energy;
  const safeEnergy = isNaN(energy) ? 0 : energy;

  const energyPercentage = Math.min((safeEnergy / MAX_ENERGY) * 100, 100);
  const [openEnergyModal, setOpenEnergyModal] = useState(false);

  const { gold } = useGold();

  return (
    <>
      <div className="flex items-center gap-1">
        <div className="w-[200px] h-[20px] border-[2px] border-pip-white relative rounded-[100px]">
          {/* Current Focus */}
          <div
            className="absolute left-0 top-0 h-full bg-[#3FE007] transition-all duration-300 ease-in-out rounded-[100px]"
            style={{ width: `${energyPercentage}%` }}
          />
          {/* Empty background */}
          <div className="w-full h-full bg-[#DFFFD4] rounded-[100px]" />
          <div className="absolute top-0 left-[35px]">
            <svg
              width="71"
              height="18"
              viewBox="0 0 71 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g opacity="0.6">
                <rect
                  width="18"
                  height="100"
                  transform="translate(57.4062 -43.1719) rotate(45)"
                  fill="white"
                />
              </g>
            </svg>
          </div>
          <div className="absolute top-0 left-[10px]">
            <svg
              width="71"
              height="18"
              viewBox="0 0 71 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g opacity="0.4">
                <rect
                  width="18"
                  height="100"
                  transform="translate(57.4062 -43.1719) rotate(45)"
                  fill="white"
                />
              </g>
            </svg>
            <div className="flex items-center absolute top-[-1.5px] [@media(min-resolution:1.25dppx)]:top-0 w-[120px] left-[70%]">
              <div className={`${Fonts.pip.caption.medium} text-[#470062]`}>
                {energyPercentage.toFixed(0)} /
              </div>
              <div className={`${Fonts.pip.caption.medium} text-[#470062]`}>
                100
              </div>
              <div
                className={`ml-1 ${Fonts.pip.caption.medium} text-[#000000]`}
              >
                ENERGY
              </div>
            </div>
            <img
              src={energyIcon}
              className="absolute top-[-10px] left-[-25px]"
            />
          </div>
        </div>
        <div
          className="rounded-full border-[2px] font-funnel-bold border-pip-gray-200 relative
				bg-white h-[24px] w-[24px] flex items-center justify-center
				  hover:bg-pip-gray-200 hover:cursor-pointer hover:brightness-110 
					duration-300 transition-all ease-in-out"
          onClick={() => setOpenEnergyModal(true)}
        >
          <div className="">+</div>
        </div>
      </div>

      <Modal
        isOpen={openEnergyModal}
        closeModal={() => setOpenEnergyModal(false)}
        wrapperStyle={tw`bg-white rounded-3xl w-[688px] h-fit`}
      >
        <p className="font-super-comic text-xl text-center py-4 border-b-[1px]">
          Buy Energy
        </p>
        <div className="p-4">
          <p className="text-sm text-center font-funnel-medium">
            Spend Energy for immediate rewards! Quick completion with higher
            risk - you might get lucky and get a big reward or you might fumble
            and end up with scraps!
          </p>
        </div>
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
    </>
  );
}

export default EnergyProgressBar;
