import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { authApi } from "../services/auth.service.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState({
    status: "loading",
    user: null,
    error: null,
  });

  const checkSession = useCallback(async () => {
    setSession({ status: "loading", user: null, error: null });

    try {
      const { user } = await authApi.me();
      setSession({ status: "authenticated", user, error: null });
    } catch (error) {
      if (error.status === 401) {
        setSession({ status: "unauthenticated", user: null, error: null });
      } else {
        setSession({ status: "error", user: null, error });
      }
    }
  }, []);

  useEffect(() => {
    void checkSession();
  }, [checkSession]);

  const login = useCallback(async (credentials) => {
    const { user } = await authApi.login(credentials);

    if (!user) {
      throw new Error("Login succeeded but no user was returned.");
    }

    setSession({ status: "authenticated", user, error: null });
    return user;
  }, []);

  const logout = useCallback(async () => {
    await authApi.logout();
    setSession({ status: "unauthenticated", user: null, error: null });
  }, []);

  return (
    <AuthContext.Provider
      value={{ ...session, checkSession, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider.");
  }

  return context;
}
