import { quests } from "@/Constants/Quests";
import { Events } from "@/TwClassnames/Events";
import { Fonts } from "@/TwClassnames/Fonts";
import bg from "./quest-card.png";

function QuestItemMobile({
  onClick,
  questId,
}: {
  onClick?: VoidFunction;
  questId?: string;
}) {
  const quest = quests.find((q) => q.quest_id === questId);
  return (
    <div
      className="flex flex-col gap-y-3 w-[123px] h-[153px] border-[2px] border-[#EFEFEF] 
		rounded-xl items-center justify-center p-2 relative"
    >
      <img src={bg} className="absolute z-0  w-[123px] h-[153px]" />
      <p
        className={`${Fonts.pip.super_cartoon.h4} text-sm text-center overflow-y-auto z-10`}
      >
        {quest?.name}
      </p>
      <div
        onClick={onClick}
        className={`bg-pip-yellow-base rounded-lg text-center z-10
              hover:bg-[#E6E6E6] ${Events.Hover}
					  transition-all duration-300 ease-in-out
					w-full h-[34px] border-pip-yellow-dark border-[2px]s flex items-center justify-center`}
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

        <p
          className={`${Fonts.Headings.Subtitle.Book} text-pip-yellow-dark py-2 z-10`}
        >
          Explore
        </p>
      </div>
      <div className="z-10">
        {quest?.quest_type === "instant" && (
          <p className={`${Fonts.pip.caption.medium}`}>Instant earning</p>
        )}
        {quest?.quest_type === "timed" && (
          <p className={`${Fonts.pip.caption.medium}`}>Timed</p>
        )}
      </div>
    </div>
  );
}

export default QuestItemMobile;
