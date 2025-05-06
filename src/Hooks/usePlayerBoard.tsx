// usePlayerBoard.ts
import { useQuery } from "@tanstack/react-query";
import { fetchPlayerBoard, PlayerData } from "@/Actions/PlayerBoard";

export const usePlayerBoard = (id: string) => {
  return useQuery<PlayerData>({
    queryKey: ["playerBoard", id],
    queryFn: () => fetchPlayerBoard(id),
    enabled: !!id, // Only run if ID is provided
  });
};
