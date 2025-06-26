import Modal from "./Modal";
import { useNavigate } from "react-router-dom";
import diceImg from "../Pages/Tower/dice_small.png";

function NotEnoughRollsModal({
  isOpen,
  closeModal,
  zIndex,
}: {
  isOpen: boolean;
  closeModal: VoidFunction;
  zIndex?: number;
}) {
  const navigate = useNavigate();

  const handleStartQuesting = () => {
    closeModal();
    navigate("/");
  };

  return (
    <Modal
      wrapperStyle="w-[90vw] max-w-[480px] h-[80vh] max-h-[526px] bg-white rounded-xl p-4 mx-4"
      isOpen={isOpen}
      closeModal={closeModal}
      zIndex={zIndex}
    >
      <div className="flex flex-col justify-center items-center h-full gap-y-6 px-2">
        <div className="flex flex-col items-center gap-4">
          <img
            src={diceImg}
            width={80}
            height={80}
            className="w-16 h-16 sm:w-[80px] sm:h-[80px]"
          />
          <div
            className="text-[#FF3542] text-2xl sm:text-3xl md:text-4xl font-super-comic text-center leading-tight"
            style={{
              textShadow: "0px 1px 0px #000",
              WebkitTextStrokeWidth: "2px",
              WebkitTextStrokeColor: "#FFF",
            }}
          >
            NO ROLLS LEFT!
          </div>
        </div>

        <div className="font-funnel-medium text-sm sm:text-base text-center px-2 text-gray-700">
          You need more rolls to continue playing the Tower Challenge. Complete
          quests to earn rolls and come back!
        </div>

        <button
          onClick={handleStartQuesting}
          style={{
            textShadow: "0px 1px 0px #000",
            WebkitTextStrokeWidth: "0.5px",
            WebkitTextStrokeColor: "#000",
          }}
          className={`bg-pip-yellow-base hover:bg-[#E6E6E6]
            text-white rounded-lg py-3 px-8 border-[2px] border-pip-yellow-dark 
            transition-all duration-300 ease-in-out text-lg font-bold font-super-comic`}
        >
          Start Questing!
        </button>
      </div>
    </Modal>
  );
}

export default NotEnoughRollsModal;
