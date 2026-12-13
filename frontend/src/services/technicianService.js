import api from "./api";

export const updateTechnicianLocation = async (latitude, longitude) => {
    const response = await api.put("/api/technicians/location", {
        latitude,
        longitude,
    });

    return response.data;
};

export const updateTechnicianAvailability = async (isAvailable) => {
    const response = await api.put("/api/technicians/availability", {
        isAvailable,
    });

    return response.data;
};