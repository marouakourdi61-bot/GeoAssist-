import api from "./api";

export const getMySites = async () => {
    try {
        const response = await api.get("/api/sites/me");
        return response.data.data;
    } catch (error) {
        throw new Error(
            error.response?.data?.message ||
            "Failed to retrieve sites"
        );
    }
};


export const createSite = async (siteData) => {
    try {
        const response = await api.post("/api/sites", siteData);
        return response.data.data;
    } catch (error) {
        throw new Error(
            error.response?.data?.message ||
            "Failed to create site"
        );
    }
};



export const updateSite = async (siteId, siteData) => {
    try {
        const response = await api.put(
            `/api/sites/${siteId}`,
            siteData
        );
        return response.data.data;
    } catch (error) {
        throw new Error(
            error.response?.data?.message ||
            "Failed to update site"
        );
    }
};

