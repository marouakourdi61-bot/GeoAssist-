const Sector = require("../models/Sector");
const Site = require("../models/Site");

const createSite = async (req, res) => {
    try {
        const {
            name,
            address,
            description,
            sector,
            latitude,
            longitude,
        } = req.body;

        // verifier les champs obligatoires
        if (
            !name ||
            !address ||
            !sector ||
            latitude === undefined ||
            longitude === undefined
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields",
            });
        }

        // verifier les coordonnées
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

        // verifier que le secteur existe et est actif
        const existingSector = await Sector.findOne({
            _id: sector,
            isActive: true,
        });

        if (!existingSector) {
            return res.status(404).json({
                success: false,
                message: "Sector not found or inactive",
            });
        }

        // créer le site
        const site = await Site.create({
            name,
            address,
            description,
            sector,
            client: req.user.id,
            location: {
                type: "Point",
                coordinates: [lng, lat],
            },
        });

        return res.status(201).json({
            success: true,
            message: "Site created successfully",
            data: site,
        });
    } catch (error) {
        console.error("Create site error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Error creating site",
        });
    }
};





const getMySites = async (req, res) => {
    try {
        const sites = await Site.find({
            client: req.user.id,
        })
            .populate("sector", "name city")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: sites.length,
            data: sites,
        });
    } catch (error) {
        console.error("Get my sites error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Error retrieving sites",
        });
    }
};




const updateSite = async (req, res) => {
    try {
        const { id } = req.params;


        const allowedFields = [
            "name",
            "address",
            "description",
            "sector",
            "latitude",
            "longitude",
        ];

        const receivedFields = Object.keys(req.body);

        const invalidFields = receivedFields.filter(
            (field) => !allowedFields.includes(field)
        );

        if (invalidFields.length > 0) {
            return res.status(400).json({
                success: false,
                message: "Some fields are not allowed to be modified",
                fields: invalidFields,
            });
        }

        const {
            name,
            address,
            description,
            sector,
            latitude,
            longitude,
        } = req.body;

        if (
            !name ||
            !address ||
            !sector ||
            latitude === undefined ||
            longitude === undefined
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields",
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

        const existingSector = await Sector.findOne({
            _id: sector,
            isActive: true,
        });

        if (!existingSector) {
            return res.status(404).json({
                success: false,
                message: "Sector not found or inactive",
            });
        }

        const site = await Site.findOne({
            _id: id,
            client: req.user.id,
        });

        if (!site) {
            return res.status(404).json({
                success: false,
                message: "Site not found",
            });
        }

        site.name = name;
        site.address = address;
        site.description = description;
        site.sector = sector;
        site.location = {
            type: "Point",
            coordinates: [lng, lat],
        };

        await site.save();

        return res.status(200).json({
            success: true,
            message: "Site updated successfully",
            data: site,
        });

    } catch (error) {
        console.error("Update site error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Error updating site",
        });
    }
};


module.exports = { createSite, getMySites, updateSite, };
