const express = require("express");
const router = express.Router();

const {
    getActiveSectors,
} = require("../controllers/sectorController");

router.get("/", getActiveSectors);

module.exports = router;