import Modal from "./Modal";
import heartError from "./heart_error.png";

function ErrorModal({
  error,
  isOpen,
  closeModal,
  zIndex,
}: {
  error: string;
  isOpen: boolean;
  closeModal: VoidFunction;
  zIndex?: number;
}) {
  return (
    <Modal
      wrapperStyle="w-[90vw] max-w-[480px] h-[80vh] max-h-[526px] bg-white rounded-xl p-4 mx-4"
      isOpen={isOpen}
      closeModal={closeModal}
      zIndex={zIndex}
    >
      <div className="flex flex-col justify-center items-center h-full gap-y-4 px-2">
        <img
          src={heartError}
          width={76}
          height={71}
          className="w-16 h-15 sm:w-[76px] sm:h-[71px]"
        />
        <div
          className="text-[#FF3542] text-3xl sm:text-4xl md:text-5xl font-super-comic text-center leading-tight"
          style={{
            textShadow: "0px 1px 0px #000",
            WebkitTextStrokeWidth: "2px",
            WebkitTextStrokeColor: "#FFF",
          }}
        >
          TRANSACTION FAILED
        </div>
        <div className="font-funnel-medium text-sm sm:text-base text-center px-2">
          {error}
        </div>
      </div>
    </Modal>
  );
}

export default ErrorModal;
