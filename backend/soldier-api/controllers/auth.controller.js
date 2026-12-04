const authModel = require("../model/auth.model");
const bcrypt = require("bcrypt");
const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/AppError");
const sendResponse = require("../utils/sendResponse");

const login = catchAsync(async (req, res) => {
  const { email, password} = req.body;
  const emailRegex = /^\S+@\S+\.\S+$/;

  if (typeof email !== "string" || email.trim() === "") {
    throw new AppError("Email is required", 400);
  }
  if (typeof password !== "string" || password.trim() === "") {
    throw new AppError("Password is required", 400);
  }
  if (!emailRegex.test(email)) {
    throw new AppError("Please enter valid email", 400);
  }

  const user = await authModel.findSoldierByEmail(email);
  if (!user) {
    throw new AppError("Invalid email or password", 401);
  }
  if (user.status === "Deactive") {
    throw new AppError(
      "Your account is deactivated. Please contact the administrator.",
      403,
    );
  }

  let hashedPassword = user.password;

  if (hashedPassword.startsWith("$2y$")) {
    hashedPassword = "$2b$" + hashedPassword.slice(4);
  }

  const isMatch = await bcrypt.compare(password, hashedPassword);
  if (!isMatch) {
    throw new AppError("Invalid email or password", 401);
  }
  req.session.soldier_id = user.id;
  req.session.soldier_name = user.name;
  sendResponse(res, 200, "Login successfull");
});
const checkAuth = async (req, res) => {
  if (req.session.soldier_id) {
    return res.status(200).json({
      status: true,
      user: {
        id: req.session.soldier_id,
        name: req.session.soldier_name,
      },
    });
  }
  throw new AppError("Login first", 401);
};

const logout = catchAsync(async (req, res,next) => {
  const id = req.session.soldier_id;
  if (!id) {
    throw new AppError("Login first", 401);
  }

  req.session.destroy((err) => {
    if (err) {
      return next(new AppError("Logout failed", 500));
    }

    sendResponse(res, 200, "Logout successfull");
  });
});

module.exports = {
  login,
  checkAuth,
  logout,
};
