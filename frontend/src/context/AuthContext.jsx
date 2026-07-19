import { createContext, useState, useEffect } from "react";
import axios from "axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem("token");
        const username = localStorage.getItem("username");
        if (token && username) {
            setUser({ token, username });
        }
        setLoading(false);
    }, []);

    const register = async (username, email, password) => {
        try {
            await axios.post("http://localhost:5000/api/auth/register", {
                username,
                email,
                password,
            });
            return { success: true };
        } catch (error) {
            console.error("Registration Error:", error);
            return { 
                success: false, 
                msg: error.response?.data?.error || "Registration Failed" 
            };
        }
    };

    const login = async (email, password) => {
        try {
            const res = await axios.post("http://localhost:5000/api/auth/login", {
                email,
                password,
            });

            localStorage.setItem("token", res.data.token);
            localStorage.setItem("username", res.data.username);
            
            setUser({ token: res.data.token, username: res.data.username });
            return { success: true };
        } catch (error) {
            console.error("Login Error:", error);
            return { 
                success: false, 
                msg: error.response?.data?.msg || "Login Failed" 
            };
        }
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("username");
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, register, login, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export default AuthContext;