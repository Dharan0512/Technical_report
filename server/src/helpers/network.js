const fs = require("fs");
const path = require("path");
const helmet = require("helmet");
const logger = require("../config/winston")(__filename);

const HTTP_DEFAULT_PORT = "8080";
const HTTPS_DEFAULT_PORT = "443";

/**
 * Configure port for webserver
 */
const getPort = () => {
  return (
    process.env.NODE_PORT ||
    (process.env.SECURE_TLS === "Y" ? HTTPS_DEFAULT_PORT : HTTP_DEFAULT_PORT)
  );
};

/**
 * Get credentials for webserver launched with tls
 */
const getTlsCredentials = () => {
  let key;
  let cert;
  let ca = [];

  try {
    key = fs.readFileSync(process.env.NODE_TLS_KEY);
    cert = fs.readFileSync(process.env.NODE_TLS_CRT);
  } catch (error) {
    logger.error(
      `Failed to load certificates, loading fallback certificates. Error=${error}`
    );
    key = fs.readFileSync(path.join(__dirname, "../../cert/localhost.key"));
    cert = fs.readFileSync(path.join(__dirname, "../../cert/localhost.crt"));
  }

  try {
    const extraCaPath =
      process.env.NODE_EXTRA_CA_CERTS ||
      path.join(__dirname, "../../cert/tls.ca");
    ca = fs.readFileSync(extraCaPath);
  } catch (error) {
    logger.error(
      `Failed to load extra certificates, skipping them. Error=${error}`
    );
  }

  return {
    key,
    cert,
    ca,
    requestCert: true,
    rejectUnauthorized: false,
  };
};

const RECAPTCHA = "www.recaptcha.net";
const GTM = "www.googletagmanager.com";
const COOKIE_LAW = "cdn.cookielaw.org";
const ONE_TRUST = "*.onetrust.com";
const GOOGLE_ANALYTICS = "*.google-analytics.com";
const GSTATIC = "www.gstatic.com";
const GSTATIC_CN = "www.gstatic.cn";
const FLAGS = "flagcdn.com";
const DOUBLE_CLICK = "stats.g.doubleclick.net";
const CHECKLY = "portal-cma-status.checklyhq.com";

const SCRIPT_SRC_URLS = [RECAPTCHA, GSTATIC, GSTATIC_CN];
const SCRIPT_SRC_ELEM_URLS = [
  GTM,
  RECAPTCHA,
  GSTATIC,
  GSTATIC_CN,
  COOKIE_LAW,
  GOOGLE_ANALYTICS,
];
const FRAME_SRC_URLS = [RECAPTCHA, CHECKLY];
const FRAME_ANCESTORS_URLS = [CHECKLY];
const IMG_SRC_URLS = [FLAGS, COOKIE_LAW, GOOGLE_ANALYTICS];
const CONNECT_SRC_URLS = [
  COOKIE_LAW,
  ONE_TRUST,
  GOOGLE_ANALYTICS,
  DOUBLE_CLICK,
];

const setHelmet = () => {
  const options = {
    frameguard: { action: "SAMEORIGIN" },
    contentSecurityPolicy: {
      directives: {
        "script-src": ["'self'", "'unsafe-inline'", ...SCRIPT_SRC_URLS],
        "script-src-elem": [
          "'self'",
          "'unsafe-inline'",
          ...SCRIPT_SRC_ELEM_URLS,
        ],
        "object-src": ["'self'", "blob:"],
        "frame-src": ["'self'", "blob:", ...FRAME_SRC_URLS],
        "frame-ancestors": ["'self'", ...FRAME_ANCESTORS_URLS],
        "img-src": ["'self'", "data:", ...IMG_SRC_URLS],
        "connect-src": ["'self'", ...CONNECT_SRC_URLS],
      },
    },
    crossOriginEmbedderPolicy: false,
    referrerPolicy: {
      policy: ["origin"],
    },
  };

  return helmet(options);
};

module.exports = {
  getPort,
  getTlsCredentials,
  setHelmet,
};
