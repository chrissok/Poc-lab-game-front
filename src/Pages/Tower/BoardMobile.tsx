import tileLightImg from "./slot_light.png";
import diceGif from "./dice-animation.gif";
import tileDarkImg from "./slot_dark.png";
import tileLightBluePortalImg from "./light_portal_blue.png";
import tileDarkBluePortalImg from "./dark_portal_blue.png";
import tileLightRedPortalImg from "./red_portal_light.png";
import tileDarkRedPortalImg from "./red_portal_dark.png";
import boardBearImg from "./board_bear.png";
import blockImg from "./block.png";
import castleImg from "./castle.png";
import diceImg from "./dice_small.png";
import bluePortalIcon from "./portal_blue_icon.png";
import redPortalIcon from "./red_portal_icon.png";
import { Fonts } from "@/TwClassnames/Fonts";
import { useEffect, useState, Suspense } from "react";
import Modal from "@/Components/Modal";
import ReactConfetti from "react-confetti";
import useRollDices, { PlayerMovedEvent } from "@/Hooks/useRollDice";
import useFetchPlayer from "@/Hooks/useFetchPlayer";
import Spinner from "@/Components/Spinner";
import ErrorModal from "@/Components/ErrorModal";
import NotEnoughRollsModal from "@/Components/NotEnoughRollsModal";
import { useAssetPreloader } from "@/Utils/preloader";

export const TILE_WIDTH = 100;
export const TILE_HEIGHT = 80;
export const BOARD_OFFSET = 10;

enum LandingFloorTypes {
  Normal = 0,
  BluePortal = 1,
  RedPortal = 2,
}

type Direction = "up" | "down" | "left" | "right";
type TileType = "normal" | "blue_portal" | "red_portal";

