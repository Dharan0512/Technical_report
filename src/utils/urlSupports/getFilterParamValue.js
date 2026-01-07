const getFilterParamValue = (key) => {
  const urlParams = new URLSearchParams(window.location.search);
  const filterParam = urlParams.get("filter"); // e.g., "Channel=EDI"

  if (filterParam) {
    const filterPairs = filterParam.split("&"); // In case there are multiple filters
    for (const pair of filterPairs) {
      const [paramKey, paramValue] = pair.split("=");
      if (paramKey === key) {
        return paramValue;
      }
    }
  }

  return null;
};

export default getFilterParamValue;
