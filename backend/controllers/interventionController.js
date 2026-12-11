const {
    createIntervention,
    getMyInterventions,
    getInterventionById,
} = require("../services/interventionService");

const createInterventionController = async (req, res) => {
    try {
        const intervention = await createIntervention(
            req.body,
            req.user.id
        );

        return res.status(201).json({
            success: true,
            message: "Intervention created successfully",
            data: intervention,
        });
    } catch (error) {
        console.error("Create intervention error:", error.message);

        if (
            error.message === "Please provide title, description, type and site" ||
            error.message === "Site not found or access denied"
        ) {
            return res.status(
                error.message === "Please provide title, description, type and site"
                    ? 400
                    : 404
            ).json({
                success: false,
                message: error.message,
            });
        }

        return res.status(500).json({
            success: false,
            message: "Error creating intervention",
        });
    }
};


const getMyInterventionsController = async (req, res) => {
    try {
        const interventions = await getMyInterventions(
            req.user.id,
            {
                status: req.query.status,
                sector: req.query.sector,
            }
        );
        return res.status(200).json({
            success: true,
            message: "Interventions retrieved successfully",
            results: interventions.length,
            data: interventions,
        });
    } catch (error) {
        console.error("Get interventions error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Error retrieving interventions",
        });
    }
};




const getInterventionByIdController = async (req, res) => {
    try {
        const intervention = await getInterventionById(
            req.params.id,
            req.user.id
        );

        return res.status(200).json({
            success: true,
            message: "Intervention retrieved successfully",
            data: intervention,
        });

    } catch (error) {
        console.error("Get intervention detail error:", error.message);

        if (error.message === "Intervention not found") {
            return res.status(404).json({
                success: false,
                message: error.message,
            });
        }

        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid intervention ID",
            });
        }

        return res.status(500).json({
            success: false,
            message: "Error retrieving intervention",
        });
    }
};

module.exports = {
    createInterventionController,
    getMyInterventionsController,
    getInterventionByIdController,
};