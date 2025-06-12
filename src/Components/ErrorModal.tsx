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
      wrapperStyle="w-[480px] h-[526px] bg-white rounded-xl p-4"
      isOpen={isOpen}
      closeModal={closeModal}
      zIndex={zIndex}
    >
      <div className="flex flex-col justify-center items-center h-full gap-y-4">
        <img src={heartError} width={76} height={71} />
        <div
          className="text-[#FF3542] text-5xl font-super-comic text-center"
          style={{
            textShadow: "0px 1px 0px #000",
            WebkitTextStrokeWidth: "2px",
            WebkitTextStrokeColor: "#FFF",
          }}
        >
          TRANSACTION FAILED
        </div>
        <div className="font-funnel-medium">{error}</div>
      </div>
    </Modal>
  );
}

export default ErrorModal;
