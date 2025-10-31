import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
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
import OnboardAcknowledgementEmailDraft from '../../components/Common/Notify/OnboardAcknowledgementEmailDraft';
import { getUserId } from '../../components/Common/utils/localStorage';
import CustomStatusCard from '../../components/Projects/InformationCard/CustomStatusCard';

const ViewOnboardingPage = ({ids}) => {


  const {id} = useParams()
  const navigate = useNavigate();
  const {alertMsg,getOnboardingInformationById,viewOnboardingData,getAPCodeDetails,getOnboardingRequestProductId,isProductBlockLoading,getAcknowledgementTemplate,handleValueChange} = useBoardingContext();
  const [openAcknowledgeEmailDraft,setOpenAcknowledgeEmailDraft] = React.useState(false);

  const {requestInformation,dates} = viewOnboardingData || {};
  const {acknowledged} = requestInformation || {};

  const handleTemplateOpen = ()=>{
    setOpenAcknowledgeEmailDraft(true);
    getAcknowledgementTemplate({requestId:id,userId:getUserId()});
  }

  const handleTemplateClose = ()=>{
    setOpenAcknowledgeEmailDraft(false);
  }

  const handlePrevPage = ()=>{
    navigate(-1)
  }
  useEffect(()=>{
    getOnboardingInformationById(id);
    // if(!applicativeCodeDetailsPRD?.apCode){
      getAPCodeDetails(id,"PRD");
      getAPCodeDetails(id,"UAT");
      // clear acknowledge to,bcc,cc on open in acknowledgement email draft
      handleValueChange([], { action: "clear", name: "To" });
      handleValueChange([], { action: "clear", name: "Bcc" });
      handleValueChange([], { action: "clear", name: "Cc" });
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
  {
    (acknowledged === "N" || openAcknowledgeEmailDraft) && 
  <OnboardAcknowledgementEmailDraft 
  id={id} 
  meta={{requestId:id,userId:getUserId()}} 
  handlePrevPage={handlePrevPage} 
  onClose={handleTemplateClose}
  isCanSkip={openAcknowledgeEmailDraft ? false : true} //To control show skip button
  />
  }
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

        <div className='cust-onboard-grid-inline'>
          <ViewOnboardingInformationCard title={"ONBOARDING INFORMATION"} loaderCount={8} loaderCountHeight={20}/>
          {
            (requestInformation?.acknowledged === "Y" || requestInformation?.acknowledged === "S")&&
          <CustomStatusCard statusTitle={{label:requestInformation?.acknowledged,value:requestInformation?.acknowledged}} isSkipped={requestInformation?.acknowledged === "S" && requestInformation?.statusId !== 50} openTemplate={requestInformation?.acknowledged === "S" && handleTemplateOpen}/>
          }
          <ViewOnboardThirdPartyDetails title={"PARTNER DETAILS"}/>
        </div>
          <ViewOnboardContacts title={"CONTACTS"}/>
          <ViewOnboardEcommerceRO title={"ECOMMERCE RO"}/>
         </div>

      <div className="cust-onboard-grid-2">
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