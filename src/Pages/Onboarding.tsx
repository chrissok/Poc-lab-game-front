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

function Onboarding({
  setCloseOnboarding,
}: {
  setCloseOnboarding: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const { refetch, player, isLoading } = useFetchPlayer();
  const account = useCurrentAccount();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (player || isLoading) return;

    const handleMintPlayer = async () => {
      setLoading(true);

      try {
        if (!account) {
          throw new Error("No wallet connected");
        }
        await mintPlayer(account.address);
        console.log(isLoading, "isLoading");

        console.log(player);

        console.log("loading");

        await refetch(); // Refresh player data after minting
        setLoading(false);
        console.log(player);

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
      <div className="absolute left-[40.5%] bottom-1/2 z-[1000]">
        {(loading || !player) && (
          <div className="flex flex-col items-center justify-center gap-y-4">
            <p
              className="text-white font-super-comic text-2xl"
              style={{
                textShadow: "0px 1px 0px #000",
                WebkitTextStrokeWidth: "1px",
                WebkitTextStrokeColor: "#000",
              }}
            >
              Creating character...
            </p>
            <div className="flex flex-row gap-2">
              <div className="w-3 h-3 rounded-full bg-white animate-bounce"></div>
              <div className="w-3 h-3 rounded-full bg-white animate-bounce [animation-delay:-.3s]"></div>
              <div className="w-3 h-3 rounded-full bg-white animate-bounce [animation-delay:-.5s]"></div>
            </div>
          </div>
        )}
      </div>
      <div className="flex">
        <div className="w-1/4 relative flex-colF">
          <img
            src={onboardingImg1}
            className="absolute h-screen object-cover border-r-[1px] border-r-[#f0b562] -z-10"
          />
          <div className="h-[85vh]"></div>
          <div className="flex flex-col px-6 text-center">
            <h1 className="text-white font-super-comic text-4xl gap-y-3">
              Complete Quests
            </h1>
            <p className="font-funnel-regular text-white">
              Embark on an unforgettable adventure. Your journey .
            </p>
          </div>
        </div>

        <div className="w-1/4 relative">
          <img
            src={onboardingImg2}
            className="absolute h-screen object-cover border-r-[1px] border-r-[#f0b562] -z-10"
          />
          <div className="h-[85vh]"></div>
          <div className="flex flex-col px-6 text-center">
            <h1 className="text-white font-super-comic text-4xl gap-y-3">
              Take on Weekly Challenge
            </h1>
            <p className="font-funnel-regular text-white">
              Embark on an unforgettable adventure. Your journey .
            </p>
          </div>
        </div>

        <div className="w-1/4 relative">
          <img
            src={onboardingImg3}
            className="absolute h-screen object-cover border-r-[1px] border-r-[#f0b562] -z-10"
          />
          <div className="h-[85vh]"></div>
          <div className="flex flex-col px-6 text-center gap-y-3">
            <h1 className="text-white font-super-comic text-4xl">
              Refer friends & earn
            </h1>
            <p className="font-funnel-regular text-white">
              Embark on an unforgettable adventure. Your journey .
            </p>
          </div>
        </div>

        <div className="w-1/4 relative">
          <img
            src={onboardingImg4}
            className="absolute h-screen object-cover -z-10"
          />
          <div className="h-[85vh]"></div>
          <div className="flex flex-col px-6 text-center gap-y-3">
            <h1 className="text-white font-super-comic text-4xl">PIP Gold</h1>
            <p className="font-funnel-regular text-white">
              Embark on an unforgettable adventure. Your journey .
            </p>
          </div>
        </div>
        {player && (
          <div
            className={`bg-pip-blue-base mt-2 rounded-lg text-center text-2xl hover:scale-105
						hover:bg-blue-400 ${Events.Hover} transition-all duration-300 ease-in-out font-super-comic
				w-[250px] top-1/2 left-[45%] h-[80px] border-pip-blue-dark border-4 flex items-center justify-center absolute`}
            onClick={() => {
              setCloseOnboarding(true);
            }}
            style={{
              textShadow: "0px 1px 0px #000",
              WebkitTextStrokeWidth: "1px",
              WebkitTextStrokeColor: "#FFF",
            }}
          >
            Start Playing!
          </div>
        )}
      </div>
    </>
  );
}

export default Onboarding;
