import { useState } from "react";
import { useUser } from "../contexts/UserContext";
import { useNotification } from "../contexts/NotificationContext";

const useSignOut = () => {
  const { signout } = useUser();
  const { addNotification } = useNotification();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignOut = async (): Promise<void> => {
    setLoading(true);
    setError("");
    try {
      await signout();
      addNotification("You have been signed out successfully!", "success");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Could not sign out.");
      addNotification("Error signing out. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  return { handleSignOut, error, loading };
};

export default useSignOut;
