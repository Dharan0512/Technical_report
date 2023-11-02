const logger = require("../config/winston");
const { formatErrorDebug } = require("../helpers/functions");

function handleErrorResponse(res, error, filename) {
  const status = error.status ?? 500;
  const message = error.message ?? "An error occurred, please try again later";

  logger(filename).error(
    `method=${res.req.method}, status=${status}, url=${
      res.req.originalUrl
    }, description=${formatErrorDebug(error)}`
  );

  return res.status(status).json(message);
}

module.exports = handleErrorResponse;
