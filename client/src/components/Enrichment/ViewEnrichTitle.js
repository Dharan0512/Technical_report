import React, { useState } from 'react'
import Title from '../Roadmaps/Title'
import { IconDeviceImacCode, IconPlayerPlayFilled } from '@tabler/icons-react';
import { Button, Card, Row } from 'react-bootstrap';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faRoad,
  faGlobe,
  faHandshake,
  faPlusCircle,
} from "@fortawesome/free-solid-svg-icons";
import { Link } from 'react-router-dom';
import RequestController from '../Common/RequestController';
import ReasonModal from './ReasonModal';
const ViewEnrichTitle = ({title,id,dataProps, icon , arrows = false, muted = false, flag, visibleOption=true}) => {
  const [Modal, setModal] = useState(false)
  const handleOnHold = ()=>{
    setModal(true) 
    // OnHoldEnrichmentRequest(id)
    console.log("onHold",id)
  }


  return (
    <>
        {Modal && (<ReasonModal onClose={()=>setModal(false)} reason='onHold' type={"onHold"}/>)}
        <Card className='d-flex title-align' id='enrichmentPageTitle' style={{height: "80px"}}>
            <div className='d-flex mt-4 mx-3 justify-content-between' >
              <div className='d-flex'>
                <span>
                <IconDeviceImacCode color='#BD0000' size={40}/>
                </span>
                <div className='mt-1' style={{ marginLeft: "10px" }}>
                  <h1>ND-{id} / {title} - TN </h1>
                </div>
              </div>
              {/* <div style={{marginLeft: "42%"}}> */}
              <div className='d-flex align-items-center mb-3' style={{gap:"0px 10px"}}>
                  <RequestController type={"onHold"} onChange={handleOnHold}/>
                  <RequestController type={"auditLogs"} onChange={handleOnHold}/>
                  <RequestController type={"emailLogs"}/>
                  <RequestController type={"cancel"}/>
                <Link to={"/enrichment"}>
                  <Button className='btn btn-block' size='xl'>Manage Enrichment</Button> 
                </Link>
              </div>
            </div>
        </Card>
    </>
  )
}

export default ViewEnrichTitle