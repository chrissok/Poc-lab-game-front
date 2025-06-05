import Spinner from "@/Components/Spinner";
import useFetchPlayer from "@/Hooks/useFetchPlayer";
import { usePlayerLeaderboard } from "@/Hooks/usePlayersLeaderboard";
import { truncateAddress } from "@/Utils/format";

function Leaderboard() {
  const { player } = useFetchPlayer();
  const { data: playersLeaderBoard, isLoading: isLoadingLeaderboard } =
    usePlayerLeaderboard();

  const sortedPlayers = playersLeaderBoard
    ?.slice() // make a shallow copy to avoid mutating original
    .sort((a, b) => {
      if (b.level !== a.level) {
        return b.level - a.level;
      }
      return b.xp - a.xp;
    });

  return (
    <div className="rounded-2xl bg-gradient-to-b from-[#f9fbff] to-[#c6e1ff] pt-12 h-screen">
      <div className="p-4 flex bg-white justify-between items-center w-[98%] mx-auto rounded-xl mb-10">
        <div className="w-10 h-10 rounded-full bg-pip-blue-dark"></div>
        <p className="font-funnel-medium text-base text-center">
          {truncateAddress(player?.id || "")}
        </p>
        <p className="font-funnel-medium text-base text-center">{player?.xp}</p>
        <p className="font-funnel-medium text-center">{player?.level}</p>
      </div>
      <div className="flex flex-col gap-4 bg-white w-[95%] mx-auto rounded-t-2xl">
        <div className="w-full bg-pip-gray-100 flex justify-end items-center px-4 py-2 rounded-t-2xl gap-6">
          <div className=""></div>
          <div className="font-funnel-medium text-pip-dark-400 mr-4">
            PLAYER
          </div>
          <div className="font-funnel-medium text-pip-dark-400">XP</div>
          <div className="font-funnel-medium text-pip-dark-400">LEVEL</div>
        </div>

        {/* Scrollable player list */}
        <div className="overflow-y-auto h-[60vh]">
          {isLoadingLeaderboard ? (
            <Spinner />
          ) : (
            sortedPlayers?.map((player, i) => (
              <div
                key={i}
                className="p-4 flex bg-white justify-between items-center border-b"
              >
                <div className="w-10 h-10 rounded-full bg-pip-blue-dark"></div>
                <p className="font-funnel-medium text-base">
                  {truncateAddress(player.player_address)}
                </p>
                <p className="font-funnel-medium text-base text-center">
                  {player.xp}
                </p>
                <p className="font-funnel-medium">{player.level}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Leaderboard;
