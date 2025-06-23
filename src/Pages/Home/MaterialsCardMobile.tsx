import { useState } from "react";
import Modal from "@/Components/Modal";
import MaterialsInventoryMobile from "./MaterialsInventoryMobile";

const MaterialsCardMobile = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleViewClick = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <button
        onClick={handleViewClick}
        className="w-full py-1 px-1 bg-[#4979F1] rounded-xl border-2 border-blue-700 
        shadow-lg hover:scale-105 hover:brightness-110 transition-all duration-300
        flex items-center justify-center"
        style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.10)" }}
      >
        <div
          className="text-[#FFE326] font-bold text-sm font-super-comic w-[99px]"
          style={{
            textShadow: "0px 2px 0px #000",
            WebkitTextStrokeWidth: "0.5px",
            WebkitTextStrokeColor: "#000",
          }}
        >
          CRAFTING MATERIALS
        </div>
      </button>

      <Modal
        isOpen={isModalOpen}
        closeModal={closeModal}
        wrapperStyle="w-[95vw] h-[90vh] bg-white rounded-xl p-6 
        bg-[linear-gradient(172deg,#B3D4FB_6.32%,#F5FAFF_94.18%)] border-[0px]"
      >
        <MaterialsInventoryMobile />
      </Modal>
    </>
  );
};

export default MaterialsCardMobile;
