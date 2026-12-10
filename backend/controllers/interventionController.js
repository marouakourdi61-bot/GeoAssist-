const { createIntervention } = require("../services/interventionService");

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

module.exports = { createInterventionController };
