import React, { useState } from 'react'
import { IconMailFilled, IconPlayerPlayFilled } from '@tabler/icons-react'
import { Button } from 'react-bootstrap'
import { IconPlayerPauseFilled,IconCircleXFilled,IconReportAnalytics   } from '@tabler/icons-react'
const RequestController = ({type,onChange}) => {
  const handleIcon = (type) => {
    switch (type) {
        case 'onHold':
            return <IconPlayerPauseFilled/>;
        case 'cancel':
            return <IconCircleXFilled/>;
        case 'auditLogs':
            return <IconReportAnalytics/>;
        case 'emailLogs':
            return <IconMailFilled/>;
        default:
            return null;
    }
  }
  const handleTooltip = (type)=>{
     switch (type) {
        case 'onHold':
            return "Mark as On-Hold";
        case 'cancel':
            return "Cancel Request";
        case 'auditLogs':
            return "Audit Logs";
        case 'emailLogs':
            return "Email Logs";
        default:
            break;
    }
  }
  return (
    <>
        <Button className='rounded-circle' size='lg' 
            onClick={onChange} data-bs-toggle="tooltip" data-bs-placement="bottom" title={handleTooltip(type)}>
            {handleIcon(type)}
        </Button>
    </>
  )
}

export default RequestController