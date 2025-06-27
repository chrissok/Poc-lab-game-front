import { quests } from "@/Constants/Quests";
import { Events } from "@/TwClassnames/Events";
import { Fonts } from "@/TwClassnames/Fonts";
import bg from "./quest-card.png";

function QuestItem({
  onClick,
  questId,
  img,
}: {
  onClick?: VoidFunction;
  questId?: string;
  img?: string;
}) {
  const quest = quests.find((q) => q.quest_id === questId);
  return (
    <div
      className="flex flex-col gap-y-3 w-[270px] h-[293px] border-[4px] border-[#000] 
		rounded-xl items-center justify-around p-5 relative"
    >
      <img
        className="absolute w-full h-full z-0 rounded-lg object-cover"
        src={img || bg}
      />
      <p
        style={{
          textShadow: "0px 1px 0px #000",
          WebkitTextStrokeWidth: "0.5px",
          WebkitTextStrokeColor: "#FFF",
        }}
        className={`${Fonts.pip.super_cartoon.h4} h-fit text-center z-10 bg-white/5 p-1 rounded-lg backdrop-blur-sm border-[2px] border-[#000]`}
      >
        {quest?.name}
      </p>
      <div className="z-10 flex justify-center flex-col gap-y-2 items-center">
        <div
          onClick={onClick}
          className={`bg-pip-yellow-base mt-2 rounded-lg text-center
					hover:bg-[#E6E6E6] ${Events.Hover} border-2 
					transition-all duration-300 ease-in-out
					w-fit px-2 h-[34px] border-pip-yellow-dark border-[2px]s flex items-center justify-center z-10`}
        >
          <p
            className={`${Fonts.Headings.Subtitle.Book} text-pip-yellow-dark py-2 z-10`}
          >
            Explore
          </p>
        </div>
        <div className="z-10">
          {quest?.quest_type === "instant" && (
            <p
              className={`font-super-comic text-white text-center`}
              style={{
                textShadow: "0px 1px 0px #000",
                WebkitTextStrokeWidth: "1px",
                WebkitTextStrokeColor: "#000",
              }}
            >
              Instant earning
            </p>
          )}
          {quest?.quest_type === "timed" && (
            <p
              className={`font-super-comic text-white`}
              style={{
                textShadow: "0px 1px 0px #000",
                WebkitTextStrokeWidth: "1px",
                WebkitTextStrokeColor: "#000",
              }}
            >
              Timed
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default QuestItem;
