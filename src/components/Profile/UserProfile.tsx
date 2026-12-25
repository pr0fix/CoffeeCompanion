import type { ReactElement } from "react";
import { FlatList, ActivityIndicator, StyleSheet } from "react-native";
import type { StackScreenProps } from "@react-navigation/stack";
import { useUser } from "../../contexts/UserContext";
import { useNotification } from "../../contexts/NotificationContext";
import useSignOut from "../../hooks/useSignOut";
import useRemoveReview from "../../hooks/useRemoveReview";
import { useProfileSections } from "../../hooks/useProfileSections";
import ProfileHeader from "./ProfileHeader";
import CollapsibleSection from "./CollapsibleSection";
import ReviewsList from "../Review/ReviewsList";
import FavoritesList from "../Favorites/FavoritesList";
import SignOutButton from "./SignOutButton";
import type { ProfileStackParamList } from "../../types/navigation";

type Props = Pick<StackScreenProps<ProfileStackParamList, "Profile">, "navigation">;

interface ProfileSection {
  type: "profile" | "reviews" | "favorites" | "signOut";
  render: () => ReactElement;
}

// User profile component
const UserProfile = ({ navigation }: Props) => {
  const { user, reviews, favorites, loading } = useUser();
  const { handleSignOut } = useSignOut();
  const { handleRemoveReview } = useRemoveReview();
  const { addNotification } = useNotification();

  const { isReviewsCollapsed, isFavoritesCollapsed, toggleReviews, toggleFavorites } =
    useProfileSections();

  // Show loading indicator while fetching user data
  if (loading) return <ActivityIndicator size="large" color="white" />;
  if (!user) return null;

  // Filter reviews by the current user, newest first
  const userReviews = reviews
    .filter((review) => review.userId === user.uid)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const onRemovePress = async (reviewId: string) => {
    const removed = await handleRemoveReview(user.uid, reviewId);
    if (removed) {
      addNotification("Review removed successfully!", "success");
    } else {
      addNotification("Error removing review!", "error");
    }
  };

  const profileSections: ProfileSection[] = [
    {
      type: "profile",
      render: () => <ProfileHeader user={user} navigation={navigation} />,
    },
    {
      type: "reviews",
      render: () => (
        <CollapsibleSection
          title="My Reviews"
          count={userReviews.length}
          isCollapsed={isReviewsCollapsed}
          onPress={toggleReviews}
        >
          <ReviewsList reviews={userReviews} onRemovePress={onRemovePress} />
        </CollapsibleSection>
      ),
    },
    {
      type: "favorites",
      render: () => (
        <CollapsibleSection
          title="My Favorites"
          count={favorites.length}
          isCollapsed={isFavoritesCollapsed}
          onPress={toggleFavorites}
        >
          <FavoritesList favorites={favorites} userId={user.uid} />
        </CollapsibleSection>
      ),
    },
    {
      type: "signOut",
      render: () => <SignOutButton onPress={handleSignOut} />,
    },
  ];

  return (
    <FlatList
      data={profileSections}
      renderItem={({ item }) => item.render()}
      keyExtractor={(item) => item.type}
      style={styles.flatlist}
      contentContainerStyle={styles.container}
      initialNumToRender={3}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    backgroundColor: "#F4ECE3",
  },
  flatlist: {
    backgroundColor: "#F4ECE3",
  },
});

export default UserProfile;
