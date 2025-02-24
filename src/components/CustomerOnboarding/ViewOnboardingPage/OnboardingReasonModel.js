import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { Button, Dropdown, Form, Modal, Row, Spinner } from 'react-bootstrap'
import TextArea from "../Common/TextArea";
import { ReactComponent as CloseBtn } from "../../assets/images/icons/close-btn.svg";
import { IconAlertOctagonFilled } from '@tabler/icons-react';
import Select from 'react-select';
import { toast } from 'react-toastify';
import { formatDate, getCurrentDate } from '../../utils/formatedDates';
import { getUserId } from '../Common/utils/localStorage';
import { useBoardingContext } from '../../context/customerOnboardingContext/onBoardingContext';

const errorNotify = (str)=>{toast.error(str,{theme:"colored",autoClose: AUTOCLOSE})}
const successNotify = (str)=>{toast.success(str,{theme:"colored",autoClose: AUTOCLOSE})}

const OnboardingReasonModel = ({
    onClose,
    type,
    reason="",
    ata={},limit=1000,ids,isOnboardModule=false,
    loaderShowAlert={},
    loaderSetColor={}
}) => {

  const {
    getAllRequestsReasonType,loadBlockCancelOptions,deleteOnboardExistingPartnersList,isDeleteOnboardExistingGrouping,onboardingProductBlock,onboardingProductUnBlock,onboardingProductCancel,onboardingRequestBlock,onboardingRequestUnBlock,onboardingRequestCancel,alertMsg
  } =useBoardingContext();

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
  };

  const [formData, setFormData] = useState({
    productId: ids?.prodId.toString(),
    requestId: ids?.reqId.toString(),
    userId: getUserId()
  })
  const [limitReached, setLimitReached] = useState(false);
  const [valueFrom, onChangeFrom] = useState(reason==="cancell"? new Date() : new Date());


  const [responsiblePartySelect,setResponsibleParty] = useState('');
  const [showReasonField,setShowReasonField] = useState(true);

  const onboardingOptions = [
    { value: "C", label: "Customer" },
    { value: "E", label: "E-Commerce" },
    { value: "I", label: "IT" },
  ]

  function getReasonsByPartyType(selectedPartyType) {
    const party = loadBlockCancelOptions?.find(item => item.partyType === selectedPartyType);
    return party ? party.reasons.map(reason=>({...reason,
      label: reason.reason,
      value: reason.reason
    })) : [];
  }
  const [selectedReasons,setSelectedReason] = useState(getReasonsByPartyType(responsiblePartySelect));


const handleTitle = (type)=>{
    switch(type){
      case 'Blocked':
        
        return 'Block Reason'
      case 'Cancell':
        return `Cancel Reason`
      case 'CancelRequest':
        return 'Cancel Reason'
      case 'deleteOnboardingRequest':
        return 'Delete Reason'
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
          console.log("formData",data,formData)
        if(formData.deleteedReason?.length > 9){
          deleteOnboardExistingPartnersList({
            ...data,
            reason: formData?.deleteedReason,

          })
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
          console.log("formData",formData);
          onboardingRequestBlock({
            userId: formData.userId,
            requestId: ids.reqId,
            blockedReasonParty:formData.blockedReasonParty,
            blockedReason: formData.BlockedReason,
            effectiveDate: formData.effectiveDate,
          })
        }else{
          onHoldEnrichmentRequest({reasonParty:formData.blockededReasonParty,reason:formData.blockededReason,updatedAt:formData.effectiveDate,userId:formData.userId,requestId:id})
        }
        break;
      case 'Resume':
        if(isOnboardModule){
          console.log("formData",formData);
            onboardingRequestUnBlock({
              updatedAt:formData.effectiveDate,
              userId: formData.userId,
              requestId:ids.reqId,
              comment: formData.resumeedReason
            })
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
          })
        }else{
          cancelEnrichmentRequest( {reasonParty: formData.cancelrequestedReasonParty, reason: formData.cancelrequestedReason, userId: parseInt(formData.userId), requestId: id,updatedAt:formData.effectiveDate} )
        }
        break;
        // products level
      case 'Onboard Block':
       onboardingProductBlock({...formData,environment: ids.env}) 
        break;
      case 'Onboard Unblock':
       onboardingProductUnBlock({...formData,environment:ids.env}); 
        break;
      case 'Onboard Cancel':
       onboardingProductCancel({...formData,environment:ids.env})
        break;
      default:
        console.log("api",str)
        break;
    }
    // blockEnrichmentProduct()
  }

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
          {/* responsible party */}
          {type !== "Delete" && type !== "Onboard Unblock" && type !== "Resume" && 
            <div className='mt-3'>
              <label>Responsible Party</label>
              <span style={{color:"red"}}>&nbsp;*</span>
              <Select
                options={onboardingOptions}
                onChange={(e,prev)=>handleSelectOnboardStatus(e,prev)}
                name={`${type.toLowerCase() === "unblock" ? "unblockReasonParty" : `${reason.toLowerCase()}edReasonParty`}`}
                styles={customStyles}
                required
                isSearchable
                isClearable
                id='reasonParty'
              />
            </div>
          }
              {/* reason party select */}
              {responsiblePartySelect && (
                  <div className='mt-3'>
                    <label>Reason</label> 
                    <span style={{color: "red"}}>&nbsp;*</span>
                    <Select
                      options={selectedReasons} 
                      onChange={(e,prev)=>handleSelectOnboardStatus(e,prev)}
                      styles={customStyles}
                      required
                      isClearable
                      isSearchable={false}
                      id='reason'
                      name={`${reason+'edReason'}`}
                    />
                  </div>
              )}
              {/* reason field */}
              {(showReasonField || type==="Onboard Unblock" || type === "Resume") || type === "Delete" &&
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
                    {`Enter the reason for ${reason === "cancell"?"cancel":reason} ${type ==="Blocked" || type ==="CancelRequest" ? 'request' : 'product'}, should contain 10 character`}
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
           {type !== "Delete" || reason !== "delete" || reason !== "cancell" && (
            <div className='mt-3'>
              <label>Effective Date</label>
              <span style={{ color: "red" }}>&nbsp;*</span>
              <Form.Control
                as={"input"}
                className='form-inputbox'
                id='effectiveDate'
                type='date'
                name='effectiveDate'
                disabled={reason==="cancell" || reason === "delete"}
                max={getCurrentDate()}
                onChange={(e)=>{
                  handleFromDateInput(e)
                }}
                onClick={(e)=>e.target.showPicker && e.target.showPicker()}
                value={reason==="cancell" || reason === "delete" ? new Date().toISOString().split("T")[0] : valueFrom
                }
              />
            </div>
           )}
           <div className='mt-5 d-flex justify-content-end'>
              <Button variant='danger' key={1} name='add-partners' onClick={()=>api(type)}>
                <span className='px-0'>
                  {reason === "delete"?"Confirm":reason}
                  <span className='px-1'>
                  {loader && (
                     <Spinner as="span" animation="border" size="sm"/>
                     )}
                  </span>
                </span>
              </Button>
          </div>
      </Modal.Body>
    </Modal>
    </>
  )
}

export default OnboardingReasonModel