const soldierModel = require("../model/soldier.model");
const catchAsync = require("..//utils/catchAsync");
const AppError = require("../utils/AppError");
const sendResponse = require("../utils/sendResponse");

const getSoldierProfile = catchAsync(async (req, res) => {
  const soldierId = req.session.soldier_id;
  const profile = await soldierModel.getProfileBySoldierId(soldierId);
  if (!profile) {
    throw new AppError("soldier not found", 404);
  }
  const { mission_completed } =
    await soldierModel.getMissionCompletedCount(soldierId);
  const { medals } = await soldierModel.getMedalCount(soldierId);
  const performance_rating = Math.min(
  10,
  mission_completed * 0.5 + medals * 1
);

const target_missions = 20;

const progress_percent = Math.min(
  100,
  (mission_completed / target_missions) * 100
);

const promotion_eligible =
  performance_rating >= 7 && mission_completed >= target_missions
    ? "Yes"
    : "No";

let remarks = "";

if (performance_rating >= 9) {
  remarks = "Excellent performance";
} else if (performance_rating >= 7) {
  remarks = "Good performance";
} else if (performance_rating >= 5) {
  remarks = "Average performance";
} else {
  remarks = "Needs improvement";
}
  const profiles = {
    ...profile,
    mission_completed,
    medals,
    performance_rating,
    progress_percent,
    promotion_eligible,
    remarks
  };
  sendResponse(res, 200, "Profile fetched successfully",profiles);
});

module.exports = getSoldierProfile;
