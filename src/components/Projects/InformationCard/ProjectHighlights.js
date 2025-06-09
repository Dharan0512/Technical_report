// In your EditComment component or wherever your Quill editor is implemented

import { useEffect, useState, useRef } from "react";
import ReactQuill from "react-quill";
import CustomCard, {
  CustomCardBody,
  CustomCardTitle,
} from "../../Common/BootStrap/Card";
import { getUserId } from "../../Common/utils/localStorage";
import { useProjectContext } from "../../../context/projectContext/projectContext";
import { Spinner } from "react-bootstrap";
import _ from "lodash";
import styled from "styled-components";

const ProjectHighlightsOld = ({
  title,
  onClose,
  comment,
  date,
  reqId,
  apiURL,
  type,
  loader = false,
  editorRef,
}) => {
  const {
    updateProjectHighLights,
    updateProjectAttentionPoints,
    projectHightLightMsg,
    setColor,
    viewProjectsDetails,
    projectAttentionPointsMsg,
  } = useProjectContext();
  const {
    highlights = null,
    attentionPoints = null,
    requestInformation,
  } = viewProjectsDetails;
  // Assuming you have state for storing the editor content
  const internalRef = useRef(null);
  const types = editorRef ?? internalRef;

  const [content, setContent] = useState({ [type]: comment });
  const [debounceTimer, setDebounceTimer] = useState(null);
  const hasUserTyped = useRef(false); // ⬅️ Track user interaction

  // Function to handle the API call for saving content
  const saveContent = () => {
    // Your API call to save the content
    const isHighLightContentEqual = _.isEqual(
      highlights,
      content["highlights"]
    );
    const isAttentionPointsContentEqual = _.isEqual(
      attentionPoints,
      content["attentionPoints"]
    );
    if (type === "highlights" && types.current) {
      if (!isHighLightContentEqual) {
        updateProjectHighLights({
          [type]: content["highlights"],
          requestId: reqId,
        });
      }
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

  // Effect to capture Ctrl+S
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "s") {
        // Prevent default browser save dialog
        e.preventDefault();

        // Call your save function
        saveContent();
      }
      if (e.key === "Tab") {
        e.preventDefault();
        saveContent();
      }
    };

    // Add event listener
    document.addEventListener("keydown", handleKeyDown);

    // Clean up
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [content]); // Dependency on content to ensure we save the latest version

  // Handle editor content change
  const handleChange = (value) => {
    hasUserTyped.current = true;
    setContent({ [type]: value });
  };

  useEffect(() => {
    setContent({ [type]: comment });
  }, [comment]);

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
          <h3 className="titles text-uppercase fw-bold">{title}</h3>
          {loader && type === "highlights" && <Spinner size="sm" />}
          {projectHightLightMsg === "Project hightlight Updated successfully" &&
            type === "highlights" && (
              <span className="text text-green small">Saved</span>
            )}
          {loader && type === "attentionPoints" && <Spinner size="sm" />}
          {projectAttentionPointsMsg ===
            "Project Attention Updated successfully" &&
            type === "attentionPoints" && (
              <span className="text text-green small">Saved</span>
            )}
        </div>
      </CustomCardTitle>
      <CustomCardBody
        className={"m-0 mt-1 pt-0 flex-grow-1 d-flex flex-column"}
      >
        <QuillEditor
          style={{
            maxHeight: "14vh",
            overflow: "auto",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        >
          <ReactQuill
            ref={types} // Create a ref for the editor
            value={content[type]}
            onChange={handleChange}
            // style={{ maxHeight: '5vh' }} // Adjust height as needed
            // style={{ height: '100%' }} // Adjust height as needed
            className="flex-grow-1 custom-quill"
            modules={{ toolbar: false }}
            readOnly={
              requestInformation?.status?.value === "Completed" ||
              requestInformation?.status?.value === "Deleted" ||
              requestInformation?.status?.value === "Cancelled"
            }
            style={{
              flex: 1,
              overflow: "auto",
              // border: '1px solid #ccc',
              borderRadius: "4px",
              minHeight: 0, // important to avoid overflow
            }}
          />
        </QuillEditor>
      </CustomCardBody>
    </CustomCard>
  );
};

const ProjectHighlights = ({
  title,
  onClose,
  comment,
  date,
  reqId,
  apiURL,
  type = "highlights",
  loader = false,
  editorRef,
}) => {
  const { updateProjectHighLights, projectHightLightMsg, viewProjectsDetails } =
    useProjectContext();

  const { highlights = null, requestInformation } = viewProjectsDetails;

  const internalRef = useRef(null);
  const editor = internalRef;
  const [content, setContent] = useState({ highlights: comment });
  const typingTimeoutRef = useRef(null);
  const didMount = useRef(false);
  const saveContent = (latestValue = "") => {
    if (!didMount.current) return; // Skip save on first render
    const currentValue = content.highlights;
    // const isEqual = _.isEqual(highlights, currentValue);
    const isEqual = _.isEqual(highlights,content?.highlights || latestValue);
    if (!isEqual && editor.current) {
      const valueToSave = latestValue?.length > 12 ? latestValue : currentValue;
      updateProjectHighLights({ highlights: valueToSave, requestId: reqId });
    }
  };

  const handleChangeOld = (value) => {
    setContent((prev) => {
      if (prev.highlights === value) return prev;
      return { ...prev, highlights: value };
    });

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      saveContent(value);
    }, 2000);
  };

  const handleChange = (value) => {
    setContent((prev) => ({
      ...prev,
      highlights: value,
    }));

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
  if (didMount.current) {
    const isEqual = _.isEqual(highlights, value); // ✅ compare with value directly
    if (!isEqual && editor.current) {
      saveContent(value);
    }
  }
}, 2000);
  };
  useEffect(() => {
  return () => {
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
  };
}, []);

  useEffect(() => {
    setContent({ highlights: comment });

    if (!didMount.current) {
      // Prevent saveContent on first load/sync
      didMount.current = true;
    }
  }, [comment]);

  // useEffect(() => {
  //   const handleKeyDown = (e) => {
  //     if ((e.ctrlKey || e.metaKey) && e.key === 's') {
  //       console.log("handekeydown");
  //       e.preventDefault();
  //       saveContent();
  //     }
  //     if (e.key === "Tab") {
  //       console.log("handekeydown2");
  //       e.preventDefault();
  //       saveContent();
  //     }
  //   };
  //   document.addEventListener('keydown', handleKeyDown);
  //   return () => document.removeEventListener('keydown', handleKeyDown);
  // }, [content]);

  const isReadOnly = ["Completed", "Deleted", "Cancelled"].includes(
    requestInformation?.status?.value
  );
  const showSaved =
    projectHightLightMsg?.toLowerCase()?.includes("updated");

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
          <h3 className="titles text-uppercase fw-bold">{title}</h3>
          {loader && <Spinner size="sm" />}
          {showSaved && <span className="text text-green small">Saved</span>}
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
            value={content.highlights}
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
    border: none; /* So outer border remains clean */
  }

  .custom-quill .ql-editor {
    min-height: 13vh;
  }
`;

export default ProjectHighlights;
