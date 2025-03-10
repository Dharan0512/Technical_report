import React from 'react'
import { IconCircleXFilled } from '@tabler/icons-react'
const CustomModalTitle = ({title,redirectFun,env}) => {
  return (
    <div className="d-flex mt-4 justify-content-between modal-head">
          <div></div>
          <div className="d-flex justify-content-center mt-4">
            <h2>{title?.toUpperCase()}</h2>
           {env && (
            <span
             className={`mx-3 mt-1 status ${env === "UAT" ? "status-red" : "status-green"}`}
          >
          {env}
        </span>
          )} 
          </div>
          
          <div className="ml-3 mt-4">
            <IconCircleXFilled
              onClick={() => redirectFun()}
              size={30}
              id="close-btn"
            />
          </div>
          
        </div>
  )
}

export default CustomModalTitle