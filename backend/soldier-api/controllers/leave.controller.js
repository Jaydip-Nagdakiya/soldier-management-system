const AppError = require("../utils/AppError");
const catchAsync = require("../utils/catchAsync");
const sendResponse = require("../utils/sendResponse");
const leaveModel = require("../model/leave.model");
const validateLeaveInput = require("../utils/validateLeaveInput");

const getLeaves = catchAsync(async (req, res) => {
  const id = req.session.soldier_id;
  const leaves = await leaveModel.getLeaves(id);
  return sendResponse(res, 200, "Leaves fetched successfully", leaves);
});
const applyLeave = catchAsync(async (req, res) => {
  const { leave_type, start_date, end_date, reason } = req.body;
  const soldierId = req.session.soldier_id;
  const leaveData = {
    soldierId,
    leave_type,
    start_date,
    end_date,
    reason,
  };
  validateLeaveInput(leave_type, start_date, end_date, reason);

  const hasOverlap = await leaveModel.checkLeaveOverlap(
    soldierId,
    start_date,
    end_date,
  );
  if (hasOverlap) {
    throw new AppError(
      "You have already applied for leave in this date range.",
      400,
    );
  }
  const result = await leaveModel.applyLeave(leaveData);
  if (!result) {
    throw new AppError(
      "Failed to Apply leave application.Please try again.",
      400,
    );
  }
  sendResponse(res, 201, "Leave Application Submitted SuccessFully");
});

const updateLeave = catchAsync(async (req, res) => {
  const leaveId = req.params.id;
  const soldierId = req.session.soldier_id;

  const { leave_type, start_date, end_date, reason } = req.body || {};

  validateLeaveInput(leave_type, start_date, end_date, reason);

  const leave = await leaveModel.getLeaveById(soldierId, leaveId);

  if (!leave) {
    throw new AppError("Leave not found", 404);
  }

  if (leave.status !== "Pending") {
    throw new AppError("Cannot edit — leave already processed", 400);
  }

  const hasOverlap = await leaveModel.checkLeaveOverlapForUpdate(
    soldierId,
    leaveId,
    start_date,
    end_date,
  );

  if (hasOverlap) {
    throw new AppError(
      "You have already applied for leave in this date range.",
      400,
    );
  }

  const leaveData = {
    leaveId,
    soldierId,
    leave_type,
    start_date,
    end_date,
    reason,
  };

  const result = await leaveModel.updateLeave(leaveData);

  if (!result) {
    throw new AppError(
      "Failed to update leave application. Please try again.",
      400,
    );
  }

  sendResponse(res, 200, "Leave Application Updated Successfully");
});

const getLeaveById = catchAsync(async (req, res) => {
  const soldierId = req.session.soldier_id;
  const leaveId = req.params.id;
  if (!leaveId) {
    throw new AppError("Leave id is required", 400);
  }
  const leave = await leaveModel.getLeaveById(soldierId, leaveId);
  if (!leave) {
    throw new AppError("Leave not found", 404);
  }
  return sendResponse(res, 200, "Leave fetched successfully", leave);
});

const deleteLeave = catchAsync(async (req, res) => {
  const soldierId = req.session.soldier_id;
  const leaveId = req.params.id;
  const leave = await leaveModel.getLeaveById(soldierId, leaveId);
  if (!leave) {
    throw new AppError("Leave not found", 404);
  }
  if (leave.status !== "Pending") {
    throw new AppError(
      "Only your pending leave applications can be deleted.",
      400,
    );
  }
  const result = await leaveModel.deleteLeave(soldierId, leaveId);
  if (!result) {
    throw new AppError("Failed to delete leave application.", 400);
  }
  sendResponse(res, 200, "Leave application deleted successfully.");
});
module.exports = {
  getLeaves,
  applyLeave,
  updateLeave,
  getLeaveById,
  deleteLeave,
};
