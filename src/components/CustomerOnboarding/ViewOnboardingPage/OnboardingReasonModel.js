import React, { useEffect } from 'react'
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

  return (
    <>
        <Modal show onHide={onClose} centered backdrop="static" className='modal-small'>
               <Modal.Title className='w-100 mt-3'>
          <div className='d-flex justify-content-between align-items-center'>
            <div style={{marginLeft:"35px"}}>
            <h2>{handleTitle(type === "Resume" ? "Unblock" : type)}</h2>
          </div>
          </div>
        </Modal.Title>
        <Modal.Body>
            
        </Modal.Body>
        </Modal>
    </>
  )
}

export default OnboardingReasonModel