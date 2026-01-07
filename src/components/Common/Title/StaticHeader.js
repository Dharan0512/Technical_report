import React from 'react'
import { Card, Button } from 'react-bootstrap'
import { IconDeviceImacCode, IconList } from '@tabler/icons-react'
import { Link } from 'react-router-dom'
const StaticHeader = ({title,manageTitle="enrichment"}) => {
  return (
         <Card className='d-flex title-align' id='enrichmentPageTitle' style={{height: "80px"}}>
            {/* <div className='d-flex mt-4 mx-3 justify-content-between' > */}
            <div className='d-flex mt-4 mx-3 justify-content-between w-100 align-items-center' >
              <div className='d-flex'>
                <span>
                <IconDeviceImacCode color='#BD0000' size={40}/>
                </span>
                <div className='mt-1' style={{ marginLeft: "10px" }}>
                  <h1 className='top-title'>{title}</h1>
                </div>
              </div>
              {/* <div style={{marginLeft: "42%"}}> */}
              <div className='d-flex align-items-center mb-3' style={{gap:"0px 10px", marginRight:"35px"}}>
                <Link to={`/v2/${manageTitle}`}>
                  <Button className='btn btn-block' size='xl'>
                    <IconList size={20} />&nbsp;
                    Manage {manageTitle?.charAt(0)?.toLocaleUpperCase()+manageTitle.slice(1)}</Button> 
                </Link>
              </div>
            </div>
        </Card>
  )
}

export default StaticHeader