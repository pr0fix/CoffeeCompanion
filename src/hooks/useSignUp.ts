import { useState } from "react";
import { useUser } from "../contexts/UserContext";

const SIGN_UP_ERROR = "Sign up failed. Please try again.";

const useSignUp = () => {
  const { signUp } = useUser();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignUp = async (
    fullName: string,
    email: string,
    password: string,
  ): Promise<boolean> => {
    setLoading(true);
    setError("");
    try {
      const signedUp = await signUp(fullName, email, password);
      if (!signedUp) setError(SIGN_UP_ERROR);
      return signedUp;
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : SIGN_UP_ERROR);
      return false;
    } finally {
      setLoading(false);
    }
  };

  return { handleSignUp, error, loading };
};

export default useSignUp;
