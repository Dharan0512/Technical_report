import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Comments from '../../components/Enrichment/Comments';
import ViewOnboardTitle from '../../components/CustomerOnboarding/ViewOnboardingPage/ViewOnboardTitle';
import ViewOnboardingInformationCard from '../../components/CustomerOnboarding/ViewOnboardingPage/ViewOnboardingInformationCard';
import { useBoardingContext } from '../../context/customerOnboardingContext/onBoardingContext';
import ViewCustomerAPCode from '../../components/CustomerOnboarding/ViewOnboardingPage/ViewCustomerAPCode';
import ViewOnboardThirdPartyDetails from '../../components/CustomerOnboarding/ViewOnboardingPage/ViewOnboardThirdPartyDetails';
import TimelineProgress from '../../components/Common/TimelineProgress';
import ViewOnboardEcommerceRO from '../../components/CustomerOnboarding/ViewOnboardingPage/ViewOnboardEcommerceRO';
import ViewOnboardContacts from '../../components/CustomerOnboarding/ViewOnboardingPage/ViewOnboardContacts';
import ProjectTimeline from '../../components/Projects/InformationCard/ProjectsTimeline';
import CustomCard from '../../components/Common/BootStrap/Card';

const ViewOnboardingPage = ({ids}) => {


  const {id} = useParams()
  const {alertMsg,getOnboardingInformationById,viewOnboardingData,getAPCodeDetails,getOnboardingRequestProductId,isProductBlockLoading,isOnboardingDataLoading} = useBoardingContext();

  const {requestInformation,dates} = viewOnboardingData || {};
  useEffect(()=>{
    getOnboardingInformationById(id);
    // if(!applicativeCodeDetailsPRD?.apCode){
      getAPCodeDetails(id,"PRD");
      getAPCodeDetails(id,"UAT");
      // getOnboardingRequestProductId(id, "PRD");
  },[])

  useEffect(()=>{
    if(alertMsg === "REQUEST BLOCKED SUCCESSFULLY"){
      getOnboardingInformationById(id);
      getAPCodeDetails(id,"PRD");
      getOnboardingRequestProductId(id, "PRD");
    }
  },[isProductBlockLoading])

  return (
    <>
    <div className='d-flex'>
      <div className="col-12">
        <ViewOnboardTitle 
        title={[`${requestInformation?.customerName || ""}`, `${requestInformation?.country || ""}`,requestInformation?.country || ""]} id={id} isOnboardControl={true}/>
      </div>
      <div className="col-12">
        <Comments isOnBoardingComponent={true} isProjectModuleComponent={false}/>
      </div>
    </div>
    {/* <div>
      <TimelineProgress steps={dates} loader={isOnboardingDataLoading}/>
    </div> */}
    <div>
     <div className='customer-onboarding-grid-container'>
        <div className='cust-onboard-grid-1' style={{display:"inline-grid"}}>
          <ViewOnboardingInformationCard title={"ONBOARDING INFORMATION"} loaderCount={8} loaderCountHeight={20}/>
          <ViewOnboardThirdPartyDetails title={"PLATFORM DETAILS"}/>
          <ViewOnboardContacts title={"CONTACTS"}/>
          <ViewOnboardEcommerceRO title={"ECOMMERCE RO"}/>
        </div>
        <div className="cust-onboard-grid-2" style={{display: "inline-grid"}}>
          <CustomCard>
            <ProjectTimeline dates={dates} isOnboardingModule={true}/>
          </CustomCard>
          <ViewCustomerAPCode />
        </div>
      </div>
    </div>
    </>
  )
}

export default ViewOnboardingPage;