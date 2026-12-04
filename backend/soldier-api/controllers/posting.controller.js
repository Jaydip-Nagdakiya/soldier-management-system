const postingModel = require("../model/posting.model");
const catchAsync = require("../utils/catchAsync");
const sendResponse = require("../utils/sendResponse");

const getPostings = catchAsync(async (req, res) => {
  const soldierId = req.session.soldier_id;
  const posting = await postingModel.getPostings(soldierId);
  sendResponse(res, 200, "Postings fetched successfully", posting);
});

module.exports = {
  getPostings,
};
