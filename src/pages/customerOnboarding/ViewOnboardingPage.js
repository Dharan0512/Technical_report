import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ViewEnrichTitle from '../../components/Enrichment/ViewEnrichTitle';
import Comments from '../../components/Enrichment/Comments';
import { CustomerApCode, DataExtraction, EnrichmentInformationCard, ProductViewEnrichmentTable, ThirdPartyDetails } from '../../components/Enrichment/ViewEnrichmentCards';
import ViewOnboardTitle from '../../components/CustomerOnboarding/ViewOnboardingPage/ViewOnboardTitle';
import ViewOnboardingInformationCard from '../../components/CustomerOnboarding/ViewOnboardingPage/ViewOnboardingInformationCard';
import { useBoardingContext } from '../../context/customerOnboardingContext/onBoardingContext';
import ViewCustomerAPCode from '../../components/CustomerOnboarding/ViewOnboardingPage/ViewCustomerAPCode';
import ViewProductOnboardingTable from '../../components/CustomerOnboarding/ViewOnboardingPage/ViewProductOnboardingTable';
import ViewOnboardThirdPartyDetails from '../../components/CustomerOnboarding/ViewOnboardingPage/ViewOnboardThirdPartyDetails';
import { toast } from 'react-toastify';
import TimelineProgress from '../../components/Common/TimelineProgress';

const ViewOnboardingPage = ({ids}) => {


  const {id} = useParams()
  const {getOnboardingRequestProductId,alertMsg,showAlert,setColor,getOnboardingInformationById,getAPCodeDetails,viewOnboardingData} = useBoardingContext();

    const {requestInformation,dates} = viewOnboardingData;
  useEffect(()=>{
    getOnboardingInformationById(id);
    getAPCodeDetails(id,"PRD")
    // getOnboardingRequestProductId(id,"PRD")
  },[])

  


  return (
    <>
    <div className='d-flex'>
      {/* ViewOnboardingPage {id} */}
      <div className="col-12">
        {/* <ViewEnrichTitle title={"Onboarding Information"} id={id}/> */}
        <ViewOnboardTitle title={`${requestInformation?.customerName || ""} - ${requestInformation?.country || ""}`} id={id} isOnboardControl={true}/>
      </div>
      <div className="col-12">
        <Comments isOnBoardingComponent={true}/>
      </div>
    </div>
    <div>
      <TimelineProgress steps={dates}/>
    </div>
    <div>
     <div className='customer-onboarding-grid-container'>
        <div className='cust-onboard-grid-1' style={{display:"inline-grid"}}>
        {/* <div className='cust-onboard-grid-1'> */}
          {/* <EnrichmentInformationCard title={"ONBOARDING INFORMATION"}/> */}
          <ViewOnboardingInformationCard title={"ONBOARDING INFORMATION"} loaderCount={8} loaderCountHeight={20}/>
          <ViewOnboardThirdPartyDetails title={"PLATFORM DETAILS"}/>
        </div>
        <div className="cust-onboard-grid-2" style={{display: "inline-grid"}}>
        {/* <div className="cust-onboard-grid-2"> */}
          <ViewCustomerAPCode />
        </div>
      </div>
    </div>
    </>
  )
}

export default ViewOnboardingPage;