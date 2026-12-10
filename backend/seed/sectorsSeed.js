
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Sector = require("../models/Sector");

const seedSectors = async () => {
    try {
        await connectDB();


        const sectors = [
            {
                name: "Casablanca",
                city: "Casablanca",
                description: "Ville de Casablanca",
                isActive: true,
            },
            {
                name: "Rabat",
                city: "Rabat",
                description: "Ville de Rabat",
                isActive: true,
            },
            {
                name: "Marrakech",
                city: "Marrakech",
                description: "Ville de Marrakech",
                isActive: true,
            },
            {
                name: "Tanger",
                city: "Tanger",
                description: "Ville de Tanger",
                isActive: true,
            },
            {
                name: "Fès",
                city: "Fès",
                description: "Ville de Fès",
                isActive: true,
            },
            {
                name: "Agadir",
                city: "Agadir",
                description: "Ville d'Agadir",
                isActive: true,
            },
            {
                name: "Oujda",
                city: "Oujda",
                description: "Ville d'Oujda",
                isActive: true,
            },
            {
                name: "Meknès",
                city: "Meknès",
                description: "Ville de Meknès",
                isActive: true,
            },
        ];


        for (const sector of sectors) {
            await Sector.updateOne(
                {
                    name: sector.name,
                    city: sector.city,
                },
                { $set: sector },
                { upsert: true, runValidators: true }
            );

            console.log(
                `Sector created/updated: ${sector.name} - ${sector.city}`
            );
        }

        console.log("Sectors seed completed successfully!");
    } catch (error) {
        console.error("Sectors seed failed:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

seedSectors();
