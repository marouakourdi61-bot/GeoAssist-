const express = require("express");
const router = express.Router();

const {
    updateTechnicianLocation,
    updateTechnicianAvailability,
} = require("../controllers/technicianController");

const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");

router.put(
    "/location",
    authMiddleware,
    roleMiddleware("technician"),
    updateTechnicianLocation
);

router.put(
    "/availability",
    authMiddleware,
    roleMiddleware("technician"),
    updateTechnicianAvailability
);

module.exports = router;