const express = require("express");
const router = express.Router();

const {
    createSite,
    getMySites,
    updateSite,
} = require("../controllers/siteController");

const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");

router.get(
    "/me",
    authMiddleware,
    roleMiddleware("client"),
    getMySites
);


router.post(
    "/",
    authMiddleware,
    roleMiddleware("client"),
    createSite
);


router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("client"),
    updateSite
);

module.exports = router;