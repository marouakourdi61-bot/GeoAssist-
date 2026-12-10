const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");

const {
    createInterventionController,
} = require("../controllers/interventionController");

router.post(
    "/",
    authMiddleware,
    roleMiddleware("client"),
    createInterventionController
);

module.exports = router;
