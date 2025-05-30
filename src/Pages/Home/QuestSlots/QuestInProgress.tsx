import { useState, useEffect } from "react";
import { Fonts } from "@/TwClassnames/Fonts";
import ClaimQuestSlot from "./ClaimQuestSlot";
import chestIcon from "./chest.png";
import clockIcon from "./clock.png";
import { Events } from "@/TwClassnames/Events";
import useWindowWidth from "@/Hooks/useWindowWidth";
import QuestDetails from "../QuestMenu/QuestDetails";
import Modal from "@/Components/Modal";
import { tw } from "@/Utils/tailwindIntel";

const QuestInProgress = ({
  timestamp,
  duration,
  slot,
  receiptId,
  questId,
}: {
  timestamp: number;
  duration: string;
  slot: number;
  questId: string;
  receiptId: string;
}) => {
  const durationMs = Number(duration);
  const [progress, setProgress] = useState(0);
  const [remainingTime, setRemainingTime] = useState(durationMs);
  const isMobile = useWindowWidth();

  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const elapsed = now - timestamp;
      const remaining = Math.max(durationMs - elapsed, 0);

      setProgress(Math.min((elapsed / durationMs) * 100, 100));
      setRemainingTime(remaining);

      if (remaining <= 0) {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [timestamp, durationMs]);

  return (
    <>
      {progress >= 100 ? (
        <ClaimQuestSlot receiptId={receiptId} slot={slot} questId={questId} />
      ) : isMobile ? (
        <MobileProgressSlot
          progress={progress}
          remainingTime={remainingTime}
          questId={questId}
          slot={slot}
        />
      ) : (
        <DesktopProgressSlot
          progress={progress}
          remainingTime={remainingTime}
          questId={questId}
          slot={slot}
        />
      )}
    </>
  );
};

export default QuestInProgress;

// Helper function to format time as hh:mm:ss
function formatTime(ms: number) {
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  return `${hours}h ${minutes}m`;
}

function DesktopProgressSlot({
  progress,
  remainingTime,
  questId,
  slot,
}: {
  progress: number;
  remainingTime: number;
  slot: number;
  questId: string;
}) {
  const [openDetails, setOpenDetails] = useState(false);

  return (
    <>
      <div
        onClick={(e) => {
          e.stopPropagation();
          setOpenDetails(true);
        }}
        className="w-[164px] h-[184px] border-[4px] border-pip-gray-200 bg-pip-white 
			backdrop-blur-lg rounded-2xl flex flex-col justify-between items-center cursor-pointer"
      >
        <div
          className={`font-funnel-bold text-[10px] text-pip-blue-dark flex items-center mt-2 gap-1`}
        >
          Quest ends in
          <div className="rounded-lg bg-pip-blue-dark text-white px-[2px] flex items-center gap-1">
            <img src={clockIcon} />
            {formatTime(remainingTime)}
          </div>
        </div>
        <img src={chestIcon} width={40} height={42} className="my-4" />
        <div className={`${Events.Hover} mt-2 mx-3`}>
          <div className="w-[136px] h-2 bg-pip-gray-100 rounded-full overflow-hidden mt-2">
            <div
              className="h-full bg-[#175CD3] transition-all duration-1000"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
        <p
          className={`${Fonts.pip.body.small} text-pip-yellow-dark text-center whitespace-nowrap my-3`}
        >
          Quest in progress
        </p>
      </div>
      <Modal
        isOpen={openDetails}
        closeModal={() => setOpenDetails(false)}
        wrapperStyle={tw`bg-white rounded-3xl w-[680px] h-fit pb-2`}
      >
        <QuestDetails
          onClose={() => {
            setOpenDetails(false);
          }}
          questId={questId || "1"}
          slot={slot}
          noButton={true}
        />
      </Modal>
    </>
  );
}

function MobileProgressSlot({
  progress,
  remainingTime,
  slot,
  questId,
}: {
  progress: number;
  remainingTime: number;
  slot: number;
  questId: string;
}) {
  const [openDetails, setOpenDetails] = useState(false);
  return (
    <>
      <div
        onClick={(e) => {
          e.stopPropagation();
          setOpenDetails(true);
        }}
        className="w-[123px] h-[124px] border-[4px] border-pip-gray-200 bg-pip-white p-4
			 backdrop-blur-lg rounded-2xl flex flex-col justify-center items-center cursor-pointer"
      >
        <img src={chestIcon} width={40} height={42} />
        <div className={`${Events.Hover} mx-3`}>
          <div className="w-[110px] h-2 bg-pip-gray-100 rounded-full overflow-hidden mt-1">
            <div
              className="h-full bg-[#175CD3] transition-all duration-1000"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
        <p
          className={`${Fonts.pip.body.small} text-pip-yellow-dark text-center text-sm whitespace-nowrap mt-1`}
        >
          Quest ends in {formatTime(remainingTime)}
        </p>
        <p
          className={`${Fonts.pip.body.small} text-pip-yellow-dark text-center text-sm whitespace-nowrap mt-1`}
        >
          Quest in progress
        </p>
      </div>
      <Modal
        isOpen={openDetails}
        closeModal={() => setOpenDetails(false)}
        wrapperStyle={tw`bg-white rounded-3xl w-[680px] h-fit pb-2`}
      >
        <QuestDetails
          onClose={() => {
            setOpenDetails(false);
          }}
          questId={questId || "1"}
          slot={slot}
          noButton={true}
        />
      </Modal>
    </>
  );
}
