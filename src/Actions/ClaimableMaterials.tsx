export type CraftingMaterial = {
  id: string;
  material_id: number;
  image_url: string;
  name: string;
  description: string;
  tier: number;
};

export type ClaimableMaterial = {
  claimed_at: number;
  claimer: string;
  created_at: number;
  id: string;
  type_parameters: CraftingMaterial[];
};

export const fetchClaimableMaterials = async (
  walletAddress: string
): Promise<ClaimableMaterial[]> => {
  try {
    const response = await fetch(
      `${
        import.meta.env.VITE_INDEXER_API
      }/materials/claimables/${walletAddress}`
    );
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    return response.json();
  } catch (error: unknown) {
    throw new Error(error as string);
  }
};
