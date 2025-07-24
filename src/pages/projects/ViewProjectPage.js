import React, { useEffect, useRef } from 'react'
import "../../components/Projects/ViewProjectPage/ViewProject.css"
import { Card, Container, Table } from 'react-bootstrap'
import ViewProjectTitle from '../../components/Projects/ViewProjectPage/ViewProjectTitle'
import { useProjectContext } from '../../context/projectContext/projectContext'
import { useParams } from 'react-router-dom'
import Comments from '../../components/Enrichment/Comments'
import CustomRow from '../../components/Common/BootStrap/Row'
import CustomCol from '../../components/Common/BootStrap/Col'
import CustomCard, { CustomCardBody } from '../../components/Common/BootStrap/Card'
import ViewProjectsInformationCard from '../../components/Projects/ViewProjectPage/ViewProjectsInformationCard'
import ProjectTimeline from '../../components/Projects/InformationCard/ProjectsTimeline'
import CustomStatusCard from '../../components/Projects/InformationCard/CustomStatusCard'
import ProjectMilestone from '../../components/Projects/InformationCard/ProjectMilestone'
import ProjectHighlights from '../../components/Projects/InformationCard/ProjectHighlights'
import ViewProjectTextCard from '../../components/Projects/ViewProjectPage/ViewProjectTextCard'
import AttachmentFeature from '../../components/Projects/InformationCard/AttachementFeature'
import { getLeadName, getUserId } from '../../components/Common/utils/localStorage'
import ProjectUtilts from '../../components/Projects/InformationCard/ProjectUtilts'
import ProjectAttentionPoints from '../../components/Projects/InformationCard/ProjectAttentionPoints'
const defaultFieldMappings = [
    { key: "projectId", label: "Project Id", type: "text" },
    { key: "sourceId", label: "CRM Id", type: "text" },
    {
      key: "projectType",
      label: "Project Type",
      type: "object",
      property: "value",
    },
    {key: "title", label: "Title", type: "text"},
    {
      key: "priority",
      label: "Priority",
      type: "status",
      statusCheck: (value) =>
        value?.value,
    },
    { key: "product", label: "Product", type: "object", property: "value" },
    { key: "channel", label: "Channel", type: "object", property: "value" },
    {
      key: "channelType",
      label: "Channel Type",
      type: "object",
      property: "value",
    },
    {
      key: "platform",
      label: "Third Party",
      type: "object",
      property: "value",
    },
    {
      key: "customerOnboardingId",
      label: "Cust. Onboarding ID",
      type: "link",
      property: "value",
      // type: "API",
    },
    { key: "messageType", label: "Format", type: "object", property: "value" },
    { key: "carrier", label: "Carrier", type: "carrier" },
    { key: "region", label: "Region", type: "flag" },
    { key: "itRequestReference", label: "EDI Track", type: "text" },
    { key: "status", label: "Status", type: "status", statusCheck: (value)=>value?.value },
    { key: "tags", label:"Tags", type: "tags",isEdit:true}
    // { key: 'workload', label: 'Workload', type: 'text', defaultValue: 'Standard_Complex_18_Days' },
    // { key: 'mgmtFwp', label: 'Mgmt Fwp', type: 'status', statusCheck: () => ['primary', ''] }
  ];
