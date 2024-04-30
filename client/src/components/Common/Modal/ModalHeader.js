import React from 'react'
import { ModalTitle,Modal} from 'react-bootstrap'
// import { ReactComponent as CloseBtn } from "../../assets/images/icons/close-btn.svg";
import { ReactComponent as CloseBtn } from "../../../assets/images/icons/close-btn.svg";

const ModalHeader = ({title,onClose}) => {
  return (
    // <Modal.Header>
    //     <ModalTitle className="text-center w-100">
    //     <div className='d-flex justify-content-between align-items-center'>
    //         <div style={{marginLeft:"35px"}}>
    //         <h2>{title}</h2>
    //         </div>
    //       <div>
    //         <span onClick={() => onClose()}>
    //           <CloseBtn/>
    //         </span>
    //       </div>
    //       </div>
    //     </ModalTitle>
    // </Modal.Header>
    <>
    <div className="d-flex justify-content-between mt-2">
          <span></span>
          <div className="text-center mt-2">
            <h2>{title}</h2>
          </div>
          <div className="mt-1" onClick={() => onClose()}>
            <CloseBtn />
          </div>
        </div>
    </>
  )
}

export default ModalHeader