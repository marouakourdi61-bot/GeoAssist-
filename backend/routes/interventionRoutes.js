const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");

const {
    createInterventionController,
    getMyInterventionsController,
    getInterventionByIdController,
} = require("../controllers/interventionController");

router.post(
    "/",
    authMiddleware,
    roleMiddleware("client"),
    createInterventionController
);

router.get(
    "/me",
    authMiddleware,
    roleMiddleware("client"),
    getMyInterventionsController
);

router.get(
    "/:id",
    authMiddleware,
    roleMiddleware("client"),
    getInterventionByIdController
);


module.exports = router;
