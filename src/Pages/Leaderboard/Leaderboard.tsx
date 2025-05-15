import Spinner from "@/Components/Spinner";
import { usePlayerLeaderboard } from "@/Hooks/usePlayersLeaderboard";
import { truncateAddress } from "@/Utils/format";

function Leaderboard() {
  const { data: playersLeaderBoard, isLoading: isLoadingLeaderboard } =
    usePlayerLeaderboard();

  return (
    <div className="rounded-2xl bg-gradient-to-b from-[#f9fbff] to-[#c6e1ff] pt-12 h-screen">
      <div className="flex flex-col gap-4 bg-white w-[80%] mx-auto rounded-t-2xl">
        <div className="w-full bg-pip-gray-100 flex justify-between items-center px-4 py-2 rounded-t-2xl">
          <div className=""></div>
          <div className="font-funnel-medium text-pip-dark-400">PLAYER</div>
          <div className="font-funnel-medium text-pip-dark-400">XP</div>
          <div className="font-funnel-medium text-pip-dark-400">LEVEL</div>
          <div className="font-funnel-medium text-pip-dark-400">RANK</div>
        </div>
        {isLoadingLeaderboard ? (
          <Spinner />
        ) : (
          playersLeaderBoard?.map((player, i) => (
            <div
              key={i}
              className="p-4 flex bg-white justify-between items-center"
            >
              <div className="w-10 h-10 rounded-full bg-pip-blue-dark"></div>
              <p className="font-funnel-medium text-base">
                {truncateAddress(player.player_address)}
              </p>
              <p className="font-funnel-medium text-base text-center">
                {player.xp}
              </p>
              <p className={`font-funnel-medium`}>{player.level}</p>
              <p className={`font-funnel-medium`}>{player.position}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Leaderboard;
