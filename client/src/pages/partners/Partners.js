import React, { useEffect } from 'react'
import PartnersListTable from '../../components/Partners/PartnersListTable'
import { Card, Container} from 'react-bootstrap'
import { usePartnerContext } from '../../context/partnerContext/partnerContext'
import { useLocation } from 'react-router-dom'
const Partners = () => {
  const location = useLocation()
  const {displayAllParntersList} = usePartnerContext()


  useEffect(()=>{
    displayAllParntersList()
  },[location.pathname])
  return (
    <>
    <Card className='mb-5 mt-3'>
        <Container>
            <div>Partners filter</div>
        </Container>
    </Card>
        <PartnersListTable/>
    </>
  )
}

export default Partners