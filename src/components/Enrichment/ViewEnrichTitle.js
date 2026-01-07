import React, { useEffect, useState } from 'react'
import { IconCopyPlus, IconDeviceImacCode, IconList} from '@tabler/icons-react';
import { Button, Card} from 'react-bootstrap';
import { Link} from 'react-router-dom';
import RequestController from '../Common/RequestController';
import ReasonModal from './ReasonModal';
import { useEnrichmentContext } from '../../context/enrichmentContext/enrichmentContext';
import LogsModal from '../Common/LogsModal';
import { useAuthValidator } from '../../utils/validators';
import NewEnrichmentForm from './NewEnrichmentForm';
const ViewEnrichTitle = ({title,id,dataProps, icon , arrows = false, muted = false, flag, visibleOption=true,isModule=true}) => {
  const {getEnrichmentIdData,getEmailLogsEnrichmentRequest,enrichmentAuditLogList,getAuditLogsEnrichmentRequest} = useEnrichmentContext()
  const [Modal, setModal] = useState(false)
  // audit log
  const [LogModal,setLogModal] = useState(false);
  const [cancelModal,setCancelModal] = useState(false);
  const [emailLogModal, setEmailLogModal] = useState(false);
  const [deleteModal,setDeleteModal] = useState(false);
  const [duplicateModal,setDuplicateModal] = useState(false);
  const {status} = getEnrichmentIdData;
  const { hasAnyPermission } = useAuthValidator();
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
    "EMAIL CC",
    "SENT",
    "UPDATED AT"
  ]
  const handleOnHold = ()=>{
    setModal(true) 
  }

  const handleAuditLinks = ()=>{
  setLogModal(true)
  getAuditLogsEnrichmentRequest(id,"0-11")
}
 const handleCancel = ()=>{
  setCancelModal(true)
 }
 const handleEmail = ()=>{
   setEmailLogModal(true)
  //  getEmailLogsEnrichmentRequest(id,"0-7")
   getEmailLogsEnrichmentRequest({id,range:"0-11"})
 }

 const handleDeleteEnrichmentRequest = ()=>{
  setDeleteModal(true)
  // api call
 }

 const handleDuplicateEnrichment = ()=>{
  setDuplicateModal(!duplicateModal)
 }

 useEffect(()=>{
   document.title = `ND-${id || "Niya"} / ${title || "..."} - Niya | CMA CGM Group`
 },[getEnrichmentIdData])

  return (
    <>
        {Modal && (<ReasonModal onClose={()=>setModal(false)} reason={status === 'Blocked'?'Resume':'Block'} type={status === 'Blocked'?'Resume':'Blocked'}/>)}
        {LogModal && (<LogsModal onClose={()=>setLogModal(false)} title={"AUDIT LOGS"} header={headData} bodyData={enrichmentAuditLogList?.data} handleApi={getAuditLogsEnrichmentRequest} type={"audit"}/>)}
        {emailLogModal && <LogsModal onClose={()=>setEmailLogModal(false)} title={"EMAIL LOGS"} header={emailHeadData} handleApi={getEmailLogsEnrichmentRequest} type={"email"}/>}

        {cancelModal && (<ReasonModal onClose={()=>setCancelModal(false)} reason={"Cancel"} type={"CancelRequest"}/>) }

        {deleteModal && (<ReasonModal onClose={()=>setDeleteModal(false)} reason={"Delete"} type={"deleteEnrichmentRequeset"}/>) }
        {duplicateModal && (<NewEnrichmentForm onClose={()=>setDuplicateModal(false)} isDuplicateForm={true}/>)}
        <Card className='d-flex title-align' id='enrichmentPageTitle' style={{height: "80px"}}>
            <div className='d-flex mt-4 mx-3 justify-content-between'>
              <div className='d-flex'>
                <span>
                  <IconDeviceImacCode color='#BD0000' size={40}/>
                </span>
                <div className='mt-2 pt-1' style={{ marginLeft: "10px" }}>
                  <h5>ND-{id} / {title}</h5>
                </div>
              </div>
              {/* <div style={{marginLeft: "42%"}}> */}
              <div className='d-flex align-items-center mb-3' style={{gap:"0px 10px"}}>
                {isModule && (
                <>
                {status === "Blocked"?
                <RequestController type={"resume"} onChange={handleOnHold} isDisabled={!hasProjectFullAccess}
                />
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
                <Button className='btn btn-block' size="xl" variant='warning' onClick={handleDuplicateEnrichment}>
                  <IconCopyPlus size={20}/>
                  <span className='px-1'>
                    Duplicate Enrichment
                  </span>
                </Button>
                <Link to={"/v2/enrichment"}>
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