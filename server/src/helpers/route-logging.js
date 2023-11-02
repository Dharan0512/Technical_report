const logger = require("../config/winston");

function log(filename) {
  return (req, res, next) => {
    const getObjectAsString = (object, name) => {
      const objectStr = JSON.stringify(object);
      if (!object || objectStr === "{}") return "";
      return `, ${name}=${objectStr}`;
    };

    const query = getObjectAsString(req.query, "query");
    const params = getObjectAsString(req.params, "params");
    const body = getObjectAsString(req.body, "body");
    const user = !!req.user ? `, user=${req.user.upn}` : "";

    logger(filename).info(
      `method=${req.method}, url=${req.originalUrl}${query}${params}${body}${user}`
    );

    next();
  };
}

module.exports = {
  log,
};
