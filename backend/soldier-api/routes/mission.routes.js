const express = require("express");
const router = express.Router();
const checkAuth = require("../middlewares/requireAuth.middleware");

const {
    getSoldierMission
} = require("../controllers/mission.controller");


router.get("/",checkAuth,getSoldierMission);

module.exports = router;