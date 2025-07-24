import React, { useEffect } from "react";
import { useParams } from "react-router-dom";

import ViewEnrichTitle from "../../components/Enrichment/ViewEnrichTitle";
import { CustomerApCode, DataExtraction, EnrichmentInformationCard, ThirdPartyDetails } from "../../components/Enrichment/ViewEnrichmentCards";
import ProductViewEnrichmentTables from "../../components/Enrichment/ProductViewEnrichmentTable";
import { useEnrichmentContext } from "../../context/enrichmentContext/enrichmentContext";
import Comments from "../../components/Enrichment/Comments";
import OopsPage from "../../utils/OopsPage";
import { Container } from "react-bootstrap";
import CustomRow from "../../components/Common/BootStrap/Row";
import CustomCol from "../../components/Common/BootStrap/Col";


const ViewEnrichmentPage = ({ ids }) => {
  const { id } = useParams();
  const {enrichmentFilterListOption,handleCompletedTempStatus,handleEnrichmentProductsClear,handleClearAllEnrichmentRequest,isPageLoad,getEnrichmentRequestById,getEnrichmentIdData,handleInProgress,triggerPageNotFound} = useEnrichmentContext()
  const {customerName} = getEnrichmentIdData
  // console.log("getEnrichmentIdData",getEnrichmentIdData)
  useEffect(()=>{
    if(isPageLoad || id){
      getEnrichmentRequestById(id)
      handleInProgress(false)
      handleCompletedTempStatus(false)
      handleClearAllEnrichmentRequest()
      handleEnrichmentProductsClear()
      enrichmentFilterListOption()
      window.scrollTo(0, 0);
      }
  },[id,isPageLoad])
  if(triggerPageNotFound){
    return(
      <OopsPage/>
    )
  }
  return (
    // list all the collections of components
    /*
    components list
    * title - card
    * Enrichment Information - card
    * Data extraction - card
    * Cusotmer AP Code - card 
    * Thrid Party Details - card
    * Products To enrich - table = {modals}
    */
    <>
      <Container fluid className='dashboard-container'>
      <div className="d-flex">
          <div className="col-12">
          <ViewEnrichTitle title={customerName} id={id}/>
          </div>
          <div className="col-12">
            <Comments isOnBoardingComponent={false} isProjectModuleComponent={false}/>
          </div>
      </div>
        <CustomRow>
          <CustomCol  xl={4} lg={4}  md={12}>
            <EnrichmentInformationCard title={"ENRICHMENT INFORMATION"} />
            <DataExtraction title={"DATA EXTRACTION"}/>
          </CustomCol>
        <CustomCol  xl={8} lg={8} md={12} className={"gap-1 flex-wrap"}>
          <CustomRow>
            <CustomCol>
              <CustomerApCode title={"CUSTOMER AP CODE"}/>
            </CustomCol>
            <CustomCol>
              <ThirdPartyDetails title={"PLATFORM DETAILS"}/>
            </CustomCol>
          </CustomRow>
          <CustomRow style={{marginRight:"0px",marginLeft:"0px"}}>
            <ProductViewEnrichmentTables title={"PRODUCTS TO ENRICH"}/>
          </CustomRow>
        </CustomCol>
        </CustomRow>
      </Container>
    </>
  );
};

export default ViewEnrichmentPage;
