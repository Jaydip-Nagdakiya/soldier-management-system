const noticeModel = require("../model/notice.model");
const AppError = require("../utils/AppError");
const catchAsync = require("../utils/catchAsync");
const sendResponse = require("../utils/sendResponse");

const getNotices = catchAsync(async (req, res) => {
  const soldierId = req.session.soldier_id;
  const { rank } = await noticeModel.getRankById(soldierId);
  const notice = await noticeModel.getNotices(rank);
  return sendResponse(res, 200, "notice fetched successfully", notice);
});

module.exports = {
  getNotices,
};
