import { useState } from "react";
import { useUser } from "../contexts/UserContext";

const useRemoveReview = () => {
  const { removeReview } = useUser();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRemoveReview = async (userId: string, reviewId: string): Promise<boolean> => {
    setLoading(true);
    setError("");
    try {
      return await removeReview(userId, reviewId);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Could not remove review.");
      return false;
    } finally {
      setLoading(false);
    }
  };

  return { handleRemoveReview, error, loading };
};

export default useRemoveReview;
