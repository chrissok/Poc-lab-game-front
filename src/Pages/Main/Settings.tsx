import usePlayer from "@/Hooks/usePlayer";
import profileBear from "./profile_bear.png";
import { truncateAddress } from "@/Utils/format";
import LevelProgressBar from "@/Components/LevelProgressBar";
import { useDisconnectWallet } from "@mysten/dapp-kit";
import CopySvg from "./CopySvg";
import toast from "react-hot-toast";

function Settings() {
  const { player } = usePlayer();
  const { mutate: disconnect } = useDisconnectWallet();

  return (
    <div className="flex flex-col items-center gap-y-4">
      <div className="text-center font-super-comic text-xl border-b pt-6 pb-4 w-full">
        Profile
      </div>
      <img src={profileBear} />
      <div className="font-super-comic text-xl flex">
        {truncateAddress(player.id)}

        <button
          onClick={() => {
            navigator.clipboard.writeText(player.id);
            toast.success("Address copied to clipboard!");
          }}
          className="ml-1 hover:opacity-80 transition-opacity"
          title="Copy address"
        >
          <CopySvg color="black" />
        </button>
      </div>
      <div className="flex justify-center w-full">
        <p className="font-super-comic text-xl">Level {player.level}</p>
      </div>
      <div className="">
        <LevelProgressBar />
      </div>
      <div
        className={`p-2 bg-pip-gray-100 border-[2px] border-[#FFFFFF66] w-[90%] text-center 
			font-funnel-bold rounded-xl cursor-pointer hover:bg-pip-gray-200`}
        onClick={() => disconnect()}
      >
        Log Out
      </div>
    </div>
  );
}

export default Settings;
