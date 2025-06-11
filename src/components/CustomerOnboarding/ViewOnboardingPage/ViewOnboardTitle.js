import React,{useEffect,useState} from 'react'
import { Button, Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useBoardingContext } from '../../../context/customerOnboardingContext/onBoardingContext'
import LogsModal from '../../Common/LogsModal'
import { useAuthValidator } from '../../../utils/validators'
import { IconCopyPlus, IconDeviceImacCode, IconList } from '@tabler/icons-react'
import RequestController from '../../Common/RequestController'
import ReasonModal from '../../Enrichment/ReasonModal'
import { handleCountryIcon } from '../../Enrichment/utils/tableUI'

const ViewOnboardTitle = ({title,id,isOnboardControl}) => {
  const {viewOnboardingData,getOnboardingAuditLogs,getOnboardingEmailLogs,isLogLoading,setColor,showAlert,isProductControlColor,isProductBlockLoading,isProductUnBlockLoading,isProductCancelLoading,
  getOnboardingInformationById,getAPCodeDetails,getOnboardingRequestProductId} = useBoardingContext()

  const [emailLogModal, setEmailLogModal] = useState(false);
  const [auditLogModal, setAuditLogModal] = useState(false);

  const [blockModal, setBlockModal] = useState(false);
  const [cancelModal, setCancelModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);

  const {requestInformation} = viewOnboardingData || {};

  const { hasAnyPermission } = useAuthValidator();
  const hasProjectFullAccess = hasAnyPermission(["PROJECTS_FULLACCESS"]);
  const DeleteAccess = hasAnyPermission(["PROJECTS_MANAGER","SUPER-USER",]);
  const auditHeadData = [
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
  const handleAuditLinks = ()=>{
  setAuditLogModal(true)
  getOnboardingAuditLogs({id},"0-7")
}
 const handleEmail = ()=>{
   setEmailLogModal(true)
   getOnboardingEmailLogs({id},"0-7")
 }

 const handleModelClose = ()=>{
  setAuditLogModal(false)
  setEmailLogModal(false)
 }

const handleOnHold = ()=>{
    setBlockModal(true) 
}
 const handleCancel = ()=>{
  setCancelModal(true)
 }
 const handleAuditLogClose = ()=>{
  // getOnboardingInformationById(id)
  // getAPCodeDetails(id,"PRD")
  // getOnboardingRequestProductId(id, "PRD");
  setAuditLogModal(false)
  window.location.reload();
 }
 const handleEmailLogClose = ()=>{
  // getOnboardingInformationById(id)
  // getAPCodeDetails(id,"PRD")
  // getOnboardingRequestProductId(id, "PRD");
  setEmailLogModal(false)
  window.location.reload();
 }
  const handleDeleteEnrichmentRequest = ()=>{
    setDeleteModal(true)
 }

 useEffect(()=>{
  document.title = `ND-${id || "Niya"} / ${title[0] || "..."} - Niya | CMA CGM Group`
 },[id,title])

  return (
    <>
    {blockModal && (
      <ReasonModal onClose={()=>setBlockModal(false)} 
        reason={requestInformation?.status === "Blocked" ? "Resume":"Block"} 
        type={requestInformation?.status === "Blocked"?"Resume":"Blocked"} 
        isOnboardModule={true}
        loader={isProductBlockLoading || isProductUnBlockLoading}
        loaderSetColor={isProductControlColor}
        loaderShowAlert={showAlert}
        ids={{reqId:id,prodId:""}}
      />
    )}
    {cancelModal && (
      <ReasonModal 
        onClose={()=>setCancelModal(false)} 
        reason={"Cancel"} 
        type={"CancelRequest"}
        isOnboardModule={true}
        loader={isProductCancelLoading}
        loaderSetColor={isProductControlColor}
        loaderShowAlert={showAlert}
        ids={{reqId:id,prodId:""}}
        />
    )}

    {deleteModal && (
      <ReasonModal 
        onClose={()=>setDeleteModal(false)} 
        reason={"Delete"} 
        type={"deleteEnrichmentRequeset"}
        isOnboardModule={true}
        loader={isProductUnBlockLoading}
        loaderSetColor={isProductControlColor}
        loaderShowAlert={showAlert}
        ids={{reqId:id,prodId:""}}
      />
      )}

    {
      auditLogModal && (
        <LogsModal 
         onClose={()=>handleAuditLogClose()} 
         title={"AUDIT LOGS"} 
         header={auditHeadData || []} 
         handleApi={getOnboardingAuditLogs}
         type={"audit"}
         loading={isLogLoading}
         isOnboardModule={true}
         isProjectModule={false}
        />
        )}
        {
        emailLogModal && (
        <LogsModal onClose={()=>handleEmailLogClose()}  
         title={"EMAIL LOGS"} header={emailHeadData || []}
         handleApi={getOnboardingEmailLogs} 
         type={"email"}
         loading={isLogLoading}
         isOnboardModule={true}
         isProjectModule={false}
        />
        )}
      <Card className='d-flex title-align' id='enrichmentPageTitle' style={{height: "80px"}}>
            <div className='d-flex mt-4 mx-3 justify-content-between'>
              <div className='d-flex'>
                <span>
                  <IconDeviceImacCode color='#BD0000' size={40}/>
                </span>
                <div className='mt-1' style={{ marginLeft: "10px" }}>
                  <h5>ND-{id} / {title[0]}&nbsp;-&nbsp;
                     <span>
                      <small className="text-info">
                        <span className={`flag flag-sm flag-country-${title[1]?.toLowerCase()}`}></span> &nbsp;
                      </small>
                      </span>
                      {title[2]}
                  </h5>
                </div>
              </div>
              {/* <div style={{marginLeft: "42%"}}> */}
              <div className='d-flex align-items-center mb-3' style={{gap:"0px 10px"}}>
              {isOnboardControl && (
                <>
                {requestInformation?.status === "Blocked"?

                  <RequestController type={"resume"} onChange={handleOnHold} isDisabled={!hasProjectFullAccess}/>
                
                  : requestInformation?.status === "Cancelled" ||  requestInformation?.status === "Completed" ? 
                <RequestController type={"onHold"} onChange={handleOnHold} isDisabled={true}/>
                
                  : 
                  <RequestController type={"onHold"} onChange={handleOnHold} isDisabled={!hasProjectFullAccess}/>
                }

                {requestInformation?.status === "Cancelled" ||  requestInformation?.status === "Completed" ? 
                  <RequestController type={"cancel"} onChange={handleCancel} isDisabled={true}/>
                :
                  <RequestController type={"cancel"} onChange={handleCancel} isDisabled={!hasProjectFullAccess}/>
                }
                  
                {/* {DeleteAccess &&
                (
                  <RequestController type={"delete"} onChange={handleDeleteEnrichmentRequest} isDisabled={requestInformation?.status === "Cancelled" ||  requestInformation?.status === "Completed"}/>
                )
                } */}
                </>
                )} 
                <RequestController type={"auditLogs"} onChange={handleAuditLinks}/>
                <RequestController type={"emailLogs"} onChange={handleEmail}/>
                <Link to={"/v2/b2b-onboarding"}>
                  <Button className='btn btn-block' size='xl'>
                      <IconList size={20}/>
                      <span className='px-1'>
                        Manage Onboarding 
                      </span>
                  </Button>
                </Link>
              </div>
            </div>
        </Card>
    </>
  )
}

export default ViewOnboardTitle