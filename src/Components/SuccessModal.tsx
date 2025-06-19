import { tw } from "@/Utils/tailwindIntel";
import Modal from "./Modal";
import bg from "./yellow-bg.png";
import coin from "./coin-shine.png";
import ReactConfetti from "react-confetti";
import { Fonts } from "@/TwClassnames/Fonts";

function SuccessModal({
  isOpen,
  closeModal,
  disableClose = false,
  text,
  img = coin,
  imgWidth = 178,
  imgHeight = 188,
  zIndex,
  buttonText,
  onButtonClick,
}: {
  isOpen: boolean;
  closeModal: VoidFunction;
  wrapperStyle?: string;
  disableClose?: boolean;
  text: string;
  img?: string;
  imgWidth?: number;
  imgHeight?: number;
  zIndex?: number;
  buttonText?: string;
  onButtonClick?: VoidFunction;
}) {
  return (
    <>
      <Modal
        closeModal={closeModal}
        isOpen={isOpen}
        disableClose={disableClose}
        wrapperStyle={tw`bg-white w-[480px] h-[480px] rounded-xl `}
        zIndex={zIndex}
      >
        <img src={bg} width={480} className="absolute rounded-xl" />
        <div className="flex flex-col gap-y-4 items-center relative rounded-xl mt-20">
          <img src={img} width={imgWidth} height={imgHeight} />
          <h1
            className="font-super-comic text-4xl text-center"
            style={{
              textShadow: "0px 1px 0px #000",
              WebkitTextStrokeWidth: "1px",
              WebkitTextStrokeColor: "#FFF",
            }}
          >
            {text}
          </h1>
          {buttonText && onButtonClick && (
            <button
              onClick={onButtonClick}
              className={`${Fonts.Headings.Subtitle.Book} bg-pip-yellow-base hover:bg-[#E6E6E6]
							 text-pip-yellow-dark rounded-lg py-2 px-6 border-[2px] border-pip-yellow-dark transition-all duration-300 ease-in-out`}
            >
              {buttonText}
            </button>
          )}
        </div>
        <ReactConfetti width={470} height={470} />
      </Modal>
    </>
  );
}

export default SuccessModal;
