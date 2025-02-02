import React, { useEffect, useState} from "react";
import { Offcanvas, Button, Form } from "react-bootstrap";
import {
  IconArrowBadgeLeftFilled,
  IconSquareRoundedArrowLeftFilled,
  IconSquareRoundedArrowRightFilled,
} from "@tabler/icons-react";
// import QuillComment from "../Roadmaps/QuillComment";
import QuillComment from "../Common/Quill/QuillComment";

import ReactQuill from "react-quill";
import "quill/dist/quill.snow.css";
import PerfectScrollbar from "react-perfect-scrollbar";
import "react-perfect-scrollbar/dist/css/styles.css";
import striptags from "striptags";
import { useEnrichmentContext } from "../../context/enrichmentContext/enrichmentContext";
import DatePickerQuill from "../Common/DatePickerQuill";
import { getCurrentDate } from "../../utils/formatedDates";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuthValidator } from "../../utils/validators";
import { getUserId } from "../Common/utils/localStorage";
import { useBoardingContext } from "../../context/customerOnboardingContext/onBoardingContext";
const AUTOCLOSE = 3000;
const notifyError = (str)=>{toast.error(str,{theme:"colored",autoClose: AUTOCLOSE})}
const notifySuccess= (str)=>{toast.success(str,{theme:"colored",autoClose: AUTOCLOSE})}
const Comments = ({
  // isCommentLoading,
  // showCommentAlert,
  // displayComments,
  // commentList,
  // addComments,
  isOnBoardingComponent=false
}) => {
  const {isCommentLoading,showCommentAlert,displayComments, commentList,addComments } = useEnrichmentContext();

  const {
    isOnboardCommentLoading,
    onboardCommentList,
    showOnboardCommentAlert,

    displayOnboardComments,
    addOnboardComments,
    viewOnboardingData

  } = useBoardingContext();
  const {requestInformation} = viewOnboardingData;
  const { id } = useParams();
  const [active, setActive] = useState(false);
  const [showOffCanvas, setShowOffCanvas] = useState(false);
  const [editorContent, setEditorContent] = useState("");
  const [isAlertVisible, setIsAlertVisible] = useState(false);
  const [effectiveDateValue,setEffectiveDateValue] = useState(getCurrentDate())
  const { hasPermission,hasAnyPermission } = useAuthValidator();
  const hasProjectFullAccess = hasAnyPermission(["PROJECTS_FULLACCESS"]);

  const handleButtonClick = () => {
    setShowOffCanvas(true);
    setActive(true);
    if(isOnBoardingComponent){
      displayOnboardComments(id)
    }else{
      displayComments(id)
    }
  };
  const handleClose = () => {
    setShowOffCanvas(false);
  };

  const handleEditorSubmit = (e) => {
    const htmlOutput = striptags(editorContent);
    if (htmlOutput.length < 10) {
      if (!isAlertVisible) {
        setIsAlertVisible(true);
        notifyError("Comment should not be less than 10 characters")
        setTimeout(() => {
        setIsAlertVisible(false);
        }, 2000);
      }
    } else {
      // console.log("input quill",{requestId: id,comment:htmlOutput,effectiveDate:effectiveDateValue,userId:1001,commentType:"GEN"})
      if(isOnBoardingComponent){
        addOnboardComments({
          onboardingStatusId: requestInformation?.status.id,
          onboardingRequestId: parseInt(id),
          comment: editorContent,
          effectiveDate: effectiveDateValue,
          userId: getUserId(), 
          commentType: "GEN",
        })
      }else{
        addComments({enrichmentStatusId:10,enrichmentRequestId: parseInt(id),comment:editorContent,effectiveDate:effectiveDateValue,userId:getUserId(),commentType:"GEN"})
      }
      setEditorContent("");
    }
  };


  const handleQuillDateChange = (e)=>{
    if(e.target.name === 'comment-date'){
      setEffectiveDateValue(e.target.value)
    }
  }
  const handleQuillChange = (delta, oldDelta, source) => {
    setEditorContent(delta); 
  }

  useEffect(() => {
    if(!isCommentLoading){
      displayComments(id);
    }else if(!isOnboardCommentLoading){
      displayOnboardComments(id);
    }
  }, [id,showCommentAlert,showOnboardCommentAlert]);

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
          <Offcanvas
            show
            onHide={handleClose}
            placement="end"
            style={{ zIndex: 100, marginTop: "3.7%", width: "734px",borderRadius: "0.325rem" }}
            // backdrop="static"
          >
            <div style={{position:"absolute",top:"0px",left:"-35px",opacity: 1,transition: "left 2s ease-in-out 3s",
              transitionDelay: "1s"}}>
              <div><IconSquareRoundedArrowRightFilled size={35} fill="white" fillOpacity={1} onClick={handleClose} className="offcanvas-comments"/></div>
            </div>
            <Offcanvas.Body>
              <div className="d-flex">
                <Form>
                  <div>
                    <div>
                      <ReactQuill
                        theme="snow"
                        value={editorContent}
                        onChange={handleQuillChange}
                        style={{
                          height: "80px",
                          maxWidth: "auto",
                        }}
                        readOnly={!hasProjectFullAccess}
                      />
                    </div>
                    <div className="d-flex justify-content-between mt-6 mb-2">
                      <Form.Control
                        as={"input"}
                        className="form-inputbox"
                        id="comment-date"
                        type="date"
                        name="comment-date"
                        max={getCurrentDate()}
                        style={{ width: "35%" }}
                        value={effectiveDateValue}
                        onChange={handleQuillDateChange}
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
                  <PerfectScrollbar
                    style={{ width: "690px",maxHeight:window.innerHeight < 750?"455px":"653px" }}
                    
                  >
                    {isCommentLoading || isOnboardCommentLoading && (
                      <div className="d-flex justify-content-center mt-5">
                        <div className="loader"></div>
                      </div>
                    )}
                    <div className="list-group list-group-flush list-group-hoverable mt-3 ">
                      {
                        isOnBoardingComponent && 
                        onboardCommentList?.map((item,index)=>{
                           const updateColor =
                          item.type === "STA"
                            ? "red"
                            : item.type === "GEN"
                            ? "green"
                            : "yellow";
                        const updatedAvator =  item.updatedBy
                          ? item.updatedBy
                          : item.createdBy;
                        return (
                          <QuillComment
                            id={item.id}
                            color={updateColor}
                            avatar={updatedAvator}
                            name={item.createdBy}
                            dates={item.effectivateDate}
                            desc={item.comment}
                            type={item.type}
                            isOnboardingComponent={isOnBoardingComponent}
                          />
                        );
                        })
                      }
                      {isOnBoardingComponent===false && commentList.map((item, index) => {
                        const updateColor =
                          item.type === "STA"
                            ? "red"
                            : item.type === "GEN"
                            ? "green"
                            : "yellow";
                        const updatedAvator =  item.updatedBy
                          ? item.updatedBy
                          : item.createdBy;
                        return (
                          <QuillComment
                            id={item.id}
                            color={updateColor}
                            avatar={updatedAvator}
                            name={item.createdBy}
                            dates={item.effectivateDate}
                            desc={item.comment}
                            type={item.type}
                          />
                        );
                      })}
                    </div>
                  </PerfectScrollbar>
                </Form>
              </div>
            </Offcanvas.Body>
          </Offcanvas>
        </div>
      )}
    </div>
  );
};

export default Comments;
