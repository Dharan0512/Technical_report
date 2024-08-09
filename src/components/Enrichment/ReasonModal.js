import React,{useEffect, useState} from 'react'
import { useNavigate } from 'react-router-dom';
import { Button, Dropdown, Form, Modal, Row, Spinner } from 'react-bootstrap'
import TextArea from "../Common/TextArea";
import { ReactComponent as CloseBtn } from "../../assets/images/icons/close-btn.svg";
import { useEnrichmentContext } from '../../context/enrichmentContext/enrichmentContext';
import { IconAlertOctagonFilled } from '@tabler/icons-react';
import Select from 'react-select';
import { toast } from 'react-toastify';
import { formatDate, getCurrentDate } from '../../utils/formatedDates';
import { getUserId } from '../Common/utils/localStorage';
// import FeaturesDate_picker from '../Common/FeaturesDate_picker';
const AUTOCLOSE = 3000
const notify = (str)=>{toast(str)}
const errorNotify = (str)=>{toast.error(str,{theme:"colored",autoClose: AUTOCLOSE})}
const successNotify = (str)=>{toast.success(str,{theme:"colored",autoClose: AUTOCLOSE})}


const ReasonModal = ({onClose,type,reason="",data={},limit=1000,ids}) => {
  const {onHoldEnrichmentRequest,
    unblockEnrichProduct,
    unBlockEnrichmentRequest,
    cancelEnrichmentRequest,
    cancelEnrichmentProduct,
    blockEnrichmentProduct,
    deleteGroupLevelExistingList,
    deleteEnrichmentRequest,
    displayCustomerAPCodeDetails,
    isPlatformGroupLoading,
    isDeleteEnrichmentRequestLoading,
    isProductDetailLoading,
    isProductCancelLoading,
    getEnrichmentIdData,
    showAlert,
    setColor,
    isLogLoading,
    getEnrichmentRequestById
  } = useEnrichmentContext()
   const navigate = useNavigate();

   const {id} = getEnrichmentIdData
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
  const [formData, setFormData] = useState({productId:ids?.prodId.toString(),requestId:ids?.reqId.toString(),userId:getUserId()});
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
      case 'Blocked':
        return 'Block Reason'
      case 'Cancell':
        return `Cancel Reason`
      case 'CancelRequest':
        return 'Cancel Reason'
      case 'deleteEnrichmentRequeset':
        return 'Delete Reason'
      default:
        return `${type} Reason` 
    }
  }
  const api = (str)=>{
    switch(str){
      // delete enrichment request
      case "deleteEnrichmentRequeset":
        console.log("data for delete",formData)
        const body = {...data,reason:formData.deleteenrichmentrequesetedReason,reasonParty:formData.deleteenrichmentrequesetedReasonParty,updatedAt:formData.effectiveDate,userId:formData.userId}
        deleteEnrichmentRequest(body,id)
        break;
      // delete group level
      case "Delete":
        console.log("data for delete existing list",formData,ids,getEnrichmentIdData,displayCustomerAPCodeDetails.code)
        if(formData.deleteedReason?.length > 9){
          deleteGroupLevelExistingList({...data,reason:formData.deleteedReason,apCode:ids.layer?getEnrichmentIdData.platformApCode:displayCustomerAPCodeDetails.code})
        }else{
          errorNotify("Reason should be greater than 10 characters")
        }
        break; 
      case "Cancell": //cancel enrichment request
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
      case 'Blocked':
        console.log("check the form Data for block reason:",formData)
        onHoldEnrichmentRequest({reasonParty:formData.blockededReasonParty,reason:formData.blockededReason,updatedAt:formData.effectiveDate,userId:formData.userId,requestId:id})
        break;
      case 'Resume':
        unBlockEnrichmentRequest({updatedAt:formData.effectiveDate,userId:formData.userId,requestId:id})
        break;
      case 'CancelRequest':
        //cancelEnrichmentRequest 
        console.log("cancel Request form data",formData,{reasonParty: formData.cancelrequestedReasonParty, reason: formData.cancelrequestedReason, userId: formData.userId, requestId: id,updatedAt:formData.effectiveDate})
        cancelEnrichmentRequest( {reasonParty: formData.cancelrequestedReasonParty, reason: formData.cancelrequestedReason, userId: parseInt(formData.userId), requestId: id,updatedAt:formData.effectiveDate} )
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
    if ((!isProductDetailLoading && showAlert) || (!isLogLoading && showAlert) || (!isPlatformGroupLoading && showAlert) || (!isProductCancelLoading || showAlert)) {
      if(setColor === "green"){
        onClose();
        
        getEnrichmentRequestById(id)
      }
    }
    
    console.log("check the form Data for block reason:",setColor)
},[isPlatformGroupLoading,isLogLoading,isProductDetailLoading,isProductCancelLoading])

