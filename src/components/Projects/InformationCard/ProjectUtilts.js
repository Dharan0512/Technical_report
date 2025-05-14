import React, { useEffect, useState } from "react";
import { Button, Row, Col } from "react-bootstrap";
import {
  IconCloud,
  IconClock,
  IconBan,
  IconSwitchHorizontal,
  IconClockFilled,
  IconCloudFilled,
  IconX,
} from "@tabler/icons-react";
import ProjectGenericModal from "./ProjectGenericModal";
import CustomCard from "../../Common/BootStrap/Card";
import { useProjectContext } from "../../../context/projectContext/projectContext";
import { useParams } from "react-router-dom";
import { getUserId } from "../../Common/utils/localStorage";
import { errorNotify } from "../../../helpers/notifyMessage";

const ProjectUtilts = () => {
  const [showDelayModal, setShowDelayModal] = useState(false);
  const { id } = useParams();
  const {
    updateProjectWeather,
    updateProjectMarkAsDelayed,
    viewProjectsDetails,
    isGenericModalLoading,
    setColor,
    updateProjectRemoveMarkAsDelayed,
    updateSwitchProjectMilestone,
  } = useProjectContext();
  const { requestInformation } = viewProjectsDetails;
  const [action, setAction] = useState("");
  const [formData, setFormData] = useState({
    responsibleParty: "",
    reason: "",
    weatherType: "",
    effectiveDate: "",
    milestone: "",
    startDate: "",
    weather: "",
    blockReason: "",
  });

  const handleMenuItemClick = (action) => {
    setAction(action);
    setShowDelayModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSelect = (name, value) => {
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const validateWeather = (formData) => {
    let isValid = true;
    if (!formData?.weatherType) {
      errorNotify("Weather is Required");
      isValid = false;
    }
    if (!formData?.effectiveDate) {
      errorNotify("Effective Date is Required");
      isValid = false;
    }
    return isValid;
  };
  const validateMarkAsDelayed = (formData) => {
    let isValid = true;
    if (!formData?.responsibleParty) {
      errorNotify("Responsible party is Required");
      isValid = false;
    }
    if (!formData?.reason) {
      errorNotify("Reason is Required");
      isValid = false;
    }
    if (!formData?.weatherType) {
      errorNotify("Weather is Required");
      isValid = false;
    }
    if (!formData?.effectiveDate) {
      errorNotify("Effective Date is Required");
      isValid = false;
    }
    return isValid;
  };

  const validateRemoveMarkAsDelayed = (formData)=>{
    let isValid = true;
    if (!formData?.effectiveDate) {
      errorNotify("Effective Date is Required");
      isValid = false;
    }
    return isValid;
  }
  const handleSubmit = () => {
    console.log("Form data submitted:", formData, action);
    // setShowDelayModal(false);

    if (action === "weather") {
      if (validateWeather(formData)) {
        updateProjectWeather({
          requestId: id,
          weather: formData?.weatherType,
          weatherUpdateAt: formData?.effectiveDate,
        });
      }
    }
    if (action === "delay") {
      if (validateMarkAsDelayed(formData)) {
        updateProjectMarkAsDelayed({
          requestId: id,
          weather: formData?.weatherType,
          delayReasonParty: formData?.responsibleParty,
          delayReason: formData?.reason,
          delayUpdateAt: formData?.effectiveDate,
        });
      }
    }
    if(action === "removedelay"){
      if(validateRemoveMarkAsDelayed(formData)){
      updateProjectRemoveMarkAsDelayed({
        requestId: id,
        removeDelayUpdateAt:formData?.effectiveDate,
      })
      }
    }
    if(action === "milestone"){
      console.log("milestone data",formData);
//       {
//   "projectId": 1001,
//   "userId": 1001,
//   "milestoneId": 1001,
//   "milestoneDate": "2025-02-15"
// }
      updateSwitchProjectMilestone({requestId: id,projectId:id,milestoneId:formData?.milestone,milestoneDate:formData?.effectiveDate})
    }
    // Send data to backend
  };
  const handleClose = ()=>{
       setFormData({
        responsibleParty: "",
        reason: "",
        weatherType: "",
        effectiveDate: "",
        milestone: "",
        startDate: "",
        weather: "",
        blockReason: "",
      });
      setShowDelayModal(false)
  }

  useEffect(() => {
    if (setColor === "green") {
      setShowDelayModal(false);
      setFormData({
        responsibleParty: "",
        reason: "",
        weatherType: "",
        effectiveDate: "",
        milestone: "",
        startDate: "",
        weather: "",
        blockReason: "",
      });
    }
  }, [setColor]);

  return (
    <div>
      {/*  Menu */}
  {requestInformation?.channel?.id === "EDI" && requestInformation?.status?.value !== "Completed" && (
    <>
      <div className="p-3 mb-2 rounded-3 bg-white border d-flex align-items-center cursor-pointer hover:bg-light" onClick={() => handleMenuItemClick("weather")}
        style={{
    boxShadow: "0 6px 12px rgba(0, 0, 0, 0.15)" // More depth at the bottom
  }}
        >
          
        <IconCloudFilled className="me-2" size={22} color="#0a3d62" />
        <span>Change Weather</span>
      </div>
      {/* <hr className="my-1" /> */}
    </>
  )}

  {(requestInformation?.status?.id === "30" && requestInformation?.delayed === "N") && (
    <>
      <div className="p-3 mb-2 rounded shadow-sm bg-white border d-flex align-items-center cursor-pointer hover:bg-light" onClick={() => handleMenuItemClick("delay")}
        style={{
    boxShadow: "0 6px 12px rgba(0, 0, 0, 0.15)" // More depth at the bottom
  }}
        >
        <IconClockFilled className="me-2" size={22} color="orange" />
        <span>Mark as Delayed</span>
      </div>
    </>
  )}

  {requestInformation?.delayed === "Y" && requestInformation?.status?.value !== "Completed" && (
    <>
      <div className="p-3 mb-2 rounded shadow-sm border bg-white d-flex align-items-center cursor-pointer hover:bg-light" onClick={() => handleMenuItemClick("removedelay")}
        style={{
    boxShadow: "0 6px 12px rgba(0, 0, 0, 0.15)" // More depth at the bottom
  }}
        >
        <IconX className="me-2" size={22} color="red" />
        <span>Remove Delayed Flag</span>
      </div>
      {/* <hr className="my-1" /> */}
    </>
  )}

{(requestInformation?.status?.value !== "Completed") && (

  <div className="p-3 mb-2 rounded-3 shadow-sm border bg-white d-flex align-items-center cursor-pointer hover:bg-light" onClick={() => handleMenuItemClick("milestone")}
    style={{
    boxShadow: "0 6px 12px rgba(0, 0, 0, 0.15)" // More depth at the bottom
  }}
  >
    <IconSwitchHorizontal className="me-2" size={22} color="#0a3d62" />
    <span>Switch Milestone</span>
  </div>
)}
{/* </CustomCard> */}


      {/* Use the GenericModal */}
      <ProjectGenericModal
        show={showDelayModal}
        // handleClose={() => setShowDelayModal(false)}
        handleClose={() => handleClose()}
        action={action}
        formData={formData}
        handleInputChange={handleInputChange}
        handleSelect={handleSelect}
        handleSubmit={handleSubmit}
        loader={isGenericModalLoading}
      />
    </div>
  );
};

export default ProjectUtilts;
