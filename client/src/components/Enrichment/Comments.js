import React, { useEffect, useState, useRef } from "react";
import OffCanvasComponent from "../Common/OffcanvasComponent";
import { Offcanvas, Card, Button, Row, Col, Form } from "react-bootstrap";
import {
  IconSquareRoundedArrowLeftFilled,
  IconSquareRoundedArrowRightFilled,
} from "@tabler/icons-react";
import QuillEditor from "../Roadmaps/QuillEditor";
import QuillComment from "../Roadmaps/QuillComment";
import { useQuill } from "react-quilljs";
import ReactQuill from "react-quill";
import "quill/dist/quill.snow.css";
import PerfectScrollbar from "react-perfect-scrollbar";
import "react-perfect-scrollbar/dist/css/styles.css";
import striptags from "striptags";
import { useEnrichmentContext } from "../../context/enrichmentContext/enrichmentContext";
import DatePickerQuill from "../Common/DatePickerQuill";
import { getCurrentDate } from "../../utils/formatedDates";

const Comments = () => {
  const [active, setActive] = useState(false);
  const [showOffCanvas, setShowOffCanvas] = useState(false);
  const [editorContent, setEditorContent] = useState("");
  const [isAlertVisible, setIsAlertVisible] = useState(false);
  const editorRef = useRef(null);

  const theme = "snow";

  const modules = {
    toolbar: [["bold", "italic", "underline", "strike"]],
  };

  const formats = ["bold", "italic", "underline", "strike","bold", "italic", "underline", "strike","bold", "italic", "underline", "strike","bold", "italic", "underline", "strike","bold", "italic", "underline", "strike","bold", "italic", "underline", "strike","bold", "italic", "underline", "strike"];

  const { quill, quillRef, Quill } = useQuill({
    theme,
    modules,
    formats,
  });

  const handleButtonClick = () => {
    setShowOffCanvas(true);
    setActive(true);
  };
  const handleClose = () => {
    setShowOffCanvas(false);
  };

  const bodyContent = () => {
    return "Lorem ipsum dolor sit amet consectet8ur, adipisicing elit. Rem, numquam.";
  };

  const handleEditorSubmit = (e) => {
    const htmlOutput = striptags(editorContent);
    if (htmlOutput.length < 10) {
      if (!isAlertVisible) {
        // setIsAlertVisible(true);
        // ErrorAlert("Error", "Comment should not be less than 10 characters");
        // setTimeout(() => {
        // setIsAlertVisible(false);
        // }, 2000);
      }
    } else {
      // addRoadmapComments({ htmlOutput, selectedDate, statusId, urlId });
      quill.setContents("");
      // SuccessAlert("Message", "Comments Successfully added");
    }
  };

  //   useEffect(() => {
  //   // displayRoadmapComments({ urlId });
  //   if (quill) {
  //     quill.on("text-change", (delta, oldDelta, source) => {
  //       setEditorContent(quill.root.innerHTML);
  //     });
  //   }
  //   // console.log("showCommentALerts", showCommentAlert, isCommentLoading);
  //   if (!isCommentLoading && showCommentAlert) {
  //     // displayRoadmapComments({ urlId });
  //   }
  // }, [quill, showCommentAlert]);

  // useEffect(() => {
  //   if (!isCommentLoading && showCommentAlert) {
  //     // displayRoadmapComments({ urlId });
  //   }
  // }, [showCommentAlert]);
  useEffect(() => {
    if (quill) {
      quill.on("text-change", (delta, oldDelta, source) => {
        setEditorContent(quill.root.innerHTML);
      });
    } else {
      if (!editorRef.current) {
        // editorRef.current = quill("#quill", {
        //   theme: "snow",
        // });
      }
    }
  }, [quill]);

  return (
    <div>
      <IconSquareRoundedArrowLeftFilled
        size={39}
        color="maroon"
        id="close-btn"
        onClick={handleButtonClick}
      />
      {showOffCanvas && active && (
        <div>
          {/* <OffCanvasComponent
            heading={"Comments"}
            body={bodyContent}
            onClose={handleClose}
            placement={"end"}
          /> */}
          <div
            style={{
              zIndex: 100,
              position: "absolute",
              top: 0,
              left: "60.1%",
              opacity: 1,
              transition: "left 2s ease-in-out 3s",
              transitionDelay: "1s",
              marginTop: "3.4%",
            }}
          >
            <IconSquareRoundedArrowRightFilled
              size={35}
              fill="white"
              fillOpacity={1}
              onClick={handleClose}
              className="offcanvas-comments"
            />
          </div>
          <Offcanvas
            show
            onHide={handleClose}
            placement="end"
            style={{ zIndex: 100, marginTop: "3.7%", width: "500px" }}
            // backdrop="static"
          >
            {/* <Offcanvas.Header > */}
              {/* <Offcanvas.Title>
                <h1>{"Comments"}</h1>
              </Offcanvas.Title> */}
            {/* </Offcanvas.Header> */}
            <Offcanvas.Body>
              <div className="d-flex">
                <Form>
                  <div>
                    <div>
                      <ReactQuill
                        theme="snow"
                        value={editorContent}
                        onChange={setEditorContent}
                        style={{
                          height: "80px",
                          minWidth: "450px",
                          maxWidth: "450px",
                        }}
                      />
                    </div>
                    <div className="d-flex justify-content-between mt-6">
                      <Form.Control
                        as={"input"}
                        className="form-inputbox"
                        id="comment-date"
                        type="date"
                        name="comment-date"
                        max={getCurrentDate()}
                        style={{width:"35%"}}
                        // value={}
                      />
                      <div>
                        <Button
                          onClick={() => handleEditorSubmit()}
                          variant="info"
                        >
                          Save
                        </Button>
                      </div>
                    </div>
                  </div>
                  <PerfectScrollbar  className="scroll-bar-control mt-2" style={{width:"100%",height:"650px"}}>
                    <div className="list-group list-group-flush list-group-hoverable mt-3">
                      {formats.map((item,index)=>{
                        return(
                      <QuillComment
                        id={index}
                        color={"red"}
                        avatar={"S"}
                        name={item}
                        dates={"10/10/2022"}
                        desc={"comment comment"}
                        type={"GCA"}
                      />
                        )
                      })}
                    </div>
                  </PerfectScrollbar>
                </Form>
                {/* <QuillEditor/> */}
              </div>
            </Offcanvas.Body>
          </Offcanvas>
        </div>
      )}
    </div>
  );
};

export default Comments;
