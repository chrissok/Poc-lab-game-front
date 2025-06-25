import { useState } from "react";
import Modal from "@/Components/Modal";
import MaterialsInventory from "./MaterialsInventory";
import chest from "./chest.png";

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
        className="p-4 bg-[#4979F1] rounded-3xl border-[8px] group hover:scale-105 hover:brightness-110
				 transition-all duration-300 hover:cursor-pointer
			 border-blue-700 shadow-lg flex flex-col items-center justify-center"
        style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.10)" }}
        onClick={handleViewClick}
      >
        <img
          src={chest}
          alt="inventory"
          width={90}
          height={90}
          className="object-cover z-50 w-full h-full"
        />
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
