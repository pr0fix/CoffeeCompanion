import { useState, useCallback } from "react";

interface ProfileSections {
  isReviewsCollapsed: boolean;
  isFavoritesCollapsed: boolean;
  toggleReviews: () => void;
  toggleFavorites: () => void;
}

export const useProfileSections = (): ProfileSections => {
  const [isReviewsCollapsed, setIsReviewsCollapsed] = useState(true);
  const [isFavoritesCollapsed, setIsFavoritesCollapsed] = useState(true);

  const toggleReviews = useCallback(() => setIsReviewsCollapsed((prev) => !prev), []);
  const toggleFavorites = useCallback(() => setIsFavoritesCollapsed((prev) => !prev), []);

  return {
    isReviewsCollapsed,
    isFavoritesCollapsed,
    toggleReviews,
    toggleFavorites,
  };
};
