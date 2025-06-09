import { useEffect, useState, useRef } from "react";
import ReactQuill from "react-quill";
import CustomCard, {
  CustomCardBody,
  CustomCardTitle,
} from "../../Common/BootStrap/Card";
import { useProjectContext } from "../../../context/projectContext/projectContext";
import { Spinner } from "react-bootstrap";
import _ from "lodash";
import styled from "styled-components";

const ProjectAttentionPointsOld = ({
  comment,
  reqId,
  editorRef,
  loader = false,
}) => {
  const {
    updateProjectAttentionPoints,
    projectAttentionPointsMsg,
    viewProjectsDetails,
  } = useProjectContext();
  const { attentionPoints = null, requestInformation } = viewProjectsDetails;

  const internalRef = useRef(null);
  const types = editorRef ?? internalRef;

  const [content, setContent] = useState({ attentionPoints: comment });
  const [debounceTimer, setDebounceTimer] = useState(null);
  const hasUserTyped = useRef(false); // Track typing

  // Save API call
  const saveContent = () => {
    const isEqual = _.isEqual(attentionPoints, content.attentionPoints);
    if (!isEqual && types.current) {
      updateProjectAttentionPoints({
        attentionPoints: content.attentionPoints,
        requestId: reqId,
      });
    }
  };

  // Debounced Save
  useEffect(() => {
    if (!hasUserTyped.current) return;
    if (debounceTimer) clearTimeout(debounceTimer);

    const timer = setTimeout(() => {
      saveContent();
      hasUserTyped.current = false;
    }, 2000); // 2 seconds

    setDebounceTimer(timer);
    return () => clearTimeout(timer);
  }, [content]);

  // Ctrl+S and Tab to save
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "s") {
        e.preventDefault();
        saveContent();
      }
      if (e.key === "Tab") {
        e.preventDefault();
        saveContent();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [content]);

  // On content change
  const handleChange = (value) => {
    hasUserTyped.current = true;
    setContent({ attentionPoints: value });
  };

  // Sync with incoming comment
  useEffect(() => {
    setContent({ attentionPoints: comment });
  }, [comment]);

  const isReadOnly = ["Completed", "Deleted", "Cancelled"].includes(
    requestInformation?.status?.value
  );

  return (
    <CustomCard
      className="border-0 responsive-card d-flex flex-column"
      xs={5}
      md={5}
      lg={5}
      xl={5}
      xxl={5}
      style={{ height: "22vh" }}
    >
      <CustomCardTitle>
        <div className="d-flex justify-content-between">
          <h3 className="titles text-uppercase fw-bold">Attention Points</h3>
          {loader && <Spinner size="sm" />}
          {projectAttentionPointsMsg ===
            "Project Attention Updated successfully" && (
            <span className="text text-green small">Saved</span>
          )}
        </div>
      </CustomCardTitle>
      <CustomCardBody className="m-0 mt-1 pt-0 flex-grow-1 d-flex flex-column">
        <QuillEditor
          style={{
            maxHeight: "14vh",
            overflow: "auto",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        >
          <ReactQuill
            ref={types}
            value={content.attentionPoints}
            onChange={handleChange}
            className="flex-grow-1 custom-quill"
            modules={{ toolbar: false }}
            readOnly={isReadOnly}
            style={{
              flex: 1,
              overflow: "auto",
              borderRadius: "4px",
              minHeight: 0,
            }}
          />
        </QuillEditor>
      </CustomCardBody>
    </CustomCard>
  );
};
const ProjectAttentionPoints = ({
  comment,
  reqId,
  editorRef,
  loader = false,
}) => {
  const {
    updateProjectAttentionPoints,
    projectAttentionPointsMsg,
    viewProjectsDetails,
  } = useProjectContext();

  const { attentionPoints = null, requestInformation } = viewProjectsDetails;
  const internalRef = useRef(null);
  // const editor = editorRef ?? internalRef;
  const editor = internalRef;

  const [content, setContent] = useState({ attentionPoints: comment });
  const typingTimeoutRef = useRef(null);
  const didMount = useRef(false);

  const saveContent = (latestValue = "") => {
    const isEqual = _.isEqual(attentionPoints, content.attentionPoints || latestValue);
    if (!isEqual && editor.current) {
      const valueToSave =
        latestValue?.length > 12 ? latestValue : content.attentionPoints;
      updateProjectAttentionPoints({
        attentionPoints: valueToSave,
        requestId: reqId,
      });
    }
  };

  const handleChange = (value) => {
    setContent((prev) => {
      if (prev.attentionPoints === value) return prev; // prevent re-renders
      return { ...prev, attentionPoints: value };
    });

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      if (didMount.current) {
        const currentValue = content?.attentionPoints;
        const isEqual = _.isEqual(attentionPoints, currentValue);
        if (!isEqual && editor.current) {
          saveContent(value);
        }
      }
    }, 2000);
  };

  // Handle Ctrl+S or Tab save
  // useEffect(() => {
  //   const handleKeyDown = (e) => {
  //     if ((e.ctrlKey || e.metaKey) && e.key === 's') {
  //       e.preventDefault();
  //       saveContent();
  //     }
  //     if (e.key === 'Tab') {
  //       e.preventDefault();
  //       saveContent();
  //     }
  //   };

  //   document.addEventListener('keydown', handleKeyDown);
  //   return () => document.removeEventListener('keydown', handleKeyDown);
  // }, [content]);

  useEffect(() => {
  return () => {
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
  };
}, []);

  // Sync with incoming comment when prop changes
  useEffect(() => {
    setContent({ attentionPoints: comment });
    if (!didMount.current) {
      // Prevent saveContent on first load/sync
      didMount.current = true;
    }
  }, [comment]);

  const isReadOnly = ["Completed", "Deleted", "Cancelled"].includes(
    requestInformation?.status?.value
  );
  const showSaved = projectAttentionPointsMsg?.toLowerCase()?.includes("updated");


  return (
    <CustomCard
      className="border-0 responsive-card d-flex flex-column"
      xs={5}
      md={5}
      lg={5}
      xl={5}
      xxl={5}
      style={{ height: "22vh" }}
    >
      <CustomCardTitle>
        <div className="d-flex justify-content-between">
          <h3 className="titles text-uppercase fw-bold">Attention Points</h3>
          {loader && <Spinner size="sm" />}
          {showSaved && (
            <span className="text text-green small">Saved</span>
          )}
        </div>
      </CustomCardTitle>
      <CustomCardBody className="m-0 mt-1 pt-0 flex-grow-1 d-flex flex-column">
        <QuillEditor
          style={{
            maxHeight: "14vh",
            overflow: "auto",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        >
          <ReactQuill
            ref={editor}
            value={content.attentionPoints}
            onChange={(event) => handleChange(event)}
            className="flex-grow-1 custom-quill"
            modules={{ toolbar: false }}
            readOnly={isReadOnly || loader}
            style={{
              flex: 1,
              overflow: "auto",
              borderRadius: "4px",
              minHeight: 0,
            }}
          />
        </QuillEditor>
      </CustomCardBody>
    </CustomCard>
  );
};

const QuillEditor = styled.div`
  .custom-quill .ql-container {
    max-height: 13vh;
    overflow-y: auto;
    border: none;
  }

  .custom-quill .ql-editor {
    min-height: 13vh;
  }
`;

export default ProjectAttentionPoints;
