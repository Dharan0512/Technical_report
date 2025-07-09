import React, { useEffect, useRef, useState } from "react";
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
import { motion, AnimatePresence } from 'framer-motion';
const buttonVariants = {
  hidden: { opacity: 0, x: 10, scale: 0.9 },
  visible: { opacity: 1, x: 0, scale: 1 },
  exit: { opacity: 0, x: -10, scale: 0.9 },
};

const ActionButtons = ({ isTitleExpanded, shouldShowIconOnly=false,
 handleDuplicateProjectsOpen }) => {
  return (
    <div className="d-flex gap-2">
      <AnimatePresence mode="wait">
        {shouldShowIconOnly ? (
          <motion.div
            key="icon-duplicate"
            variants={buttonVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <Button
              className="rounded-circle"
              variant="warning"
              size="lg"
              onClick={handleDuplicateProjectsOpen}
              data-bs-toggle="tooltip"
              data-bs-placement="bottom"
              title="Duplicate Projects"
            >
              <IconCopyPlus size={30} color="white" />
            </Button>
          </motion.div>
        ) : (
          <motion.div
            key="button-duplicate"
            variants={buttonVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <Button
              className="btn btn-block"
              size="xl"
              variant="warning"
              onClick={handleDuplicateProjectsOpen}
            >
              <IconCopyPlus size={20} />
              <span className="px-1">Duplicate Projects</span>
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      <Link to="/v2/projects">
        <AnimatePresence mode="wait">
          {shouldShowIconOnly ? (
            <motion.div
              key="icon-manage"
              variants={buttonVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <Button
                className="rounded-circle"
                size="lg"
                data-bs-toggle="tooltip"
                data-bs-placement="bottom"
                title="Manage Projects"
              >
                <IconList size={20} />
              </Button>
            </motion.div>
          ) : (
            <motion.div
              key="button-manage"
              variants={buttonVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <Button className="btn btn-block" size="xl">
                <IconList size={20} />
                <span className="px-1">Manage Projects</span>
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </Link>
    </div>
  );
};
const ViewProjectTitle = ({
  title,
  id,
  product,
  flag,
  loader,
  requestInformation,
  partnerInformation,
  milestoneInformation,
}) => {
  const {viewProjectsDetails} = useProjectContext()
  const {weather} = viewProjectsDetails;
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

  const [isTitleExpanded, setIsTitleExpanded] = useState(false);

const toggleTitleExpand = () => {
  setIsTitleExpanded((prev) => !prev);
};
  const titleRef = useRef(null);
  const [isHasMoreWidth, setIsHasMoreWidth] = useState(false);

  useEffect(() => {
    const checkOverflow = () => {
      if (titleRef.current) {
        const el = titleRef.current;
        const isOverflowing = el.scrollWidth > el.clientWidth;
        setIsHasMoreWidth(isOverflowing);
      }
    };

    checkOverflow();
    window.addEventListener("resize", checkOverflow);
    return () => window.removeEventListener("resize", checkOverflow);
  }, []);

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
  useEffect(()=>{
    document.title = `${id || 'Niya'} / ${product || "..."} / ${partnerInformation?.partner || "..."} - Niya | CMA CGM Groups`
  },[id])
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
        <CustomCardBody>
          <TitleWrapper>
            {/* <TitleSection expanded={isTitleExpanded} onClick={toggleTitleExpand}> */}
            <TitleSection>
              <div className="project-icon">
                <IconDeviceImacCode color="#BD0000" size={40} />
                &nbsp;&nbsp;
              </div>
              <TitleTextWrapper>

              <h5 ref={titleRef}>
                

                {id} / {product} / {partnerInformation?.partner} - &nbsp;
                {/* <div className="d-flex align-items-center"> */}
                {handleFlag(flag)} 
                {/* </div> */}
                
              </h5>
              </TitleTextWrapper>
            </TitleSection>
            <ActionSection>

              {requestInformation?.status?.value === "Blocked" ? (
                <RequestController
                  type={"resume"}
                  onChange={() =>
                    handleOpenModal(
                      "Resume",
                      "UnBlock",
                      {},
                      { reqId: projectId,weather:"sunny" }
                    )
                  }
                  isDisabled={!hasProjectFullAccess}
                />
              ) : requestInformation?.status?.value === "Cancelled" ||
                requestInformation?.status?.value === "Completed" || hasEDIGoLive || hasEDIGoLiveCompleted || !isEDIProject ? (
                <RequestController
                  type={"onHold"}
                  onChange={() =>
                    handleOpenModal(
                      "Block",
                      "Block",
                      {},
                      { reqId: projectId, id: "weather",weather:weather?.id}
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
                      { reqId: projectId, id: "weather",weather:weather?.id }
                    )
                  }
                  isDisabled={
                    !hasProjectFullAccess ||
                    requestInformation?.status?.value === "Cancelled" ||
                    requestInformation?.status?.value === "Completed" || hasEDIGoLive || !isEDIProject
                  }
                />
              )}
              {requestInformation?.status === "Cancelled" ||
              requestInformation?.status === "Completed" || hasEDIGoLive || hasEDIGoLiveCompleted || !isEDIProject ? (
                <RequestController
                  type={"cancel"}
                  onChange={() =>
                    handleOpenModal(
                      "Cancell",
                      "Cancel",
                      {},
                      { reqId: projectId,weather:weather?.id }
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
                      { reqId: projectId,weather:weather?.id }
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

              <ActionButtons isTitleExpanded={isTitleExpanded} shouldShowIconOnly={isTitleExpanded || !isHasMoreWidth} handleDuplicateProjectsOpen={handleDuplicateProjectsOpen}/>
              {/* <ActionButtons isTitleExpanded={isTitleExpanded} shouldShowIconOnly={true} handleDuplicateProjectsOpen={handleDuplicateProjectsOpen}/> */}
            </ActionSection>
          </TitleWrapper>
        </CustomCardBody>
        {/* )} */}
      </CustomCard>
    </>
  );
};


const TitleWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
`;


const TitleSectionOld = styled.div`
  display: flex;
  align-items: center;
  flex: 1;
  min-width: 0;
  cursor: pointer;


  .project-icon {
    margin-right: 1rem;

    svg {
      width: 30px;
      height: 30px;

      @media (min-width: 1280px) {
        width: 34px;
        height: 34px;
      }

      @media (min-width: 1600px) {
        width: 40px;
        height: 40px;
      }
    }
  }
`;
const TitleSection = styled.div`
  display: flex;
  align-items: center;
  margin-top: 0.5rem;
  flex: 1;
  min-width: 0;
  cursor: pointer;

  .project-icon {
    svg {
      width: 30px;
      height: 30px;

      @media (min-width: 1280px) {
        width: 34px;
        height: 34px;
      }

      @media (min-width: 1600px) {
        width: 40px;
        height: 40px;
      }
    }
  }

  h1 {
    text-align: start;
    margin: 0;
    flex: 1; // allows it to take up space for centering
  }
`;


const TitleTextWrapper = styled.span`
  font-size: 1rem;
  margin: 0;
  font-weight: 600;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;

  @media (min-width: 1200px) {
    font-size: 1em;
  }

  @media (min-width: 1600px) {
    font-size: 1.2em;
  }
`;

const ActionSection = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;

  button, span, a {
    font-size: 0.875rem;

    @media (min-width: 1280px) {
      font-size: 1rem;
    }

    @media (min-width: 1600px) {
      font-size: 1.1rem;
    }
  }

  svg {
    width: 20px;
    height: 20px;

    @media (min-width: 1280px) {
      width: 24px;
      height: 24px;
    }

    @media (min-width: 1600px) {
      width: 28px;
      height: 28px;
    }
  }
`;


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

export default ViewProjectTitle;
