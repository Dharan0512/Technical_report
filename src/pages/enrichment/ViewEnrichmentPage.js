import React, { useEffect } from "react";
import { useParams } from "react-router-dom";

import ViewEnrichTitle from "../../components/Enrichment/ViewEnrichTitle";
import { CustomerApCode, DataExtraction, EnrichmentInformationCard, ProductViewEnrichmentTable, ThirdPartyDetails } from "../../components/Enrichment/ViewEnrichmentCards";
import ProductViewEnrichmentTables from "../../components/Enrichment/ProductViewEnrichmentTable";
import { useEnrichmentContext } from "../../context/enrichmentContext/enrichmentContext";
import { IconSquareRoundedArrowLeftFilled } from "@tabler/icons-react";
import Comments from "../../components/Enrichment/Comments";
import OopsPage from "../../utils/OopsPage";


const ViewEnrichmentPage = ({ ids }) => {
  const { id } = useParams();
  const {handleCompletedTempStatus,handleEnrichmentProductsClear,displayEnrichmentComments,handleClearAllEnrichmentRequest,displayAPDetails,setterLoader,isPageLoad,getEnrichmentRequestById,getEnrichmentIdData,handleInProgress,triggerPageNotFound} = useEnrichmentContext()
  const {customerName,customerApCode} = getEnrichmentIdData
  // console.log("getEnrichmentIdData",getEnrichmentIdData)
  useEffect(()=>{
    if(isPageLoad || id){
      getEnrichmentRequestById(id)
      handleInProgress(false)
      handleCompletedTempStatus(false)
      handleClearAllEnrichmentRequest()
      handleEnrichmentProductsClear()
      window.scrollTo(0, 0);
      /*
        this is affecting to the customer ap code
        */ 
      // handleAPCodeClear()
     // if(customerApCode && !setterLoader){
       //   displayAPDetails(customerApCode)
       // }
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
      {/*grid system  */}

      {/* <div style={{ textAlign: "right", float: "right", top: "0px",zIndex: "1"}}>
        {"<<"}
      </div> */}
      <div className="d-flex">
          <div className="col-12">
          <ViewEnrichTitle title={customerName} id={id}/>
          </div>
          <div className="col-12">
            <Comments/>
          </div>
      </div>
      <div className="grid-container">
        <div className="grid-1" style={{display: "inline-grid"}}>
          <EnrichmentInformationCard title={"ENRICHMENT INFORMATION"} />
        </div>
        <div className="grid-2" style={{display: "inline-grid"}}>
          <CustomerApCode title={"CUSTOMER AP CODE"}/>
        </div>
        <div className="grid-3" style={{display: "inline-grid"}}>
          <ThirdPartyDetails title={"PLATFORM DETAILS"}/>
        </div>
        <div className="grid-4">
          <DataExtraction title={"DATA EXTRACTION"}/>
        </div>
        <div className="grid-5" style={{display: "inline-grid"}}>
          {/* <EnrichmentInformationCard title={"PRODUCT DETAILS"} /> */}
          <ProductViewEnrichmentTables title={"PRODUCTS TO ENRICH"}/>
        </div>
      </div>
    </>
  );
};

export default ViewEnrichmentPage;
