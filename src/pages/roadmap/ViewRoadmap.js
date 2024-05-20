import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faRoad,
} from "@fortawesome/free-solid-svg-icons";

import Title from "../../components/Roadmaps/Title";
import Team from "../../components/Roadmaps/Team";
import { Tabs, Tab, Container, Row, Col } from "react-bootstrap";
import PartnerInformation from "../../components/Roadmaps/PartnerInformation";
import RoadmapInformation from "../../components/Roadmaps/RoadmapInformation";
import {
  RoadmapProjectOption,
  RoadmapSelectedProjectOption,
} from "../../components/Roadmaps/ProjectStatus";
import ProjectFilters from "../../components/Roadmaps/ProjectList/ProjectFilters";
import QuillEditor from "../../components/Roadmaps/QuillEditor";
import Description from "../../components/Roadmaps/DescriptionRoadmap";
import Timeline from "../../components/Roadmaps/Timeline";
import { Contact } from "../../components/Roadmaps/DescriptionRoadmap";
import { useRoadmapContext } from "../../context/roadmapContext/roadmapContext";
import {  Alert } from "../../components/Common/Alert";
import ProjectTable from "../../components/Roadmaps/ProjectList/ProjectTable";

const ViewRoadmap = () => {
  const { title,roadmapInformation,showReqAlert,alertType,showStatusAlert,showCommentAlert,alertText,showAlert,extendStatusCode,projectListData} = useRoadmapContext();
  let {id} = useParams()
  // console.log("urlId",id)
  // const [alertState, setAlertState] = useState(showAlert)
  const RoadmapTitleData = [
    {
      title: title,
      region: "",
    },
  ];
  const roadwayIcon = (
  <FontAwesomeIcon icon={faRoad} size="sm" style={{ color: "#ef343d" }} />
);

  // console.log("checkShow ALert",showAlert)
 
  const handleTab = (e)=>{
    // console.log("handleTab",e)
  }

  
  //  useEffect(()=>{
  //   // Alert call 
  //   if(showAlert || showCommentAlert || showStatusAlert){
  //       // console.log('alertType',alertType)
  //       Alert(alertType,"Message",alertText,2000)
  //   }
  // },[showAlert, showCommentAlert,showStatusAlert])

  return (
    <>
      <Title icon={roadwayIcon} dataProps={RoadmapTitleData} flag={roadmapInformation.region}/>
      <div>
        <Tabs
          defaultActiveKey={"tab1"}
          className="mb-3 roadmapHeader"
          fill={false}
           style={{ padding: '1.8px 15px', marginBottom: '10px' }}
           onSelect={(e)=>handleTab(e)}
        >
          <Tab eventKey={"tab1"} title={"Roadmap Information"}>
            {/* {showAlert && <NewAlert/>} */}
            <Container fluid className="custom-container">
              <Row>
                <Col>
                  <div className="d-flex flex-column">
                    {/* Partner Information */}
                    <PartnerInformation urlId={id}/>
                    {/* Roadmap Team*/}
                    <Team flag={"in"} desc={"ECOM_L3_MDR"} />
                    {/* Roadmap Description*/}
                    <Description />
                    {/* Roadmap Contact*/}
                    <Contact />
                  </div>
                </Col>
                <Col xs={6}>
                  <div className="d-flex flex-column">
                    {/* Roadmap Information */}
                    <RoadmapInformation />
                    {/* Quill Editor*/}
                    <QuillEditor urlId={id}/>
                  </div>
                </Col>
                <Col>
                  <div className="d-flex flex-column">
                    {/* Selected Project option */}
                    <RoadmapSelectedProjectOption />
                    {/* Project Option */}
                     {roadmapInformation?.status !== 'Completed' && <RoadmapProjectOption />}
                    {/* Timeline */}
                    <Timeline/>
                  </div>
                </Col>
              </Row>
            </Container>
          </Tab>
          <Tab eventKey={"tab2"} title={"Project List"}>
            {/* Project List */}
            <Container fluid className="custom-container project-list">
              <Row>
                {/* filters */}
                <ProjectFilters/>
              </Row>
                {/* <ProjectDataTable/> */}
              <Row>
                <ProjectTable itemsPerPage={20} urlId={id}/>
              </Row>
            </Container>
          </Tab>
        </Tabs>
      </div>
    </>
  );
};

export default ViewRoadmap;
