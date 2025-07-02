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
    <div className="rounded-2xl bg-gradient-to-b to-[#f9fbff] from-[#c6e1ff] pt-12 h-screen">
      <div className="p-4 flex bg-white justify-between items-center w-[82%] mx-auto rounded-xl mb-10">
        {/* <div className="w-10 h-10 rounded-full bg-pip-blue-dark"></div> */}
        <p className="font-funnel-medium text-base w-24 text-center">
          {truncateAddress(player?.id || "")}
        </p>
        <p className="font-funnel-medium text-base w-24 text-center">
          {player?.xp}
        </p>
        <p className="font-funnel-medium w-24 text-center">{player?.level}</p>
      </div>

      <div className="flex flex-col gap-4 bg-white w-[80%] mx-auto rounded-t-2xl">
        <div className="w-full bg-pip-gray-100 flex justify-between items-center px-4 py-2 rounded-t-2xl">
          <div className="font-funnel-medium text-pip-dark-400 w-24">
            PLAYER
          </div>
          <div className="font-funnel-medium text-pip-dark-400 w-24 text-center">
            XP
          </div>
          <div className="font-funnel-medium text-pip-dark-400 w-24 text-center">
            LEVEL
          </div>
        </div>

        {/* Scrollable player list */}
        <div className="overflow-y-auto h-[70vh]">
          {isLoadingLeaderboard ? (
            <Spinner />
          ) : (
            sortedPlayers?.map((leaderboardPlayer, i) => (
              <div
                key={i}
                className={`p-4 flex justify-between items-center border-b ${
                  leaderboardPlayer.player_id === player?.id
                    ? "bg-pip-blue-dark text-white rounded-xl"
                    : "bg-white"
                }`}
              >
                {/* <div className="w-10 h-10 rounded-full bg-pip-blue-dark"></div> */}
                <p className="font-funnel-medium text-base w-24 text-center">
                  {truncateAddress(leaderboardPlayer.player_id)}
                </p>
                <p className="font-funnel-medium text-base w-24 text-center">
                  {leaderboardPlayer.xp}
                </p>
                <p className="font-funnel-medium w-24 text-center">
                  {leaderboardPlayer.level}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Leaderboard;
