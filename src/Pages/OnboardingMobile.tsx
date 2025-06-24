import { useEffect, useState } from "react";
import Spinner from "@/Components/Spinner";
import onboardingImg1 from "./onboarding-1.png";
import useFetchPlayer from "@/Hooks/useFetchPlayer";
import { useCurrentAccount } from "@mysten/dapp-kit";
import { mintPlayer } from "@/Actions/MintPlayer";
import ErrorModal from "@/Components/ErrorModal";
import { Events } from "@/TwClassnames/Events";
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
import background from "@/Pages/Home/background.png";
import avatar from "@/Pages/Home/bear.png";
import focusIcon from "@/Pages/Home/focus-icon.png";
import bigCoin from "@/Pages/Home/big-coin.png";
import lemon from "@/Pages/Home/lemon.png";
import salt from "@/Pages/Home/salt.png";
import chilly from "@/Pages/Home/chilly.png";
import sweet from "@/Pages/Home/sweet.png";
import questBg from "@/Pages/Home/QuestMenu/quest-header.png";
import chestIcon from "@/Pages/Home/QuestSlots/big_chest.png";
import blue_background from "@/Pages/Home/QuestSlots/blue-background.png";

function OnboardingMobile({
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
    { url: tileLightImg, type: "image" as const },
    { url: diceGif, type: "image" as const },
    { url: tileDarkImg, type: "image" as const },
    { url: tileLightBluePortalImg, type: "image" as const },
    { url: tileDarkBluePortalImg, type: "image" as const },
    { url: tileLightRedPortalImg, type: "image" as const },
    { url: tileDarkRedPortalImg, type: "image" as const },
    { url: boardBearImg, type: "image" as const },
    { url: blockImg, type: "image" as const },
    { url: background, type: "image" as const },
    { url: avatar, type: "image" as const },
    { url: focusIcon, type: "image" as const },
    { url: bigCoin, type: "image" as const },
    { url: lemon, type: "image" as const },
    { url: salt, type: "image" as const },
    { url: chilly, type: "image" as const },
    { url: sweet, type: "image" as const },
    { url: questBg, type: "image" as const },
    { url: chestIcon, type: "image" as const },
    { url: blue_background, type: "image" as const },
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
    <>
      <ErrorModal
        closeModal={() => setError("")}
        isOpen={error !== ""}
        error={error}
      />
      <div className="absolute left-[49%] bottom-1/2">
        {loading && <Spinner />}
      </div>
      <div className="flex">
        <div className="w-full relative flex-col">
          <img
            src={onboardingImg1}
            className="absolute h-screen object-cover border-r-[1px] border-r-[#f0b562] -z-10"
          />
          <div className="h-[50vh]"></div>
          {player && !isLoadingAssets && (
            <div
              className={`bg-pip-yellow-base mb-16 rounded-lg text-center mx-auto
              hover:bg-[#E6E6E6] ${Events.Hover} transition-all duration-300 ease-in-out
              w-[200px] h-[34px] border-pip-yellow-dark border-[2px] flex items-center justify-center`}
              onClick={() => setCloseOnboarding(true)}
            >
              Start Playing!
            </div>
          )}
          {(loading || !player || isLoadingAssets) && (
            <div className="flex flex-col items-center justify-center gap-y-4 mb-16">
              <p
                className="text-white font-super-comic text-xl mb-2"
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
                <div className="w-48 h-4 bg-black/50 rounded-full border-2 border-white p-1">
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
                <div className="w-2 h-2 rounded-full bg-white animate-bounce"></div>
                <div className="w-2 h-2 rounded-full bg-white animate-bounce [animation-delay:-.3s]"></div>
                <div className="w-2 h-2 rounded-full bg-white animate-bounce [animation-delay:-.5s]"></div>
              </div>
            </div>
          )}
          <div className="flex flex-col px-6 text-center ">
            <h1 className="text-white font-super-comic text-4xl gap-y-3">
              Complete Quests
            </h1>
            <p className="font-funnel-regular text-white">
              Embark on an unforgettable adventure. Your journey .
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default OnboardingMobile;
