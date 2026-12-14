const {
    createIntervention,
    getMyInterventions,
    getInterventionById,
    takeIntervention,
    getTechnicianMissions,
    startIntervention,
    completeIntervention,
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

const takeInterventionController = async (req, res) => {
    try {
        const { radiusKm } = req.body;

        const intervention = await takeIntervention(
            req.params.id,
            req.user.id,
            radiusKm
        );

        return res.status(200).json({
            success: true,
            message: "Intervention assigned successfully",
            data: intervention,
        });

    } catch (error) {
        console.error("Take intervention error:", error.message);

        const errors = [
            "Intervention not found",
            "Technician not found",
        ];

        if (errors.includes(error.message)) {
            return res.status(404).json({
                success: false,
                message: error.message,
            });
        }

        const conflicts = [
            "Intervention is not available",
            "Technician is not available",
            "Technician already has an active intervention",
            "Intervention is outside the selected radius",
        ];

        if (conflicts.includes(error.message)) {
            return res.status(409).json({
                success: false,
                message: error.message,
            });
        }

        if (
            error.message === "Radius must be between 0.1 and 50 km" ||
            error.message === "Technician or intervention location is missing" ||
            error.message === "Invalid location coordinates"
        ) {
            return res.status(400).json({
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
            message: "Error taking intervention",
        });
    }
};

const getTechnicianMissionsController = async (req, res) => {
    try {
        const missions = await getTechnicianMissions(req.user.id);

        return res.status(200).json({
            success: true,
            message: "Technician missions retrieved successfully",
            results: missions.length,
            data: missions,
        });
    } catch (error) {
        console.error("Get technician missions error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Error retrieving technician missions",
        });
    }
};

const startInterventionController = async (req, res) => {
    try {
        const intervention = await startIntervention(
            req.params.id,
            req.user.id
        );

        return res.status(200).json({
            success: true,
            message: "Intervention started successfully",
            data: intervention,
        });
    } catch (error) {
        console.error("Start intervention error:", error.message);

        if (error.message === "Intervention not found or access denied") {
            return res.status(404).json({
                success: false,
                message: error.message,
            });
        }

        if (error.message === "Intervention cannot be started") {
            return res.status(409).json({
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
            message: "Error starting intervention",
        });
    }
};

const completeInterventionController = async (req, res) => {
    try {
        const intervention = await completeIntervention(
            req.params.id,
            req.user.id
        );

        return res.status(200).json({
            success: true,
            message: "Intervention completed successfully",
            data: intervention,
        });
    } catch (error) {
        console.error("Complete intervention error:", error.message);

        if (error.message === "Intervention not found or access denied") {
            return res.status(404).json({
                success: false,
                message: error.message,
            });
        }

        if (error.message === "Intervention cannot be completed") {
            return res.status(409).json({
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
            message: "Error completing intervention",
        });
    }
};

module.exports = {
    createInterventionController,
    getMyInterventionsController,
    getInterventionByIdController,
    takeInterventionController,
    getTechnicianMissionsController,
    startInterventionController,
    completeInterventionController
};