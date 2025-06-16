import { useEffect, useState } from "react";
import onboardingImg1 from "./onboarding-1.png";
import onboardingImg2 from "./onboarding-2.png";
import onboardingImg3 from "./onboarding-3.png";
import onboardingImg4 from "./onboarding-4.png";
import useFetchPlayer from "@/Hooks/useFetchPlayer";
import { useCurrentAccount } from "@mysten/dapp-kit";
import { mintPlayer } from "@/Actions/MintPlayer";
import ErrorModal from "@/Components/ErrorModal";
import onboardingBg from "./onboarding-bg.png";
import { useAssetPreloader } from "@/Utils/preloader";

// Import all game assets
import tileLightImg from "@/Pages/Tower/slot_light.png";
import diceGif from "@/Pages/Tower/dice-animation.gif";
import tileDarkImg from "@/Pages/Tower/slot_dark.png";
import tileLightBluePortalImg from "@/Pages/Tower/light_portal_blue.png";
import tileDarkBluePortalImg from "@/Pages/Tower/dark_portal_blue.png";
import tileLightRedPortalImg from "@/Pages/Tower/red_portal_light.png";
import tileDarkRedPortalImg from "@/Pages/Tower/red_portal_dark.png";
import boardBearImg from "@/Pages/Tower/board_bear.png";
import blockImg from "@/Pages/Tower/block.png";
import castleImg from "@/Pages/Tower/castle.png";
import diceImg from "@/Pages/Tower/dice_small.png";
import bluePortalIcon from "@/Pages/Tower/portal_blue_icon.png";
import redPortalIcon from "@/Pages/Tower/red_portal_icon.png";
import background from "@/Pages/Home/background.png";
import avatar from "@/Pages/Home/bear.png";
import dice from "@/Pages/Home/dice.png";
import batteryIcon from "@/Pages/Home/battery-icon.png";
import focusIcon from "@/Pages/Home/focus-icon.png";
import smallCoin from "@/Pages/Home/small_coin.png";
import bigCoin from "@/Pages/Home/big-coin.png";
import lemon from "@/Pages/Home/lemon.png";
import salt from "@/Pages/Home/salt.png";
import chilly from "@/Pages/Home/chilly.png";
import sweet from "@/Pages/Home/sweet.png";
import questBg from "@/Pages/Home/QuestMenu/quest-header.png";
import xpIcon from "@/Pages/Home/QuestMenu/flame.png";
import focusBig from "@/Pages/Home/QuestMenu/focus-big.png";
import diamond from "@/Pages/Home/LevelUp/diamond.png";
import bigBattery from "@/Pages/Home/QuestMenu/big-battery.png";
import chestIcon from "@/Pages/Home/QuestSlots/big_chest.png";
import blue_background from "@/Pages/Home/QuestSlots/blue-background.png";
import lightningIcon from "@/Pages/Home/QuestSlots/lightning.png";

