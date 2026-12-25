import { useState } from "react";
import { useUser } from "../contexts/UserContext";

const useAddFavorite = () => {
  const { addFavorite, removeFavorite } = useUser();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAddFavorite = async (
    userId: string,
    shopId: string,
    shopName: string,
    address?: string,
  ): Promise<void> => {
    setLoading(true);
    setError("");
    try {
      await addFavorite(userId, shopId, shopName, address);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Could not add favorite.");
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFavorite = async (userId: string, shopId: string): Promise<void> => {
    setLoading(true);
    setError("");
    try {
      await removeFavorite(userId, shopId);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Could not remove favorite.");
    } finally {
      setLoading(false);
    }
  };

  return { handleAddFavorite, handleRemoveFavorite, error, loading };
};

export default useAddFavorite;
