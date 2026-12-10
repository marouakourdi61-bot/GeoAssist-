import api from "./api";

export const createIntervention = async (interventionData) => {
    try {
        const response = await api.post(
            "/api/interventions",
            interventionData
        );

        return response.data.data;
    } catch (error) {
        throw new Error(
            error.response?.data?.message ||
            "Failed to create intervention"
        );
    }
};