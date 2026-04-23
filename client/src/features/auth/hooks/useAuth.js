import { useContext, useEffect } from "react";
import toast from "react-hot-toast";
import { AuthContext } from "../auth.context.jsx";
import {
  registerUser,
  loginUser,
  logoutUser,
  getProfile,
} from "../services/auth.api";

export const useAuth = () => {
  const { user, setUser, setLoading, loading } = useContext(AuthContext);

  const handleLogin = async ({ email, password }) => {
    setLoading(true);
    try {
      const data = await loginUser({ email, password });
      setUser(data.user);
      toast.success("Login successful.");
      return data;
    } catch (error) {
      const message = error.message || "Login failed. Please try again.";
      toast.error(message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async ({ username, email, password, name }) => {
    setLoading(true);
    try {
      const data = await registerUser({ username, email, password, name });
      setUser(data.user);
      toast.success("Registration successful.");
      return data;
    } catch (error) {
      const message = error.message || "Registration failed. Please try again.";
      toast.error(message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    setLoading(true);
    try {
      await logoutUser();
      setUser(null);
      toast.success("Logged out successfully.");
    } catch (error) {
      const message = error.message || "Logout failed. Please try again.";
      toast.error(message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const getAuthenticatedUser = async () => {
    setLoading(true);
    try {
      const data = await getProfile();
      setUser(data.user);
    } catch (error) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const getandsetUser = async () => {
      try {
        const data = await getAuthenticatedUser();
      } catch (error) {
        setUser(null);
      } finally {
        setLoading(false);
      } 
    };

    getandsetUser();
  }, []);

  return {
    user,
    setUser,
    setLoading,
    loading,
    handleLogin,
    handleRegister,
    handleLogout,
    getAuthenticatedUser,
  };
};
