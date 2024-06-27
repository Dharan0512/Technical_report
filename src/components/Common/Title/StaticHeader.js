import React from 'react'
import { Card, Button } from 'react-bootstrap'
import { IconDeviceImacCode } from '@tabler/icons-react'
import { Link } from 'react-router-dom'
const StaticHeader = ({title}) => {
  return (
         <Card className='d-flex title-align' id='enrichmentPageTitle' style={{height: "80px"}}>
            <div className='d-flex mt-4 mx-3 justify-content-between' >
              <div className='d-flex'>
                <span>
                <IconDeviceImacCode color='#BD0000' size={40}/>
                </span>
                <div className='mt-1' style={{ marginLeft: "10px" }}>
                  <h1>{title}</h1>
                </div>
              </div>
              {/* <div style={{marginLeft: "42%"}}> */}
              <div className='d-flex align-items-center mb-3' style={{gap:"0px 10px"}}>
                <Link to={"/v2/enrichment"}>
                  <Button className='btn btn-block' size='xl'>Manage Enrichment</Button> 
                </Link>
              </div>
            </div>
        </Card>
  )
}

export default StaticHeader