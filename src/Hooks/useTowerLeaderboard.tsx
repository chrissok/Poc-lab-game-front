// usePlayerBoard.ts
import { useQuery } from "@tanstack/react-query";
import {
  fetchTowerLeaderboard,
  TowerLeaderboardData,
} from "@/Actions/TowerLeaderBoard";

export const useTowerLeaderboard = () => {
  return useQuery<TowerLeaderboardData[]>({
    queryKey: ["towerLeaderboard"],
    queryFn: () => fetchTowerLeaderboard(),
  });
};
