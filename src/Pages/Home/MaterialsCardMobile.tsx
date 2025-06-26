import { useState } from "react";
import Modal from "@/Components/Modal";
import MaterialsInventoryMobile from "./MaterialsInventoryMobile";
import chest from "./chest.png";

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
        className="w-[60px] h-[50px] p-2 bg-[#4979F1] rounded-xl border-2 border-blue-700 
        shadow-lg hover:scale-105 hover:brightness-110 transition-all duration-300
        flex items-center justify-center"
        style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.10)" }}
      >
        <img
          src={chest}
          alt="inventory"
          className="object-contain z-50 w-full h-full"
        />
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
