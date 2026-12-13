const User = require("../models/User");

const updateTechnicianLocation = async (req, res) => {
    try {
        const { latitude, longitude } = req.body;

        if (latitude === undefined || longitude === undefined) {
            return res.status(400).json({
                success: false,
                message: "Please provide latitude and longitude",
            });
        }

        const lat = Number(latitude);
        const lng = Number(longitude);


        if (
            !Number.isFinite(lat) ||
            !Number.isFinite(lng) ||
            lat < -90 ||
            lat > 90 ||
            lng < -180 ||
            lng > 180
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid geographic coordinates",
            });
        }

        const technician = await User.findOneAndUpdate(
            {
                _id: req.user.id,
                role: "technician",
            },
            {
                location: {
                    type: "Point",
                    coordinates: [lng, lat],
                },
            },
            {
                returnDocument: "after",
                runValidators: true,
            }
        ).select("-password");

        if (!technician) {
            return res.status(404).json({
                success: false,
                message: "Technician not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Technician location updated successfully",
            data: technician,
        });
    } catch (error) {
        console.error("Update technician location error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Error updating technician location",
        });
    }
};



const updateTechnicianAvailability = async (req, res) => {
    try {
        const { isAvailable } = req.body;

        if (typeof isAvailable !== "boolean") {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid availability status",
            });
        }

        const technician = await User.findOneAndUpdate(
            { _id: req.user.id, role: "technician" },
            { isAvailable },
            {
                returnDocument: "after",
                runValidators: true,
            }
        ).select("-password");

        if (!technician) {
            return res.status(404).json({
                success: false,
                message: "Technician not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Technician availability updated successfully",
            data: technician,
        });
    } catch (error) {
        console.error("Update availability error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Error updating technician availability",
        });
    }
};
module.exports = { updateTechnicianLocation, updateTechnicianAvailability };
