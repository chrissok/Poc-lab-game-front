import Modal from "@/Components/Modal";
import { Events } from "@/TwClassnames/Events";
import { Fonts } from "@/TwClassnames/Fonts";
import { tw } from "@/Utils/tailwindIntel";
import { useState } from "react";
import QuestMenu from "../QuestMenu/QuestMenu";
import useWindowWidth from "@/Hooks/useWindowWidth";
import QuestMenuMobile from "../QuestMenu/QuestMenuMobile";

const EmptyQuestSlot = ({
  slot,
  allSlotsEmpty,
}: {
  slot: number;
  allSlotsEmpty: boolean;
}) => {
  const [openModal, setOpenModal] = useState(false);
  const isMobile = useWindowWidth();

  return (
    <>
      {isMobile ? (
        <MobileSlot
          slot={slot}
          openModal={openModal}
          setOpenModal={setOpenModal}
          allSlotsEmpty={allSlotsEmpty}
        />
      ) : (
        <DesktopSlot
          slot={slot}
          openModal={openModal}
          setOpenModal={setOpenModal}
          allSlotsEmpty={allSlotsEmpty}
        />
      )}
    </>
  );
};

export default EmptyQuestSlot;

function DesktopSlot({
  slot,
  setOpenModal,
  openModal,
  allSlotsEmpty,
}: {
  slot: number;
  openModal: boolean;
  setOpenModal: React.Dispatch<React.SetStateAction<boolean>>;
  allSlotsEmpty: boolean;
}) {
  return (
    <>
      <div
        className={`w-[164px] h-[184px]
			border-[4px] border-[#6C7278] bg-[#2C2C30] p-4
			backdrop-blur-lg rounded-2xl flex flex-col justify-center items-center gap-y-2
      ${
        allSlotsEmpty && slot === 1
          ? "animate-glow shadow-[0_0_15px_rgba(255,255,255,0.7)]"
          : ""
      }`}
      >
        <div
          onClick={() => setOpenModal(true)}
          className={`rounded-2xl p-3 px-6 flex flex-col gap-y-[10px] items-center w-[170px] ${Events.Hover}`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="40"
            height="40"
            viewBox="0 0 40 40"
            fill="none"
            className={allSlotsEmpty && slot === 1 ? "animate-bounce-slow" : ""}
          >
            <path
              d="M25.8824 14.1176V0H14.1176V14.1176H0V25.8824H14.1176V40H25.8824V25.8824H40V14.1176H25.8824Z"
              fill="#FBFBFB"
            />
          </svg>
          <p
            className={`font-super-comic text-pip-white ${
              allSlotsEmpty && slot === 1 ? "animate-bounce-slow" : ""
            }`}
          >
            Add Quest
          </p>
        </div>
      </div>
      <Modal
        isOpen={openModal}
        closeModal={() => setOpenModal(false)}
        wrapperStyle={tw`bg-pip-white rounded-3xl mt-16 w-[820px] h-[805px]
					[@media(min-resolution:1.25dppx)]:h-[700px] [@media(min-resolution:1.25dppx)]:scale-[80%]`}
      >
        <QuestMenu slot={slot} />
      </Modal>
    </>
  );
}

function MobileSlot({
  slot,
  setOpenModal,
  openModal,
  allSlotsEmpty,
}: {
  slot: number;
  openModal: boolean;
  setOpenModal: React.Dispatch<React.SetStateAction<boolean>>;
  allSlotsEmpty: boolean;
}) {
  return (
    <>
      <div
        className={`w-[123px] h-[124px]
			border-[4px] border-[#6C7278] bg-[#2C2C30] p-4
			backdrop-blur-lg rounded-2xl flex flex-col justify-center items-center gap-y-2
      ${
        allSlotsEmpty && slot === 1
          ? "animate-glow shadow-[0_0_15px_rgba(255,255,255,0.7)]"
          : ""
      }`}
      >
        <div
          onClick={() => setOpenModal(true)}
          className={`rounded-2xl p-3 px-6 flex flex-col gap-y-[10px] items-center w-[170px] ${Events.Hover}`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="40"
            height="40"
            viewBox="0 0 40 40"
            fill="none"
            className={allSlotsEmpty && slot === 1 ? "animate-bounce" : ""}
          >
            <path
              d="M25.8824 14.1176V0H14.1176V14.1176H0V25.8824H14.1176V40H25.8824V25.8824H40V14.1176H25.8824Z"
              fill="#FBFBFB"
            />
          </svg>
          <p
            className={`${Fonts.Headings.Subtitle.Book} text-pip-white ${
              allSlotsEmpty && slot === 1 ? "animate-bounce" : ""
            }`}
          >
            Add Quest
          </p>
        </div>
      </div>
      <Modal
        isOpen={openModal}
        closeModal={() => setOpenModal(false)}
        wrapperStyle={tw`bg-pip-white rounded-3xl mt-16 w-[720px] h-[768px]`}
      >
        <QuestMenuMobile slot={slot} />
      </Modal>
    </>
  );
}