const defaultPartnerFieldMappings = [
  { key: "partner", label: "Partner", type: "text" },
  { key: "partnerId", label: "Partner Id", type: "text" },
  { key: "uoCode", label: "UO Code", type: "text" },
  { key: "category", label: "Category", type: "text" },
  { key: "segment", label: "Segment", type: "text" },
  { key: "geographicalScope", label: "Geographical Scope", type: "text" },
  { key: "globalAccount", label: "Global Account", type: "text" },
]
const ViewProjectPage = () => {
const {id} = useParams()
  const { viewProjectsDetailsLoading, viewProjectsDetails,getViewProjectDetailsById,updateProjectHighLights,updateProjectAttentionPoints,projectMilestoneDetails,isProjectMilestoneLoading,isProjectAttentionLoading,isProjectHighlighLoading,getViewProjectMilestoneDetailsById,updateViewProjectMilestone,updateViewProjectSkipMilestone,isProjectMilestoneProcessLoading,isProjectSkipMilestoneLoading,projectAttachmentList,isProjectAttachmentLoading,getProjectsAttachment,displayProjectComments,projectListFilterOption,isProjectBlockLoading ,isProjectUnBlockLoading ,isProjectCancelLoading,newProjectRequestId} = useProjectContext();


  const {requestInformation,partnerInformation,dates,weather,highlights,attentionPoints,description,contacts,team,tags="",projectLead} = viewProjectsDetails || {};
  const customFields = [
    { 
      key: 'customerOnboardingId', 
      label: 'Customer Onboarding ID', 
      type: 'text' 
    },
    {key: "title", label: "Title", type: "text"},
  ];

  const highLightRef = useRef(null);
  const attentionPointsRef = useRef(null);

  const editProjectData = {
    ...requestInformation,
    ...partnerInformation,
  }
  useEffect(()=>{
    getViewProjectDetailsById(id)
    getViewProjectMilestoneDetailsById(id)
    getProjectsAttachment({requestId:id,userId:getUserId()})
    displayProjectComments(id)
    // used in edit page, switch milestone
    projectListFilterOption()
  },[newProjectRequestId])

  // useEffect(()=>{
  //   console.log("weather",weather);
  // },[projectMilestoneDetails,weather])
  return (
    <>
    <Container fluid className='dashboard-container'>
      <div className='d-flex'>
        <div className='col-12'>
          <ViewProjectTitle id={requestInformation?.projectId} title={requestInformation?.title} loader={isProjectBlockLoading || isProjectUnBlockLoading || isProjectCancelLoading} product={requestInformation?.product?.value || null} flag={requestInformation?.region || null} requestInformation={requestInformation} partnerInformation={partnerInformation}
          milestoneInformation={projectMilestoneDetails}
          />
        </div>
        <div className='col-12' >
          <Comments isProjectModuleComponent={true}/>
        </div>
      </div>
      {/* Content Grid */}
      <CustomRow>
        {/* <CustomCol xs={12} md={8} lg={5}  xl={5} xxl={3}  > */}
        <CustomCol xl={3} lg={4}  md={12} >
          <ViewProjectsInformationCard title={"Project Information"} requestInformation={{...requestInformation,...(tags&&({tags:tags}))}} loader={viewProjectsDetailsLoading} fieldMappings={customFields} defaultFieldMappings={defaultFieldMappings} editProjectData={editProjectData}/>
          <ViewProjectsInformationCard title={"Partner Information"} requestInformation={partnerInformation} fieldMappings={customFields} loader={viewProjectsDetailsLoading}
          defaultFieldMappings={defaultPartnerFieldMappings}
          /> 
          <ViewProjectTextCard
          title={"Description"}
          requestInformation={description}
          loader={viewProjectsDetailsLoading}
          />
         
        </CustomCol>
        {/* middle and right columns */}
        <CustomCol xl={7} lg={8} md={12}>
        <CustomCard
        lg={3}
        // md={12}
        >
          {/* Timeline */}
              <ProjectTimeline dates={dates} isProjectModule={true}/> 
          {/* Highlights & Attention points row*/}
        </CustomCard>
      <CustomRow>

        <CustomCol>
          <CustomCard lg={6} md={6} >
                <ProjectHighlights title={'HIGHLIGHTS'} comment={highlights||""} apiURL={updateProjectHighLights} type="highlights" reqId={id} loader={isProjectHighlighLoading} />
          </CustomCard>
        </CustomCol>
          <CustomCol>

        <CustomCard lg={12} md={12}>
                {/* <ProjectAttentionPoints title={'ATTENTION POINTS'} comment={attentionPoints|| ""} apiURL={updateProjectAttentionPoints} type="attentionPoints" reqId={id} loader={isProjectAttentionLoading} editorRef={attentionPointsRef}/> */}
                <ProjectAttentionPoints title={'ATTENTION POINTS'} comment={attentionPoints|| ""} apiURL={updateProjectAttentionPoints} type="attentionPoints" reqId={id} loader={isProjectAttentionLoading}/>
                
          </CustomCard>
        </CustomCol>
      </CustomRow>
          <ProjectMilestone milestones={projectMilestoneDetails} loader={isProjectMilestoneLoading} editable={true} apiURL={updateViewProjectMilestone} skipApiURL={updateViewProjectSkipMilestone} reqId={id} processLoader={isProjectMilestoneProcessLoading} skipLoader={isProjectSkipMilestoneLoading} isAPINewDeploymentProject={requestInformation?.projectType?.id === "ND" && requestInformation?.channel?.id === "API"}/>
        </CustomCol>
        {/* last columns */}
        <CustomCol xl={2} lg={12} md={6} sm={12}>
          {/* Timeline */}
          <CustomStatusCard statusTitle={requestInformation?.status}/>
          <CustomStatusCard statusTitle={weather}/>
          {requestInformation?.delayed === "Y" && (
            <CustomStatusCard statusTitle={{id:"Delayed",value:"Delayed"}}/>
          )}
          <ProjectUtilts/>
          <div className='mt-3'>
          <AttachmentFeature loader={isProjectAttachmentLoading} attachedFiles={projectAttachmentList} apiURL={getProjectsAttachment}/>
          </div>
           <ViewProjectTextCard
            title={"CONTACTS"}
            loader={viewProjectsDetailsLoading}
            requestInformation={contacts}
          />
            {/* {getLeadName()} */}
           <ViewProjectTextCard
            title={"PROJECT TEAM"}
            leadName={projectLead?.value}
            loader={viewProjectsDetailsLoading}
            requestInformation={team}
          />
          {/* Highlights & Attention points row*/}
        </CustomCol>
      </CustomRow>
    </Container>
    </>
  )
}

export default ViewProjectPage