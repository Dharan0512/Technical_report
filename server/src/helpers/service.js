const {
  defaultAxios,
  catalogApiReadClient,
  locationApiReadClient,
  tokenApiReadClient,
  eventsApiReadClient,
  loaApiReadClient,
} = require("../config/axios");
const fn = require("./functions");

class Service {
  config = { headers: {} };
  defaultAxios;
  axiosCatalog;
  axiosLocation;
  axiosToken;
  axiosEvent;
  axiosLoa;

  constructor(req, instance) {
    if (!!instance) {
      this.config = instance.config;
      this.defaultAxios = instance.defaultAxios;
      this.axiosCatalog = instance.axiosCatalog;
      this.axiosLocation = instance.axiosLocation;
      this.axiosToken = instance.axiosToken;
      this.axiosEvent = instance.axiosEvent;
      this.axiosLoa = instance.axiosLoa;
    } else {
      const useClientAxios = !!req.user && !fn.isNodeEnvTest();

      if (useClientAxios) {
        this.config.headers = {
          authorization: `Bearer ${req.user.access_token}`,
        };
      }

      const getAxios = (axiosDefaultConfiguration) =>
        useClientAxios ? defaultAxios : axiosDefaultConfiguration;

      this.defaultAxios = defaultAxios;

      this.axiosCatalog = getAxios(catalogApiReadClient);
      this.axiosLocation = getAxios(locationApiReadClient);
      this.axiosToken = getAxios(tokenApiReadClient);
      this.axiosEvent = getAxios(eventsApiReadClient);
      this.axiosLoa = loaApiReadClient;
    }
  }

  addHeaderToConfig(key, value) {
    const config = { ...this.config };
    config.headers[key] = value;
    return config;
  }
}

module.exports = Service;
