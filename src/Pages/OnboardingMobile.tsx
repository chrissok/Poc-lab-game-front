import { useEffect, useState } from "react";
import Spinner from "@/Components/Spinner";
import onboardingImg1 from "./onboarding-1.png";
import useFetchPlayer from "@/Hooks/useFetchPlayer";
import { useCurrentAccount } from "@mysten/dapp-kit";
import { mintPlayer } from "@/Actions/MintPlayer";
import ErrorModal from "@/Components/ErrorModal";
import { Events } from "@/TwClassnames/Events";

function OnboardingMobile({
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
          <div
            className={`bg-pip-yellow-base mb-16 rounded-lg text-center mx-auto
						hover:bg-[#E6E6E6] ${Events.Hover} transition-all duration-300 ease-in-out
				w-[200px] h-[34px] border-pip-yellow-dark border-[2px] flex items-center justify-center`}
            onClick={() => setCloseOnboarding(true)}
          >
            Start Playing!
          </div>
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
