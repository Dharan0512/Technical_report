import React, { useEffect } from "react";
import { Button } from "react-bootstrap";
import "./ViewProject.css";
import CustomCard, { CustomCardBody } from "../../Common/BootStrap/Card";
import { Link, useNavigate } from "react-router-dom";
import {
  IconCopyPlus,
  IconDeviceImacCode,
  IconList,
} from "@tabler/icons-react";
import { useProjectContext } from "../../../context/projectContext/projectContext";
import SkeletonLoading from "../../Common/SkeletonLoading";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGlobe } from "@fortawesome/free-solid-svg-icons";
import styled from "styled-components";
import EditProjectForm from "../Form/EditProjectForm";
import RequestController from "../../Common/RequestController";
import { useAuthValidator } from "../../../utils/validators";
import LogsModal from "../../Common/LogsModal";
import ReasonModal from "./ReasonModel";
import { useBoardingContext } from "../../../context/customerOnboardingContext/onBoardingContext";
import { validFlags } from "../../../helpers/validators/FlagValidators";
const ViewProjectTitleNew = ({
  title,
  id,
  product,
  flag,
  loader,
  requestInformation,
  partnerInformation,
  milestoneInformation,
}) => {

  const hasEDIGoLive = milestoneInformation[milestoneInformation?.length -2]?.inprogress === "Y"
  const hasEDIGoLiveCompleted = milestoneInformation[milestoneInformation?.length -2]?.completed === "Y"
  const isEDIProject = requestInformation?.channel?.id === "EDI"
  const [showModal, setShowModal] = React.useState(false);
  const [duplicateForm, setDuplicateForm] = React.useState(false);
  const projectId = id?.split(" - ")[1];
  const [emailLogModal, setEmailLogModal] = React.useState(false);
  const [auditLogModal, setAuditLogModal] = React.useState(false);

  const [modalConfig, setModalConfig] = React.useState({
    type: "",
    reason: "",
    data: {},
    ids: {},
  });
  const { hasAnyPermission } = useAuthValidator();
  const hasProjectFullAccess = hasAnyPermission(["PROJECTS_FULLACCESS"]);
  const DeleteAccess = hasAnyPermission(["PROJECTS_MANAGER", "SUPER-USER"]);
  const projectContext = useProjectContext();
  const navigate = useNavigate();
  const onboardingContext = useBoardingContext();
  const projectServices = {
    projectRequestBlock: projectContext.projectRequestBlock,
    projectRequestUnBlock: projectContext.projectRequestUnBlock,
    projectRequestCancel: projectContext.projectRequestCancel,
    deleteProjectRequest: projectContext.projectRequestDelete,
    getAllRequestsReasonType: onboardingContext.getAllRequestsReasonType,
  };
  const auditHeadData = [
    "EVENT ID",
    "EVENT CATEGORY",
    "EVENT",
    "IP",
    "USER",
    "CREATED AT",
    "DATA",
    "",
  ];
  const emailHeadData = [
    "ID",
    "SUBJECT",
    "EMAIL TO",
    "EMAIL CC",
    "SENT",
    "UPDATED AT",
  ];

  const handleOpenModal = (type, reason, data = {}, ids = {}) => {
    setModalConfig({
      type,
      reason,
      data,
      ids,
    });
    setShowModal(true);
  };

  const handleDuplicateProjectsOpen = () => {
    setDuplicateForm(true);
  };
  const handleDuplicateProjectsClose = () => {
    setDuplicateForm(false);
  };

  const handleTitle = (title) => {
    if (title?.length > 15) {
      return (
        <TooltipWrapper>
          {title?.substring(0, 15) + "..."}
          <Tooltip>{title} /</Tooltip>
        </TooltipWrapper>
      );
    } else {
      return title;
    }
  };

  const handleProduct = (product) => {
    if (product?.length > 15) {
      const getInitials = (str) => {
        return str
          .split(" - ")
          .map((word) => word.charAt(0))
          .join("")
          .toUpperCase();
      };
      return (
        <TooltipWrapper>
          {getInitials(product)}
          <Tooltip>{product}</Tooltip>
        </TooltipWrapper>
      );
      // return product?.substring(0, 15) + "...";
    } else {
      return product;
    }
  };
 

  const getFlagCode = (value) => {
    if (!value) return null;

    if (!value) return null;
    const code = value.toLowerCase();
    return validFlags[code] ? code : null;
  };
  const handleFlag = (flag) => {
    if (flag === "WWW") {
      return <FontAwesomeIcon icon={faGlobe} size="lg" />;
    }
    const code = getFlagCode(flag);
    if (!code) {
      return <span>{flag}</span>;
    } else {
      return (
        <>
          <span className={`me-1 flag flag-sm flag-country-${code}`}></span>
          <span>{flag}</span>
        </>
      );
    }
  };

  const handleAuditLinks = () => {
    setAuditLogModal(true);
    // getOnboardingAuditLogs({id},"0-7")
  };
  const handleEmail = () => {
    setEmailLogModal(true);
    //  getOnboardingEmailLogs({id},"0-7")
  };

  useEffect(() => {
    if (
      onboardingContext?.setColor === "green" &&
      onboardingContext?.isProjectBlockLoading
    ) {
      setShowModal(false);
    }
  }, [onboardingContext?.setColor]);
  useEffect(() => {
    if (projectContext?.alertMsg[0] === "Project Deleted Successfully") {
      navigate("/v2/projects");
    }
  }, [projectContext?.alertMsg]);
  return (
    <>
      {showModal && (
        <ReasonModal
          show={showModal}
          onClose={() => setShowModal(false)}
          type={modalConfig.type}
          reason={modalConfig.reason}
          data={modalConfig.data}
          ids={modalConfig.ids}
          services={projectServices}
          module="project"
          context={projectContext}
          isLoading={loader}
          requestInformation={requestInformation}
        />
      )}
      {duplicateForm && (
        <EditProjectForm
          handleClose={() => handleDuplicateProjectsClose()}
          onSubmit={() => {}}
          show={duplicateForm}
          isDuplicateProjectForm={true}
        />
      )}
      {auditLogModal && (
        // productAuditLogsList
        <LogsModal
          onClose={() => setAuditLogModal(false)}
          title={"AUDIT LOGS"}
          header={auditHeadData}
          handleApi={projectContext.displayProjectAuditLogsDetails}
          type={"audit"}
          loading={projectContext.isLogsDetailsLoading}
          isProjectModule={true}
        />
      )}
      {/* productEmailLogsList */}
      {emailLogModal && (
        <LogsModal
          onClose={() => setEmailLogModal(false)}
          title={"EMAIL LOGS"}
          header={emailHeadData}
          handleApi={projectContext.displayProjectEmailLogsDetails}
          type={"email"}
          loading={projectContext.isLogsDetailsLoading}
          isProjectModule={true}
        />
      )}
        <CustomCard
        className="d-flex title-align"
        id="enrichmentPageTitle"
        style={{ height: "80px",fontSize:"1rem" }}
        xs={12}
        md={12}
        lg={12}
        xl={12}
        xxl={12}
      >
        {/* {loader ? (
           <SkeletonLoading
              count={1}
              height={60}
              style={{ marginTop: "0.6rem", marginLeft: "0px" }}
              baseColor={"#f0f0f0"}
              highlightColor={"#e0e0e0"}
            />
        ) : ( */}
        <CustomCardBody>
          <div className="d-flex justify-content-between align-items-center mt-1 flex-wrap">
            <div className="d-flex align-items-center flex-grow-1" style={{ minWidth: 0 }}>
              <div className="project-icon me-2 flex-shrink-0" style={{ flexShrink: 0, width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <IconDeviceImacCode color="#BD0000" size={40} />
              </div>
              <h1 className="mb-0 text-navy text-truncate"  style={{ minWidth: 0, flexGrow: 1, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
                

                {id} / {product} / {partnerInformation?.partner} - &nbsp;
                {/* <div className="d-flex align-items-center"> */}
                {handleFlag(flag)}
                {/* </div> */}
                
              </h1>
            </div>
            <div
              className="d-flex justify-content-between align-items-center d-flex flex-wrap justify-content-end align-items-center gap-2 button-group-wrapper"
              style={{ gap: "0px 10px" }}
            >
              {requestInformation?.status?.value === "Blocked" ? (
                <RequestController
                  type={"resume"}
                  onChange={() =>
                    handleOpenModal(
                      "Resume",
                      "UnBlock",
                      {},
                      { reqId: projectId }
                    )
                  }
                  isDisabled={!hasProjectFullAccess}
                />
              ) : requestInformation?.status?.value === "Cancelled" ||
                requestInformation?.status?.value === "Completed" || hasEDIGoLive || hasEDIGoLiveCompleted ? (
                <RequestController
                  type={"onHold"}
                  onChange={() =>
                    handleOpenModal(
                      "Block",
                      "Block",
                      {},
                      { reqId: projectId, id: "weather" }
                    )
                  }
                  isDisabled={true}
                />
              ) : (
                <RequestController
                  type={"onHold"}
                  onChange={() =>
                    handleOpenModal(
                      "Block",
                      "Block",
                      {},
                      { reqId: projectId, id: "weather" }
                    )
                  }
                  isDisabled={
                    !hasProjectFullAccess ||
                    requestInformation?.status?.value === "Cancelled" ||
                    requestInformation?.status?.value === "Completed" || hasEDIGoLive
                  }
                />
              )}
              {requestInformation?.status === "Cancelled" ||
              requestInformation?.status === "Completed" || hasEDIGoLive || hasEDIGoLiveCompleted? (
                <RequestController
                  type={"cancel"}
                  onChange={() =>
                    handleOpenModal(
                      "Cancell",
                      "Cancel",
                      {},
                      { reqId: projectId }
                    )
                  }
                  isDisabled={true}
                />
              ) : (
                <RequestController
                  type={"cancel"}
                  onChange={() =>
                    handleOpenModal(
                      "Cancell",
                      "Cancel",
                      {},
                      { reqId: projectId }
                    )
                  }
                  isDisabled={
                    requestInformation?.status?.value === "Cancelled" ||
                    requestInformation?.status?.value === "Completed"
                  }
                />
              )}

              <RequestController
                type={"auditLogs"}
                onChange={handleAuditLinks}
              />
              <RequestController type={"emailLogs"} onChange={handleEmail} />
              {DeleteAccess &&  (
                <RequestController
                  type={"delete"}
                  onChange={() =>
                    handleOpenModal(
                      "Delete",
                      "Delete",
                      { projectId: projectId },
                      { reqId: projectId }
                    )
                  }
                  isDisabled={!hasProjectFullAccess || requestInformation?.status?.value === "Completed" || hasEDIGoLiveCompleted}
                />
              )}

              <Button
                className="btn btn-block"
                size="xl"
                variant="warning"
                onClick={handleDuplicateProjectsOpen}
              >
                <IconCopyPlus size={20} />
                <span className="px-1">Duplicate Projects</span>
              </Button>
              <Link to={"/v2/projects"}>
                <Button className="btn btn-block" size="xl">
                  <IconList size={20} />
                  <span className="px-1">Manage Projects</span>
                </Button>
              </Link>
            </div>
          </div>
        </CustomCardBody>
        {/* )} */}
      </CustomCard>
    </>
  );
};

const TooltipWrapper = styled.span`
  position: relative;
  display: inline-block;

  &:hover > div {
    visibility: visible;
    opacity: 1;
  }
`;

const Tooltip = styled.div`
  visibility: hidden;
  background-color: grey;
  font-size: 14px;
  color: black;
  text-align: center;
  padding: 0 2px;
  border-radius: 4px;
  position: absolute;
  bottom: 150%;
  left: 0;
  z-index: 1;
  opacity: 0;
  transition: opacity 0.3s ease;
`;

export default ViewProjectTitleNew;