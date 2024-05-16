import React from 'react'
import PartnersListTable from '../../components/Partners/PartnersListTable'
import { Card, Container} from 'react-bootstrap'

const Partners = () => {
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