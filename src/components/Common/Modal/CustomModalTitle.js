import React from 'react'
import { IconCircleXFilled } from '@tabler/icons-react'
const CustomModalTitle = ({title,redirectFun,env}) => {
  return (
<>
<div className="d-flex mt-4 justify-content-between align-items-start mb-4">
  {/* Empty div for left space (optional) */}
  {/* <div style={{ width: 0 }}></div> */}

  {/* Centered Title and Env */}
  <div className="text-center flex-grow-1 d-flex justify-content-center align-items-center">
    <h1 className="top-title m-0">{title?.toUpperCase()}</h1>
    {env && (
      <span
        className={`d-inline-flex mx-3 mt-1 status ${env === "UAT" ? "status-red" : "status-green"}`}
      >
        {env}
      </span>
    )}
  </div>

  {/* Close button on the far right */}
  <div className="model-title-close-btn">
    <IconCircleXFilled
      onClick={() => redirectFun()}
      size={30}
      id="close-btn"
    />
  </div>
</div>
</>
  )
}

export default CustomModalTitle