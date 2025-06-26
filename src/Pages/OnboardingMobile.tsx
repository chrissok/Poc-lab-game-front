import { useEffect, useState } from "react";
import onboardingImg1 from "./onboarding-1.png";
import onboardingImg2 from "./onboarding-2.png";
import onboardingImg3 from "./onboarding-3.png";
import onboardingImg4 from "./onboarding-4.png";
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
import background from "@/Pages/Home/background_mobile.png";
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

// Onboarding content data
const onboardingContent = [
  {
    image: onboardingImg1,
    title: "Complete Quests",
    description:
      "Send Pip on quick missions or longer journeys to earn XP, collect items, and uncover the tower's secrets. Some quests are instant. Others take time. All of them matter.",
  },
  {
    image: onboardingImg2,
    title: "Level Up Your Skills",
    description:
      "Rack up XP to unlock new levels, boost your stats (Sweet, Salty, Sour, Umami), and access tougher, and more rewarding challenges.",
  },
  {
    image: onboardingImg3,
    title: "Climb the Tower",
    description:
      "Every week, the tower resets but the challenge stays. Roll the dice, dodge traps, climb faster than the rest, and claim your spot at the top. Lola's counting on you.",
  },
  {
    image: onboardingImg4,
    title: "Stack Gold",
    description:
      "Complete Quests, climb the tower and earn shiny gold. Use it in game to help you complete challenges, or save it for what's coming next…",
  },
];

function OnboardingMobile({
  setCloseOnboarding,
}: {
  setCloseOnboarding: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const { refetch, player, isLoading } = useFetchPlayer();
  const account = useCurrentAccount();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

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

  // Auto-advance slides every 4 seconds
  useEffect(() => {
    if (player && !isLoadingAssets) {
      const interval = setInterval(() => {
        setIsTransitioning(true);
        setTimeout(() => {
          setCurrentSlide((prev) => (prev + 1) % onboardingContent.length);
          setIsTransitioning(false);
        }, 300); // Half of the transition duration
      }, 4000);

      return () => clearInterval(interval);
    }
  }, [player, isLoadingAssets]);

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
      <div className="flex">
        <div className="w-full relative flex-col">
          {/* Background image with fade transition */}
          <img
            src={onboardingContent[currentSlide].image}
            className={`absolute h-screen object-cover border-r-[1px] border-r-[#f0b562] -z-10 transition-opacity duration-1000 ease-in-out ${
              isTransitioning ? "opacity-0" : "opacity-100"
            }`}
          />
          <div className="h-[50vh]"></div>
          {player && !isLoadingAssets && (
            <div
              style={{
                textShadow: "0px 1px 0px #000",
                WebkitTextStrokeWidth: "1px",
                WebkitTextStrokeColor: "#000",
              }}
              className={`bg-pip-yellow-base mb-16 rounded-lg text-center mx-auto font-super-comic text-pip-white text-xl
              hover:bg-[#E6E6E6] ${Events.Hover} transition-all duration-300 ease-in-out p-6 text-nowrap	
              w-[240px] h-[40px] border-pip-yellow-dark border-[2px] flex items-center justify-center`}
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
          {/* Content with fade transition */}
          <div
            className={`flex flex-col px-6 text-center transition-opacity duration-600 ease-in-out ${
              isTransitioning ? "opacity-0" : "opacity-100"
            }`}
          >
            <h1
              className="text-white font-super-comic text-4xl gap-y-3"
              style={{
                textShadow: "0px 1px 0px #000",
                WebkitTextStrokeWidth: "1px",
                WebkitTextStrokeColor: "#000",
              }}
            >
              {onboardingContent[currentSlide].title}
            </h1>
            <p className="font-funnel-medium text-white text-lg bg-yellow-800/70 p-4 rounded-lg mt-5">
              {onboardingContent[currentSlide].description}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default OnboardingMobile;
