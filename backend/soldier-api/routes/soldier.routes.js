const express = require("express");
const router = express.Router();
const checkAuth = require("../middlewares/requireAuth.middleware");

const getSoldierProfile = require("../controllers/soldier.controller");

router.get("/",checkAuth,getSoldierProfile);

module.exports = router;