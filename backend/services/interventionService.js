const Intervention = require("../models/Intervention");
const Site = require("../models/Site");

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


module.exports = { createIntervention, getMyInterventions, getInterventionById, };
