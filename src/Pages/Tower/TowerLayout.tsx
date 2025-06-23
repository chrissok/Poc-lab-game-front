import { useEffect, useRef, useState } from "react";
import Board from "./Board";
import { Fonts } from "@/TwClassnames/Fonts";
import usePlayer from "@/Hooks/usePlayer";
import { truncateAddress } from "@/Utils/format";
import { usePlayerBoard } from "@/Hooks/usePlayerBoard";
import Spinner from "@/Components/Spinner";
import { useTowerLeaderboard } from "@/Hooks/useTowerLeaderboard";
import TowerRules from "./TowerRules";

function TowerLayout() {
  const { player } = usePlayer();

  const { data: playerBoard, isLoading } = usePlayerBoard(player.id);
  const { data: towerLeaderboard, isLoading: isLoadingLeaderboard } =
    useTowerLeaderboard();

  const boardContainerRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<Array<HTMLDivElement | null>>([]);

  const [currentPosition, setCurrentPosition] = useState<number>(0);

  useEffect(() => {
    const loadPlayerBoard = async () => {
      if (!playerBoard) return;
      setCurrentPosition(playerBoard.position ?? 0);
    };
    loadPlayerBoard();
  }, [playerBoard]);

  console.log(playerBoard);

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
    <div className="flex mx-auto w-full justify-between gap-10 p-4 [@media(min-resolution:1.25dppx)]:scale-[90%]">
      <div className="flex justify-between w-full max-w-[1800px] gap-4">
        <div className="flex flex-col w-[25%] min-w-[400px] max-w-[500px] gap-y-4 mx-10">
          <div className="flex flex-col gap-4 bg-white rounded-2xl h-[30vh] min-h-[200px] overflow-y-scroll">
            <div className="w-full bg-pip-gray-100 flex justify-between items-center py-2 rounded-t-2xl">
              <div className="font-funnel-medium text-pip-dark-400 pl-4">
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
                    <p className="font-super-comic text-base">
                      {truncateAddress(player.player_id.toString())}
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
          <div className="w-full h-[30vh] min-h-[200px]">
            <TowerRules />
          </div>
        </div>

        <div
          ref={boardContainerRef}
          className="flex-1 h-[85vh] min-h-[600px] rounded-2xl border-[4px] border-white overflow-y-scroll overflow-x-hidden bg-green-100"
        >
          <Board
            setTileRef={(el, index) => (tileRefs.current[index] = el)}
            currentPosition={currentPosition}
            setCurrentPosition={setCurrentPosition}
            isLoading={isLoading}
          />
        </div>
      </div>
      <div className="w-[8%] min-w-[120px] max-w-[160px] flex flex-col gap-y-3 ml-3 mr-[5%]">
        <div className="rounded-2xl w-full h-24 border-[2px] border-white bg-pip-gray-100 py-4">
          <p className="font-funnel-bold text-3xl text-pip-blue-dark text-center">
            {playerBoard?.position || 0}
          </p>
          <p className="font-funnel-bold text-bas text-center">Position</p>
        </div>
        <div className="rounded-2xl w-full h-24 border-[2px] border-white bg-pip-gray-100 py-4">
          <p className="font-funnel-bold text-3xl text-pip-blue-dark text-center">
            {player.resources.rolls}
          </p>
          <p className="font-funnel-bold text-base text-center">Dice rolls</p>
        </div>
        <div className="rounded-2xl w-full h-24 border-[2px] border-white bg-pip-gray-100 py-4">
          <p className="font-funnel-bold text-3xl text-pip-blue-dark text-center">
            3
          </p>
          <p className="font-funnel-bold text-base text-center">Days left</p>
        </div>
      </div>
    </div>
  );
}

export default TowerLayout;
