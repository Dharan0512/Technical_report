import React from "react";

const UtilsLoader = (str) => {
  const strSplit = str.split(",").map((value, index) => (
    <img
      key={index}
      className="w-5 mah-4"
      // src={`https://niya-uat.cma-cgm.com/images/logo/carrier-logo/icons/h25/${value}.png`}
      src={`https://${process.env.REACT_APP_REDIRECT_LINK}/images/logo/carrier-logo/icons/h25/${value}.png`}
    /> // ['0001', '0002', '0011']
  ));
  return strSplit;
};

export default UtilsLoader;
