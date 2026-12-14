const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");

const {
    createInterventionController,
    getMyInterventionsController,
    getInterventionByIdController,
    takeInterventionController,
    getTechnicianMissionsController,
    startInterventionController,
    completeInterventionController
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
    "/technician/me",
    authMiddleware,
    roleMiddleware("technician"),
    getTechnicianMissionsController
);

router.get(
    "/:id",
    authMiddleware,
    roleMiddleware("client"),
    getInterventionByIdController
);

router.patch(
    "/:id/prise-en-charge",
    authMiddleware,
    roleMiddleware("technician"),
    takeInterventionController
);

router.patch(
    "/:id/demarrer",
    authMiddleware,
    roleMiddleware("technician"),
    startInterventionController
);


router.patch(
    "/:id/terminer",
    authMiddleware,
    roleMiddleware("technician"),
    completeInterventionController
);

module.exports = router;
