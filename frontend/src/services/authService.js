import api from "./api";

export const loginUser = async (credentials) => {
    try {
        const response = await api.post("/api/auth/login", credentials);

        return response.data;

    } catch (error) {
        throw new Error(
            error.response?.data?.message || "Login failed"
        );
    }
};
