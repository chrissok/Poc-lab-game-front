// usePlayerBoard.ts
import { useQuery } from "@tanstack/react-query";
import { PlayerData } from "@/Actions/PlayerBoard";
import { fetchPlayersLeaderboard } from "@/Actions/PlayersLeaderBoard";

export const usePlayerLeaderboard = () => {
  return useQuery<PlayerData[]>({
    queryKey: ["playerLeaderboard"],
    queryFn: () => fetchPlayersLeaderboard(),
  });
};
