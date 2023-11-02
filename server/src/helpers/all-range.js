const { deconstructContentRangeFromHeaders } = require("./functions");

function getAllRange(
  axiosClient,
  url,
  axiosConfig,
  rangeMin = 0,
  iterator = 1,
  totalCount = undefined,
  results = []
) {
  const NB_ITEMS_PER_REQUEST = 50;

  let rangeMax;
  if (
    totalCount === undefined ||
    totalCount > rangeMin + NB_ITEMS_PER_REQUEST
  ) {
    rangeMax = NB_ITEMS_PER_REQUEST * iterator - 1;
  } else {
    rangeMax = totalCount;
  }

  const config = { ...axiosConfig };
  config.headers["range"] = `${rangeMin}-${rangeMax}`;

  return axiosClient.get(url, config).then((response) => {
    results = [...results, ...response.data];

    const contentRange = deconstructContentRangeFromHeaders(response.headers);

    if (contentRange.lastItem + 1 !== contentRange.totalCount) {
      return getAllRange(
        axiosClient,
        url,
        axiosConfig,
        iterator * NB_ITEMS_PER_REQUEST,
        iterator + 1,
        contentRange.totalCount,
        results
      );
    } else {
      return Promise.resolve(results);
    }
  });
}

module.exports = getAllRange;
