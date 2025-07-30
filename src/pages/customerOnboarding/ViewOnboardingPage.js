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
import { Container } from 'react-bootstrap';
import CustomRow from '../../components/Common/BootStrap/Row';
import CustomCol from '../../components/Common/BootStrap/Col';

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
{/* <Container fluid className='dashboard-container'> */}
    <div className='d-flex'>
      <div className="col-12">
        <ViewOnboardTitle 
        title={[`${requestInformation?.customerName || ""}`, `${requestInformation?.country || ""}`,requestInformation?.country || ""]} id={id} isOnboardControl={true}/>
      </div>
      <div className="col-12">
        <Comments isOnBoardingComponent={true} isProjectModuleComponent={false}/>
      </div>
    </div>
    <div>
      <div className='customer-onboarding-grid-container'>
         <div className='cust-onboard-grid-1' style={{display: 'inline-grid'}}>
     {/* <CustomRow> */}
      {/* <CustomCol xl={3} lg={4}  md={12}> */}
        <div className='cust-onboard-grid-inline'>
          <ViewOnboardingInformationCard title={"ONBOARDING INFORMATION"} loaderCount={8} loaderCountHeight={20}/>
          <ViewOnboardThirdPartyDetails title={"PLATFORM DETAILS"}/>
        </div>
          <ViewOnboardContacts title={"CONTACTS"}/>
          <ViewOnboardEcommerceRO title={"ECOMMERCE RO"}/>
         </div>

      <div className="cust-onboard-grid-2" style={{display: "inline-grid"}}>
      {/* </CustomCol> */}
      {/* <CustomCol xl={9} lg={8} md={12} className={"gap-1 flex-wrap"} > */}
          <CustomCard>
            <ProjectTimeline dates={dates} isOnboardingModule={true}/>
          </CustomCard>
          <ViewCustomerAPCode />
      {/* </CustomCol> */}
          </div>
      {/* </CustomRow> */}
      </div>
    </div>
{/* </Container> */}
    </>
  )
}

export default ViewOnboardingPage;