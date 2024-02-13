import React from 'react'
import { Button, Form, Modal } from 'react-bootstrap'
import TextArea from "../Common/TextArea";
import { ReactComponent as CloseBtn } from "../../assets/images/icons/close-btn.svg";
import { useEnrichmentContext } from '../../context/enrichmentContext/enrichmentContext';
const ReasonModal = ({onClose}) => {
  const {blockEnrichmentProduct} = useEnrichmentContext()
  const api = (str)=>{
    console.log("stlr",str)
    // blockEnrichmentProduct()
  }
  return (
    <>
    <Modal show onHide={onClose} size="sm" centered backdrop="static">
      <div className='d-flex justify-content-end mt-1'>
        {/* <div>
          <h1 style={{color: "red"}}>
            Delete Partner Code?
          </h1>
        </div> */}
      <div>
       <div onClick={() => onClose()}>
        <CloseBtn/>
       </div>
      </div>
      </div>
        <Modal.Body>
          <div>
            <TextArea label={"Reason"} reason='Enter the reason for block product' btnCmd={"Delete"} handleSubmit={()=>api()}/>
          </div>
        </Modal.Body>
    </Modal>
    </>
  )
}

export default ReasonModal