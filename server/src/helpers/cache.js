const NodeCache = require("node-cache");

const logger = require("../config/winston")(__filename);
const { formatErrorDebug } = require("../helpers/functions");

const CacheValues = {
  API_FAMILY: { id: "apiFamily", timeout: process.env.CACHE_TIMEOUT },
  API_SUMMARY: { id: "apiSummary", timeout: process.env.CACHE_TIMEOUT },
  API_ENDPOINTS: { id: "apiEndpoints", timeout: process.env.CACHE_TIMEOUT },
  API_SWAGGER: { id: "apiSwagger", timeout: process.env.CACHE_TIMEOUT },

  APPLICATIONS: { id: "applications", timeout: process.env.CACHE_TIMEOUT },

  EVENT_FAMILY: { id: "eventFamily", timeout: process.env.CACHE_TIMEOUT },
  EVENT: { id: "event", timeout: process.env.CACHE_TIMEOUT },
  EVENT_SWAGGER: { id: "eventSwagger", timeout: process.env.CACHE_TIMEOUT },
  AVAILABLE_EVENTS: {
    id: "availableEvents",
    timeout: process.env.CACHE_TIMEOUT,
  },
  EVENTS_WITH_UNIQUE_DESC: {
    id: "eventsWithUniqueDesc",
    timeout: parseInt(process.env.CACHE_TIMEOUT) * 3,
  },
  EVENTS_FROM_GROUPS: {
    id: "eventsFromGroups",
    timeout: process.env.CACHE_TIMEOUT,
  },
  EVENTS_SUBSCRIBED: {
    id: "eventsSubscribed",
    timeout: process.env.CACHE_TIMEOUT,
  },
  EVENTS_SUBSCRIPTION_RULES: {
    id: "eventsSubscriptionRules",
    timeout: process.env.CACHE_TIMEOUT,
  },

  CRM_OFFERS: { id: "offers", timeout: process.env.CRM_CACHE_TIMEOUT },
  CRM_PACKAGES: { id: "packages", timeout: process.env.CRM_CACHE_TIMEOUT },

  COUNTRIES: { id: "countries", timeout: process.env.CACHE_TIMEOUT },
};

const cache = new NodeCache();

async function getCachedValue(cacheValue, getValueMethod, key = undefined) {
  try {
    const cacheId = !!key ? `${cacheValue.id}:${key}` : cacheValue.id;
    const value = cache.get(cacheId);
    const ttl = cache.getTtl(cacheId);

    if (value === undefined) {
      logger.info(
        `No cached value found for key "${cacheId}", getting a new one... - Cache duration: ${cacheValue.timeout}s`
      );

      return getValueMethod()
        .then((value) => {
          cache.set(cacheId, value, cacheValue.timeout);
          logger.info(
            `Value successfully cached for key "${cacheId}" - Cache duration: ${cacheValue.timeout}s`
          );

          return value;
        })
        .catch((error) => {
          throw error;
        });
    }

    const remainingTime = ttl ? `${(ttl - Date.now()) / 1000}s` : undefined;
    logger.info(
      `Using already cached value for key "${cacheId}" - Cache duration: ${cacheValue.timeout}s - Expires in: ${remainingTime}`
    );

    return Promise.resolve(value);
  } catch (error) {
    logger.error(`Failed to cache value - Error: ${formatErrorDebug(error)}`);
    return Promise.reject(error);
  }
}

module.exports = { CacheValues, getCachedValue };
