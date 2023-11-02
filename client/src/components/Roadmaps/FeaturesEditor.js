import React, { useState, useEffect } from "react";
import { Modal, Button } from "react-bootstrap";
import { useQuill } from "react-quilljs";
import "quill/dist/quill.snow.css";
import { useRoadmapContext } from "../../context/roadmapContext/roadmapContext";
import striptags from "striptags";
import { ErrorAlert, SuccessAlert, InfoAlert, Alert } from "../Common/Alert";
import FeaturesDate_picker from "../Common/FeaturesDate_picker";
import FeatureDropdown from "../Common/FeatureDropdown";
import { compareDates, formatMonth } from "../../utils/formatedDates";

const FeaturesEditor = ({ onClose, title, type}) => {
  const [editorContent, setEditorContent] = useState("");
  const {
    extendRoadmap,
    roadmapInformation,
    selectedDate,
    updateRoadmapStatus,
    selectStatusId,
    onholdRoadmapStatus,
    cancelRoadmapStatus,
    alertType,
  } = useRoadmapContext();
  const [isAlertVisible, setIsAlertVisible] = useState(false);
  const [isDateAlertVisible, setIsDateAlertVisible] = useState(false);
  const [todayDate, setTodayDate] = useState(new Date());
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const theme = "snow";
  const modules = {
    toolbar: [["bold", "italic", "underline", "strike"]],
  };
  const formats = ["bold", "italic", "underline", "strike"];
  const { quill, quillRef } = useQuill({
    theme,
    modules,
    formats,
  });

  const handleEditorSubmit = (e) => {
    e.preventDefault();
    const finalDate = selectedDate || todayDate;
    const htmlOutput = striptags(editorContent);
    if (finalDate && type === "extend") {
      // console.log(
      //   "finalDate",
      //   finalDate,
      //   roadmapInformation.estimatedEndDate,
      //   "ALERTTYPE",
      //   alertType
      // );
      // if finalDate is less than estimated End date throw errorAlert
      if (
        compareDates(finalDate, roadmapInformation.estimatedEndDate) &&
        !isDateAlertVisible
      ) {
        setIsDateAlertVisible(true);
        ErrorAlert(
          "Error",
          `New estimated end date should be greater than current estimated end date - Roadmap id: ${roadmapInformation.id}`
        );
        setTimeout(() => {
          setIsDateAlertVisible(false);
        }, 2000);
      }
    }
    if (htmlOutput.length < 10) {
      if (!isAlertVisible) {
        setIsAlertVisible(true);
        ErrorAlert("Error", "Comment should not be less than 10 characters");
        setTimeout(() => {
          setIsAlertVisible(false);
        }, 2000);
      }
    }
    if (
      htmlOutput.length > 10 &&
      compareDates(finalDate, roadmapInformation.estimatedEndDate) === false &&
      type == "extend"
    ) {
      extendRoadmap({ id: roadmapInformation.id, date: finalDate, htmlOutput });
      // SuccessAlert("Message", "Roadmap Extended Successfully");
      // if alertType is success then only the modal will be close
      // if (alertType === "Success") {
      //   onClose();
      // }
    }

    // update status Submit logic
    if (type === "update" && htmlOutput.length > 10) {
      const updatedAt = finalDate;
      console.log(
        "UPDATE FORM SUBMISSON IS WORKING........",
        type,
        finalDate,
        selectStatusId
      );
      if (selectStatusId == null) {
        InfoAlert("Message", "Please select status");
      } else {
        updateRoadmapStatus({
          id: roadmapInformation.id,
          htmlOutput,
          statusId: Number(selectStatusId),
          updatedAt,
        });
        // SuccessAlert("Message", "Roadmap Update SuccessFully");
        // if (alertType === "Success") {
        //   onClose();
        // }
      }
    }

    // on-Hold status submit logic
    if (type === "on-hold" && htmlOutput.length > 10) {
      const updatedAt = finalDate;
      if (selectStatusId == null) {
        InfoAlert("Message", "Please select status");
      } else {
        onholdRoadmapStatus({
          id: roadmapInformation.id,
          htmlOutput,
          updatedAt,
          reasonParty: selectStatusId,
        });
        // SuccessAlert("Message", "Roadmap Update SuccessFully");
        // if (alertType === "info") {
        //   onClose();
        // }
      }
    }

    // cancel roadmap submit logic
    if (type === "cancel" && htmlOutput.length > 10) {
      const updatedAt = finalDate;
      if (selectStatusId == null) {
        InfoAlert("Message", "Please select status");
      } else {
        cancelRoadmapStatus({
          id: roadmapInformation.id,
          htmlOutput,
          updatedAt,
          reasonParty: selectStatusId,
        });
      }
    }
  };

  
  useEffect(() => {
    if (alertType === "success" || (alertType === "danger" && type === "cancel")) {
      onClose();
    }
  }, [alertType]);

  useEffect(() => {
    if (quill) {
      quill.on("text-change", (delta, oldDelta, source) => {
        setEditorContent(quill.root.innerHTML);
      });
      //   const delta = quill.clipboard.convert(comment);
      //   quill.setContents(delta);
      //   const getText = quill.clipboard;
    }
  }, [quill]);
  return (
    <div>
      <Modal
        show
        onHide={onClose}
        style={{ marginTop: "130px" }}
      >
        <Modal.Header
          style={{ background: "#04246A", borderRadius: "0px", color: "white" }}
        >
          <b style={{ color: "white" }}>{title}</b>
          <button
            type="button"
            className="btn-close custom-close-button"
            style={{ color: "#FFFFFF", fontSize: "30px" }}
            onClick={onClose}
          >
            &times;
          </button>
        </Modal.Header>
          <Modal.Body>
          {type === "update" || type === "on-hold" || type === "cancel" ? (
            <FeatureDropdown type={type} />
            ) : null}
          <div className={type !== "extend" ? "mt-4" : null}>
            <div style={{ height: 80 }} ref={quillRef}></div>
          </div>
          <i className="text-muted text-sm">
            Enter reason for {type} the roadmap
          </i>
          {type === "extend" ? (
            <div className="mt-3">
              Current Estimated End Date :{" "}
              {/* <b>{roadmapInformation.estimatedEndDate}</b> */}
              <b>
                {roadmapInformation.estimatedEndDate
                  ? formatMonth(roadmapInformation.estimatedEndDate)
                  : ""}
              </b>
            </div>
          ) : null}
          <div>
            <FeaturesDate_picker
              commentDate={todayDate}
              label={
                type === "extend" ? "New Estimate End Date*" : "Effective Date*"
              }
              type={type}
              />
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleEditorSubmit}>
            {type === "update" ? "Update" : null}
            {type === "extend" ? "Extend" : null}
            {type === "on-hold" || type === "cancel" ? "Confirm" : null}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default FeaturesEditor;
