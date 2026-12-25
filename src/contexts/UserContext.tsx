import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import {
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
  createUserWithEmailAndPassword,
  updateProfile,
  type User,
} from "firebase/auth";
import { auth } from "../api/firebaseConfig";
import {
  addReview,
  getAllReviews,
  getUserFavorites,
  addToFavorites,
  removeFromFavorites,
  addProfilePicture,
  removeReview,
} from "../api/databaseService";
import type { Favorite, Review } from "../types/models";

interface UserContextValue {
  user: User | null;
  reviews: Review[];
  favorites: Favorite[];
  loading: boolean;
  signIn: (email: string, password: string) => Promise<boolean>;
  signUp: (fullName: string, email: string, password: string) => Promise<boolean>;
  signout: () => Promise<void>;
  editProfile: (fullName: string, profileImageURI?: string | null) => Promise<boolean>;
  addReview: (
    shopId: string,
    shopName: string,
    address: string | undefined,
    reviewText: string,
  ) => Promise<void>;
  removeReview: (userId: string, reviewId: string) => Promise<boolean>;
  addFavorite: (
    userId: string,
    shopId: string,
    shopName: string,
    address?: string,
  ) => Promise<void>;
  removeFavorite: (userId: string, shopId: string) => Promise<void>;
}

// Create the context
const UserContext = createContext<UserContextValue | undefined>(undefined);

// Create a provider component
export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  // Firebase updates the User object in place, so this forces a re-render
  const [, setProfileVersion] = useState(0);

  // Listen for authentication state changes
  useEffect(
    () =>
      onAuthStateChanged(auth, (currentUser) => {
        setUser(currentUser);
        setLoading(false);
      }),
    [],
  );

  const uid = user?.uid;

  // Listen to database changes while a user is signed in
  useEffect(() => {
    if (!uid) return;
    const stopFavorites = getUserFavorites(uid, setFavorites);
    const stopReviews = getAllReviews(setReviews);
    return () => {
      stopFavorites();
      stopReviews();
      setFavorites([]);
      setReviews([]);
    };
  }, [uid]);

  const signIn: UserContextValue["signIn"] = async (email, password) => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      return true;
    } catch (error) {
      console.error("Error signing in:", error);
      return false;
    }
  };

  const signUp: UserContextValue["signUp"] = async (fullName, email, password) => {
    try {
      const res = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(res.user, { displayName: fullName });
      setProfileVersion((v) => v + 1);
      return true;
    } catch (error) {
      console.error("Error signing up:", error);
      return false;
    }
  };

  // not in camelCase since firebase/auth has a method called signOut
  const signout: UserContextValue["signout"] = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error signing out:", error);
      throw error;
    }
  };

  // TODO: add email change, password change & possibility to add user bio
  const editProfile: UserContextValue["editProfile"] = async (fullName, profileImageURI) => {
    try {
      const currentUser = auth.currentUser;
      if (!currentUser) {
        console.error("User object is invalid or not logged in");
        return false;
      }

      const updates: { displayName?: string; photoURL?: string } = {};
      if (fullName && fullName !== currentUser.displayName) {
        updates.displayName = fullName;
      }
      if (profileImageURI) {
        const response = await fetch(profileImageURI);
        const url = await addProfilePicture(currentUser, await response.blob());
        if (!url) throw new Error("Profile picture upload failed.");
        updates.photoURL = url;
      }

      if (Object.keys(updates).length === 0) return false;
      await updateProfile(currentUser, updates);
      setProfileVersion((v) => v + 1);
      return true;
    } catch (error) {
      console.error("Error updating profile:", error);
      throw error;
    }
  };

  // Review and favorite handlers. The database functions catch their own errors.
  const addReviewHandler: UserContextValue["addReview"] = (shopId, shopName, address, reviewText) =>
    addReview(user, shopId, shopName, address, reviewText);

  const removeReviewHandler: UserContextValue["removeReview"] = (userId, reviewId) =>
    removeReview(userId, reviewId);

  const addFavoriteHandler: UserContextValue["addFavorite"] = (userId, shopId, shopName, address) =>
    addToFavorites(userId, shopId, shopName, address);

  const removeFavoriteHandler: UserContextValue["removeFavorite"] = (userId, shopId) =>
    removeFromFavorites(userId, shopId);

  return (
    <UserContext.Provider
      value={{
        user,
        reviews,
        favorites,
        loading,
        signIn,
        signUp,
        signout,
        editProfile,
        addReview: addReviewHandler,
        removeReview: removeReviewHandler,
        addFavorite: addFavoriteHandler,
        removeFavorite: removeFavoriteHandler,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

// Custom hook to use the UserContext
export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUser must be used within UserProvider");
  return context;
};
