import React, { useEffect, useState } from 'react'
import Title from '../Roadmaps/Title'
import { IconDeviceImacCode, IconList, IconPlayerPlayFilled } from '@tabler/icons-react';
import { Button, Card, Row } from 'react-bootstrap';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faRoad,
  faGlobe,
  faHandshake,
  faPlusCircle,
} from "@fortawesome/free-solid-svg-icons";
import { Link} from 'react-router-dom';
import RequestController from '../Common/RequestController';
import ReasonModal from './ReasonModal';
import { useEnrichmentContext } from '../../context/enrichmentContext/enrichmentContext';
import LogsModal from '../Common/LogsModal';
import { useAuthValidator } from '../../utils/validators';
import { useLoginContext } from '../../context/loginContext/loginContext';
const ViewEnrichTitle = ({title,id,dataProps, icon , arrows = false, muted = false, flag, visibleOption=true,isModule=true}) => {
  const {getEnrichmentIdData,getEmailLogsEnrichmentRequest,enrichmentAuditLogList,getAuditLogsEnrichmentRequest,displayAllEnrichmentRequest} = useEnrichmentContext()
  const {permissions} = useLoginContext()
  const [Modal, setModal] = useState(false)
  // audit log
  const [LogModal,setLogModal] = useState(false)
  const [cancelModal,setCancelModal] = useState(false)
  const [emailLogModal, setEmailLogModal] = useState(false)
  const [deleteModal,setDeleteModal] = useState(false)
  const {status} = getEnrichmentIdData;
  const { hasPermission,hasAnyPermission } = useAuthValidator();
  const hasProjectFullAccess = hasAnyPermission(["PROJECTS_FULLACCESS"]);
  const DeleteAccess = hasAnyPermission(["PROJECTS_MANAGER","SUPER-USER",])
  const headData = [
  "EVENT ID",
  "EVENT CATEGORY",
  "EVENT",
  "IP",
  "USER",
  "CREATED AT",
  "DATA",
  "",
];
  const emailHeadData = [
    "ID",
    "SUBJECT",
    "EMAIL TO",
    "SENT",
    "UPDATED AT"
  ]
  const handleOnHold = ()=>{
    setModal(true) 
    console.log("onHold",id)
  }

  const handleAuditLinks = ()=>{
  setLogModal(true)
  getAuditLogsEnrichmentRequest(id,"0-12")
  console.log("auditLinks")
}
 const handleCancel = ()=>{
  setCancelModal(true)
 }
 const handleEmail = ()=>{
   setEmailLogModal(true)
  //  getEmailLogsEnrichmentRequest(id,"0-7")
   getEmailLogsEnrichmentRequest({id,range:"0-12"})
 }

 const handleDeleteEnrichmentRequest = ()=>{
  setDeleteModal(true)
  // api call

 }

 const handleEmailLogBody = ()=>{
  const {id, subject, emailTo, sent, updatedAt} = enrichmentAuditLogList;
  console.log("handleEmailLogBody",id, subject, emailTo, sent, updatedAt)
 }
 useEffect(()=>{},[getEnrichmentIdData])
  return (
    <>
        {Modal && (<ReasonModal onClose={()=>setModal(false)} reason={status === 'Blocked'?'Resume':'Block'} type={status === 'Blocked'?'Resume':'Blocked'}/>)}
        {LogModal && (<LogsModal onClose={()=>setLogModal(false)} title={"AUDIT LOGS"} header={headData} bodyData={enrichmentAuditLogList?.data} handleApi={getAuditLogsEnrichmentRequest} type={"audit"}/>)}
        {emailLogModal && <LogsModal onClose={()=>setEmailLogModal(false)} title={"EMAIL LOGS"} header={emailHeadData} handleApi={getEmailLogsEnrichmentRequest} type={"email"}/>}
        {cancelModal && (<ReasonModal onClose={()=>setCancelModal(false)} reason={"Cancel"} type={"CancelRequest"}/>) }
        {deleteModal && (<ReasonModal onClose={()=>setDeleteModal(false)} reason={"Delete"} type={"deleteEnrichmentRequeset"}/>) }
        <Card className='d-flex title-align' id='enrichmentPageTitle' style={{height: "80px"}}>
            <div className='d-flex mt-4 mx-3 justify-content-between'>
              <div className='d-flex'>
                <span>
                  <IconDeviceImacCode color='#BD0000' size={40}/>
                </span>
                <div className='mt-1' style={{ marginLeft: "10px" }}>
                  <h1>ND-{id} / {title}</h1>
                </div>
              </div>
              {/* <div style={{marginLeft: "42%"}}> */}
              <div className='d-flex align-items-center mb-3' style={{gap:"0px 10px"}}>
                {isModule && (
                <>
                {status === "Blocked"?
                <RequestController type={"resume"} onChange={handleOnHold} isDisabled={!hasProjectFullAccess}/>
                : status === "Cancelled" ||  status === "Completed" ? 
                <RequestController type={"onHold"} onChange={handleOnHold} isDisabled={true}/>
                : 
                <RequestController type={"onHold"} onChange={handleOnHold} isDisabled={!hasProjectFullAccess}/>
                }
                {status === "Cancelled" ||  status === "Completed" ? 
                  <RequestController type={"cancel"} onChange={handleCancel} isDisabled={true}/>
                :
                  <RequestController type={"cancel"} onChange={handleCancel} isDisabled={!hasProjectFullAccess}/>
                }
                  <RequestController type={"auditLogs"} onChange={handleAuditLinks}/>
                  <RequestController type={"emailLogs"} onChange={handleEmail}/>
                {DeleteAccess &&
                (
                  <RequestController type={"delete"} onChange={handleDeleteEnrichmentRequest} isDisabled={status === "Cancelled" ||  status === "Completed"}/>
                )
                }
                </>
                )}
                <Link to={"/v2/enrichment"} onClick={()=>{displayAllEnrichmentRequest({}, "0-49")}}>
                  <Button className='btn btn-block' size='xl'>
                      <IconList size={20}/>
                      <span className='px-1'>
                        Manage Enrichment
                      </span>
                  </Button> 
                </Link>
              </div>
            </div>
        </Card>
    </>
  )
}

export default ViewEnrichTitle