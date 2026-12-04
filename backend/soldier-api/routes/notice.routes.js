const express = require("express");
const router = express.Router();
const checkAuth = require("../middlewares/requireAuth.middleware");

const {
    getNotices
} = require("../controllers/notice.controller");

router.get("/",checkAuth,getNotices);



module.exports = router; 

