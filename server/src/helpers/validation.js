const { validationResult } = require("express-validator");

const logger = require("../config/winston")(__filename);

function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    logger.error(
      `Failed to validate sent payload: ${JSON.stringify(errors.array())}`
    );
    return res.status(400).json({ errors: errors.array() });
  }

  next();
}

function injection(req, res, next) {
  const regex = /<|>/;
  const error = regex.test(JSON.stringify(req.body));
  if (error) {
    logger.error(
      `Failed to validate sent payload: Don't try to inject things.`
    );
    return res.status(400).json("Don't try to inject things.");
  }

  next();
}

module.exports = {
  validate,
  injection,
};
