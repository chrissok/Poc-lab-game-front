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
  receiptId: string;
  questId: string;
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
        <ClaimQuestSlot receiptId={receiptId} slot={slot} />
      ) : isMobile ? (
        <MobileProgressSlot
          progress={progress}
          remainingTime={remainingTime}
          slot={slot}
          questId={questId}
        />
      ) : (
        <DesktopProgressSlot
          progress={progress}
          remainingTime={remainingTime}
          slot={slot}
          questId={questId}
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
        className="w-[164px] h-[184px] bg-gradient-to-b from-blue-200 to-white 
			backdrop-blur-lg rounded-2xl flex flex-col gap-y-4 items-center cursor-pointer"
      >
        <div
          className={`font-funnel-bold text-pip-blue-dark flex items-center gap-1 text-lg flex-col`}
        >
          Quest ends in
          <div className="rounded-lg bg-pip-blue-dark text-white px-4 flex items-center gap-1">
            <img src={clockIcon} />
            {formatTime(remainingTime)}
          </div>
        </div>
        <img src={chestIcon} width={40} height={42} className="" />
        <div className={`${Events.Hover} mx-3`}>
          <div className="w-[136px] h-2 bg-pip-gray-100 rounded-full overflow-hidden border-[1.2px] border-pip-blue-dark">
            <div
              className="h-full bg-[#175CD3] transition-all duration-1000  "
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
        <p
          className={`${Fonts.pip.body.small} text-pip-yellow-dark text-center whitespace-nowrap`}
        >
          Quest in progress
        </p>
      </div>
      <Modal
        isOpen={openDetails}
        closeModal={() => setOpenDetails(false)}
        wrapperStyle={tw`bg-white rounded-3xl w-[680px] h-fit pb-2 [@media(min-resolution:1.25dppx)]:scale-[85%]`}
      >
        <QuestDetails
          onClose={() => {
            setOpenDetails(false);
          }}
          questId={questId}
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
        className="w-[123px] h-[124px] bg-gradient-to-b from-blue-200 to-white p-4
			 backdrop-blur-lg rounded-2xl flex flex-col justify-center items-center cursor-pointer"
      >
        <img src={chestIcon} width={40} height={42} />
        <div className={`${Events.Hover} mx-3`}>
          <div className="w-[110px] h-2 bg-pip-gray-100 rounded-full overflow-hidden mt-1 border-[1.2px] border-pip-blue-dark">
            <div
              className="h-full bg-[#175CD3] transition-all duration-1000"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
        <div
          className={`font-funnel-bold text-pip-blue-dark flex items-center gap-1 text-sm flex-col text-nowrap`}
        >
          Quest ends in
          <div className="rounded-lg bg-pip-blue-dark text-white px-1 flex items-center gap-1">
            <img src={clockIcon} />
            {formatTime(remainingTime)}
          </div>
        </div>
        <p
          className={`${Fonts.pip.body.small} text-pip-yellow-dark text-center text-sm whitespace-nowrap`}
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
