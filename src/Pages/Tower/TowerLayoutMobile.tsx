import { useEffect, useRef, useState } from "react";
import { Fonts } from "@/TwClassnames/Fonts";
import usePlayer from "@/Hooks/usePlayer";
import BoardMobile from "./BoardMobile";
import { usePlayerBoard } from "@/Hooks/usePlayerBoard";
import Spinner from "@/Components/Spinner";
import { truncateAddress } from "@/Utils/format";
import { useTowerLeaderboard } from "@/Hooks/useTowerLeaderboard";

function TowerLayoutMobile() {
  const { player } = usePlayer();

  const { data: playerBoard, isLoading } = usePlayerBoard(player.id);
  const { data: towerLeaderboard, isLoading: isLoadingLeaderboard } =
    useTowerLeaderboard();

  const boardContainerRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<Array<HTMLDivElement | null>>([]);

  const [currentPosition, setCurrentPosition] = useState<number>(1);

  useEffect(() => {
    const loadPlayerBoard = async () => {
      if (!playerBoard) return;
      setCurrentPosition(playerBoard.position);
    };
    loadPlayerBoard();
  }, [playerBoard]);

  useEffect(() => {
    const targetTile = tileRefs.current[currentPosition];
    if (targetTile && boardContainerRef.current) {
      targetTile.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [currentPosition]);

  const sortedLeaderboard = towerLeaderboard
    ? [...towerLeaderboard].sort((a, b) => b.position - a.position)
    : [];

  return (
    <div className="flex mx-auto flex-col bg-gradient-to-b from-white to-[#BAC1CC]">
      <div className="flex gap-3 m-2">
        <div className="rounded-2xl w-24 h-24 border-[2px] border-white bg-pip-gray-100 py-4">
          <p className="font-funnel-bold text-3xl text-pip-blue-dark text-center">
            {currentPosition}
          </p>
          <p className="font-funnel-bold text-bas text-center">Position</p>
        </div>
        <div className="rounded-2xl w-24 h-24 border-[2px] border-white bg-pip-gray-100 py-4">
          <p className="font-funnel-bold text-3xl text-pip-blue-dark text-center">
            {player.resources.rolls}
          </p>
          <p className="font-funnel-bold text-base text-center">Dice rolls</p>
        </div>
        <div className="rounded-2xl w-24 h-24 border-[2px] border-white bg-pip-gray-100 py-4">
          <p className="font-funnel-bold text-3xl text-pip-blue-dark text-center">
            3
          </p>
          <p className="font-funnel-bold text-base text-center">Days left</p>
        </div>
      </div>
      <div
        ref={boardContainerRef}
        className="h-[50vh] rounded-2xl border-[4px] border-white 
				overflow-y-scroll overflow-x-hidden m-2"
      >
        <BoardMobile
          isLoading={isLoading}
          setTileRef={(el, index) => (tileRefs.current[index] = el)}
          currentPosition={currentPosition}
          setCurrentPosition={setCurrentPosition}
        />
      </div>
      <div className="flex flex-col gap-y-3 m-2">
        <div className="p-4 flex bg-white rounded-2xl justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-pip-blue-dark"></div>
            <p className="font-super-comic text-base">You</p>
          </div>
          <p className={`${Fonts.pip.super_cartoon.h4} text-pip-blue-dark`}>
            {currentPosition}
          </p>
        </div>

        <div className="flex flex-col gap-4 bg-white rounded-2xl h-[50vh] overflow-y-scroll">
          <div className="w-full bg-pip-gray-100 flex justify-between items-center px-4 py-2 rounded-t-2xl">
            <div className=""></div>
            <div className="font-funnel-medium text-pip-dark-400 text-center w-24">
              Player
            </div>

            <div className="font-funnel-medium text-pip-dark-400 w-24 text-center">
              Position
            </div>
          </div>
          {isLoadingLeaderboard ? (
            <Spinner />
          ) : (
            sortedLeaderboard?.map((player, i) => (
              <div
                key={i}
                className="p-4 flex bg-white justify-between items-center"
              >
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-pip-blue-dark"></div>
                  <p className="font-super-comic text-base">
                    {truncateAddress(player?.player_id.toString())}
                  </p>
                </div>
                <p
                  className={`${Fonts.pip.super_cartoon.h4} text-pip-blue-dark`}
                >
                  {player.position}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default TowerLayoutMobile;
