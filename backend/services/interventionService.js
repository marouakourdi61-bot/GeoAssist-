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

module.exports = { createIntervention };
