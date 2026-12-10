
const mongoose = require("mongoose");

const sectorSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        city: {
            type: String,
            required: true,
            trim: true,
        },
        description: {
            type: String,
            trim: true,
        },
        isActive: {
            type: Boolean,
            default: true,
        },
    },
    { timestamps: true }
);

sectorSchema.index({ name: 1, city: 1 }, { unique: true });

const Sector = mongoose.model("Sector", sectorSchema);

module.exports = Sector;
