const Intervention = require("../models/Intervention");
const Site = require("../models/Site");
const User = require("../models/User");

const createIntervention = async (interventionData, clientId) => {
    const { title, description, type, siteId } = interventionData;

    if (!title || !description || !type || !siteId) {
        throw new Error(
            "Please provide title, description, type and site"
        );
    }

    const existingSite = await Site.findOne({
        _id: siteId,
        client: clientId,
    });

    if (!existingSite) {
        throw new Error("Site not found or access denied");
    }

    const intervention = await Intervention.create({
        title,
        description,
        type,
        site: existingSite._id,
        sector: existingSite.sector,
        client: clientId,
        location: existingSite.location,
    });

    return intervention;
};



const getMyInterventions = async (clientId, filters = {}) => {
    const query = {
        client: clientId,
    };

    if (filters.status) {
        query.status = filters.status;
    }

    if (filters.sector) {
        query.sector = filters.sector;
    }

    const interventions = await Intervention.find(query)
        .populate("site", "name address")
        .populate("sector", "name city")
        .sort({ createdAt: -1 });

    return interventions;
};


const getInterventionById = async (interventionId, clientId) => {
    const intervention = await Intervention.findOne({
        _id: interventionId,
        client: clientId,
    })
        .populate("site", "name address")
        .populate("sector", "name city");

    if (!intervention) {
        throw new Error("Intervention not found");
    }

    return intervention;
};


const getTechnicianMissions = async (technicianId) => {
    const missions = await Intervention.find({
        technician: technicianId,
        status: { $in: ["assigned", "in_progress"] },
    })
        .populate("site", "name address")
        .populate("client", "name email")
        .populate("sector", "name city")
        .sort({ createdAt: -1 });

    return missions;
};


const allowedTransitions = {
    pending: ["assigned"],
    assigned: ["in_progress"],
    in_progress: ["completed"],
    completed: [],
};

const validateStatusTransition = (currentStatus, nextStatus) => {
    const allowed = allowedTransitions[currentStatus] || [];

    if (!allowed.includes(nextStatus)) {
        throw new Error("Invalid status transition");
    }
};



const startIntervention = async (interventionId, technicianId) => {
    const intervention = await Intervention.findOne({
        _id: interventionId,
        technician: technicianId,
    });

    if (!intervention) {
        throw new Error("Intervention not found or access denied");
    }

    try {
        validateStatusTransition(intervention.status, "in_progress");
    } catch (error) {
        throw new Error("Intervention cannot be started");
    }

    intervention.status = "in_progress";

    if (!intervention.history) {
        intervention.history = [];
    }


    intervention.history.push({
        status: "in_progress",
        actor: technicianId,
    });

    await intervention.save();

    return intervention;
};


const completeIntervention = async (interventionId, technicianId) => {
    const intervention = await Intervention.findOne({
        _id: interventionId,
        technician: technicianId,
    });

    if (!intervention) {
        throw new Error("Intervention not found or access denied");
    }

    try {
        validateStatusTransition(intervention.status, "completed");
    } catch (error) {
        throw new Error("Intervention cannot be completed");
    }

    intervention.status = "completed";
    intervention.completedAt = new Date();

    if (!intervention.history) {
        intervention.history = [];
    }

    intervention.history.push({
        status: "completed",
        actor: technicianId,
    });

    await intervention.save();

    await User.findByIdAndUpdate(technicianId, {
        isAvailable: true,
    });

    return intervention;
};


const takeIntervention = async (interventionId, technicianId, radiusKm) => {
    const intervention = await Intervention.findById(interventionId);

    if (!intervention) {
        throw new Error("Intervention not found");
    }

    try {
        validateStatusTransition(intervention.status, "assigned");
    } catch (error) {
        throw new Error("Intervention is not available");
    }

    const technician = await User.findOne({
        _id: technicianId,
        role: "technician",
    });

    if (!technician) {
        throw new Error("Technician not found");
    }

    if (!technician.isAvailable) {
        throw new Error("Technician is not available");
    }


    const activeIntervention = await Intervention.findOne({
        technician: technicianId,
        status: { $in: ["assigned", "in_progress"] },
    });

    if (activeIntervention) {
        throw new Error("Technician already has an active intervention");
    }




    if (
        typeof radiusKm !== "number" ||
        !Number.isFinite(radiusKm) ||
        radiusKm < 0.1 ||
        radiusKm > 50
    ) {
        throw new Error("Radius must be between 0.1 and 50 km");
    }

    if (
        !technician.location?.coordinates ||
        !intervention.location?.coordinates
    ) {
        throw new Error("Technician or intervention location is missing");
    }


    if (
        technician.location.coordinates.length !== 2 ||
        intervention.location.coordinates.length !== 2
    ) {
        throw new Error("Invalid location coordinates");
    }

    const distance = calculateDistanceKm(
        technician.location.coordinates,
        intervention.location.coordinates
    );

    if (distance > radiusKm) {
        throw new Error("Intervention is outside the selected radius");
    }


    intervention.technician = technicianId;

    intervention.status = "assigned";

    if (!intervention.history) {
        intervention.history = [];
    }

    intervention.history.push({
        status: "assigned",
        actor: technicianId,
    });

    await intervention.save();

    await User.findByIdAndUpdate(technicianId, {
        isAvailable: false,
    });


    return intervention;



};


const calculateDistanceKm = (coordinates1, coordinates2) => {
    const [longitude1, latitude1] = coordinates1;
    const [longitude2, latitude2] = coordinates2;

    const toRadians = (degrees) => (degrees * Math.PI) / 180;

    const earthRadius = 6371;

    const latitudeDifference = toRadians(latitude2 - latitude1);
    const longitudeDifference = toRadians(longitude2 - longitude1);

    const a =
        Math.sin(latitudeDifference / 2) ** 2 +
        Math.cos(toRadians(latitude1)) *
        Math.cos(toRadians(latitude2)) *
        Math.sin(longitudeDifference / 2) ** 2;

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return earthRadius * c;
};



module.exports = { createIntervention, getMyInterventions, getInterventionById, getTechnicianMissions, startIntervention, completeIntervention, takeIntervention, };
