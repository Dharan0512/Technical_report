import React,{useEffect} from 'react'
import ViewEnrichTitle from '../../components/Enrichment/ViewEnrichTitle'
import { useEnrichmentContext } from '../../context/enrichmentContext/enrichmentContext'
import { Card } from 'react-bootstrap'
import EnrichmentReports from '../../components/Enrichment/EnrichmentReports'
import StaticHeader from '../../components/Common/Title/StaticHeader'
import { useDashboardContext } from '../../context/dashboardContext/dashboardContext'
import OopsPage from '../../utils/OopsPage'

const ReportsEnrichment = () => {
const {triggerPageNotFound,getEnrichmentTeams,getEnrichmentReportProduct,enrichmentFilterListOption} = useEnrichmentContext();

const {handleDashboardQueryClear} = useDashboardContext()

  useEffect(()=>{
      handleDashboardQueryClear()
      getEnrichmentReportProduct({range: "0-49"})
      enrichmentFilterListOption()
      getEnrichmentTeams()
      window.scrollTo(0, 0);
      document.title = "Enrichment Reports - Niya | CMA CGM Group"
  },[])

  if(triggerPageNotFound){
    return(
      <OopsPage/>
    )
  }
  return (
    <>
    <div className='d-flex'>
        <div className='col-12'>
          <StaticHeader title={"ENRICHMENTS REPORTS"}/>
        </div>
    </div>
    <div>
        <Card>
            <Card.Body>
                <EnrichmentReports/>  
            </Card.Body>
        </Card>
    </div>
    </>
  )
}

export default ReportsEnrichment