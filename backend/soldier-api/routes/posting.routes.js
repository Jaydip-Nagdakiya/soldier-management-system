const express = require("express");
const router = express.Router();
const checkAuth = require("../middlewares/requireAuth.middleware");

const {
    getPostings
} = require("../controllers/posting.controller");

router.get("/",checkAuth,getPostings);

module.exports = router;