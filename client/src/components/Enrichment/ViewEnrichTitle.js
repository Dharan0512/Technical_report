import React from 'react'
import Title from '../Roadmaps/Title'
import { IconDeviceImacCode } from '@tabler/icons-react';
import { Button, Card, Row } from 'react-bootstrap';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faRoad,
  faGlobe,
  faHandshake,
  faPlusCircle,
} from "@fortawesome/free-solid-svg-icons";
import { Link } from 'react-router-dom';
const ViewEnrichTitle = ({title,id,dataProps, icon , arrows = false, muted = false, flag, visibleOption=true}) => {
  return (
        <Card className='d-flex title-align' id='enrichmentPageTitle' style={{height: "80px"}}>
            <div className='d-flex mt-4 mx-3 justify-content-between' >
              <div className='d-flex'>
                <span>
                <IconDeviceImacCode color='#BD0000' size={40}/>
                </span>
                <div className='mt-1' style={{ marginLeft: "10px" }}>
                  <h1>ND-100{id} / {title} - TN </h1>
                </div>
              </div>
            <div style={{marginLeft: "42%"}}>
                <Link to={"/enrichment"}>
                  <Button className='btn btn-block' size='xl'>Manage Enrichment</Button> 
                </Link>
            </div>
            </div>
        </Card>
  )
}

export default ViewEnrichTitle