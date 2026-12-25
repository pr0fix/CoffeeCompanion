import { useState } from "react";
import { useUser } from "../contexts/UserContext";

// Custom hook to handle submitting a review
const useSubmitReview = () => {
  const { addReview } = useUser();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmitReview = async (
    shopId: string,
    shopName: string,
    shopAddress: string | undefined,
    reviewText: string,
    onSuccess?: () => void,
  ): Promise<void> => {
    setLoading(true);
    setError("");
    try {
      await addReview(shopId, shopName, shopAddress, reviewText);
      onSuccess?.();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Could not submit review.");
    } finally {
      setLoading(false);
    }
  };

  return { handleSubmitReview, error, loading };
};

export default useSubmitReview;
