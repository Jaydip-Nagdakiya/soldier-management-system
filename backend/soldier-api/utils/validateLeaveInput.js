const AppError = require("./AppError");

const validateLeaveInput = (leave_type, start_date, end_date, reason) => {
  if (typeof leave_type !== "string" || leave_type.trim() === "") {
    throw new AppError("LeaveType is required", 400);
  }
  if (!start_date) {
    throw new AppError("StartDate is required", 400);
  }
  if (!end_date) {
    throw new AppError("EndDate is required", 400);
  }
  if (typeof reason !== "string" || reason.trim() === "") {
    throw new AppError("Reason is required", 400);
  }
  if (new Date(start_date) > new Date(end_date)) {
    throw new AppError("Start date cannot be later than end date.", 400);
  }

  const today = new Date().toISOString().split("T")[0];
  if (new Date(start_date) < new Date(today)) {
    throw new AppError("Start date cannot be earlier than today.", 400);
  }
};

module.exports = validateLeaveInput;