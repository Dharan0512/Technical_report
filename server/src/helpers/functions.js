const fn = {
  numberToTimeScale: function (number) {
    switch (number) {
      case 60:
        return "minute";
      case 3600:
        return "hour";
      case 3600 * 24:
        return "day";
      case 3600 * 24 * 7:
        return "week";
      default:
        return "";
    }
  },

  capitalizeFirstLetter(string) {
    const str = string.toLowerCase();
    return str.charAt(0).toUpperCase() + str.slice(1);
  },

  sortListAlphabetically: function (list, key) {
    return list.sort((a, b) =>
      a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0
    );
  },

  sortListWithTwoKeys: function (
    list,
    firstKey,
    secondKey,
    isSecondKeyString = true
  ) {
    return list.sort((a, b) => {
      const statusComparison =
        a[firstKey] < b[firstKey] ? -1 : a[firstKey] > b[firstKey] ? 1 : 0;

      if (statusComparison !== 0) {
        return statusComparison;
      }

      if (isSecondKeyString) {
        return a[secondKey].localeCompare(b[secondKey]);
      }

      return a[secondKey] - b[secondKey];
    });
  },

  timeScaleToNumber: function (timeScale) {
    let number = 1;

    switch (timeScale) {
      case "M":
        number *= 30;
      case "d":
        number *= 24;
      case "h":
        number *= 60;
      case "m":
        number *= 60;
      case "s":
        number *= 1000;
      default:
        break;
    }

    return number;
  },

  getEventClassifier(eventClassifierCode) {
    switch (eventClassifierCode) {
      case "ACT":
        return "Actual";

      case "PLN":
        return "Planned";

      case "EST":
        return "Estimated";

      default:
        return null;
    }
  },

  mergeAndDedupe(arr) {
    return [...new Set([].concat(...arr))];
  },

  decodeRole(userRole) {
    const roleCodes =
      typeof userRole === "string" || userRole instanceof String
        ? [userRole]
        : userRole;

    let roles = [];
    let mappings = process.env.ROLE_MAPPINGS
      ? JSON.parse(process.env.ROLE_MAPPINGS)
      : {};

    roleCodes.map((code) => {
      if (mappings[code]) {
        roles.push(mappings[code]);
      }
    });

    return roles;
  },

  formatUrlQueryParams(params) {
    const urlParams = Object.keys(params)
      .map((el) => (params[el] !== undefined ? `${el}=${params[el]}` : false))
      .filter((el) => !!el)
      .join("&");

    return urlParams === "" ? "" : `?${urlParams}`;
  },

  formatErrorDebug(error) {
    const stringifiedError = JSON.stringify(error);
    return stringifiedError !== "{}" ? stringifiedError : error;
  },

  deconstructContentRangeFromHeaders(headers) {
    const contentRange = headers["content-range"];

    let firstItem = 0;
    let lastItem = 0;
    let totalCount = 0;

    if (contentRange) {
      const arrayContentRange = contentRange.split("/");

      const arrayItems = arrayContentRange[0].split("-");
      firstItem = parseInt(arrayItems[0]);
      lastItem = parseInt(arrayItems[1]);
      totalCount = parseInt(arrayContentRange[1]);
    }

    return {
      firstItem,
      lastItem,
      totalCount,
    };
  },

  isNodeEnvLocal() {
    return fn.isNodeEnvDevelopment() || fn.isNodeEnvTest();
  },

  isNodeEnvDevelopment() {
    return process.env.NODE_ENV === "development";
  },

  isNodeEnvTest() {
    return process.env.NODE_ENV === "test";
  },

  isFrontModeStart() {
    return (
      fn.isNodeEnvDevelopment() && process.env.REACT_APP_FRONT_MODE === "start"
    );
  },
};

export default fn;
