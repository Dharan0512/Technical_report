import React from 'react'
import { IconCircleXFilled } from '@tabler/icons-react'
// isCloseBtnEnable = defualt true, in acknowledgement email draft we don't want to show close button
const CustomModalTitle = ({title,redirectFun,env,isCloseBtn}) => {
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

  {isCloseBtn !== false &&
  <div className="model-title-close-btn">
    <IconCircleXFilled
      onClick={() => redirectFun()}
      size={30}
      id="close-btn"
    />
  </div>
  }
</div>
</>
  )
}

export default CustomModalTitle