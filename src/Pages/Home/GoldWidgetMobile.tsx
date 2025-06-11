import SpinnerSmall from "@/Components/SpinnerSmall";
import useGold from "@/Hooks/useGold";
import usePlayer from "@/Hooks/usePlayer";
import coinImage from "./coin.png";

function GoldWidgetMobile() {
  const { gold, isRefetching } = useGold();

  const { player } = usePlayer();

  if (!player) return false;

  return (
    <div
      className="bg-white border-[1px] border-pip-gray-200
		 p-2 flex rounded-3xl items-center gap-2 w-[150px] justify-between h-[49px]"
    >
      <div className="flex flex-col mx-auto">
        <div className="flex items-center gap-[16px] justify-center">
          {isRefetching ? (
            <div className="w-[10px] h-[10px] absolute top-[10px]">
              <SpinnerSmall />
            </div>
          ) : (
            <div className="flex items-center gap-2 justify-center">
              <div className="font-funnel-bold text-xl">{gold}</div>
              <img src={coinImage} alt="coin" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default GoldWidgetMobile;
