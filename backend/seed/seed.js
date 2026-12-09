
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const User = require("../models/User");
const { hashPassword } = require("../services/authService");

const seedUsers = async () => {
    try {
        await connectDB();

        const users = [
            {
                name: "Client Test",
                email: "client@geoassist.com",
                password: "Client123!",
                role: "client",
            },
            {
                name: "Technicien Test",
                email: "technician@geoassist.com",
                password: "Tech12345!",
                role: "technician",
            },
        ];

        for (const user of users) {
            const hashedPassword = await hashPassword(user.password);

            await User.updateOne(
                { email: user.email },
                {
                    $set: {
                        name: user.name,
                        email: user.email,
                        password: hashedPassword,
                        role: user.role,
                    },
                },
                { upsert: true, runValidators: true }
            );

            console.log(`User created/updated: ${user.email}`);
        }

        console.log("Seed completed successfully!");

    } catch (error) {
        console.error("Seed failed:", error.message);

    } finally {
        await mongoose.disconnect();
    }
};

seedUsers();
