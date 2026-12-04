const AppError = require("../utils/AppError");

const requireAuth = (req, res, next) => {
  if (!req.session.soldier_id) {
    return next(new AppError("Please login first", 401));
  }
  next();
};

module.exports = requireAuth;
