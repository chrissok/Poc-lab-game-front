import { tw } from "@/Utils/tailwindIntel";
import { Fonts } from "@/TwClassnames/Fonts";
import saltIcon from "@/Pages/Home/salt.png";
import sweetIcon from "@/Pages/Home/sweet.png";
import chillyIcon from "@/Pages/Home/chilly.png";
import lemonIcon from "@/Pages/Home/lemon.png";
import Modal from "./Modal";
import { Suspense } from "react";

type StatType = "saltiness" | "sourness" | "spicy" | "sweetness";

interface StatModalProps {
  isOpen: boolean;
  onClose: () => void;
  stat: StatType;
  value: string;
}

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

const StatModal = ({ isOpen, onClose, stat, value }: StatModalProps) => {
  const info = statInfo[stat];

  return (
    <Suspense
      fallback={
        <div className="w-full h-full flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white"></div>
        </div>
      }
    >
      <Modal
        isOpen={isOpen}
        closeModal={onClose}
        wrapperStyle={`${info.color} p-6 rounded-xl border-2 border-pip-gray-200 max-w-md w-full mx-4`}
      >
        <div className="flex items-center gap-4 mb-4">
          <img src={info.icon} alt={info.title} className="object-contain" />
          <div>
            <h2 className={`${Fonts.pip.super_cartoon.h2} ${info.textColor}`}>
              {info.title}
            </h2>
            <p className={`${Fonts.pip.body.emphasized} text-gray-700`}>
              Current Value: {value}
            </p>
          </div>
        </div>

        <p className={`${Fonts.pip.body.regular} text-gray-800 mt-4`}>
          {info.description}
        </p>
      </Modal>
    </Suspense>
  );
};

export default StatModal;
