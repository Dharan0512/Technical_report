import React,{useCallback, useEffect, useState} from 'react'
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
import { useBoardingContext } from '../../context/customerOnboardingContext/onBoardingContext';
// import FeaturesDate_picker from '../Common/FeaturesDate_picker';
const AUTOCLOSE = 3000
const notify = (str)=>{toast(str)}
const errorNotify = (str)=>{toast.error(str,{theme:"colored",autoClose: AUTOCLOSE})}
const successNotify = (str)=>{toast.success(str,{theme:"colored",autoClose: AUTOCLOSE})}


const ReasonModal = ({onClose,type,reason="",data={},limit=1000,ids,isOnboardModule=false,
      loaderShowAlert={},
      loaderSetColor={},
      loader={}
}) => {
  const {
    onHoldEnrichmentRequest,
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
  } = useEnrichmentContext();
  const {getAllRequestsReasonType,loadBlockCancelOptions,deleteOnboardExistingPartnersList,isDeleteOnboardExistingGrouping,onboardingProductBlock,onboardingProductUnBlock,onboardingProductCancel,onboardingRequestBlock,onboardingRequestUnBlock,onboardingRequestCancel,alertMsg,loadBlockCancelLoading} = useBoardingContext();
  const navigate = useNavigate();

  const {id} = getEnrichmentIdData;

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
      color: "rgb(4,36,106)"
    }),
    //  clearIndicator: (provided) => ({
    //   ...provided,
    //   height: '70px', // Adjust the height of the clear button
    //   padding: '12px', // Adjust the padding for the clear button
    // })
  };
  const shouldAddEffectiveDate =
  ["cancell", "delete","Resume","Block"].includes(reason) ||
  ["Delete", "Resume", "Blocked","resume","onHold","cancel"].includes(type);

  const [formData, setFormData] = useState({
  productId: ids?.prodId.toString(),
  requestId: ids?.reqId.toString(),
  userId: getUserId(),
  ...(shouldAddEffectiveDate && {
    effectiveDate: new Date().toISOString().split("T")[0],
  }),
});
  const [limitReached, setLimitReached] = useState(false);
  const [valueFrom, onChangeFrom] = useState(new Date());

  const [responsiblePartySelect,setResponsibleParty] = useState('');
  const [showReasonField,setShowReasonField] = useState(true)
  const options = [
    { value: "C", label: "Customer" },
    { value: "E", label: "E-Commerce" },
    { value: "G", label: "Global Accounts" },
    { value: "I", label: "IT" },
    { value: "O", label: "Others" },
    { value: "P", label: "Platform" }
  ]
  const onboardingOptions = [
    { value: "C", label: "Customer" },
    { value: "E", label: "E-Commerce" },
    { value: "I", label: "IT" },
  ]
  const [suggestions, setSuggestions] = useState(options);


 const getPartyFunction = ()=>{
    getResponsiblePartyOption()
 } 

