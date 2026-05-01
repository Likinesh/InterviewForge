import { useContext } from "react";
import { AuthContext } from "../auth.context";
import { login, register, logout, updateProfile, updatePassword, completeOnboarding } from "../services/auth.api";
import { toast } from "react-hot-toast";



export const useAuth = () => {

    const context = useContext(AuthContext)
    const { user, setUser, loading, setLoading } = context


    const handleLogin = async ({ email, password }) => {
        setLoading(true)
        try {
            const data = await login({ email, password })
            setUser(data.user)
            toast.success("Welcome back!")
            return true
        } catch (err) {
            toast.error(err.response?.data?.message || err.message || "Login failed")
            return false
        } finally {
            setLoading(false)
        }
    }

    const handleRegister = async ({ username, email, password }) => {
        setLoading(true)
        try {
            const data = await register({ username, email, password })
            setUser(data.user)
            toast.success("Registration successful!")
            return true
        } catch (err) {
            toast.error(err.response?.data?.message || err.message || "Registration failed")
            return false
        } finally {
            setLoading(false)
        }
    }

    const handleLogout = async () => {
        setLoading(true)
        try {
            await logout()
            setUser(null)
            toast.success("Logged out successfully")
        } catch (err) {
            toast.error(err.response?.data?.message || "Logout failed")
        } finally {
            setLoading(false)
        }
    }

    const handleUpdateProfile = async (data) => {
        setLoading(true)
        try {
            const response = await updateProfile(data)
            setUser(response.user)
            toast.success("Profile updated successfully!")
        } catch (err) {
            toast.error(err.response?.data?.message || err.message || "Profile update failed")
        } finally {
            setLoading(false)
        }
    }

    const handleUpdatePassword = async (data) => {
        setLoading(true)
        try {
            await updatePassword(data)
            toast.success("Password updated successfully!")
        } catch (err) {
            toast.error(err.response?.data?.message || err.message || "Password update failed")
        } finally {
            setLoading(false)
        }
    }

    const handleCompleteOnboarding = async () => {
        try {
            const response = await completeOnboarding()
            setUser(response.user)
        } catch (err) {
            console.error("Failed to complete onboarding:", err)
        }
    }



    return { user, loading, handleRegister, handleLogin, handleLogout, handleUpdateProfile, handleUpdatePassword, handleCompleteOnboarding }
}