useEffect(()=>{

  if((!isDeleteEnrichmentRequestLoading && showAlert)){
      if(setColor === "green"){
        onClose();
        navigate("/v2/enrichment");
      }
    }
    console.log("check layer prop",ids)
},[isDeleteEnrichmentRequestLoading])
  return (
    <>
    <Modal show onHide={onClose} centered backdrop="static" className='modal-small'>
      {/* <Modal.Header> */}
        <Modal.Title className='w-100 mt-3'>
          <div className='d-flex justify-content-between align-items-center'>
            <div style={{marginLeft:"35px"}}>
            <h2>{handleTitle(type === "Resume" ? "Unblock" : type)}</h2>
          </div>
          </div>
        </Modal.Title>
        {/* <button type="button" className="btn-close" aria-label="Close"></button> */}
            <span onClick={() => onClose()} className='btn-close mt-3'>
              <CloseBtn/>
            </span>
      {/* </Modal.Header> */}
        <Modal.Body>
        
          {/* select status */}
          {type !== "Delete" && type !== "Unblock" && type !== "Resume" && (
            
          <div className='mt-3'>
            <label>Select Status</label>
            <span style={{ color: "red" }}>&nbsp;*</span>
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
          {type !== "Resume" && (

          <div className='mt-3'>
            <div className='d-flex'>
              <label>comment</label>
              <span style={{ color: "red" }}>&nbsp;*</span>
            </div>
            {/* <TextArea label={"Reason"} reason={`Enter the reason for ${reason} product`} btnCmd={"Delete"} handleSubmit={()=>api(type)}/> */}
             <textarea style={{width: "100%", height: "110px"}} className='form-control' 
               name={`${type.toLowerCase() === "unblock" ? "unblockReason" : `${type.toLowerCase()}edReason`}`}
              onChange={handleInputChange} disabled={false} minLength={10} maxLength={1000} id='reason'>
              </textarea>
              {!limitReached && (
            <div className="mt-1">
              <i>
               {`Enter the reason for ${reason} ${type ==="Blocked" || type ==="CancelRequest" ? 'request' : 'product'}, should contain 10 character`}
              </i>
            </div>
          )}
          {limitReached && (
            <div>
                <p style={{ color: 'red'}} className="mt-1"><IconAlertOctagonFilled size={22}/>&nbsp;Character limit of {limit} reached</p>
            </div>
          )}
          </div>
          )}
          {/* effective date */}
           {type !== "Delete" && (
          <div className='mt-3'>
            <label>Effective Date</label>
            <span style={{ color: "red" }}>&nbsp;*</span>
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
           {/* set loader for Confirm */}
          <div className='mt-5 d-flex justify-content-end'>
              <Button variant='danger' key={1} name='add-partners' onClick={()=>api(type)}>
                <span className='px-0'>
                  {reason === "delete"?"Confirm":reason}
                  <span className='px-1'>
                  {isLogLoading && <Spinner as="span" animation="border" size="sm"/>}
                  {isProductDetailLoading && <Spinner as="span" animation="border" size="sm"/>}
                  {isPlatformGroupLoading && <Spinner as="span" animation="border" size="sm"/>}
                  {isDeleteEnrichmentRequestLoading && <Spinner as="span" animation="border" size="sm"/>}
                  {isProductCancelLoading && <Spinner as="span" animation="border" size="sm"/>}
                  </span>
                  {/* { isProductDetailLoading || isLogLoading || isPlatformGroupLoading || isDeleteEnrichmentRequestLoading || isProductCancelLoading && (
                    <span className='px-2'>
                      <Spinner as="span" animation="border" size="sm"/>
                  </span>
                  )} */}
                </span>
              </Button>
          </div>
          {/* data */} 
        </Modal.Body>
    </Modal>
    </>
  )
}

export default ReasonModal