const path: {
  direction: Direction;
  count: number;
  type: TileType;
}[] = [
  // Starting position (Slot 0)
  { direction: "up", count: 1, type: "normal" }, // 0 (starting position)

  // Phase 1 (Right 5)
  { direction: "right", count: 1, type: "blue_portal" }, // 1
  { direction: "right", count: 2, type: "normal" }, // 2-3
  { direction: "right", count: 1, type: "blue_portal" }, // 4
  { direction: "right", count: 1, type: "normal" }, // 5

  // Phase 2 (Up 5)
  { direction: "up", count: 3, type: "normal" }, // 6-8
  { direction: "up", count: 1, type: "blue_portal" }, // 9
  { direction: "up", count: 1, type: "normal" }, // 10

  // Phase 3 (Right 5)
  { direction: "right", count: 5, type: "normal" }, // 11-15

  // Phase 4 (Up 5)
  { direction: "up", count: 1, type: "red_portal" }, // 16
  { direction: "up", count: 4, type: "normal" }, // 17-20

  // Phase 5 (Right 5)
  { direction: "right", count: 1, type: "blue_portal" }, // 21
  { direction: "right", count: 4, type: "normal" }, // 22-25

  // Phase 6 (Up 5)
  { direction: "up", count: 2, type: "normal" }, // 26-27
  { direction: "up", count: 1, type: "blue_portal" }, // 28
  { direction: "up", count: 2, type: "normal" }, // 29-30

  // Phase 7 (Right 5)
  { direction: "right", count: 5, type: "normal" }, // 31-35

  // Phase 8 (Up 5)
  { direction: "up", count: 1, type: "blue_portal" }, // 36
  { direction: "up", count: 4, type: "normal" }, // 37-40

  // Phase 9 (Right 5)
  { direction: "right", count: 5, type: "normal" }, // 41-45

  // Phase 10 (Up 5)
  { direction: "up", count: 1, type: "normal" }, // 46
  { direction: "up", count: 1, type: "red_portal" }, // 47
  { direction: "up", count: 3, type: "normal" }, // 48-50

  // Phase 11 (Right 5)
  { direction: "right", count: 1, type: "blue_portal" }, // 51
  { direction: "right", count: 4, type: "normal" }, // 52-55

  // Phase 12 (Up 5)
  { direction: "up", count: 1, type: "red_portal" }, // 56
  { direction: "up", count: 4, type: "normal" }, // 57-60

  // Phase 13 (Right 5)
  { direction: "right", count: 1, type: "normal" }, // 61
  { direction: "right", count: 1, type: "red_portal" }, // 62
  { direction: "right", count: 1, type: "normal" }, // 63
  { direction: "right", count: 1, type: "red_portal" }, // 64
  { direction: "right", count: 1, type: "normal" }, // 65

  // Phase 14 (Up 5)
  { direction: "up", count: 5, type: "normal" }, // 66-70

  // Phase 15 (Right 5)
  { direction: "right", count: 1, type: "blue_portal" }, // 71
  { direction: "right", count: 4, type: "normal" }, // 72-75

  // Phase 16 (Up 5)
  { direction: "up", count: 4, type: "normal" }, // 76-79
  { direction: "up", count: 1, type: "blue_portal" }, // 80

  // Phase 17 (Right 5)
  { direction: "right", count: 5, type: "normal" }, // 81-85

  // Phase 18 (Up 5)
  { direction: "up", count: 1, type: "normal" }, // 86
  { direction: "up", count: 1, type: "red_portal" }, // 87
  { direction: "up", count: 3, type: "normal" }, // 88-90

  // Phase 19 (Right 5)
  { direction: "right", count: 2, type: "normal" }, // 91-92
  { direction: "right", count: 1, type: "red_portal" }, // 93
  { direction: "right", count: 1, type: "normal" }, // 94
  { direction: "right", count: 1, type: "red_portal" }, // 95

  // Phase 20 (Up 5)
  { direction: "up", count: 2, type: "normal" }, // 96-97
  { direction: "up", count: 1, type: "red_portal" }, // 98
  { direction: "up", count: 2, type: "normal" }, // 99-100
];
const directionOffset = (dir: Direction) => {
  const xOffset = TILE_WIDTH * 0.5;
  const yOffset = TILE_HEIGHT / 2.5;

  switch (dir) {
    case "up":
      return { dx: -xOffset, dy: -yOffset };
    case "down":
      return { dx: xOffset, dy: yOffset };
    case "left":
      return { dx: -xOffset, dy: yOffset };
    case "right":
      return { dx: xOffset, dy: -yOffset };
    default:
      return { dx: 0, dy: 0 };
  }
};

const getIsometricPositions = () => {
  const positions: { x: number; y: number; index: number; type: TileType }[] =
    [];
  let x = 0;
  let y = 0;
  let index = 0;

  path.forEach(({ direction, count, type }) => {
    const { dx, dy } = directionOffset(direction);
    for (let i = 0; i < count; i++) {
      positions.push({ x, y, index: index, type });
      x += dx;
      y += dy;
      index++;
    }
  });

  return positions;
};

