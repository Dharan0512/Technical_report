import React from "react";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
const SkeletonLoading = ({count, height, style, baseColor, highlightColor}) => {
  return (
    <div>
      <SkeletonTheme baseColor={baseColor} highlightColor={highlightColor}>
        <p>
          <Skeleton count={count} height={height} style={style} />
        </p>
      </SkeletonTheme>
    </div>
  );
};

export default SkeletonLoading;
