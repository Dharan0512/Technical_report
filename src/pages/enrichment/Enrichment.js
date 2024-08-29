import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import EnrichmentTable from '../../components/Enrichment/EnrichmentTable'
import RoadmapFilters from '../../components/Roadmaps/RoadmapFilters'
import EnrichmentFilter from '../../components/Enrichment/EnrichmentFilter'
import { Card, Container } from 'react-bootstrap'
import CreateForm from '../../components/Roadmaps/CreateForm'
import { useEnrichmentContext } from '../../context/enrichmentContext/enrichmentContext';
import EnrichmentFilter2 from '../../components/Enrichment/EnrichmentFilter2'
import { useDashboardContext } from '../../context/dashboardContext/dashboardContext'
import OopsPage from '../../utils/OopsPage'
const Enrichment = () => {
  const location = useLocation()
  const {triggerPageNotFound,handleEnrichmentProductsClear,handleAPCodeClear,handleEnrichmentRequestIDDataClear} = useEnrichmentContext()
    const {handleDashboardQueryClear } = useDashboardContext()
  useEffect(()=>{
    if(location.pathname === "/v2/enrichment"){
      handleDashboardQueryClear()
      handleEnrichmentRequestIDDataClear()
      handleAPCodeClear()
      handleEnrichmentProductsClear()
      window.scrollTo(0, 0);
    }
  },[location.pathname])

  if(triggerPageNotFound){
    return(
      <OopsPage/>
    )
  }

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