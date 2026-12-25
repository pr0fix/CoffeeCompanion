import { useState } from "react";
import { useUser } from "../contexts/UserContext";

const SIGN_IN_ERROR = "Incorrect email or password.";

const useSignIn = () => {
  const { signIn } = useUser();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignIn = async (email: string, password: string): Promise<boolean> => {
    setLoading(true);
    setError("");
    try {
      const signedIn = await signIn(email, password);
      if (!signedIn) setError(SIGN_IN_ERROR);
      return signedIn;
    } catch {
      setError(SIGN_IN_ERROR);
      return false;
    } finally {
      setLoading(false);
    }
  };

  return { handleSignIn, error, loading };
};

export default useSignIn;