export default function BoardMobile({
  setTileRef,
  currentPosition,
  setCurrentPosition,
  isLoading,
}: {
  setTileRef: (el: HTMLDivElement | null, index: number) => void;
  currentPosition: number | undefined;
  setCurrentPosition: (position: number) => void;
  isLoading: boolean;
}) {
  const { player, refetch } = useFetchPlayer();
  const slots = getIsometricPositions();
  const currentTile = slots.find((slot) => slot.index === currentPosition);
  const [roll, setRoll] = useState(0);
  const [newPosition, setNewPosition] = useState(0);
  const [multipleRolls, setMultipleRolls] = useState<PlayerMovedEvent[]>([]);
  const [pastPosition, setPastPosition] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [error, setError] = useState("");
  const [showCongratulations, setShowCongratulations] = useState(false);
  const [showNotEnoughRollsModal, setShowNotEnoughRollsModal] = useState(false);

  // Add assets to preload
  const assetsToPreload = [
    { url: tileLightImg, type: "image" as const },
    { url: diceGif, type: "image" as const },
    { url: tileDarkImg, type: "image" as const },
    { url: tileLightBluePortalImg, type: "image" as const },
    { url: tileDarkBluePortalImg, type: "image" as const },
    { url: tileLightRedPortalImg, type: "image" as const },
    { url: tileDarkRedPortalImg, type: "image" as const },
    { url: boardBearImg, type: "image" as const },
    { url: blockImg, type: "image" as const },
    { url: castleImg, type: "image" as const },
    { url: diceImg, type: "image" as const },
    { url: bluePortalIcon, type: "image" as const },
    { url: redPortalIcon, type: "image" as const },
  ];

  const { loadingProgress, isLoading: isLoadingAssets } =
    useAssetPreloader(assetsToPreload);

  const minX = Math.min(...slots.map((s) => s.x));
  const minY = Math.min(...slots.map((s) => s.y));
  const height = Math.max(...slots.map((s) => s.y)) - minY + TILE_HEIGHT + 350;
  const towerWidth =
    Math.max(...slots.map((s) => s.x)) - minX + TILE_WIDTH + BOARD_OFFSET;

  const [openDiceModal, setOpenDiceModal] = useState(false);
  const [showGif, setShowGif] = useState(false);
  const [gifKey, setGifKey] = useState(0);

  const { rollDices } = useRollDices();

  const [selectedRolls, setSelectedRolls] = useState(0);

  useEffect(() => {
    if (player) {
      if (player?.resources.rolls > 0) {
        setSelectedRolls(1);
      } else {
        setSelectedRolls(0);
      }
    }
  }, [player]);
  const hasRolls = player?.resources.rolls && player?.resources.rolls > 0;
  const canAddRoll = hasRolls && selectedRolls < player?.resources.rolls;
  const canTakeRoll = hasRolls && selectedRolls > 1;

  const handleDiceClick = async () => {
    setRoll(0);
    setError("");
    if (!player) return;

    // Check if player has enough rolls
    if (!player.resources.rolls || player.resources.rolls === 0) {
      setShowNotEnoughRollsModal(true);
      return;
    }

    try {
      const rollEvent = await rollDices(selectedRolls);
      if (!rollEvent) return;
      setPastPosition(currentPosition || 0);
      setRoll(Number(rollEvent[rollEvent.length - 1].parsedJson.roll));
      setOpenDiceModal(true);
      setGifKey((prevKey) => prevKey + 1);
      setNewPosition(
        Number(rollEvent[rollEvent.length - 1].parsedJson.new_position)
      );
      setMultipleRolls(rollEvent);

      refetch();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.log(error, "error");
      setOpenDiceModal(false);
      setError(error.message);
    }
  };

  const handleCloseModal = async () => {
    setOpenDiceModal(false);
    setShowGif(false); // Reset GIF state when modal closes
    await refetch();
  };

  useEffect(() => {
    if (openDiceModal) {
      setShowGif(true);
      setShowConfetti(false);
      const timeout = setTimeout(() => {
        setShowGif(false);
        setCurrentPosition(newPosition);
      }, 3000); // hide after 3 seconds
      return () => clearTimeout(timeout);
    }
  }, [newPosition, openDiceModal, setCurrentPosition]);

  // Check if player reached position 100
  useEffect(() => {
    if (currentPosition === 100) {
      setShowCongratulations(true);
    }
  }, [currentPosition]);

  // Check if player has no rolls on initial load
  useEffect(() => {
    if (player && player.resources.rolls === 0) {
      setShowNotEnoughRollsModal(true);
    }
  }, [player]);

  return (
    <Suspense
      fallback={
        <div className="w-full h-full flex items-center justify-center">
          <Spinner />
        </div>
      }
    >
      <div
        className="relative bg-green-100 border border-black p-5 mx-auto h-fit rounded-2xl w-full"
        style={{ height }}
      >
        {isLoadingAssets && (
          <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center z-50 rounded-2xl">
            <p className="text-white font-super-comic text-2xl mb-2">
              Loading game assets... {Math.round(loadingProgress)}%
            </p>
            <div className="w-64 h-6 bg-black/50 rounded-full border-2 border-white p-1">
              <div
                className="h-full bg-[#FFE432] rounded-full transition-all duration-300 ease-out"
                style={{
                  width: `${loadingProgress}%`,
                  boxShadow: "0px 2px 0px #000",
                }}
              />
            </div>
          </div>
        )}
        <img src={castleImg} className="absolute top-0 left-0 z-[116]" />

        <div
          className="relative"
          style={{
            left: `calc(50% - ${towerWidth / 2}px)`,
            width: towerWidth,
          }}
        >
          {slots.map((slot, i) => {
            const isLight = i % 2 === 0;
            const tileSrc =
              slot.type === "blue_portal"
                ? isLight
                  ? tileLightBluePortalImg
                  : tileDarkBluePortalImg
                : slot.type === "red_portal"
                ? isLight
                  ? tileLightRedPortalImg
                  : tileDarkRedPortalImg
                : isLight
                ? tileLightImg
                : tileDarkImg;

            return (
              <div
                key={i + slot.x}
                className="absolute"
                ref={(el) => setTileRef(el, i)}
                style={{
                  left: `${slot.x - minX}px`,
                  top: `${slot.y - minY}px`,
                  width: TILE_WIDTH,
                  height: TILE_HEIGHT,
                }}
              >
                <img
                  src={tileSrc}
                  alt={`Tile ${slot.index}`}
                  style={{
                    width: TILE_WIDTH,
                    height: TILE_HEIGHT,
                    zIndex: 200 - i,
                    position: "absolute",
                    left: BOARD_OFFSET,
                    top: 0,
                  }}
                />
                <img
                  src={blockImg}
                  alt={`block ${slot.index}`}
                  style={{
                    width: TILE_WIDTH,
                    height: TILE_HEIGHT * 3.5,
                    zIndex: 200 - i,
                    position: "absolute",
                    left: BOARD_OFFSET,
                    top: "56%",
                  }}
                />
                {(!currentTile ||
                  (currentTile.index !== slot.index &&
                    slot.type === "normal")) && (
                  <div
                    className={`${Fonts.pip.super_cartoon.h4} absolute z-[200] w-full h-full bottom-[10%] left-[45%]	
                  [text-shadow:0px_3px_0px_#FFF] text-center flex items-center skew-x-12 perspective-600px rotateX-60deg`}
                  >
                    {slot.index}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {isLoading && (
          <div className="top-1/2 left-1/2">
            <Spinner />
          </div>
        )}

        {currentTile && (
          <img
            src={boardBearImg}
            alt="Board Bear"
            className="absolute"
            style={{
              width: 75,
              height: 132,
              left: `calc(50% - ${towerWidth / 2}px + ${
                currentTile.x + BOARD_OFFSET - minX + TILE_WIDTH / 2 - 37.5
              }px)`,
              top: `${currentTile.y - minY + TILE_HEIGHT - 160}px`,
              zIndex: 300,
            }}
          />
        )}
      </div>
      <Modal
        isOpen={openDiceModal}
        closeModal={handleCloseModal}
        wrapperStyle="w-[90vw] max-w-[326px] h-[356px] bg-white rounded-xl p-4"
      >
        <div className="flex flex-col items-center justify-center h-full">
          {showGif && !error ? (
            <img
              src={`${diceGif}?v=${gifKey}`}
              key={gifKey}
              alt="Dice Rolling"
              className="w-32 h-32 sm:w-40 sm:h-40"
            />
          ) : (
            <div className="flex flex-col items-center justify-center">
              <p className="font-funnel-bold text-base sm:text-lg mt-2 sm:mt-5">
                You rolled
              </p>
              <p
                className="font-super-comic text-pip-blue-dark text-[100px] sm:text-[140px]"
                style={{
                  textShadow: "0px 4px 0px #000",
                  WebkitTextStrokeWidth: "4px",
                  WebkitTextStrokeColor: "#FFF",
                }}
              >
                {roll}
              </p>
              <div className="font-funnel-regular text-sm sm:text-lg flex flex-col overflow-y-scroll h-[120px] w-full max-w-[315px] gap-y-2">
                {multipleRolls.map((roll, index) => (
                  <div
                    className={`flex items-center justify-between  
											${
                        roll.parsedJson.landing_floor_type ===
                        LandingFloorTypes.RedPortal
                          ? "border-[#FF3542]"
                          : "border-[#0EAE2E]"
                      }
									 px-2 sm:px-4 py-2 border-[1px] rounded-lg relative`}
                  >
                    {roll.parsedJson.landing_floor_type ===
                    LandingFloorTypes.RedPortal ? (
                      <span className="font-funnel-regular absolute bottom-[-8%] text-xs sm:text-sm left-[25%] sm:left-[33%] text-[#FF3542]">
                        -
                        {index === 0
                          ? Math.abs(
                              Number(roll.parsedJson.new_position) -
                                pastPosition
                            )
                          : Math.abs(
                              Number(
                                multipleRolls[index - 1].parsedJson.new_position
                              ) - Number(roll.parsedJson.new_position)
                            )}{" "}
                        moves down
                      </span>
                    ) : (
                      <span className="font-funnel-regular absolute bottom-[-8%] text-xs sm:text-sm left-[25%] sm:left-[33%] text-[#0EAE2E]">
                        +
                        {index === 0
                          ? Math.abs(
                              Number(roll.parsedJson.new_position) -
                                pastPosition
                            )
                          : Math.abs(
                              Number(
                                multipleRolls[index - 1].parsedJson.new_position
                              ) - Number(roll.parsedJson.new_position)
                            )}{" "}
                        moves up
                      </span>
                    )}
                    <span className="text-lg sm:text-2xl text-pip-blue-base font-funnel-bold">
                      {index === 0
                        ? pastPosition
                        : multipleRolls[index - 1].parsedJson.new_position}
                    </span>
                    <span className="text-xs sm:text-sm">to</span>
                    <span className="text-lg sm:text-2xl text-pip-blue-base font-funnel-bold">
                      {index === 0
                        ? Number(roll.parsedJson.new_position)
                        : Number(
                            multipleRolls[index - 1].parsedJson.new_position
                          ) + Number(roll.parsedJson.roll)}
                    </span>
                    {roll.parsedJson.landing_floor_type ===
                      LandingFloorTypes.BluePortal && (
                      <div className="flex items-center gap-1 sm:gap-2">
                        <img
                          src={bluePortalIcon}
                          className="w-4 h-4 sm:w-6 sm:h-6"
                        />
                        <span className="text-lg sm:text-2xl text-pip-blue-base font-funnel-bold">
                          {roll.parsedJson.new_position}
                        </span>
                      </div>
                    )}
                    {roll.parsedJson.landing_floor_type ===
                      LandingFloorTypes.RedPortal && (
                      <div className="flex items-center gap-1 sm:gap-2">
                        <img
                          src={redPortalIcon}
                          className="w-4 h-4 sm:w-6 sm:h-6"
                        />
                        <span className="text-lg sm:text-2xl text-[#FF3542] font-funnel-bold">
                          {roll.parsedJson.new_position}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              {showConfetti && <ReactConfetti width={326} height={326} />}
            </div>
          )}
        </div>
      </Modal>
      <ErrorModal
        isOpen={error !== ""}
        closeModal={() => setError("")}
        error={error}
      />
      <div
        className="flex items-center gap-1 absolute top-[480px] left-1/2 transform -translate-x-1/2
				z-[50000] bg-white/90 backdrop-blur-sm rounded-xl p-2 border-2 border-pip-blue-dark shadow-lg"
      >
        <div
          className={`font-super-comic text-lg 
					 rounded-full w-8 h-8 flex items-center justify-center ${
             canTakeRoll && currentPosition !== 100
               ? "border-[#163a64] bg-[#0075FF] hover:bg-[#005FCC] text-pip-yellow-base cursor-pointer"
               : "cursor-not-allowed bg-[#97999c] border-[#4e5153] text-pip-gray-200"
           }
					  border-[2px] `}
          onClick={
            canTakeRoll && currentPosition !== 100
              ? () => setSelectedRolls(selectedRolls - 1)
              : undefined
          }
        >
          -
        </div>
        <div
          className={`rounded-xl p-3 border-[2px] relative
					${
            player?.resources.rolls &&
            player?.resources.rolls > 0 &&
            currentPosition !== 100
              ? "bg-[#0075FF] hover:bg-[#005FCC] hover:cursor-pointer border-[#005FCC]"
              : "cursor-not-allowed bg-[#97999c] border-[#4e5153]"
          }`}
          onClick={
            currentPosition !== 100
              ? player?.resources.rolls &&
                player?.resources.rolls > 0 &&
                selectedRolls > 0
                ? handleDiceClick
                : () => setShowNotEnoughRollsModal(true)
              : () => null
          }
        >
          <div
            className="absolute font-super-comic -top-[12px] right-0 text-sm"
            style={{
              textShadow: "0px 2px 0px #000",
              WebkitTextStrokeWidth: "1px",
              WebkitTextStrokeColor: "#FFF",
            }}
          >
            X{selectedRolls}
          </div>
          <img src={diceImg} className="w-6 h-6" />
        </div>

        <div
          className={`font-super-comic text-lg 
					 rounded-full w-8 h-8 flex items-center justify-center ${
             canAddRoll && currentPosition !== 100
               ? "border-[#163a64] bg-[#0075FF] hover:bg-[#005FCC] text-pip-yellow-base cursor-pointer"
               : "cursor-not-allowed bg-[#97999c] border-[#4e5153] text-pip-gray-200"
           }
					  border-[2px] `}
          onClick={
            canAddRoll && currentPosition !== 100
              ? () => setSelectedRolls(selectedRolls + 1)
              : undefined
          }
        >
          +
        </div>
      </div>
      {/* {player?.resources.rolls && player.resources.rolls > 1 && (
        <p
          className="font-super-comic text-red-600"
          style={{
            textShadow: "0px 4px 0px #000",
            WebkitTextStrokeWidth: "0.2px",
            WebkitTextStrokeColor: "#FFF",
          }}
        >
          {player?.resources.rolls}
        </p>
      )} */}

      {/* Congratulations Modal */}
      {showCongratulations && (
        <div className="fixed inset-0 flex items-center justify-center z-[1000] pointer-events-none p-4">
          <div
            className="bg-white rounded-2xl p-6 w-full max-w-sm text-center 
					relative pointer-events-auto shadow-2xl border-4 border-pip-blue-dark"
          >
            <ReactConfetti width={300} height={200} />
            <div className="mb-4">
              <h1
                className="font-super-comic text-xl text-pip-blue-dark mb-3"
                style={{
                  textShadow: "0px 2px 0px #000",
                  WebkitTextStrokeWidth: "1px",
                  WebkitTextStrokeColor: "#FFF",
                }}
              >
                🎉 CONGRATULATIONS! 🎉
              </h1>
              <p className="font-funnel-bold text-sm text-pip-blue-base mb-3">
                You've completed the Tower!
              </p>
              <p className="font-funnel-regular text-xs text-gray-700">
                The next tower is coming soon...
              </p>
            </div>
            <div className="text-center">
              <p className="font-funnel-regular text-xs text-gray-500">
                Stay tuned for more exciting challenges!
              </p>
            </div>
          </div>
        </div>
      )}

      <NotEnoughRollsModal
        isOpen={showNotEnoughRollsModal}
        closeModal={() => setShowNotEnoughRollsModal(false)}
        zIndex={100003}
      />
    </Suspense>
  );
}