const getReasonsByPartyType = useCallback((selectedPartyType)=>{
  {
    const party = loadBlockCancelOptions?.find(item => item.partyType === selectedPartyType);
    return party ? party.reasons.map(reason=>({...reason,
      label: reason.reason,
      value: reason.reason
    })) : []
  }
  },[loadBlockCancelOptions])

  const getResponsiblePartyOption = useCallback(()=>{
  {
    const reason = loadBlockCancelOptions?.map((item) => ({ value: item?.partyTypeId || item?.partyType[0], label: item?.partyType }));
    return reason;
  }
  },[loadBlockCancelOptions])

  const [selectReasponsibleParty,setSelectResponsibleParty] = useState(getResponsiblePartyOption());
  const [selectedReasons,setSelectedReason] = useState(getReasonsByPartyType(responsiblePartySelect));
  // const [selectedReasons,setSelectedReason] = useState([]);
  const [charCount, setCharCount] = useState(0);
  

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
      case 'deleteOnboardingRequest':
        return 'Delete Reason'
      case 'Onboard Block':
        return 'Block Reason'
      case 'Onboard Unblock':
        return 'Unblock Reason'
      case 'Onboard Cancel':
        return 'Cancel Reason'
      default:
        return `${type} Reason` 
    }
  }
  const api = (str)=>{
    switch(str){
      // delete enrichment request
      case "deleteEnrichmentRequeset":
        const body = {...data,reason:formData.deleteenrichmentrequesetedReason,reasonParty:formData.deleteenrichmentrequesetedReasonParty,updatedAt:formData.effectiveDate,userId:formData.userId}
        deleteEnrichmentRequest(body,id)
        break;
      // delete group level
      case "Delete":
        if(isOnboardModule){
        if(formData.deleteedReason?.length > 9){
          deleteOnboardExistingPartnersList({
            ...data,
            reason: formData?.deleteedReason,
            environment: data?.env
          },onClose)
        }else{
          errorNotify("Reason should be greater than 10 characters")
        }
        }else{
        if(formData.deleteedReason?.length > 9){
          deleteGroupLevelExistingList({...data,reason:formData.deleteedReason,apCode:ids.layer?getEnrichmentIdData.platformApCode:displayCustomerAPCodeDetails.code})
        }else{
          errorNotify("Reason should be greater than 10 characters")
        }
        }
        break; 
      case "Cancell": //cancel enrichment request
        cancelEnrichmentProduct(formData)
        break;
      case "Block":
        blockEnrichmentProduct(formData)
        break;
      case "Unblock":
        unblockEnrichProduct(formData)
        break;
      case 'Blocked':
        if(isOnboardModule){
          onboardingRequestBlock({
            userId: formData.userId,
            requestId: ids.reqId,
            blockedReasonParty:formData.blockedReasonParty,
            blockedReason: formData.BlockedReason,
            effectiveDate: formData.effectiveDate,
          },onClose)
        }else{
          onHoldEnrichmentRequest({reasonParty:formData.blockededReasonParty,reason:formData.blockededReason,updatedAt:formData.effectiveDate,userId:formData.userId,requestId:id})
        }
        break;
      case 'Resume':
        if(isOnboardModule){
            onboardingRequestUnBlock({
              effectiveDate:formData.effectiveDate,
              userId: formData.userId,
              requestId:ids.reqId,
              comment: formData.resumeedReason
            },onClose)
        }else{
          unBlockEnrichmentRequest({updatedAt:formData.effectiveDate,userId:formData.userId,requestId:id})
        }
          break;
      case 'CancelRequest':
        if(isOnboardModule){
          onboardingRequestCancel({
            userId: formData.userId,
            requestId: ids.reqId,
            CancelReasonParty:formData.canceledReasonParty,
            cancelledReason: formData.CanceledReason,
            effectiveDate: formData.effectiveDate,
          },onClose)
        }else{
          cancelEnrichmentRequest( {reasonParty: formData.cancelrequestedReasonParty, reason: formData.cancelrequestedReason, userId: parseInt(formData.userId), requestId: id,updatedAt:formData.effectiveDate} )
        }
        break;
        // products level
      case 'Onboard Block':
       onboardingProductBlock({...formData,environment: ids.env},onClose) 
        break;
      case 'Onboard Unblock':
       onboardingProductUnBlock({...formData,environment:ids.env},onClose); 
        break;
      case 'Onboard Cancel':
       onboardingProductCancel({...formData,environment:ids.env,effectiveDate: new Date().toISOString().split("T")[0]},onClose)
        break;
      default:
        console.log("api",str)
        break;
    }
    // blockEnrichmentProduct()
  }
    const handleInputChange = (e) => { 
     const inputText = e.target.value;
     const charCount = inputText.length;
     if (inputText.length <= Number(limit)) {
       setFormData({ ...formData, [e.target.name]: e.target.value });
       setCharCount(charCount);
       setLimitReached(false)
    } else {
        setLimitReached(true)
    }
  };
  
  const handleSelectStatus = (e,label)=>{
    if(label.action === "clear" && e === null){
      setFormData({...formData,[label.name]:""})
    }else{
      if(label.name){
        setFormData({...formData,[label.name]:e.value})
      }else{
        setFormData({...formData,[e.label]:e.value})
      }
    }
  }

  const handleSelectOnboardStatusOld = (e,label)=>{
     if(label.action === "clear" && e === null){
      if(label.name === reason.toLowerCase()+"edReasonParty"){
        setResponsibleParty(false)
      }
      if(label.name === reason.toLowerCase()+"edReason"){
        setShowReasonField(false)
      }
      setFormData({...formData,[label.name]:""})
    }else{
      if(label.name === reason.toLowerCase()+"edReasonParty"){
        const newReasons = getReasonsByPartyType(e.label);
        setSelectedReason(newReasons);
      }
      setResponsibleParty(e.label);
      if(e.value === "Others"){
        setShowReasonField(true)
      }else{
        setShowReasonField(false)
      }
      if(label.name){
        setFormData({...formData,[label.name]:e.value})
      }else{
        setFormData({...formData,[e.label]:e.value})
      }
      setSelectedReason(getReasonsByPartyType(e.label));
    }
  }

  const handleSelectOnboardStatus = (e, label) => {
  if (label.action === "clear" && e === null) {

    if (label.name === reason.toLowerCase() + "edReasonParty") {
      setResponsibleParty(false);
      setSelectedReason([]); // Clear options
      handleSelectOnboardStatus(null,{action:"clear",removedValues:[],name:reason.toLocaleLowerCase()+"edReason"})  
    }

    if (label.name === reason.toLowerCase() + "edReason") {
      setShowReasonField(false);
    }

    setFormData({ ...formData, [label.name]: "" });
  } else {

    if (label.name === reason.toLowerCase() + "edReasonParty") {
      const newReasons = getReasonsByPartyType(e.label);
      setSelectedReason(newReasons); // Store full list of reasons
    }

    setResponsibleParty(e.label);

    if (e.value === "Others") {
      setShowReasonField(true);
    } else {
      setShowReasonField(false);
    }

    // Keep all available options in selectedReasons
    if (label.name === reason.toLowerCase() + "edReason") {
      setSelectedReason(prev => {
        return prev.map(item => ({
          ...item,
          isSelected: item.value === e.value // Mark only the selected one
        }));
      });
    }

    if (label.name) {
      setFormData({ ...formData, [label.name]: e.value });
    } else {
      setFormData({ ...formData, [e.label]: e.value });
    }
  }
};



  const handleFromDateInput = (e)=>{
    const date = formatDate(e.target.value)
    onChangeFrom((prev)=>e.target.value)
    setFormData({...formData,[e.target.name]:date})
  }

