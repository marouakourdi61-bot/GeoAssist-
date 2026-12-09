import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const savedUser =
            localStorage.getItem("user") ||
            sessionStorage.getItem("user");

        return savedUser ? JSON.parse(savedUser) : null;
    });

    const [token, setToken] = useState(() => {
        return (
            localStorage.getItem("token") ||
            sessionStorage.getItem("token") ||
            null
        );
    });

    const login = (userData, userToken, rememberMe) => {
        const storage = rememberMe ? localStorage : sessionStorage;
        const otherStorage = rememberMe ? sessionStorage : localStorage;

        // Supprimer les anciennes données
        otherStorage.removeItem("user");
        otherStorage.removeItem("token");

        // Sauvegarder la nouvelle session
        storage.setItem("user", JSON.stringify(userData));
        storage.setItem("token", userToken);

        setUser(userData);
        setToken(userToken);
    };

    const logout = () => {
        localStorage.removeItem("user");
        localStorage.removeItem("token");

        sessionStorage.removeItem("user");
        sessionStorage.removeItem("token");

        setUser(null);
        setToken(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                login,
                logout,
                isAuthenticated: !!token && !!user,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used within AuthProvider");
    }

    return context;
};
