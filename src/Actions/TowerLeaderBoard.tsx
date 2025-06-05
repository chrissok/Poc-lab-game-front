import { towerObjectId } from "@/smartContractInterface";

export type TowerLeaderboardData = {
  landing_floor_type: number;
  player_id: number;
  position: number;
};

export const fetchTowerLeaderboard = async (): Promise<
  TowerLeaderboardData[]
> => {
  try {
    const response = await fetch(
      `${import.meta.env.VITE_INDEXER_API}/towers/${towerObjectId}/leaderboard`
    );
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    return response.json();
  } catch (error: unknown) {
    throw new Error(error as string);
  }
};
