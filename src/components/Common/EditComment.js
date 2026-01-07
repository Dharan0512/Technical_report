import React, { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { useQuill } from "react-quilljs";
import "quill/dist/quill.snow.css";
import Date_Picker from "./DatePicker";
import { useRoadmapContext } from "../../context/roadmapContext/roadmapContext";
import { useEnrichmentContext } from "../../context/enrichmentContext/enrichmentContext";
import striptags from "striptags";
import ReactQuill from "react-quill";
import { getCurrentDate } from "../../utils/formatedDates";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { ReactComponent as CloseBtn } from "../../assets/images/icons/close-btn.svg";
import { getUserId } from "./utils/localStorage";
import { useBoardingContext } from "../../context/customerOnboardingContext/onBoardingContext";
import { useProjectContext } from "../../context/projectContext/projectContext";
const AUTOCLOSE = 3000;
const notifyError = (str) => {
  toast.error(str, { theme: "colored", autoClose: AUTOCLOSE });
};
const EditComment = ({ onClose, comment, date, reqId, isOnboardingComponent=false,isProjectComponent=false,actionValue="" }) => {
  const [editorContent, setEditorContent] = useState(comment);
  const [richText, setRichText] = useState("");
  const [isAlertVisible, setIsAlertVisible] = useState(false);
  const [effectiveDateValue, setEffectiveDateValue] = useState(
    getCurrentDate(date)
  );
  const { editEnrichmentComments } = useEnrichmentContext();
  const {editOnboardComments} = useBoardingContext();
  const {editProjectComments} = useProjectContext();
  const { id } = useParams();
  // const {editRoadmapComments} = useAppContext()
  // const {editRoadmapComments,selectedDate} = useRoadmapContext()
  const theme = "snow";
  const modules = {
    toolbar: [["bold", "italic", "underline", "strike"]],
  };
  const formats = ["bold", "italic", "underline", "strike"];

  const handleEditorSubmit = (e) => {
    e.preventDefault();
    const htmlOutput = striptags(editorContent);
    if (htmlOutput.length < 10) {
      if (!isAlertVisible) {
        setIsAlertVisible(true); // Show the alert
        notifyError("Comment should not be less than 10 characters");
        setTimeout(() => {
          setIsAlertVisible(false);
        }, 2000);
      }
    } else {
      // const htmlOutput = editorContent
      const finalDate = date;
      // editRoadmapComments({id,htmlOutput,finalDate})
      if(isOnboardingComponent){
        editOnboardComments({
          requestId: parseInt(id),
          commentId: reqId,
          comment: editorContent,
          effectiveDate: effectiveDateValue,
          userId: getUserId(),
        })
      }else if(isProjectComponent){
        editProjectComments({
        requestId: parseInt(id),
        commentId: reqId,
        comment: editorContent,
        effectiveDate: effectiveDateValue,
        userId: getUserId(),
        // action:actionValue
        })
      }else{
      editEnrichmentComments({
        requestId: parseInt(id),
        commentId: reqId,
        comment: editorContent,
        effectiveDate: effectiveDateValue,
        // userId: 1001, //string
        userId: getUserId(),
      });
      }
      // SuccessAlert("Message","Comments Successfully added")
      // console.log("htmloutput",quill.root.innerHTML)
      onClose();
    }
  };

  const handleQuillChange = (delta, oldDelta, source) => {
    setEditorContent(delta);
  };

  const handleQuillDateChange = (e) => {
    setEffectiveDateValue(e.target.value);
  };

  return (
    <>
      <Modal show onHide={onClose} style={{ marginTop: "130px" }}>
        {/* <Modal.Header  style={{background: "#04246A", borderRadius: "0px",color: "white"}}>Edit Comment
            <button type="button" className="btn-close custom-close-button" style={{ color: "#FFFFFF", fontSize: "30px" }} onClick={onClose}>&times;</button>
            </Modal.Header> */}
        <div className="d-flex justify-content-between mt-2">
          <span></span>
          <div className="text-center mt-2">
            <h3>EDIT COMMENT</h3>
          </div>
          <div className="mt-1" onClick={() => onClose()}>
            <CloseBtn />
          </div>
        </div>
        <Modal.Body>
          {/* <div style={{height: 80}} ref={quillRef}></div> */}
          <Form>
            <div>
              <ReactQuill
                theme="snow"
                value={editorContent}
                onChange={handleQuillChange}
                style={{
                  height: "80px",
                  maxWidth: "auto",
                  marginBottom: "80px",
                }}
              />
            </div>
            <div className="mt-6">
              {/* <Date_Picker commentDate={date} label={"Date"}/> */}
              <Form.Control
                as={"input"}
                className="form-inputbox"
                id="comment-date"
                type="date"
                name="comment-date"
                max={getCurrentDate()}
                style={{ width: "100%" }}
                value={effectiveDateValue}
                onChange={handleQuillDateChange}
                onDragOverCapture={(e) => e.preventDefault()}
                                        
              />
            </div>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleEditorSubmit}>
            Update
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default EditComment;