function Onboarding({
  setCloseOnboarding,
}: {
  setCloseOnboarding: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const { refetch, player, isLoading } = useFetchPlayer();
  const account = useCurrentAccount();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Create array of all assets to preload
  const assetsToPreload = [
    { url: onboardingImg1, type: "image" as const },
    { url: onboardingImg2, type: "image" as const },
    { url: onboardingImg3, type: "image" as const },
    { url: onboardingImg4, type: "image" as const },
    { url: onboardingBg, type: "image" as const },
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
    { url: background, type: "image" as const },
    { url: avatar, type: "image" as const },
    { url: dice, type: "image" as const },
    { url: batteryIcon, type: "image" as const },
    { url: focusIcon, type: "image" as const },
    { url: smallCoin, type: "image" as const },
    { url: bigCoin, type: "image" as const },
    { url: lemon, type: "image" as const },
    { url: salt, type: "image" as const },
    { url: chilly, type: "image" as const },
    { url: sweet, type: "image" as const },
    { url: questBg, type: "image" as const },
    { url: xpIcon, type: "image" as const },
    { url: focusBig, type: "image" as const },
    { url: diamond, type: "image" as const },
    { url: bigBattery, type: "image" as const },
    { url: chestIcon, type: "image" as const },
    { url: blue_background, type: "image" as const },
    { url: lightningIcon, type: "image" as const },
  ];

  const { loadingProgress, isLoading: isLoadingAssets } =
    useAssetPreloader(assetsToPreload);

  useEffect(() => {
    if (player || isLoading) return;

    const handleMintPlayer = async () => {
      setLoading(true);

      try {
        if (!account) {
          throw new Error("No wallet connected");
        }
        await mintPlayer(account.address);

        await refetch(); // Refresh player data after minting
        setLoading(false);

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (err: any) {
        setError(err.message);
        setLoading(false);
      }
    };
    handleMintPlayer();
  }, [account, refetch, player, isLoading]);

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-around relative"
      style={{
        backgroundImage: `url(${onboardingBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <ErrorModal
        closeModal={() => setError("")}
        isOpen={error !== ""}
        error={error}
      />
      <div className=""></div>
      <div className=" flex flex-col items-center justify-center gap-y-4">
        <h1
          className="text-5xl font-super-comic text-black text-center drop-shadow-lg mt-8 mb-4"
          style={{
            textShadow: "0px 4px 0px #fff",
            WebkitTextStrokeWidth: "1px",
            WebkitTextStrokeColor: "#FFF",
          }}
        >
          How to Play
        </h1>
        {player && !isLoadingAssets && (
          <button
            onClick={() => {
              setCloseOnboarding(true);
            }}
            className="bg-[#FFE432] hover:bg-yellow-100 text-[#632B02] transition-all duration-300 ease-in-out hover:scale-105
				font-funnel-bold py-4 px-8 border-2 border-[#632B02] rounded-xl mb-8 text-xl"
          >
            Start Playing
          </button>
        )}
      </div>
      {/* Loading and Start Playing button overlays */}
      <div className="flex flex-col items-center justify-center gap-y-4">
        {(loading || !player || isLoadingAssets) && (
          <div className="flex flex-col items-center justify-center gap-y-4">
            <p
              className="text-white font-super-comic text-2xl mb-2"
              style={{
                textShadow: "0px 1px 0px #000",
                WebkitTextStrokeWidth: "1px",
                WebkitTextStrokeColor: "#000",
              }}
            >
              {isLoadingAssets
                ? `Loading assets... ${Math.round(loadingProgress)}%`
                : "Pips are loading!..."}
            </p>
            {isLoadingAssets && (
              <div className="w-64 h-6 bg-black/50 rounded-full border-2 border-white p-1">
                <div
                  className="h-full bg-[#FFE432] rounded-full transition-all duration-300 ease-out"
                  style={{
                    width: `${loadingProgress}%`,
                    boxShadow: "0px 2px 0px #000",
                  }}
                />
              </div>
            )}
            <div className="flex flex-row gap-2 mt-2">
              <div className="w-3 h-3 rounded-full bg-white animate-bounce"></div>
              <div className="w-3 h-3 rounded-full bg-white animate-bounce [animation-delay:-.3s]"></div>
              <div className="w-3 h-3 rounded-full bg-white animate-bounce [animation-delay:-.5s]"></div>
            </div>
          </div>
        )}
      </div>
      <div className="flex flex-row gap-8 mb-8 z-10">
        {/* Card 1 */}
        <div className="bg-black/70 rounded-2xl shadow-lg w-72 h-[541px] flex flex-col justify-end items-center p-6 relative border-4 border-black">
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-[1] rounded-xl h-[537px]"></div>
          <img
            src={onboardingImg1}
            className="w-[296px] h-[534px] object-cover rounded-xl mb-4 absolute top-0 left-0 z-0"
            alt="Complete Quests"
          />
          <div className="z-10">
            <h2 className="text-white font-super-comic text-2xl mb-2 z-10 text-center">
              COMPLETE QUESTS
            </h2>
            <p className="text-white text-center font-funnel-regular z-10">
              Send Pip on quick missions or longer journeys to earn XP, collect
              items, and uncover the tower's secrets. Some quests are instant.
              Others take time. All of them matter.
            </p>
          </div>
        </div>
        {/* Card 2 */}
        <div className="bg-black/70 rounded-2xl shadow-lg w-72 flex flex-col justify-end items-center p-6 relative border-4 border-black">
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-[1] rounded-xl h-[537px]"></div>
          <img
            src={onboardingImg2}
            className="w-[296px] h-[534px] object-cover rounded-xl mb-4 absolute top-0 left-0 z-0"
            alt="Level Up Your Skills"
          />
          <div className="z-10">
            <h2 className="text-white font-super-comic text-2xl mb-2 z-10 text-center">
              LEVEL UP YOUR SKILLS
            </h2>
            <p className="text-white text-center font-funnel-regular z-10">
              Rack up XP to unlock new levels, boost your stats (Sweet, Salty,
              Sour, Umami), and access tougher, and more rewarding challenges.
            </p>
          </div>
        </div>
        {/* Card 3 */}
        <div className="bg-black/70 rounded-2xl shadow-lg w-72 flex flex-col justify-end items-center p-6 relative border-4 border-black">
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-[1] rounded-xl h-[537px]"></div>
          <img
            src={onboardingImg3}
            className="w-[296px] h-[534px] object-cover rounded-xl mb-4 absolute top-0 left-0 z-0"
            alt="Climb the Tower"
          />
          <div className="z-10">
            <h2 className="text-white font-super-comic text-2xl mb-2 z-10 text-center">
              CLIMB THE TOWER
            </h2>
            <p className="text-white text-center font-funnel-regular z-10">
              Every week, the tower resets but the challenge stays. Roll the
              dice, dodge traps, climb faster than the rest, and claim your spot
              at the top. Lola's counting on you.
            </p>
          </div>
        </div>
        {/* Card 4 */}
        <div className="bg-black/70 rounded-2xl shadow-lg w-72 flex flex-col justify-end items-center p-6 relative border-4 border-black">
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-[1] rounded-xl h-[537px]"></div>
          <img
            src={onboardingImg4}
            className="w-[296px] h-[534px] object-cover rounded-xl mb-4 absolute top-0 left-0 z-0"
            alt="Stack Gold"
          />
          <div className="z-10">
            <h2 className="text-white font-super-comic text-2xl mb-2 z-10 text-center">
              STACK GOLD
            </h2>
            <p className="text-white text-center font-funnel-regular z-10">
              Complete Quests, climb the tower and earn shiny gold. Use it in
              game to help you complete challenges, or save it for what's coming
              next…
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Onboarding;