useEffect(()=>{
    if ((!isProductDetailLoading && showAlert) || (!isLogLoading && showAlert) || (!isPlatformGroupLoading && showAlert) || (!isProductCancelLoading || showAlert)) {
      if(setColor === "green"){
        onClose();
        getEnrichmentRequestById(id)
      }
    }
    if ((!isDeleteOnboardExistingGrouping && loaderShowAlert &&  alertMsg[0] === "Grouped partner deleted successfully")) {
      if(loaderSetColor === "green"){
        onClose();
      }
    }
    
},[isPlatformGroupLoading,isLogLoading,isProductDetailLoading,isProductCancelLoading])

useEffect(()=>{

  if((!isDeleteEnrichmentRequestLoading && showAlert)){
      if(setColor === "green"){
        // onClose();
        navigate("/v2/enrichment");
      }
    }
    setShowReasonField(false)
},[isDeleteEnrichmentRequestLoading])
// onboarding
useEffect(()=>{
  // if(!loader && setColor){
  //   if(setColor === "green"){
  //     onClose();
  //     successNotify(alertMsg)
  //   }
  //   if(loaderSetColor === "red"){
  //     errorNotify(alertMsg)
  //   }

  // }
  let renderCount = 1
  if(isOnboardModule){
    getAllRequestsReasonType({reasontype:reason==="cancell"?"cancel":reason})
    console.log(isOnboardModule,"isRender",renderCount);
    renderCount++;
  }
},[isOnboardModule])
useEffect(()=>{
  // const reasonType = getReasonsByPartyType(responsiblePartySelect) 
  setSelectedReason(selectedReasons)
  setSelectResponsibleParty(getResponsiblePartyOption())
},[responsiblePartySelect,loadBlockCancelOptions])
  return (
    <>
    <Modal show onHide={onClose} centered backdrop="static" className='modal-small'>
      {/* <Modal.Header> */}
        <Modal.Title className='w-100 mt-3'>
          <div className='d-flex justify-content-between align-items-center'>
            <div style={{marginLeft:"35px"}}>
              <h2>{handleTitle(type === "Resume" ? "Unblock" : type).toLocaleUpperCase()}</h2>
            </div>
          </div>
        </Modal.Title>
        {/* <button type="button" className="btn-close" aria-label="Close"></button> */}
            <span onClick={() => onClose()} className='btn-close mt-3'>
              <CloseBtn/>
            </span>
      {/* </Modal.Header> */}
      {isOnboardModule ? 
      <Modal.Body>
          {/* responsible party */}
          {type !== "Delete" && type !== "Onboard Unblock" && type !== "Resume" && 
            <div className='mt-3'>
              <label>Responsible Party</label>
              <span style={{color:"red"}}>&nbsp;*</span>
              <Select
                classNamePrefix="react-select"
                options={selectReasponsibleParty}
                onChange={(e,prev)=>handleSelectOnboardStatus(e,prev)}
                name={`${type.toLowerCase() === "unblock" ? "unblockReasonParty" : `${reason.toLowerCase()}edReasonParty`}`}
                styles={customStyles}
                required
                isSearchable
                isClearable
                id='reasonParty'
                isLoading={loadBlockCancelLoading}
              />
            </div>
          }
              {/* reason party select */}
              {(responsiblePartySelect && selectedReasons?.length >= 1) && (
                  <div className='mt-3'>
                    <label>Reason</label> 
                    <span style={{color: "red"}}>&nbsp;*</span>
                    <Select
                      classNamePrefix="react-select"
                      options={selectedReasons} 
                      onChange={(e,prev)=>handleSelectOnboardStatus(e,prev)}
                      styles={customStyles}
                      required
                      isClearable
                      isSearchable={false}
                      id='reason'
                      name={`${reason+'edReason'}`}
                      isLoading={loadBlockCancelLoading}
                    />
                  </div>
              )}
              {/* reason field */}
              {(showReasonField || type==="Onboard Unblock" || type === "Resume" || type === "Delete") &&
                  (
                  <div>
                  <div className='mt-3'>
                    <div className='d-flex'>
                    <label>comment</label>
                    <span style={{ color: "red" }}>&nbsp;*</span>
                    </div>
                    <textarea style={{width: "100%", height: "110px"}} className='form-control' 
                      name={`${reason.toLowerCase() === "unblock" ? "unblockReason" : `${reason.toLowerCase()}edReason`}`}
                      onChange={handleInputChange} disabled={false} minLength={10} maxLength={1000} id='reason'>
                    </textarea>
                  {!limitReached && (
                    <div className="mt-1">
                  <i>
                    {`Enter the reason for ${reason === "cancell"?"cancel":reason} ${type ==="Blocked" || type ==="CancelRequest" ? 'request' : type === "Delete" ? "partner" : 'product'}, should contain 10 character`}
                  </i>
                </div>
              )}
            {limitReached && (
            <div>
                <p style={{ color: 'red'}} className="mt-1"><IconAlertOctagonFilled size={22}/>&nbsp;Character limit of {limit} reached</p>
            </div>
          )}
          </div>
        </div>
                  )}
           {/* {type !== "Delete" || reason !== "delete" || reason !== "cancell" && ( */}
            <div className='mt-3'>
              <label>Effective Date</label>
              <span style={{ color: "red" }}>&nbsp;*</span>
              <Form.Control
                as={"input"}
                className='form-inputbox'
                id='effectiveDate'
                type='date'
                name='effectiveDate'
                disabled={shouldAddEffectiveDate}
                value={shouldAddEffectiveDate ? new Date().toISOString().split("T")[0] : valueFrom
                }
                max={getCurrentDate()}
                onChange={(e)=>{
                  handleFromDateInput(e)
                }}
                onClick={(e)=>e.target.showPicker && e.target.showPicker()}
                
              />
            </div>
           {/* ) */}
           {/* } */}
           <div className='mt-5 d-flex justify-content-end'>
              <Button variant='danger' key={1} name='add-partners' onClick={()=>api(type)}>
                <span className='px-0'>
                  {reason === "delete"?"Confirm":reason==="cancell"?"Cancel":reason}
                  <span className='px-1'>
                  {loader && (
                     <Spinner as="span" animation="border" size="sm"/>
                     )}
                  </span>
                </span>
              </Button>
          </div>
      </Modal.Body>
      : 
      <Modal.Body>
        
          {/* select status */}
          {type !== "Delete" && type !== "Unblock" && type !== "Resume" && (
            
          <div className='mt-3'>
            <label>Select Status</label>
            <span style={{ color: "red" }}>&nbsp;*</span>
              <Select
                classNamePrefix="react-select"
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
                 disabled={shouldAddEffectiveDate}
                value={shouldAddEffectiveDate ? new Date().toISOString().split("T")[0] : valueFrom
                }
                onClick={(e) => e.target.showPicker && e.target.showPicker()}
              />
          </div>
           )}
           {/* set loader for Confirm */}
          <div className='mt-5 d-flex justify-content-center'>
              <Button variant='danger' key={1} name='add-partners' onClick={()=>api(type)}>
                <span className='px-0'>
                  {reason === "delete"?"Confirm":reason==="cancell"?"cancel":reason}
                  <span className='px-1'>
                  {isLogLoading && <Spinner as="span" animation="border" size="sm"/>}
                  {isProductDetailLoading && <Spinner as="span" animation="border" size="sm"/>}
                  {isPlatformGroupLoading && <Spinner as="span" animation="border" size="sm"/>}
                  {isDeleteEnrichmentRequestLoading && <Spinner as="span" animation="border" size="sm"/>}
                  {isProductCancelLoading && <Spinner as="span" animation="border" size="sm"/>}
                  {isDeleteOnboardExistingGrouping && <Spinner as="span" animation="border" size="sm"/>}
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
      }
    </Modal>
    </>
  )
}

export default ReasonModal