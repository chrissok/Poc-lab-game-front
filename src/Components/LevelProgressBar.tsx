import usePlayer from "@/Hooks/usePlayer";
import useXp, { xpToLevelUp } from "@/Hooks/useXp";
import { Fonts } from "@/TwClassnames/Fonts";
import { useEffect, useState } from "react";
import lightningIcon from "../Pages/Home/QuestSlots/lightning.png";
import useWindowWidth from "@/Hooks/useWindowWidth";

function LevelProgressBar() {
  const [progressPercentage, setProgressPercentage] = useState(0);
  const { player } = usePlayer();
  const { percentage } = useXp(player.level, player.xp);
  const isMobile = useWindowWidth();
  useEffect(() => {
    setProgressPercentage(percentage);
  }, [percentage]);

  return (
    <div className="flex items-center mx-4">
      {/* Level progress bar */}
      <div className="p-2 border-[2px] border-pip-gray-200 rounded-[100px] flex items-center bg-pip-white">
        <img src={lightningIcon} />
        <div
          className={`h-[23px]  ${
            isMobile ? "w-[310px]" : "w-[410px]"
          } bg-pip-yellow-tint rounded-[100px]`}
        >
          {/* Filled portion based on progressPercentage */}{" "}
          <div
            className={`${Fonts.pip.body.emphasized} absolute flex items-center justify-center left-[42%]`}
          >
            {player.xp}/{xpToLevelUp(player.level, 1)} XP
          </div>
          <div
            className="h-[23px] bg-pip-yellow-base rounded-[100px] transition-all duration-500 ease-in-out delay-400"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}

export default LevelProgressBar;
