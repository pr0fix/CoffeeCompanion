import { database, storage } from "./firebaseConfig";
import type { User } from "firebase/auth";
import { onValue, push, ref, remove, set, get, type Unsubscribe } from "firebase/database";
import { getDownloadURL, uploadBytes, ref as sRef } from "firebase/storage";
import type { Favorite, FavoriteRecord, Review, ReviewRecord } from "../types/models";

const NO_ADDRESS = "No address available.";

// Function to add users profile picture to firebase storage
export const addProfilePicture = async (
  user: User | null,
  profileImageBlob: Blob | null,
): Promise<string | null | undefined> => {
  if (!user || !profileImageBlob) return;
  try {
    const imageRef = sRef(storage, `profileImages/${user.uid}`);
    await uploadBytes(imageRef, profileImageBlob);
    return await getDownloadURL(imageRef);
  } catch (error) {
    console.error("Error adding profile picture:", error);
    return null;
  }
};

// Function to add a review to firebase db
export const addReview = async (
  user: User | null,
  shopId: string,
  shopName: string,
  address: string | undefined,
  reviewText: string,
): Promise<void> => {
  if (!user) return;

  const newReviewRef = push(ref(database, "reviews"));
  const review: ReviewRecord = {
    userId: user.uid,
    username: user.displayName,
    shopId,
    shopName,
    address: address || NO_ADDRESS,
    text: reviewText,
    createdAt: new Date().toISOString(),
  };

  try {
    await set(newReviewRef, review);
  } catch (error) {
    console.error("Error adding review:", error);
    throw error;
  }
};

// Function to remove the user's own review, returns true if it was deleted
export const removeReview = async (userId: string, reviewId: string): Promise<boolean> => {
  try {
    const reviewRef = ref(database, `reviews/${reviewId}`);
    const snapshot = await get(reviewRef);
    if (!snapshot.exists() || snapshot.val().userId !== userId) return false;
    await remove(reviewRef);
    return true;
  } catch (error) {
    console.error("Error deleting review:", error);
    return false;
  }
};

// Function to fetch reviews from firebase db
export const getAllReviews = (setReviews: (reviews: Review[]) => void): Unsubscribe =>
  onValue(ref(database, "reviews"), (snapshot) => {
    const data: Record<string, ReviewRecord> | null = snapshot.val();
    setReviews(Object.entries(data ?? {}).map(([id, review]) => ({ id, ...review })));
  });

// Function to fetch user favorites from db
export const getUserFavorites = (
  userId: string,
  setFavorites: (favorites: Favorite[]) => void,
): Unsubscribe =>
  onValue(ref(database, `users/${userId}/favorites`), (snapshot) => {
    const data: Record<string, FavoriteRecord> | null = snapshot.val();
    setFavorites(Object.entries(data ?? {}).map(([id, favorite]) => ({ id, ...favorite })));
  });

// Function to add favorite cafes to db
export const addToFavorites = async (
  userId: string,
  shopId: string,
  shopName: string,
  address?: string,
): Promise<void> => {
  const favorite: FavoriteRecord = { shopName, address: address || NO_ADDRESS };
  try {
    await set(ref(database, `users/${userId}/favorites/${shopId}`), favorite);
  } catch (error) {
    console.error("Error adding shop to favorites:", error);
  }
};

// Function to remove favorite cafes from db
export const removeFromFavorites = async (userId: string, shopId: string): Promise<void> => {
  try {
    await remove(ref(database, `users/${userId}/favorites/${shopId}`));
  } catch (error) {
    console.error("Error removing shop from favorites:", error);
  }
};
