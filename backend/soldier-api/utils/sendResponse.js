const sendResponse = (res, statusCode, message, data = null) => {
  res.status(statusCode).json({
    status: true,
    message: message,
    ...(data && { data }),
  });
};

module.exports = sendResponse;