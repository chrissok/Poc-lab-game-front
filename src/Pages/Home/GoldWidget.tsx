import SpinnerSmall from "@/Components/SpinnerSmall";
import useGold from "@/Hooks/useGold";
import { Fonts } from "@/TwClassnames/Fonts";
import coinImage from "./coin.png";
import usePlayer from "@/Hooks/usePlayer";
import useWindowWidth from "@/Hooks/useWindowWidth";

function GoldWidget() {
  const { gold, isRefetching } = useGold();
  const { player } = usePlayer();
  const isMobile = useWindowWidth();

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
    <div
      className={`p-2 pl-4 flex rounded-[100px] items-center border-[1px]
      border-pip-gray-200 bg-pip-white ${
        isMobile ? "w-[130px]" : "w-[172px]"
      } justify-center h-[40px] relative`}
    >
      <div className="flex items-center gap-2">
        {isRefetching ? (
          <div className="w-[10px] h-[10px] absolute top-[10px]">
            <SpinnerSmall />
          </div>
        ) : (
          <>
            <div className={Fonts.Text.Paragraph.Bold}>{formatGold(gold)}</div>
            <img src={coinImage} className="object-cover" />
          </>
        )}
      </div>
    </div>
  );
}

export default GoldWidget;
