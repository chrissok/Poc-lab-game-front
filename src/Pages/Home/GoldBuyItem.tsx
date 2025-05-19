import { Fonts } from "@/TwClassnames/Fonts";
import bigCoin from "./shiny-coin.png";
import { Events } from "@/TwClassnames/Events";
import useBuyGold from "@/Hooks/useBuyGold";

function GoldBuyItem({ amount }: { amount: number }) {
  const { buyGold } = useBuyGold();

  const handleClick = async () => {
    await buyGold(amount / 100);
  };

  return (
    <div className="bg-[rgba(255,_248,_77,_1)] px-4 py-8 flex flex-col items-center rounded-xl">
      <img src={bigCoin} width={120} height={120} />
      <div
        className="font-super-comic text-3xl"
        style={{
          textShadow: "0px 1px 0px #000",
          WebkitTextStrokeWidth: "2px",
          WebkitTextStrokeColor: "#FFF",
        }}
      >
        +{amount}
      </div>

      <div
        className={`bg-[#0075FF] mt-2 rounded-lg text-center
								hover:bg-[#175CD3] ${Events.Hover}
							transition-all duration-300 ease-in-out relative
						w-full h-[34px] border-[#175CD3] border-[2px]s flex items-center justify-center`}
        onClick={handleClick}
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

        <div className="flex items-center gap-1">
          <div className={`${Fonts.Headings.Subtitle.Book} text-white py-2`}>
            Buy for {amount / 100} SUI
          </div>
        </div>
      </div>
    </div>
  );
}

export default GoldBuyItem;
