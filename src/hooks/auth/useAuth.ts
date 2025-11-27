import { useCallback, useEffect, useState } from "react";
import { auth } from "@/config/OSDK/client.ts";
import { useNavigate } from "react-router-dom";

/**
 * A custom hook that provides authentication-related functionality.
 * This hook can be used anywhere in the application to check if a user is authenticated.
 */
export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(
    auth.getTokenOrUndefined() != null,
  );
  const [isLoading, setIsLoading] = useState<boolean>(
    auth.getTokenOrUndefined() == null,
  );
  const [isLoggingIn, setIsLoggingIn] = useState<boolean>(false);
  const [isLoggingOut, setIsLoggingOut] = useState<boolean>(false);

  const navigate = useNavigate();

  useEffect(() => {
    if (auth.getTokenOrUndefined() == null) {
      setIsLoading(true);
      auth
        .refresh()
        .then(() => {
          setIsAuthenticated(true);
          setIsLoading(false);
        })
        .catch(() => {
          setIsAuthenticated(false);
          setIsLoading(false);
        });
    } else {
      setIsAuthenticated(true);
      setIsLoading(false);
    }
  }, []);

  // Synchronous check for current authentication state
  const checkIsAuthenticated = () => {
    return auth.getTokenOrUndefined() != null;
  };

  const login = () => {
    auth.signIn().then(() => navigate("/"));
  };

  const logout = () => {
    console.log("logout");
  };

  // Login function with its own loading state
  const handleLogin = useCallback(async () => {
    try {
      setIsLoggingIn(true);
      await auth.signIn();
      setIsAuthenticated(true);
      navigate("/");
      return { success: true };
    } catch (error) {
      console.error("Login failed:", error);
      return {
        success: false,
        error: error instanceof Error ? error.message : "Login failed",
      };
    } finally {
      setIsLoggingIn(false);
    }
  }, [navigate]);

  // Logout function with its own loading state
  const handleLogout = useCallback(async () => {
    try {
      setIsLoggingOut(true);
      await auth.signOut();
      setIsAuthenticated(false);
      navigate("/login");
      return { success: true };
    } catch (error) {
      console.error("Logout failed:", error);
      return {
        success: false,
        error: error instanceof Error ? error.message : "Logout failed",
      };
    } finally {
      setIsLoggingOut(false);
    }
  }, [navigate]);

  return {
    isAuthenticated,
    isLoading,
    checkIsAuthenticated,
    handleLogout,
    handleLogin,
    isLoggingIn,
    isLoggingOut,
    login,
    logout,
  };
}
