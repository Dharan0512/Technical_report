import React,{useState} from 'react'
import { Button, Card } from 'react-bootstrap'
import DescriptonList from '../Common/Description/DescriptonList'
import Description from '../Common/Description/Description'
import { IconSquareRoundedPlusFilled } from '@tabler/icons-react';
import { useEnrichmentContext } from '../../context/enrichmentContext/enrichmentContext';
import { IconWorldDownload } from '@tabler/icons-react';
export const EnrichmentInformationCard = ({title}) => {
      const {getEnrichmentIdData} = useEnrichmentContext()
      const {id,customerName,customerBpCode,representativeEmail,representativeName,loaScope,status,createdAt,updatedAt,loaCreationDate,loaSignedDate} = getEnrichmentIdData
  return (
    <>
    <Card>
        <Card.Title>
            <h3 className='titles'>
                {title}
            </h3> 
        </Card.Title>
        <Card.Body>
            <DescriptonList>
                <Description dt={"Enrichment ID"} dd={id}/>
                <Description dt={"Customer Name"} dd={customerName}/>
                <Description dt={"Customer BP Code"} dd={customerBpCode}/>
                <Description dt={"Representative Name"} dd={representativeName}/>
                <Description dt={"Representative e-mail"} dd={representativeEmail}/>
                <Description dt={"Loa Scope"} dd={loaScope}/>
                <Description dt={"Status"} dd={status}/>
                <Description dt={"Requested Date"} dd={createdAt}/>
                <Description dt={"Enrichment Date"} dd={updatedAt}/>
                <Description dt={"Loa Creation Date"} dd={loaCreationDate}/>
                <Description dt={"Loa Signed Date"} dd={loaSignedDate}/>
            </DescriptonList>
        </Card.Body>
    </Card>
    </>
  )
}


export const CustomerApCode = ({title}) => {
    
      const {getEnrichmentIdData} = useEnrichmentContext()
      const {id,customerBpCode} = getEnrichmentIdData
      const [showButton, setShowButton] = useState(false);
  return (
    <>
    <Card>
        <Card.Title className='d-flex justify-content-start'>
            <h3 className='titles'>
                {title}
            </h3> 
        </Card.Title>
        <Card.Body>
            {showButton ? (
            <DescriptonList>
                <Description dt={"Customer AP Code"} dd={id}/>
                <Description dt={"Applicative partner code"} dd={customerBpCode}/>
                <Description dt={"AP Created/Updated Date"} dd={customerBpCode}/>
            </DescriptonList>
            ):
            (
                <Button variant='danger' size='md' style={{borderRadius: "3px"}} onClick={()=>setShowButton(true)}><IconSquareRoundedPlusFilled size={15}/>&nbsp;CREATE/ADD</Button>
            )
            }
        </Card.Body>
    </Card>
    </>
  )
}


export const ThridPartyDetails = ({title}) => {
    
      const {getEnrichmentIdData} = useEnrichmentContext()
      const {id,customerName,customerBpCode,representativeEmail,representativeName,loaScope,status,createdAt,updatedAt,loaCreationDate,loaSignedDate} = getEnrichmentIdData;
      const [showButton, setShowButton] = useState(false);
  return (
    <>
    <Card>
        <Card.Title className='d-flex justify-content-start'>
            <h3 className='titles'>
                {title}
            </h3> 
            {/* <div className='mx-3'>
                <Button variant='danger' size='sm' style={{borderRadius: "3px"}}><IconSquareRoundedPlusFilled size={15}/>&nbsp;CREATE/ADD</Button>
            </div> */}
        </Card.Title>
        <Card.Body>
            {showButton ? (
                // if the thirdparty apcode and thridparty name is already created then show the details
            <DescriptonList>
                <Description dt={"Third Party AP Code"} dd={id}/>
                <Description dt={"Thrid Party Name"} dd={customerName}/>
                <Description dt={"Thrid Party E-mail"} dd={customerBpCode}/>
            </DescriptonList>
            ): (
                // new modal will pop up here
                <>
                    <Button variant='danger' size='md' style={{borderRadius: "3px"}} onClick={()=>setShowButton(true)}><IconSquareRoundedPlusFilled size={15}/>&nbsp;CREATE/ADD</Button>
                </>
            )}
        </Card.Body>
    </Card>
    </>
  )
}

export const DataExtraction = ({title}) => {
    
      const {getEnrichmentIdData} = useEnrichmentContext()
      const {id,customerName,customerBpCode,representativeEmail,representativeName,loaScope,status,createdAt,updatedAt,loaCreationDate,loaSignedDate} = getEnrichmentIdData
  return (
    <>
    <Card>
        <Card.Title className='d-flex justify-content-start'>
            <h3 className='titles'>
                {title}
            </h3> 
        </Card.Title>
        <Card.Body>
           <div className='d-flex justify-content-between'>
                <span>
                    Extract BP Codes as per Scope
                </span>
                <span>
                    <IconWorldDownload color='#BD0000'/>
                </span>
            </div>
           <div className='d-flex justify-content-between mt-3'>
                <span>
                    Extract Sample POL-POD pairs
                </span>
                <span>
                    <IconWorldDownload color='#BD0000'/>
                </span>
            </div>
        </Card.Body>
    </Card>
    </>
  )
}

