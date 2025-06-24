export type UserStateData = {
  address: string;
  first_slot: {
    quest_id: number | null;
    receipt_id?: string | null;
  };
  second_slot: {
    quest_id: number | null;
    receipt_id?: string | null;
  };
  third_slot: {
    quest_id: number | null;
    receipt_id?: string | null;
  };
};

export const getUserState = async (id: string): Promise<UserStateData> => {
  try {
    const response = await fetch(
      `${import.meta.env.VITE_INDEXER_API}/user-state/${id}`
    );
    if (response.status === 404) {
      return {
        address: id,
        first_slot: {
          quest_id: null,
        },
        second_slot: {
          quest_id: null,
        },
        third_slot: {
          quest_id: null,
        },
      };
    }
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    return response.json();
  } catch (error: unknown) {
    throw new Error(error as string);
  }
};

export const postUserState = async (
  userState: UserStateData
): Promise<UserStateData> => {
  try {
    const response = await fetch(
      `${import.meta.env.VITE_INDEXER_API}/user-state`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userState),
      }
    );
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    return response.json();
  } catch (error: unknown) {
    throw new Error(error as string);
  }
};
