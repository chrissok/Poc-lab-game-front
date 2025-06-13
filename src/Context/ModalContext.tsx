import { createContext, useContext, useState, ReactNode } from "react";
import ErrorModal from "@/Components/ErrorModal";
import SuccessModal from "@/Components/SuccessModal";

type ModalContextType = {
  showError: (message: string) => void;
  showSuccess: (
    message: string,
    img?: string,
    imgWidth?: number,
    imgHeight?: number
  ) => void;
};

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export function ModalProvider({ children }: { children: ReactNode }) {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState({
    message: "",
    img: "",
    imgWidth: 0,
    imgHeight: 0,
  });

  const showError = (message: string) => {
    setError(message);
  };

  const showSuccess = (
    message: string,
    img?: string,
    imgWidth?: number,
    imgHeight?: number
  ) => {
    setSuccess({
      message,
      img: img || "",
      imgWidth: imgWidth || 0,
      imgHeight: imgHeight || 0,
    });
  };

  return (
    <ModalContext.Provider value={{ showError, showSuccess }}>
      {children}
      <ErrorModal
        isOpen={error !== ""}
        closeModal={() => setError("")}
        error={error}
        zIndex={100001}
      />
      <SuccessModal
        isOpen={success.message !== ""}
        closeModal={() =>
          setSuccess({ message: "", img: "", imgWidth: 0, imgHeight: 0 })
        }
        text={success.message}
        img={success.img}
        imgWidth={success.imgWidth}
        imgHeight={success.imgHeight}
        zIndex={100002}
      />
    </ModalContext.Provider>
  );
}

export function useModal() {
  const context = useContext(ModalContext);
  if (context === undefined) {
    throw new Error("useModal must be used within a ModalProvider");
  }
  return context;
}
