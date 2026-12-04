const express = require("express");
const router = express.Router();
const requireAuth = require("../middlewares/requireAuth.middleware");

const {
  getLeaves,
  applyLeave,
  getLeaveById,
  updateLeave,
  deleteLeave
} = require("../controllers/leave.controller");

router.get("/",requireAuth,getLeaves);
router.get("/:id",requireAuth,getLeaveById);
router.post("/",requireAuth,applyLeave);
router.put("/:id",requireAuth,updateLeave);
router.delete("/:id",requireAuth,deleteLeave);

module.exports = router;
