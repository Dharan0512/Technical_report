import {
  faExpand,
  faRetweet,
  faMinusCircle,
  faPowerOff,
  faBusinessTime,
  faTrophy,
  faFlagCheckered,
  faBarsProgress,
  faExclamationTriangle
} from "@fortawesome/free-solid-svg-icons";
import React, { useEffect,useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Card, Button } from "react-bootstrap";
import { useAppContext } from "../../context/appContext";
import { useRoadmapContext } from "../../context/roadmapContext/roadmapContext";
import { ExtendRoadmap, UpdateStatus, OnholdStatus,CancelStatus } from "./FeaturesRoadmap";

export const RoadmapSelectedProjectOption = () => {
  const { roadmapInformation, isPartnerLoading } = useRoadmapContext();
  const [messageState, setMessageState] = useState(roadmapInformation?.status)
  let currentStatus = {};
  let status = [
    {
      "In-Progress": {
        icon: faBarsProgress,
        backgroundColor: "#3D8B37",
      },
    },
    {
      "On-Hold": {
        icon: faMinusCircle,
        backgroundColor: "#DE3C3C",
      },
    },
    {
      "To be Started": {
        icon: faFlagCheckered,
        backgroundColor: " #0074A8",
      },
    },
    {
      "Validated": {
        icon: faBusinessTime,
        backgroundColor: "#FCD200",
      },
    },
    {
      "Completed": {
        icon: faTrophy,
        backgroundColor: "#3D8B37",
      },
    },
  ];
  status.map((id) => {
    if (id[roadmapInformation.status]) {
      currentStatus = id[roadmapInformation.status];
    }
  });
  const handleChangeStatus = ()=>{
    setMessageState(roadmapInformation.status)
  }
  useEffect(()=>{
    handleChangeStatus()
  },[roadmapInformation])

  return (
    <>
    {isPartnerLoading ? (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: "4px",
          }}
        >
          <div class="cp-spinner cp-round"></div>
        </div>
      ):(
    <>
      {/* First card */}
      <Card style={{ backgroundColor: currentStatus.backgroundColor, height: "3.5rem" }}>
        <Card.Body>
          <div className='d-flex flex-row justify-content-center' style={{ color: "white" }}>
            <a> <FontAwesomeIcon icon={currentStatus.icon} size='xl' className='mt-1' /></a>
            &nbsp;&nbsp;
            <h2>{roadmapInformation?.status}</h2>
          </div>
        </Card.Body>
      </Card>

      {/* Second card (conditionally rendered) */}
      {roadmapInformation.delayed === 'Y' && (
        <Card style={{ backgroundColor: '#FFA500', height: "3.5rem" }}>
          <Card.Body>
            <div className='d-flex flex-row justify-content-center' style={{ color: "white" }}>
              <a> <FontAwesomeIcon icon={faExclamationTriangle} size='xl' className='mt-1' /></a>
              &nbsp;&nbsp;
              <h2>Delayed Project</h2>
            </div>
          </Card.Body>
        </Card>
      )}
      </>
      )}
    </>
  )
};

// export const RoadmapProjectOption = () => {
//   return (
//   <Card style={{position: "relative"}}>
//     <Card.Body>
//     <div className='d-flex flex-column'>
//         {/* <button class="btn btn-outline-success" style={{justifyContent: "start",cursor:"default"}}><FontAwesomeIcon icon={faTrophy}/>&nbsp;Success</button> */}
//         {/* <Button className="btn-light border-light-2 btn-md mt-1" style={{justifyContent: "start"}}>
//             <a> <FontAwesomeIcon icon={faExpand}/>&nbsp;Extend Roadmap</a>
//         </Button> */}
//         <ExtendRoadmap/>
//         <Button className="btn-light border-light-2 btn-md mt-1 " style={{justifyContent: "start"}} >
//             <a> <FontAwesomeIcon icon={faRetweet}/>&nbsp;Update Status</a>
//         </Button>
//         <Button className="btn-light border-light-2 btn-md mt-1 " style={{justifyContent: "start"}}>
//         <a> <FontAwesomeIcon icon={faMinusCircle}/>&nbsp;Flag as On-Hold</a>
//         </Button>
//         <Button className="btn-light border-light-2 btn-md mt-1 " style={{justifyContent: "start"}}>
//             <a> <FontAwesomeIcon icon={faPowerOff}/>&nbsp;Cancel Roadmap</a>
//         </Button>
//     </div>

//     </Card.Body>
//     </Card>
//   )
// }

export const RoadmapProjectOption = () => {
  const { roadmapInformation, isPartnerLoading} = useRoadmapContext();
  // console.log("roadmapInformation",roadmapInformation)
  return (
    <Card style={{ position: "relative" }}>
      {isPartnerLoading ? (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: "200px",
          }}
        >
          <div class="cp-spinner cp-round"></div>
        </div>
      ) : (
        <Card.Body>
          <div className="d-flex flex-column">
            {roadmapInformation.status === "On-Hold" && (
              <>
                <ExtendRoadmap/>
                <UpdateStatus />
                <CancelStatus/>
              </>
            )}
          </div>
          <div className="d-flex flex-column">
            {roadmapInformation.status !== "On-Hold" &&
              roadmapInformation.status !== "Completed" && (
                <>
                  <ExtendRoadmap />
                  <UpdateStatus />
                  <OnholdStatus/>
                  <CancelStatus/>
                </>
              )}
          </div>
        </Card.Body>
      )}
    </Card>
  );
};
