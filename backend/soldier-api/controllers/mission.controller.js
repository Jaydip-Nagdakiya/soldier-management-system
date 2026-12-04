const missionModel = require("../model/mission.model");
const AppError = require("../utils/AppError");
const catchAsync = require("../utils/catchAsync");
const sendResponse = require("../utils/sendResponse");

const getSoldierMission = catchAsync(async (req, res) => {
  const soldierId = req.session.soldier_id;

  const missions = await missionModel.getMissionBySoldierId(soldierId);

  const missionData = [];

  for (const mission of missions) {
    const members = await missionModel.getMissionMembers(mission.mission_id);

    missionData.push({
      ...mission,
      members,
    });
  }

  return sendResponse(res, 200, "Mission fetched successfully", missionData);
});

module.exports = {
  getSoldierMission,
};
