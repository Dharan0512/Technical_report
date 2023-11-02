const moment = require("moment");
const refresh = require("passport-oauth2-refresh");
const jwtDecode = require("jwt-decode");
const fn = require("../helpers/functions");
// const UserService = require("../modules/user/user.service");

// const logger = require("../config/winston")(__filename);

function permit(...allowed) {
  return (req, res, next) => {
    let status;
    let message;

    if (req.user) {
      if (
        allowed.length === 0 ||
        allowed.some((role) => req.user.roles.includes(role))
      ) {
        return next();
      }

      status = 403;
      message = "Forbidden";
    } else {
      status = 401;
      message = "Unauthorized";
    }

    logger.error(
      `status=${status} (${message}), user=${
        !!req.user ? req.user.upn : "unknown"
      }, description=Unable to allow user to perform this request`
    );

    return res.status(status).send(message);
  };
}

function refreshToken(req, res, next) {
  if (!req.user || moment() < moment.unix(req.user.exp).subtract(1, "minute")) {
    return next();
  }

  const raiseRefreshTokenError = (error) => {
    logger.error(
      `Unable to refresh token for user ${
        req.user.upn
      } - Error=${fn.formatErrorDebug(error)}`
    );

    let message = "Unable to refresh token";
    if (error.data && error.data.error_description) {
      message = `${message}: ${error.data.error_description}`;
    } else if (error.message) {
      message = `${message}: ${error.message}`;
    }

    req.logout();
    return res.status(401).clearCookie("connect.sid").json({ message });
  };

  try {
    logger.info(`Token expired for user ${req.user.upn}, refreshing it...`);

    refresh.requestNewAccessToken(
      "oauth2",
      req.user.refresh_token,
      {},
      async (error, accessToken, refreshToken) => {
        if (error) raiseRefreshTokenError(error);
        else {
          req.logIn(await decodeUser(accessToken, refreshToken), (error) => {
            if (error) raiseRefreshTokenError(error);
            else next();
          });
        }
      }
    );
  } catch (error) {
    raiseRefreshTokenError(error);
  }
}

async function decodeUser(accessToken, refreshToken, profile) {
  try {
    // let user = jwtDecode(accessToken);
    let user = 1;
    user.access_token = accessToken;
    user.refresh_token = refreshToken;

    const userService = new UserService({});
    return userService
      .getUserByEmail({ user })
      .then(() => {
        try {
          user.roles = fn.decodeRole(user.role || []);
        } catch (error) {
          user.roles = [];
          logger.error(`Unable to map roles. accessToken=${accessToken}`);

          if (profile) {
            logger.error(`profile=${JSON.stringify(profile)}`);
          }
        }

        return { ...user, hasCatalogAccount: true };
      })
      .catch(() => {
        logger.error(
          `Failed to login user ${user.upn}: no account found on catalog for this user`
        );
        return { hasCatalogAccount: false };
      });
  } catch {
    return undefined;
  }
}

function mockUserForTests(req, res, next) {
  if (!!req.headers["is-logged-in"]) {
    const user = {
      upn: "ext.cbeuzelin@cma-cgm.com",
      given_name: "Fake",
      family_name: "ACCOUNT",
    };

    if (req.headers["is-logged-in"] === "appSecUser") {
      user.upn = "charly.beuzelin@thalesgroup.com";
    }

    req.user = user;
  }

  next();
}

module.exports = {
  permit,
  refreshToken,
  decodeUser,
  mockUserForTests,
};
