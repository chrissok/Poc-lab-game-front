import useGold from "@/Hooks/useGold";
import energyIcon from "../energy-icon.png";
import smallCoin from "../small_coin.png";
import EnergyBuyItem from "../EnergyBuyItem";

function NotEnoughEnergyModal() {
  const { gold } = useGold();

  return (
    <>
      <p className="font-super-comic text-xl text-center py-4 border-b-[1px]">
        Buy Energy
      </p>

      {/* Energy Message Section */}
      <div className="flex flex-col items-center py-6 px-4">
        <img src={energyIcon} alt="Energy Icon" className="w-10 h-16 mb-4" />
        <p className="font-super-comic text-2xl text-center text-red-500 mb-2">
          Oops! Not Enough Energy
        </p>
        <p className="font-funnel-medium text-center text-pip-dark-400">
          Buy more energy to keep questing and continue your adventure!
        </p>
      </div>

      {/* Gold Balance Section */}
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

      {/* Energy Buy Items Section */}
      <div className="grid grid-cols-3 m-4 gap-4">
        <EnergyBuyItem type="small" />
        <EnergyBuyItem type="medium" />
        <EnergyBuyItem type="large" />
      </div>
    </>
  );
}

export default NotEnoughEnergyModal;
