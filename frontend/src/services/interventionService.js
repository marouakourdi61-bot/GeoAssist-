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


export const getMyInterventions = async (filters = {}) => {
    try {
        const response = await api.get("/api/interventions/me", {
            params: filters,
        });

        return response.data.data;
    } catch (error) {
        throw new Error(
            error.response?.data?.message ||
            "Failed to retrieve interventions"
        );
    }
};

export const getInterventionById = async (id) => {
    try {
        const response = await api.get(`/api/interventions/${id}`);

        return response.data.data;
    } catch (error) {
        throw new Error(
            error.response?.data?.message ||
            "Failed to retrieve intervention details"
        );
    }
};


export const getTechnicianMissions = async () => {
    try {
        const response = await api.get(
            "/api/interventions/technician/me"
        );

        return response.data.data;
    } catch (error) {
        throw new Error(
            error.response?.data?.message ||
            "Failed to retrieve technician missions"
        );
    }
};
