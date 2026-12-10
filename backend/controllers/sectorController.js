const Sector = require("../models/Sector");

const getActiveSectors = async (req, res) => {
    try {
        const sectors = await Sector.find({
            isActive: true,
        }).sort({ name: 1 });

        return res.status(200).json({
            success: true,
            count: sectors.length,
            data: sectors,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Error retrieving sectors",
        });
    }
};

module.exports = {
    getActiveSectors,
}

