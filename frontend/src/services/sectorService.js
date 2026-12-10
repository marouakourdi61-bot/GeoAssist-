import api from "./api";

export const getActiveSectors = async () => {
    try {
        const response = await api.get("/api/sectors");

        return response.data.data;
    } catch (error) {
        throw new Error(
            error.response?.data?.message ||
            "Failed to retrieve sectors"
        );
    }
};
