import { tw } from "@/Utils/tailwindIntel";
import Modal from "./Modal";
import bg from "./yellow-bg.png";
import coin from "./coin-shine.png";
import ReactConfetti from "react-confetti";

function SuccessModal({
  isOpen,
  closeModal,
  disableClose = false,
  text,
  img = coin,
  imgWidth = 178,
  imgHeight = 188,
  zIndex,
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
        </div>
        <ReactConfetti width={470} height={430} />
      </Modal>
    </>
  );
}

export default SuccessModal;
