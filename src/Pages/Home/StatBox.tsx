import { Fonts } from "@/TwClassnames/Fonts";
import saltIcon from "./salt.png";
import sweetIcon from "./sweet.png";
import chillyIcon from "./chilly.png";
import lemonIcon from "./lemon.png";
import { tw } from "@/Utils/tailwindIntel";
import { useState } from "react";
import StatModal from "@/Components/StatModal";

function StatBox({ stat, value }: { stat: string; value: string }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  type statType = "saltiness" | "sourness" | "spicy" | "sweetness";

  const icons = {
    saltiness: saltIcon,
    sourness: lemonIcon,
    spicy: chillyIcon,
    sweetness: sweetIcon,
  };

  const colors = {
    saltiness: tw`bg-pip-blue-light`,
    sourness: tw`bg-pip-yellow-pastel`,
    spicy: tw`bg-pip-red-tint`,
    sweetness: tw`bg-pip-rose-tint`,
  };

  return (
    <>
      <div
        onClick={() => setIsModalOpen(true)}
        className={`flex flex-col items-center rounded-lg w-[80px] h-[88px] md:w-[104px] md:h-[114px] justify-center 
          border-[2px] border-pip-gray-200 p-1 relative ${
            colors[stat as statType]
          }
          cursor-pointer transform transition-all duration-300 hover:scale-105 hover:brightness-105
          hover:shadow-lg active:scale-95`}
      >
        <img
          src={icons[stat as statType]}
          height={65}
          className="z-[2] w-[45px] h-[45px] md:w-[65px] md:h-[65px] object-contain"
        />
        <p
          className={`${Fonts.pip.super_cartoon.h4} mt-2 z-[2] text-sm md:text-base`}
          style={{
            WebkitTextStrokeWidth: "1px",
            WebkitTextStrokeColor: "#FFF",
          }}
        >
          {value}
        </p>
        <div className="absolute z-[1] top-[-3px] left-[-2px]">
          <svg
            width="104"
            height="115"
            viewBox="0 0 104 115"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="rounded-xl w-[80px] h-[88px] md:w-[104px] md:h-[115px]"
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
          className="rounded-lg w-[80px] h-[88px] md:w-[104px] md:h-[115px]"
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

      <StatModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        stat={stat as statType}
        value={value}
      />
    </>
  );
}

export default StatBox;
