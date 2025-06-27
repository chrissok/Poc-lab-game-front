import useClaimReceipt from "@/Hooks/useClaimReceipt";
import chestIcon from "./chest.png";
import { Events } from "@/TwClassnames/Events";
import { Fonts } from "@/TwClassnames/Fonts";
import useWindowWidth from "@/Hooks/useWindowWidth";
import { useState } from "react";
import useFetchPlayer from "@/Hooks/useFetchPlayer";
import useReceipt from "@/Hooks/useReceipt";
import useGold from "@/Hooks/useGold";
import ErrorModal from "@/Components/ErrorModal";
import Spinner from "@/Components/Spinner";
import SpinnerSmall from "@/Components/SpinnerSmall";
import useUserState from "@/Hooks/useUserState";

const ClaimQuestSlot = ({
  slot,
  receiptId,
  setOpenSuccessModal,
}: {
  slot: number;
  receiptId: string;
  setOpenSuccessModal?: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const { claimReceipt } = useClaimReceipt(receiptId, slot);

  const isMobile = useWindowWidth();

  return (
    <>
      {isMobile ? (
        <MobileSlot
          claimReceipt={claimReceipt}
          slot={slot}
          setOpenSuccessModal={setOpenSuccessModal}
        />
      ) : (
        <DesktopSlot
          claimReceipt={claimReceipt}
          slot={slot}
          setOpenSuccessModal={setOpenSuccessModal}
        />
      )}
    </>
  );
};

export default ClaimQuestSlot;

function DesktopSlot({
  claimReceipt,
  setOpenSuccessModal,
}: {
  claimReceipt: () => Promise<true | undefined>;
  slot: number;
  setOpenSuccessModal?: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const [openErrorModal, setOpenErrorModal] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { refetch } = useFetchPlayer();
  const { refetch: refetchGold } = useGold();
  const { refetch: refetchReceipt } = useReceipt();

  const handleClaim = async () => {
    if (isLoading) return;

    setIsLoading(true);
    try {
      const response = await claimReceipt();
      if (response && setOpenSuccessModal) {
        setOpenSuccessModal(true);
      }
      await Promise.all([refetch(), refetchGold(), refetchReceipt]);
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to claim quest reward";
      setError(errorMessage);
      setOpenErrorModal(true);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <>
      <div
        className="w-[164px] h-[184px]
		bg-gradient-to-b from-blue-200 to-white p-4
		backdrop-blur-lg rounded-2xl flex flex-col justify-center items-center"
      >
        <img src={chestIcon} width={40} height={42} className="mb-2" />

        <div
          onClick={handleClaim}
          className={`bg-pip-yellow-base mt-2 rounded-lg py-[5px] text-center hover:bg-[#E6E6E6] 
						${Events.Hover} transition-all duration-300 ease-in-out
				w-[104px]	h-[30px] border-pip-yellow-dark border-[2px] relative flex items-center justify-center
				${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
        >
          {isLoading ? (
            <SpinnerSmall />
          ) : (
            <p className={`${Fonts.pip.body.small} text-pip-yellow-dark`}>
              Claim Reward
            </p>
          )}
        </div>
      </div>

      <ErrorModal
        isOpen={openErrorModal}
        closeModal={() => {
          setOpenErrorModal(false);
          setError("");
        }}
        error={error}
      />
    </>
  );
}

function MobileSlot({
  claimReceipt,
  setOpenSuccessModal,
}: {
  claimReceipt: () => Promise<true | undefined>;
  slot: number;
  setOpenSuccessModal?: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const [openErrorModal, setOpenErrorModal] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { refetch } = useFetchPlayer();
  const { refetch: refetchReceipt } = useReceipt();
  const { refetch: refetchGold } = useGold();
  const { refetch: refetchUserState } = useUserState();

  const handleClaim = async () => {
    if (isLoading) return;

    setIsLoading(true);
    try {
      const response = await claimReceipt();
      if (response && setOpenSuccessModal) {
        setOpenSuccessModal(true);
        await refetchReceipt();
        await refetchGold();
        await refetchUserState();
      }
      await refetch();
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to claim quest reward";
      setError(errorMessage);
      setOpenErrorModal(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div
        className="w-[123px] h-[124px]
		border-[4px] border-pip-gray-200 bg-pip-white p-4
		backdrop-blur-lg rounded-2xl flex flex-col justify-center items-center"
      >
        <img src={chestIcon} width={40} height={42} className="" />

        <div
          onClick={handleClaim}
          className={`bg-pip-yellow-base mt-2 rounded-lg py-[5px] text-center hover:bg-[#E6E6E6] ${
            Events.Hover
          } transition-all duration-300 ease-in-out
				w-[104px]	h-[30px] border-pip-yellow-dark border-[2px] relative flex items-center justify-center
				${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
        >
          {isLoading ? (
            <Spinner />
          ) : (
            <p className={`${Fonts.pip.body.small} text-pip-yellow-dark`}>
              Claim Reward
            </p>
          )}
        </div>
      </div>

      <ErrorModal
        isOpen={openErrorModal}
        closeModal={() => {
          setOpenErrorModal(false);
          setError("");
        }}
        error={error}
      />
    </>
  );
}
