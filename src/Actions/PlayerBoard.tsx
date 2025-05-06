export type PlayerData = {
  created_at: number;
  last_updated: number;
  level: number;
  player_address: string;
  player_id: string;
  position: number;
  xp: number;
};

export const fetchPlayerBoard = async (id: string): Promise<PlayerData> => {
  try {
    const response = await fetch(
      `${import.meta.env.VITE_INDEXER_API}/players/${id}`
    );
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    return response.json();
  } catch (error: unknown) {
    throw new Error(error as string);
  }
};
