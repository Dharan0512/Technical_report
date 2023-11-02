import React, { useState, useEffect } from "react";
import { useQuill } from "react-quilljs";
import QuillComment from "./QuillComment";
import "quill/dist/quill.snow.css";
import { Button, Card, Form } from "react-bootstrap";
import DatePickerQuill from "../Common/DatePickerQuill";
import PerfectScrollbar from "react-perfect-scrollbar";
import "react-perfect-scrollbar/dist/css/styles.css";
import { ErrorAlert, SuccessAlert } from "../Common/Alert";
import { useRoadmapContext } from "../../context/roadmapContext/roadmapContext";
import striptags from "striptags";
import SkeletonLoading from "../Common/SkeletonLoading";
const QuillEditor = ({ urlId }) => {
  // const {displayRoadmapComments, isLoading,showAlert, roadmapComments} = useAppContext();
  const {
    displayRoadmapComments,
    showAlert,
    showCommentAlert,
    roadmapComments,
    isCommentLoading,
    addRoadmapComments,
    selectedDate,
    roadmapInformation,
  } = useRoadmapContext();
  const statusId = roadmapInformation.statusId;
  const [editorContent, setEditorContent] = useState("");
  const [isAlertVisible, setIsAlertVisible] = useState(false);
  const [showBox, setShowBox] = useState(showAlert);
  const [richText, setRichText] = useState("");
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
    const htmlOutput = striptags(editorContent);
    if (htmlOutput.length < 10) {
      if (!isAlertVisible) {
        setIsAlertVisible(true);
        ErrorAlert("Error", "Comment should not be less than 10 characters");
        setTimeout(() => {
          setIsAlertVisible(false);
        }, 2000);
      }
    } else {
      addRoadmapComments({ htmlOutput, selectedDate, statusId, urlId });
      quill.setContents("");
      // SuccessAlert("Message", "Comments Successfully added");
    }
  };
  useEffect(() => {
    displayRoadmapComments({ urlId });
    if (quill) {
      quill.on("text-change", (delta, oldDelta, source) => {
        // console.log("Text Change")
        // console.log(quill.getText())
        // console.log(quill.getContents())
        // console.log(quill.root.innerHTML)
        setEditorContent(quill.root.innerHTML);
        // console.log(quill.clipboard)
      });
    }
    // console.log("showCommentALerts", showCommentAlert, isCommentLoading);
    if (!isCommentLoading && showCommentAlert) {
      displayRoadmapComments({ urlId });
    }
  }, [quill, showCommentAlert]);

  useEffect(() => {
    if (!isCommentLoading && showCommentAlert) {
      displayRoadmapComments({ urlId });
    }
  }, [showCommentAlert]);
  return (
    <Card>
      <Card.Body>
        <Form>
          <div>
            <div style={{ height: 80 }} ref={quillRef}></div>
            <div className="d-flex flex-row justify-content-between mt-2">
              <DatePickerQuill />
              <div>
                <Button
                  onClick={() => handleEditorSubmit()}
                  variant="outline-info"
                >
                  Save
                </Button>
              </div>
            </div>
          </div>
          <PerfectScrollbar
            style={{ width: "100%", height: "400px" }}
            className="mt-2"
          >
            <div className="list-group list-group-flush list-group-hoverable mt-2">
              {isCommentLoading ? (
                <>
                  <SkeletonLoading count={5} height={65.5} style={{marginTop: '0.6rem'}} baseColor={"#f0f0f0"} highlightColor={"#e0e0e0"}/>
                </>
              ) : (
                roadmapComments.map((id, index) => {
                  const updateColor =
                    id.projectType === "STA"
                      ? "red"
                      : id.projectType === "GEN"
                      ? "green"
                      : "yellow";
                  const updatedName = id.updatedBy
                    ? id.updatedBy
                    : id.createdBy;
                  const updatedAvator = id.updatedByAvatorName
                    ? id.updatedByAvatorName
                    : id.createdByAvatorName;
                  const updatedDate = id.effectiveDate;
                  return (
                    <QuillComment
                      id={id.id}
                      color={updateColor}
                      avatar={updatedAvator}
                      name={updatedName}
                      dates={updatedDate}
                      desc={id.comment}
                      type={id.projectType}
                    />
                  );
                })
              )}
            </div>
          </PerfectScrollbar>
          {/* {showAlert?InfoAlert("Alert","asdfasfa"):""}
           */}
        </Form>
      </Card.Body>
    </Card>
  );
};

export default QuillEditor;
