import { useState } from "react";
import Modal from "@/Components/Modal";
import MaterialsInventory from "./MaterialsInventory";

const MaterialsCard = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleViewClick = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <div
        className="w-[172px] h-[203px] p-8 bg-[#4979F1] rounded-3xl border-[8px] group hover:scale-105 hover:brightness-110
				 transition-all duration-300 hover:cursor-pointer
			 border-blue-700 shadow-lg flex flex-col items-center justify-center relative"
        style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.10)" }}
        onClick={handleViewClick}
      >
        <div className="absolute rounded-t-3xl h-[10px] bg-[#3b67d4] top-0 w-[99%]"></div>
        <div className="absolute rounded-t-3xl h-[10px] bg-[#4979F1] top-[5px] w-[99%]"></div>
        <div
          className={`text-[#FFE326] text-xl font-bold text-center font-super-comic mb-2`}
          style={{
            textShadow: "0px 2px 0px #000",
            WebkitTextStrokeWidth: "0.5px",
            WebkitTextStrokeColor: "#000",
          }}
        >
          CRAFTING MATERIALS
        </div>
        <button
          onClick={handleViewClick}
          className="border-2 border-black rounded-lg px-6 py-2 font-super-comic
				 text-white mt-2 shadow-md hover:scale-105 transition-all 
				 text-center uppercase font-normal text-base leading-normal tracking-[-0.32px]"
          style={{
            background:
              "linear-gradient(180deg, #FEE20E 26.5%, #FCD113 36%, #FCD113 64%, #F6BA06 97%), linear-gradient(0deg, #FFA402 0%, #FFA402 100%), linear-gradient(180deg, #FFDD07 2.5%, #F8CB1F 100%)",
            fontVariantNumeric: "lining-nums proportional-nums",
            textOverflow: "ellipsis",
            textShadow:
              "0px 0.5px 2px rgba(0, 0, 0, 0.40), 0px 0.926px 0px #000",
            WebkitTextStrokeWidth: "0.8px",
            WebkitTextStrokeColor: "#3B3B3B",
          }}
        >
          VIEW
        </button>
        <div className="absolute top-[-7px] left-1/2">
          <Shine />
        </div>
        <div className="absolute top-[-7px] left-[62%]">
          <Shine />
        </div>
        <div className="absolute bottom-[-7px] left-1/2">
          <Shine />
        </div>
        <div className="absolute bottom-[-7px] left-[62%]">
          <Shine />
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        closeModal={closeModal}
        wrapperStyle="w-[90vw] max-w-[800px] h-[80vh] max-h-[800px]
				 bg-white rounded-xl p-10 bg-[linear-gradient(172deg,#B3D4FB_6.32%,#F5FAFF_94.18%)] border-[0px]"
      >
        <MaterialsInventory />
      </Modal>
    </>
  );
};

export default MaterialsCard;

const Shine = () => {
  return (
    <svg
      width="15"
      height="7"
      viewBox="0 0 15 7"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g style={{ mixBlendMode: "hard-light" }}>
        <rect
          x="0.10498"
          y="0.476562"
          width="14.1237"
          height="5.64948"
          fill="white"
          fillOpacity="0.2"
        />
      </g>
    </svg>
  );
};
