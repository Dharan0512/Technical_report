import React from "react";
import { REDIRECTDOMAIN } from "../../context/globalContext/redirectContext";
const currentDomain = REDIRECTDOMAIN;

const UtilsLoader = (str) => {
  const strSplit = str.split(",").map((value, index) => (
    <img
      key={index}
      className="w-5 mah-4"
      // src={`https://niya-uat.cma-cgm.com/images/logo/carrier-logo/icons/h25/${value}.png`}
      src={`https://${currentDomain}/images/logo/carrier-logo/icons/h25/${value}.png`}
      // src={"src/assets/images/logo/carrier-logo/icons/h25/" + value + ".png"}
    /> // ['0001', '0002', '0011']
  ));
  return strSplit;
};

export default UtilsLoader;
