import React,{useEffect,useState} from 'react'
import { Button, Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useBoardingContext } from '../../../context/customerOnboardingContext/onBoardingContext'
import LogsModal from '../../Common/LogsModal'
import { useAuthValidator } from '../../../utils/validators'
import { IconCopyPlus, IconDeviceImacCode, IconList } from '@tabler/icons-react'

const ViewOnboardTitle = ({title,id,isOnboardControl}) => {

  return (
    <>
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
                {/* {isOnboardControl && (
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
                )} */}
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