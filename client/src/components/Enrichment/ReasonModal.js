import React,{useEffect, useState} from 'react'
import { Button, Form, Modal } from 'react-bootstrap'
import TextArea from "../Common/TextArea";
import { ReactComponent as CloseBtn } from "../../assets/images/icons/close-btn.svg";
import { useEnrichmentContext } from '../../context/enrichmentContext/enrichmentContext';
import { IconAlertOctagonFilled } from '@tabler/icons-react';
const ReasonModal = ({onClose,type,reason="",data={},limit=1000}) => {
  const {blockEnrichmentProduct,deleteGroupLevelExistingList,displayCustomerAPCodeDetails,isPlatformGroupLoading,showAlert} = useEnrichmentContext()

  const [formData, setFormData] = useState({  reason: '' });
  const [limitReached, setLimitReached] = useState(false);
  const [charCount, setCharCount] = useState(0);
  // const {} = data;
  const api = (str)=>{
    switch(str){
      case "Delete":
        deleteGroupLevelExistingList({...data,reason:formData.reason,apCode:displayCustomerAPCodeDetails.code})
        break; 
      case "Cancel":
        break;
      case "Block":
        break;
      case "Unblock":
        break;
      default:
        break;
    }
    console.log("stlr",str)
    // blockEnrichmentProduct()
  }
    const handleInputChange = (e) => { 
     const inputText = e.target.value;
     const charCount = inputText.length;
     if (inputText.length <= Number(limit)) {
         console.log(e.target.name,e.target.value)
      setFormData({ ...formData, [e.target.name]: e.target.value });
       setCharCount(charCount);
       setLimitReached(false)
    } else {
        console.log("limit is reached")
        setLimitReached(true)
    }
}; 
useEffect(()=>{
    if (!isPlatformGroupLoading && showAlert && type==="Delete"){
      onClose();
    }
},[isPlatformGroupLoading])
  return (
    <>
    <Modal show onHide={onClose} centered backdrop="static" className='modal-small'>
      <div className='d-flex justify-content-end mt-1'>
      <div>
       <div onClick={() => onClose()}>
        <CloseBtn/>
       </div>
      </div>
      </div>
        <Modal.Body>
          <div>
            <h2>Reason</h2>
          </div>
          <div>
            <div className='d-flex justify-content-end'>
              <label>{`${charCount}/${limit}`}</label>
            </div>
            {/* <TextArea label={"Reason"} reason={`Enter the reason for ${reason} product`} btnCmd={"Delete"} handleSubmit={()=>api(type)}/> */}
             <textarea style={{width: "400px", height: "110px"}} className='form-control' name="reason" onChange={handleInputChange} disabled={false} minLength={3} maxLength={1000}></textarea>
              {!limitReached && (
            <div className="mt-1">
              <i>
               {`Enter the reason for ${reason} product`}
              </i>
            </div>
          )}
          {limitReached && (
            <div>
                <p style={{ color: 'red'}} className="mt-1"><IconAlertOctagonFilled size={22}/>&nbsp;Character limit of {limit} reached</p>
            </div>
          )}
          </div>
          <div className='mt-5 d-flex justify-content-end'>
              <Button variant='danger' key={1} name='add-partners' onClick={()=>api(type)}>Delete</Button>
          </div>
        </Modal.Body>
    </Modal>
    </>
  )
}

export default ReasonModal