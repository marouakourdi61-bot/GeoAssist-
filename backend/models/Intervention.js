const mongoose = require("mongoose");

const interventionSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },
        description: {
            type: String,
            required: true,
            trim: true,
        },
        type: {
            type: String,
            enum: [
                "climatisation",
                "electricite",
                "plomberie",
                "serrurerie",
            ],
            required: true,
        },
        site: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Site",
            required: true,
        },
        sector: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Sector",
            required: true,
        },
        client: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        technician: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null,
        },
        status: {
            type: String,
            enum: ["pending", "assigned", "in_progress", "completed"],
            default: "pending",
        },

        completedAt: {
            type: Date,
            default: null,
        },


        history: [
            {
                status: {
                    type: String,
                    enum: ["pending", "assigned", "in_progress", "completed"],
                    required: true,
                },
                actor: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "User",
                    required: true,
                },
                date: {
                    type: Date,
                    default: Date.now,
                },
            },
        ],


        location: {
            type: {
                type: String,
                enum: ["Point"],
                required: true,
                default: "Point",
            },
            coordinates: {
                type: [Number],
                required: true,
            },
        },
    },
    { timestamps: true }
);

interventionSchema.index({ location: "2dsphere" });

const Intervention = mongoose.model("Intervention", interventionSchema);

module.exports = Intervention;
