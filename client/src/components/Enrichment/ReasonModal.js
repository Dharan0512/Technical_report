import React,{useEffect, useState} from 'react'
import { Button, Dropdown, Form, Modal } from 'react-bootstrap'
import TextArea from "../Common/TextArea";
import { ReactComponent as CloseBtn } from "../../assets/images/icons/close-btn.svg";
import { useEnrichmentContext } from '../../context/enrichmentContext/enrichmentContext';
import { IconAlertOctagonFilled } from '@tabler/icons-react';
import Select from 'react-select';
import FeaturesDate_picker from '../Common/FeaturesDate_picker';
import DatePicker from 'react-date-picker';
import { formatDate, getCurrentDate } from '../../utils/formatedDates';
// import FeaturesDate_picker from '../Common/FeaturesDate_picker';
const ReasonModal = ({onClose,type,reason="",data={},limit=1000,ids}) => {
  const {onHoldEnrichmentRequest,unblockEnrichProduct,cancelEnrichmentProduct,blockEnrichmentProduct,deleteGroupLevelExistingList,displayCustomerAPCodeDetails,isPlatformGroupLoading,showAlert} = useEnrichmentContext()
  const customStyles = {
    control: (provided, state) => ({
      ...provided,
      // borderRadius: "none"
      height: "20px",
    }),
    indicatorSeparator: (provided) => ({
      ...provided,
      display: "none",
    }),
    singleValue: (provided) => ({
      ...provided,
      height: "20px", // Adjust the height of the selected value
    }),
    //  clearIndicator: (provided) => ({
    //   ...provided,
    //   height: '70px', // Adjust the height of the clear button
    //   padding: '12px', // Adjust the padding for the clear button
    // })
  };
  const [formData, setFormData] = useState({productId:ids?.prodId.toString(),requestId:ids?.reqId.toString(),userId:"1001"});
  const [requestForm, setRequestForm] = useState({userId:"1001"});
  const [limitReached, setLimitReached] = useState(false);
  const [valueFrom, onChangeFrom] = useState(new Date());
  const options = [
    { value: "C", label: "Customer" },
    { value: "E", label: "E-Commerce" },
    { value: "G", label: "Global Accounts" },
    { value: "I", label: "IT" },
    { value: "O", label: "Others" },
    { value: "P", label: "Platform" }
  ]
   const [suggestions, setSuggestions] = useState(options);
  const [charCount, setCharCount] = useState(0);
  // const {} = data;

  const handleTitle = (type)=>{
    switch(type){
      case 'onHold':
        return 'OnHold Reason'
      default:
        return `${type} Reason` 
    }
  }
  const api = (str)=>{
    switch(str){
      case "Delete":
        console.log("data for delete")
        deleteGroupLevelExistingList({...data,reason:formData.deleteedReason,apCode:displayCustomerAPCodeDetails.code})
        break; 
      case "Cancell":
        console.log("data for cancel",formData)
        cancelEnrichmentProduct(formData)
        break;
      case "Block":
        console.log("data for block",data)
        blockEnrichmentProduct(formData)
        break;
      case "Unblock":
        unblockEnrichProduct(formData)
        break;
      case 'onHold':
        onHoldEnrichmentRequest({...data,reasonParty:"",reason:"",updatedAt:"",userId:requestForm.userId,requestId:ids.prodId})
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
    console.log("form Data:",formData,ids)
  };
  
  const handleSelectStatus = (e,label)=>{
    console.log("select status",e,label)
    if(label.action === "clear" && e === null){
      // if()
      setFormData({...formData,[label.name]:""})
    }else{
      setFormData({...formData,[label.name]:e.value})
    }
    console.log("form data:",formData,ids)
  }

  const handleFromDateInput = (e)=>{
    const date = formatDate(e.target.value)
    onChangeFrom((prev)=>e.target.value)
    setFormData({...formData,[e.target.name]:date})
    console.log("value fromDateinput",date,e,formData)
  }

useEffect(()=>{
    if (!isPlatformGroupLoading && showAlert){
      onClose();
    }
},[isPlatformGroupLoading])
  return (
    <>
    <Modal show onHide={onClose} centered backdrop="static" className='modal-small'>
      <Modal.Header>
        <Modal.Title className="text-center w-100">
          <div className='d-flex justify-content-between align-items-center'>
            <div style={{marginLeft:"35px"}}>
            <h2>{handleTitle(type)}</h2>
            </div>
          <div>
            <span onClick={() => onClose()}>
              <CloseBtn/>
            </span>
          </div>
          </div>
        </Modal.Title>
      </Modal.Header>
        <Modal.Body>
        
          {/* select status */}
          {type !== "Delete" && type !== "Unblock" && (
            
          <div className='mt-3'>
            <label>Select Status</label>
              <Select
                options={suggestions}
                onChange={(e,prev)=>handleSelectStatus(e,prev)}
                name={`${type.toLowerCase() === "unblock" ? "unblockReasonParty" : `${type.toLowerCase()}edReasonParty`}`}
                styles={customStyles}
                required
                isSearchable
                isClearable
                id='reasonParty'
              />
          </div>
          )}
          {/* comments */}
          <div className='mt-3'>
            <div className='d-flex'>
              <label>comment</label>
            </div>
            {/* <TextArea label={"Reason"} reason={`Enter the reason for ${reason} product`} btnCmd={"Delete"} handleSubmit={()=>api(type)}/> */}
             <textarea style={{width: "400px", height: "110px"}} className='form-control' 
               name={`${type.toLowerCase() === "unblock" ? "unblockReason" : `${type.toLowerCase()}edReason`}`}
              onChange={handleInputChange} disabled={false} minLength={3} maxLength={1000} id='reason'>
                
              </textarea>
              {!limitReached && (
            <div className="mt-1">
              <i>
               {`Enter the reason for ${reason} ${type ==="onHold" || type ==="cancel" ? 'request' : 'product'}, should contain 10 character`}
              </i>
            </div>
          )}
          {limitReached && (
            <div>
                <p style={{ color: 'red'}} className="mt-1"><IconAlertOctagonFilled size={22}/>&nbsp;Character limit of {limit} reached</p>
            </div>
          )}
          </div>
          {/* effective date */}
           {type !== "Delete" && (
          <div className='mt-3'>
            <label>Effective Date</label>
              <Form.Control
                as={"input"}
                className='form-inputbox'
                id='effectiveDate'
                type='date'
                name='effectiveDate'
                max={getCurrentDate()}
                onChange={(e)=>{
                  handleFromDateInput(e)
                }}
                value={valueFrom}
              />
          </div>
           )}
          <div className='mt-5 d-flex justify-content-end'>
              <Button variant='danger' key={1} name='add-partners' onClick={()=>api(type)}>{reason === "delete"?"Confirm":reason}</Button>
          </div>
          {/* data */} 
        </Modal.Body>
    </Modal>
    </>
  )
}

export default ReasonModal