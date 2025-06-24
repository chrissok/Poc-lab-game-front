import QuestSlot from "./QuestSlot";
import { useState, useEffect } from "react";
import useFetchPlayer from "@/Hooks/useFetchPlayer";
import useUserState from "@/Hooks/useUserState";

function QuestSlotsMobile() {
  const { player } = useFetchPlayer();
  const { userState } = useUserState(player?.id);
  const [allSlotsEmpty, setAllSlotsEmpty] = useState(true);

  useEffect(() => {
    const checkEmptySlots = () => {
      if (!userState) return;

      const slot1Empty = !userState.first_slot?.quest_id;
      const slot2Empty = !userState.second_slot?.quest_id;
      const slot3Empty = !userState.third_slot?.quest_id;

      setAllSlotsEmpty(slot1Empty && slot2Empty && slot3Empty);
    };

    checkEmptySlots();
    const interval = setInterval(checkEmptySlots, 1000);
    return () => clearInterval(interval);
  }, [userState]);

  return (
    <div className="flex flex-col items-center mx-2">
      <div className="flex items-center justify-center gap-1">
        <LeftCircles />
        <h1
          className="font-super-comic text-sm"
          style={{
            textShadow: "0px 1px 0px #000",
            WebkitTextStrokeWidth: "0.5px",
            WebkitTextStrokeColor: "#FFF",
          }}
        >
          Take a quest
        </h1>
        <RightCircles />
      </div>
      <div className="flex justify-between gap-1 mt-2 mx-2">
        <QuestSlot slot={1} allSlotsEmpty={allSlotsEmpty} />
        <QuestSlot slot={2} allSlotsEmpty={allSlotsEmpty} />
        <QuestSlot slot={3} allSlotsEmpty={allSlotsEmpty} />
      </div>
    </div>
  );
}

export default QuestSlotsMobile;

function LeftCircles() {
  return (
    <div className="flex items-center gap-1">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="5"
        height="5"
        viewBox="0 0 5 5"
        fill="none"
      >
        <circle opacity="0.05" cx="2.5" cy="2.5" r="2.5" fill="white" />
      </svg>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="5"
        height="5"
        viewBox="0 0 5 5"
        fill="none"
      >
        <circle opacity="0.1" cx="2.5" cy="2.5" r="2.5" fill="white" />
      </svg>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="5"
        height="5"
        viewBox="0 0 5 5"
        fill="none"
      >
        <circle opacity="0.3" cx="2.5" cy="2.5" r="2.5" fill="white" />
      </svg>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="5"
        height="5"
        viewBox="0 0 5 5"
        fill="none"
      >
        <circle opacity="0.4" cx="2.5" cy="2.5" r="2.5" fill="white" />
      </svg>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="5"
        height="5"
        viewBox="0 0 5 5"
        fill="none"
      >
        <circle opacity="0.5" cx="2.5" cy="2.5" r="2.5" fill="white" />
      </svg>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="5"
        height="5"
        viewBox="0 0 5 5"
        fill="none"
      >
        <circle opacity="0.6" cx="2.5" cy="2.5" r="2.5" fill="white" />
      </svg>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="5"
        height="5"
        viewBox="0 0 5 5"
        fill="none"
      >
        <circle opacity="0.7" cx="2.5" cy="2.5" r="2.5" fill="white" />
      </svg>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="5"
        height="5"
        viewBox="0 0 5 5"
        fill="none"
      >
        <circle opacity="0.8" cx="2.5" cy="2.5" r="2.5" fill="white" />
      </svg>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="5"
        height="5"
        viewBox="0 0 5 5"
        fill="none"
      >
        <circle opacity="0.9" cx="2.5" cy="2.5" r="2.5" fill="white" />
      </svg>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="5"
        height="5"
        viewBox="0 0 5 5"
        fill="none"
      >
        <circle cx="2.5" cy="2.5" r="2.5" fill="white" />
      </svg>
    </div>
  );
}

function RightCircles() {
  return (
    <div className="flex items-center justify-between gap-1">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="5"
        height="5"
        viewBox="0 0 5 5"
        fill="none"
      >
        <circle cx="2.5" cy="2.5" r="2.5" fill="white" />
      </svg>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="5"
        height="5"
        viewBox="0 0 5 5"
        fill="none"
      >
        <circle opacity="0.9" cx="2.5" cy="2.5" r="2.5" fill="white" />
      </svg>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="5"
        height="5"
        viewBox="0 0 5 5"
        fill="none"
      >
        <circle opacity="0.8" cx="2.5" cy="2.5" r="2.5" fill="white" />
      </svg>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="5"
        height="5"
        viewBox="0 0 5 5"
        fill="none"
      >
        <circle opacity="0.7" cx="2.5" cy="2.5" r="2.5" fill="white" />
      </svg>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="5"
        height="5"
        viewBox="0 0 5 5"
        fill="none"
      >
        <circle opacity="0.6" cx="2.5" cy="2.5" r="2.5" fill="white" />
      </svg>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="5"
        height="5"
        viewBox="0 0 5 5"
        fill="none"
      >
        <circle opacity="0.5" cx="2.5" cy="2.5" r="2.5" fill="white" />
      </svg>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="5"
        height="5"
        viewBox="0 0 5 5"
        fill="none"
      >
        <circle opacity="0.4" cx="2.5" cy="2.5" r="2.5" fill="white" />
      </svg>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="5"
        height="5"
        viewBox="0 0 5 5"
        fill="none"
      >
        <circle opacity="0.3" cx="2.5" cy="2.5" r="2.5" fill="white" />
      </svg>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="5"
        height="5"
        viewBox="0 0 5 5"
        fill="none"
      >
        <circle opacity="0.2" cx="2.5" cy="2.5" r="2.5" fill="white" />
      </svg>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="5"
        height="5"
        viewBox="0 0 5 5"
        fill="none"
      >
        <circle opacity="0.1" cx="2.5" cy="2.5" r="2.5" fill="white" />
      </svg>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="5"
        height="5"
        viewBox="0 0 5 5"
        fill="none"
      >
        <circle opacity="0.05" cx="2.5" cy="2.5" r="2.5" fill="white" />
      </svg>
    </div>
  );
}
