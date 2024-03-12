import React from 'react'
import { ModalTitle,Modal} from 'react-bootstrap'
// import { ReactComponent as CloseBtn } from "../../assets/images/icons/close-btn.svg";
import { ReactComponent as CloseBtn } from "../../../assets/images/icons/close-btn.svg";

const ModalHeader = ({title,onClose}) => {
  return (
    <Modal.Header>
        <ModalTitle className="text-center w-100">
        <div className='d-flex justify-content-between align-items-center'>
            <div style={{marginLeft:"35px"}}>
            <h2>{title}</h2>
            </div>
          <div>
            <span onClick={() => onClose()}>
              <CloseBtn/>
            </span>
          </div>
          </div>
        </ModalTitle>
    </Modal.Header>
  )
}

export default ModalHeader