import { useState } from "react";
import { useUser } from "../contexts/UserContext";

const useEditProfile = () => {
  const { editProfile } = useUser();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleEditProfile = async (
    fullName: string,
    profileImage?: string | null,
  ): Promise<boolean> => {
    setLoading(true);
    setError("");
    try {
      return await editProfile(fullName, profileImage);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Could not update profile.");
      return false;
    } finally {
      setLoading(false);
    }
  };
  return { handleEditProfile, error, loading };
};

export default useEditProfile;
