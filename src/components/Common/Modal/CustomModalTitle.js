import React from 'react'
import { IconCircleXFilled } from '@tabler/icons-react'
const CustomModalTitle = ({title,redirectFun}) => {
  return (
    <div className="d-flex mt-4 justify-content-between modal-head">
          <div></div>
          <div className="justify-content-center mt-4">
            <h2>{title}</h2>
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