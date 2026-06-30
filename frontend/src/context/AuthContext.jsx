import { createContext, useContext, useEffect, useMemo, useState } from "react";
import authService from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("agriBrainUser");
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem("agriBrainToken") || null);
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState(null);

  useEffect(() => {
    if (token) {
      authService.setToken(token);
      const fetchProfile = async () => {
        try {
          setLoading(true);
          const profile = await authService.getProfile();
          setUser(profile.data);
        } catch (error) {
          logout();
        } finally {
          setLoading(false);
        }
      };
      fetchProfile();
    }
  }, [token]);

  const login = async (credentials) => {
    try {
      setLoading(true);
      setAuthError(null);
      const response = await authService.login(credentials);
      const { token: authToken, user: authUser } = response.data;
      setToken(authToken);
      setUser(authUser);
      localStorage.setItem("agriBrainToken", authToken);
      localStorage.setItem("agriBrainUser", JSON.stringify(authUser));
      authService.setToken(authToken);
      return response;
    } catch (error) {
      setAuthError(error.response?.data?.message || "Unable to login.");
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const register = async (values) => {
    try {
      setLoading(true);
      setAuthError(null);
      const response = await authService.register(values);
      const { token: authToken, user: authUser } = response.data;
      setToken(authToken);
      setUser(authUser);
      localStorage.setItem("agriBrainToken", authToken);
      localStorage.setItem("agriBrainUser", JSON.stringify(authUser));
      authService.setToken(authToken);
      return response;
    } catch (error) {
      setAuthError(error.response?.data?.message || "Unable to register.");
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    authService.clearToken();
    localStorage.removeItem("agriBrainToken");
    localStorage.removeItem("agriBrainUser");
  };

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      authError,
      login,
      register,
      logout,
    }),
    [user, token, loading, authError]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
