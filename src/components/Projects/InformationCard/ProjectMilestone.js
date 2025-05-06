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
} from "@tabler/icons-react";
import { Button, Spinner } from "react-bootstrap";
import CustomCard, { CustomCardTitle } from "../../Common/BootStrap/Card";
import SkeletonLoading from "../../Common/SkeletonLoading";
import { toast } from "react-toastify";
import { getCurrentDate } from "../../../utils/formatedDates";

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
  isAPINewDeploymentProject= false,
}) {
  const [localMilestones, setLocalMilestones] = useState([]);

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
      btnClass: "bg-white text-gray-500 border border-gray-300",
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
        bgColor: "lightgreen",
      };
    }

    if (milestone.isSkipped === "Y") {
      return {
        text: "Skipped",
        btnClass: "btn btn-light text-muted d-flex align-items-center",
        icon: null,
        leftBorder: false,
        bgColor: "",
      };
    }

    if (milestone.start === "Y") {
      return {
        text: "Start Milestone",
        btnClass: "btn btn-primary text-white d-flex align-items-center",
        icon: null,
        leftBorder: false,
        bgColor: "bg-primary bg-opacity-10",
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
      btnClass: "btn btn-primary d-flex align-items-center",
      icon: null,
      leftBorder: false,
      bgColor: "",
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
    console.log("Milestone clicked:", e, milestone);
  };
  
  return (
    <CustomCard className="mb-4 border-0" xs={5} md={5} lg={5} xl={5} xxl={5}>
      <CustomCardTitle>
        <div className="d-flex justify-content-between">
          <h3 className="titles text-uppercase fw-bold">{"MILESTONE"}</h3>
        </div>
      </CustomCardTitle>
      {/* <div className="border-bottom border-secondary-subtle p-3">
  <h2 className="text-uppercase fw-bold text-dark fs-6 position-relative ps-3 mb-0">
    <span className="position-absolute start-0 top-50 translate-middle-y bg-danger" style={{ width: '4px', height: '20px' }}></span>
    MILESTONE
  </h2>
</div> */}

      <div>
        {loader ? (
          <>
            <SkeletonLoading
              count={1}
              height={400}
              width={"99%"}
              style={{ marginTop: "0.6rem", margin: "0.2rem" }}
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
              <div
                key={milestone.id}
                className={`d-flex justify-content-between align-items-center px-3 py-2 mx-3 border-bottom ${
                  status.bgColor
                } ${isActive ? "bg-light" : ""} mt-1`}
                style={{ borderLeft: `4px solid ${status.bgColor}` }}
              >
                <div>
                  <div className="fw-semibold medium text-dark">
                    {milestone.name}
                  </div>
                  {/* define show dates */}
                  {
                  (milestone.completed !== "Y" && milestone.isSkipped !== "N") || (milestone.isSkipped !== "Y" &&milestone.completed !== "Y") ? (
                    // ( milestone.completed === "N" ||  milestone.isSkipped === "N") ? (
                    (milestone.inprogress === "Y" ? (
                    <div className="d-flex align-items-center text-muted mt-1">
                        <IconCalendar size={18} className="me-1" />
                        {formatDate(milestone.effectivedate)}
                      </div>
                    ): (
                       <div className="mt-1">
                      <input
                        type="date"
                        className="form-control form-control-sm w-auto"
                        value={milestone.effectivedate || ""}
                        onChange={(e) =>
                          handleDateChange(milestone.id, e.target.value)
                        }
                        max={getCurrentDate()}
                        onFocus={(e) => e.target.showPicker && e.target.showPicker()}
                        disabled={isAPINewDeploymentProject}
                      />
                    </div>
                    ))
                  ) : milestone.effectivedate ? (
                    <div className="d-flex align-items-center text-muted mt-1">
                      <IconCalendar size={18} className="me-1" />
                      {formatDate(milestone.effectivedate)}
                    </div>
                  ) : null}
                </div>

                <div className="d-flex align-items-center justify-content-evenly gap-5">
                  {milestone?.canSkip === "Y" &&
                    milestone.isSkipped === "N" &&
                    previousMilestone?.inprogress === "Y" && (
                      <div>
                        <Button
                          size="lg"
                          variant="primary"
                          className="d-flex align-items-center px-2 py-1 rounded"
                          onClick={(e) =>
                            handleMilestoneClick(e, milestone, true)
                          }
                          disabled={isAPINewDeploymentProject}
                        >
                          {skipLoader[milestone?.id] && (
                            <Spinner
                              animation="border"
                              size="sm"
                              role="status"
                              className="me-1"
                            />
                          )}{" "}
                          SKIP
                        </Button>
                      </div>
                    )}
                  {milestone.completed === "Y" ||  
                  milestone.isSkipped === "Y" ? (
                    <div className="d-inline-flex align-items-center px-2 py-1 bg-success text-white rounded large">
                      <IconCheck size={12} className="me-1" />
                      Completed
                    </div>
                  ) : milestone.inprogress === "Y" ? (
                    <div className="d-inline-flex align-items-center px-2 py-1 bg-primary text-white rounded large">
                      <IconHourglass size={12} className="me-1" />
                      In Progress 
                    </div>
                  ) : (
                    <Button
                      size="xl"
                      variant={status.variant}
                      className={`d-flex align-items-center px-2 py-1 rounded ${status.btnClass} large`}
                      disabled={
                        isAPINewDeploymentProject ||
                        ((previousMilestone?.completed !== "Y" ||
                          previousMilestone?.inprogress !== "Y") &&
                        milestone.start === "N")
                      }
                      onClick={(e) => handleMilestoneClick(e, milestone)}
                      name={status?.text}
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
                      <span className="ms-1 large">{status.text}</span>
                    </Button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </CustomCard>
  );
}
