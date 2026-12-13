const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const sectorRoutes = require("./routes/sectorRoutes");
const siteRoutes = require("./routes/siteRoutes");
const interventionRoutes = require("./routes/interventionRoutes");
const technicianRoutes = require("./routes/technicianRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/sectors", sectorRoutes);
app.use("/api/sites", siteRoutes);
app.use("/api/interventions", interventionRoutes);
app.use("/api/technicians", technicianRoutes);

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "GeoAssist API is running",
    });
});

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`GeoAssist server running on port ${PORT}`);
    });
};

startServer();