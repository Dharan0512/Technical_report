import React,{useEffect} from 'react'
import ViewEnrichTitle from '../../components/Enrichment/ViewEnrichTitle'
import { useEnrichmentContext } from '../../context/enrichmentContext/enrichmentContext'
import { Card } from 'react-bootstrap'
import EnrichmentReports from '../../components/Enrichment/EnrichmentReports'

const ReportsEnrichment = () => {
  return (
    <>
    <div className='d-flex'>
        <div className='col-12'><ViewEnrichTitle title={"ENRICHMENTS REPORTS"} isModule={false}/></div>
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