import React, { useState, useEffect } from "react";
import { Calendar, Check, Clock, ChevronDown } from "lucide-react";
import {
  IconCheck,
  IconClock,
  IconCalendar,
  IconSkiJumping,
  IconPlayerTrackNext,
  IconProgress,
  IconHourglass,
  IconArrowForward,
  IconPlayerSkipForward,
} from "@tabler/icons-react";
import { Button, Spinner } from "react-bootstrap";
import CustomCard, {
  CustomCardBody,
  CustomCardTitle,
} from "../../Common/BootStrap/Card";
import SkeletonLoading from "../../Common/SkeletonLoading";
import { toast } from "react-toastify";
import { getCurrentDate } from "../../../utils/formatedDates";
import { useProjectContext } from "../../../context/projectContext/projectContext";
import styled from "styled-components";

const notifyError = (message) => {
  toast.error(message, { theme: "colored", autoClose: 2000 });
};

export default function ProjectMilestone({
  milestones = [],
  editable = false,
  loader = false,
  apiURL,
  skipApiURL,
  reqId = 0,
  processLoader = {},
  skipLoader = {},
  isAPINewDeploymentProject = false,
}) {
  const [localMilestones, setLocalMilestones] = useState([]);
  const { viewProjectsDetails } = useProjectContext();
  const { requestInformation } = viewProjectsDetails;

  // Map API data to component format
  useEffect(() => {
    if (milestones && milestones.length > 0) {
      setLocalMilestones(milestones);
    } else {
      // Default milestones for demo
      setLocalMilestones([]);
    }
  }, [milestones]);

  // Format date from API format to display format
  const formatDate = (dateString) => {
    if (!dateString) return "";

    const date = new Date(dateString);
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Handle date change
  const handleDateChange = (id, newDate) => {
    if (editable) {
      const updatedMilestones = localMilestones.map((milestone) =>
        milestone.id === id
          ? { ...milestone, effectivedate: newDate }
          : milestone
      );
      setLocalMilestones(updatedMilestones);
      // Here you would typically call an API to update the date
    }
  };

  // Determine status text and style
  const getStatusInfoOld = (milestone) => {
    if (milestone.completed === "Y") {
      return {
        text: "Completed",
        btnClass: "bg-green-500 text-white",
        icon: <Check size={16} className="mr-1" />,
        leftBorder: false,
        bgColor: "",
      };
    }
    if (milestone.inprogress === "Y") {
      return {
        text: "In Progress",
        btnClass: "bg-yellow-500 text-white",
        icon: <Clock size={16} className="mr-1" />,
        leftBorder: true,
        bgColor: "",
      };
    }
    if (milestone.isSkipped === "Y") {
      return {
        text: "Skipped",
        btnClass: "bg-gray-300 text-gray-700",
        icon: null,
        leftBorder: false,
        bgColor: "",
      };
    }
    if (milestone.start === "Y") {
      return {
        text: "Start Milestone",
        btnClass: "bg-blue-500 text-white",
        icon: null,
        leftBorder: false,
        bgColor: "bg-blue-50",
      };
    }
    return {
      text: "Yet To Start",
      btnClass: "bg-blue text-gray-500 border border-gray-300",
      icon: null,
      leftBorder: false,
      bgColor: "",
    };
  };

  const getStatusInfo = (milestone, previousMilestone) => {
    if (milestone.completed === "Y" || milestone.isSkipped === "Y") {
      return {
        text: "Completed",
        variant: "Success",
        btnClass: "btn btn-success text-white d-flex align-items-center large",
        icon: <IconCheck size={16} className="me-1" />,
        leftBorder: false,
        bgColor: "green",
      };
    }
    if (milestone.completed === "Y") {
      return {
        text: "Completed",
        variant: "success",
        btnClass: "btn btn-success text-white d-flex align-items-center",
        icon: <IconCheck size={16} className="me-1" />,
        leftBorder: false,
        bgColor: "green",
      };
    }

    if (milestone.inprogress === "Y") {
      return {
        text: "In Progress",
        variant: "primary",
        // btnClass: "btn btn-warning text-white d-flex align-items-center",
        btnClass: "btn btn-primary text-white d-flex align-items-center",
        icon: <IconClock size={16} className="me-1" />,
        leftBorder: true,
        bgColor: "orange",
      };
    }

    if (milestone.isSkipped === "Y") {
      return {
        text: "Skipped",
        btnClass: "btn btn-light text-muted d-flex align-items-center",
        icon: null,
        leftBorder: false,
        bgColor: "green",
      };
    }

    if (milestone.start === "Y") {
      return {
        text: "Start Milestone",
        btnClass: "btn btn-primary text-white d-flex align-items-center",
        icon: null,
        leftBorder: false,
        bgColor: "#0d6efd",
      };
    }
    // if(previousMilestone?.completed !== "Y" || previousMilestone?.inprogress === "Y"){
    //   return{
    //     text: "Start Milestone",
    //     btnClass: "btn btn-primary text-white d-flex align-items-center",
    //     icon: null,
    //     leftBorder: false,
    //     bgColor: "bg-primary bg-opacity-10",
    //   };
    // }

    return {
      text:
        previousMilestone?.completed === "Y" ||
        previousMilestone?.inprogress === "Y"
          ? "Start Milestone"
          : "Yet To Start",
      btnClass: "btn btn-secondary d-flex align-items-center",
      icon: null,
      leftBorder: false,
      bgColor: "grey",
    };
  };

  const handleMilestoneClick = (e, milestone, isSkip = false) => {
    e.stopPropagation(); // Prevent event bubbling
    e.preventDefault(); // Prevent default action
    // {
    //   "projectId": 1001,
    //   "userId": 1001,
    //   "milestoneId": 1001,
    //   "milestoneDate": "2025-02-15"
    // }
    // skip response:
    // message
    // :
    // "Milestone skipped successfully"
    // status
    // :
    // "In-Progress"
    if (milestone?.effectivedate) {
      if (isSkip) {
        skipApiURL({
          projectId: Number(reqId),
          milestoneId: milestone.id,
          milestoneDate: milestone.effectivedate,
        });
      } else {
        apiURL({
          projectId: Number(reqId),
          milestoneId: milestone.id,
          milestoneDate: milestone.effectivedate,
        });
      }
    } else {
      notifyError("Please select a date to proceed.");
      return;
    }
  };

  return (
    <CustomCard className="mb-4 border-0" xs={5} md={5} lg={5} xl={5} xxl={5}>
      <CustomCardTitle>
        <div className="d-flex justify-content-between">
          <h3 className="titles text-uppercase fw-bold">{"MILESTONE"}</h3>
        </div>
      </CustomCardTitle>

      <CustomCardBody className={"p-2 pb-2"}>
        <div>
          {loader ? (
            <>
              <SkeletonLoading
                count={1}
                height={320}
                width={"99%"}
                style={{
                  marginTop: "0.6rem",
                  margin: "0.2rem",
                  padding: "20px",
                }}
                baseColor={"#f0f0f0"}
                highlightColor={"#e0e0e0"}
              />
            </>
          ) : (
            localMilestones.map((milestone, index) => {
              const previousMilestone = milestones[index - 1];
              const status = getStatusInfo(milestone, previousMilestone);
              const isActive =
                milestone.completed === "Y" ||
                milestone.inprogress === "Y" ||
                milestone.start === "Y";
              return (
                <MilestoneWrapper
                  key={milestone.id}
                  className={`d-flex justify-content-between align-items-center px-3 py-2 mx-3 border-bottom ${
                    status.bgColor
                  } ${isActive ? "bg-light" : ""} mt-1`}
                  style={{
                    borderLeft: `4px solid ${status.bgColor}`,
                    minHeight: "50px",
                  }}
                >
                  {/* First Column: Milestone Name (50% width) */}
                  <div style={{ flex: "0 0 30%" }}>
                    <div
                      style={{ minWidth: "180px", maxWidth: "220px" }}
                      className="fw-medium text-dark text-truncate"
                    >
                      {milestone.name}
                    </div>
                  </div>

                  {/* Second Column: Actions + Date + Status */}
                  <div className="d-flex justify-content-between align-items-center flex-grow-1 flex-wrap gap-1">
                    {/* Skip Button */}
                    <div
                      style={{ minWidth: "90px" }}
                      className="d-flex justify-content-center"
                    >
                      {milestone?.canSkip === "Y" &&
                        milestone.isSkipped === "N" &&
                        previousMilestone?.inprogress === "Y" &&
                        milestone?.completed === "N" && (
                          <Button
                            size="lg"
                            variant="primary"
                            className="px-2 py-1 rounded"
                            onClick={(e) =>
                              handleMilestoneClick(e, milestone, true)
                            }
                            disabled={
                              isAPINewDeploymentProject ||
                              !["10", "20", "30", "In-Progress"].includes(
                                requestInformation?.status.id
                              )
                            }
                          >
                            {skipLoader[milestone?.id] ? (
                              <Spinner
                                animation="border"
                                size="sm"
                                role="status"
                                className="me-1"
                              />
                            ) : (
                              <IconClock size={18} color={"white"} />
                            )}
                            &nbsp;SKIP
                          </Button>
                        )}
                    </div>

                    {/* Date Section */}
                    <div
                      style={{ minWidth: "160px" }}
                      className="d-flex align-items-center justify-content-start"
                    >
                      {(milestone.completed !== "Y" &&
                        milestone.isSkipped !== "N") ||
                      (milestone.isSkipped !== "Y" &&
                        milestone.completed !== "Y") ? (
                        milestone.inprogress === "Y" ? (
                          <div className="d-flex align-items-center text-muted">
                            <IconCalendar size={20} className="me-1" />
                            <span>{formatDate(milestone.effectivedate)}</span>
                          </div>
                        ) : (
                          <input
                            type="date"
                            className="form-control form-control-sm"
                            value={milestone.effectivedate || ""}
                            onChange={(e) =>
                              handleDateChange(milestone.id, e.target.value)
                            }
                            max={getCurrentDate()}
                            onFocus={(e) =>
                              e.target.showPicker && e.target.showPicker()
                            }
                            disabled={
                              isAPINewDeploymentProject ||
                              !["10", "20", "30", "In-Progress"].includes(
                                requestInformation?.status.id
                              )
                            }
                          />
                        )
                      ) : milestone.effectivedate ? (
                        <div className="d-flex align-items-center text-muted">
                          <IconCalendar size={18} className="me-1" />
                          {formatDate(milestone.effectivedate)}
                        </div>
                      ) : null}
                    </div>

                    {/* Status Button */}
                    {/* <div style={{ minWidth: "140px" }} className="d-flex justify-content-end"> */}
                    <div
                      style={{
                        flex: "0 0 auto", // Do not grow or shrink
                        maxWidth: "160px", // Restrict max width
                        overflow: "hidden", // Prevent overflow
                        whiteSpace: "nowrap", // Prevent text wrap
                        textOverflow: "ellipsis", // If needed
                      }}
                      className="d-flex justify-content-end"
                    >
                      {milestone.completed === "Y" ? (
                        <span
                          className="px-2 py-1 bg-success text-white fw-medium"
                          style={{ borderRadius: "4px", fontSize: "0.85rem" }}
                        >
                          <IconCheck size={12} className="me-1" />
                          Completed
                        </span>
                      ) : milestone.isSkipped === "Y" ? (
                        // <span
                        //   className="px-2 py-1 bg-info-subtle text-info fw-medium border border-info"
                        //   style={{ borderRadius: "4px", fontSize: "0.85rem" }}
                        // >
                        //   <IconPlayerSkipForward size={14} className="me-2" />
                        //   Skipped
                        // </span>
                        <span
                          className="px-2 py-1 bg-secondary text-white fw-medium"
                          style={{ borderRadius: "4px", fontSize: "0.85rem" }}
                        >
                          <IconPlayerSkipForward size={12} className="me-1" />
                          Skipped
                        </span>
                      ) : milestone.inprogress === "Y" ? (
                        <div
                          className="d-inline-flex align-items-center px-2 py-1 bg-warning text-white border border-warning-subtle"
                          style={{ borderRadius: "4px", fontSize: "0.85rem" }}
                        >
                          <IconHourglass size={14} className="me-2" />
                          In Progress
                        </div>
                      ) : (
                        <Button
                          size="xl"
                          variant={status.variant}
                          className={`d-flex align-items-center px-2 rounded ${status.btnClass}`}
                          disabled={
                            isAPINewDeploymentProject ||
                            ((previousMilestone?.completed !== "Y" ||
                              previousMilestone?.inprogress !== "Y") &&
                              milestone.start === "N") ||
                            !["10", "20", "30", "In-Progress"].includes(
                              requestInformation?.status.id
                            )
                          }
                          onClick={(e) => handleMilestoneClick(e, milestone)}
                        >
                          {processLoader[milestone?.id] ? (
                            <Spinner
                              animation="border"
                              size="sm"
                              role="status"
                              className="me-1"
                            />
                          ) : (
                            status.icon
                          )}
                          <span className="ms-1">{status.text}</span>
                        </Button>
                      )}
                    </div>
                  </div>
                </MilestoneWrapper>
              );
            })
          )}
        </div>
      </CustomCardBody>
    </CustomCard>
  );
}

const MilestoneWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap; /* Allow wrapping if space is tight */
  gap: 0.5rem; /* Space between wrapped items */
  padding: 0.5rem 1rem;
  border-bottom: 1px solid #e0e0e0;
  min-height: 50px;
  background-color: ${(props) => (props.isActive ? "#f8f9fa" : "#ffffff")};

  // Prevent buttons from breaking layout
  .status-button-wrapper {
    flex: 0 0 auto;
    max-width: 160px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    display: flex;
    justify-content: flex-end;
  }

  @media (max-width: 1200px) {
    .status-button-wrapper {
      max-width: 100% !important;
      justify-content: center;
    }
  }
`;
