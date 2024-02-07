import React from 'react'
import EnrichmentTable from '../../components/Enrichment/EnrichmentTable'
import RoadmapFilters from '../../components/Roadmaps/RoadmapFilters'
import EnrichmentFilter from '../../components/Enrichment/EnrichmentFilter'
import { Card, Container } from 'react-bootstrap'
import CreateForm from '../../components/Roadmaps/CreateForm'

const Enrichment = () => {
  return (
    <>
    <div>
        {/* <RoadmapFilters/> */}
        <Card className='mb-5 mt-3'>
            <Container>
                <EnrichmentFilter/>
            </Container>
        </Card>
        {/* <Card>
          <Container>
          {<RoadmapFilters/>}
          </Container>
        </Card> */}
        <EnrichmentTable/>
    </div>
    </>
  )
}

export default Enrichment