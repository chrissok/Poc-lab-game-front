import { Events } from "@/TwClassnames/Events";
import { Fonts } from "@/TwClassnames/Fonts";
import { useState } from "react";
import { Stats } from "@/Hooks/useFetchPlayer";
import saltIcon from "../salt.png";
import sweetIcon from "../sweet.png";
import chillyIcon from "../chilly.png";
import lemonIcon from "../lemon.png";
import { tw } from "@/Utils/tailwindIntel";

const statInfo = {
  saltiness: {
    title: "Salty",
    description:
      "Bold, competitive, and a little spicy. Favored in challenges, rivalries, and riskier missions.",
    icon: saltIcon,
    color: tw`bg-pip-blue-light`,
    textColor: "text-blue-800",
  },
  sourness: {
    title: "Sour",
    description:
      "Clever, skeptical, and sharp-tongued. Great for puzzle-solving and sneaky quests.",
    icon: lemonIcon,
    color: tw`bg-pip-yellow-pastel`,
    textColor: "text-yellow-800",
  },
  spicy: {
    title: "Spicy",
    description:
      "Curious, grounded, and quietly powerful. Excels in wisdom-based paths and mysterious towerside lore.",
    icon: chillyIcon,
    color: tw`bg-pip-red-tint`,
    textColor: "text-red-800",
  },
  sweetness: {
    title: "Sweet",
    description:
      "Kind, loyal, and full of heart. Boosts charm-based quests and friendly interactions.",
    icon: sweetIcon,
    color: tw`bg-pip-rose-tint`,
    textColor: "text-pink-800",
  },
};

function LevelUpStatBox({
  stat,
  value,
  setStats,
  allocatedPoints,
  setAllocatedPoints,
  statState,
  pointsToAllocate,
}: {
  stat: "saltiness" | "sweetness" | "sourness" | "spicy";
  value: number;
  pointsToAllocate: number;
  allocatedPoints: number;
  setAllocatedPoints: React.Dispatch<React.SetStateAction<number>>;
  statState: Stats;
  setStats: React.Dispatch<React.SetStateAction<Stats>>;
}) {
  const initialValue = value; // Ensure it's treated as a number
  const [points, setPoints] = useState(initialValue);
  const info = statInfo[stat];

  const handleAddPoint = () => {
    if (allocatedPoints < pointsToAllocate) {
      const newPoints = points + 1;
      setPoints(newPoints);
      setStats((current) => ({ ...current, [stat]: String(newPoints) }));
      setAllocatedPoints((prev) => prev + 1);
    }
  };

  const handleSubtractPoint = () => {
    if (allocatedPoints > 0 && Number(statState[stat]) > initialValue) {
      const newPoints = points - 1;
      setPoints(newPoints);
      setStats((current) => ({ ...current, [stat]: String(newPoints) }));
      setAllocatedPoints((prev) => prev - 1);
    }
  };

  return (
    <div className="flex items-center gap-x-4 w-full max-w-[600px]">
      {/* Stat controls */}
      <div className="flex items-center gap-x-2 flex-shrink-0">
        <div
          className={`rounded-full bg-[#FFF2F3]
					 text-[#DF0F1B] p-2 w-[45px] h-[45px] flex justify-center
					 text-2xl ${
             allocatedPoints === 0 || Number(statState[stat]) <= initialValue
               ? "opacity-50 cursor-not-allowed text-[#F3A5A9]"
               : `${Events.Hover} hover:bg-[#FFE0E2]`
           }
           }`}
          onClick={handleSubtractPoint}
        >
          -
        </div>

        {/* Stat box without modal functionality */}
        <div
          className={`flex flex-col items-center rounded-lg w-[104px] h-[114px] justify-center 
            border-[2px] border-pip-gray-200 p-1 relative ${info.color}`}
        >
          <img src={info.icon} height={100} className="z-[2] " />
          <p
            className={`${Fonts.pip.super_cartoon.h4} mt-2 z-[2]`}
            style={{
              WebkitTextStrokeWidth: "1px",
              WebkitTextStrokeColor: "#FFF",
            }}
          >
            {points}
          </p>
          <div className="absolute z-[1] top-[-3px] left-[-2px]">
            <svg
              width="104"
              height="115"
              viewBox="0 0 104 115"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="rounded-xl"
            >
              <g style={{ mixBlendMode: "hard-light" }}>
                <rect
                  x="139.191"
                  y="-30.3076"
                  width="13"
                  height="248"
                  transform="rotate(45 139.191 -30.3076)"
                  fill="white"
                  fillOpacity="0.9"
                />
              </g>
            </svg>
          </div>

          <svg
            width="104"
            height="115"
            viewBox="0 0 104 115"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="rounded-lg"
          >
            <g style={{ mixBlendMode: "hard-light" }}>
              <rect
                x="130"
                y="-39.5"
                width="13"
                height="248"
                transform="rotate(45 130 -39.5)"
                fill="white"
                fillOpacity="0.4"
              />
            </g>
          </svg>
        </div>

        <div
          className={`rounded-full bg-[#ECFFEE] p-2 w-[45px] h-[45px]
					 flex justify-center text-2xl
					text-[#00AD11] items-center ${
            allocatedPoints === pointsToAllocate
              ? "opacity-50 cursor-not-allowed text-[#75A87B]"
              : `${Events.Hover} hover:bg-[#D1F5D7]`
          }`}
          onClick={handleAddPoint}
        >
          +
        </div>
      </div>

      {/* Stat description */}
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-2">
          <img
            src={info.icon}
            alt={info.title}
            className="h-6 w-6 object-contain"
          />
          <h3 className={`font-funnel-medium ${info.textColor}`}>
            {info.title}
          </h3>
        </div>
        <p
          className={`${Fonts.pip.body.regular} text-gray-700 text-sm leading-relaxed`}
        >
          {info.description}
        </p>
      </div>
    </div>
  );
}

export default LevelUpStatBox;
