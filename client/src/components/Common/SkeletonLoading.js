import React from "react";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
const SkeletonLoading = ({count, height, style, baseColor, highlightColor,width=null}) => {
  return (
    <div>
      <SkeletonTheme baseColor={baseColor} highlightColor={highlightColor}>
        <p>
          <Skeleton count={count} height={height} style={style} width={width}/>
        </p>
      </SkeletonTheme>
    </div>
  );
};

export default SkeletonLoading;
