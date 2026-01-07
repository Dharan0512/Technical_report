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
import { useDebouncedSave } from "../../../CustomHooks/useDebouncedSave";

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
  const editor = editorRef || internalRef;

  const saveHighlights = (value) => {
    const valueToSave = value?.length > 12 ? value : highlights;
    updateProjectHighLights({ highlights: valueToSave, requestId: reqId });
  };

  const { content, handleChange,setIsFocused: setHighlightFocused } = useDebouncedSave({
    initialValue: comment,
    onSave: saveHighlights,
    compareWith: highlights,
    keyName: "highlights",
  });

  const isReadOnly = ["Completed", "Deleted", "Cancelled"].includes(
    requestInformation?.status?.value
  );
  const showSaved = projectHightLightMsg?.toLowerCase()?.includes("updated");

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
          <h3 className="titles mb-2 text-uppercase fw-bold">{title}</h3>
          {loader && <Spinner size="sm" />} {showSaved && (
            <span className="text text-green small">Saved</span>
          )}
        </div>
      </CustomCardTitle>
      <CustomCardBody className="m-0 p-3 mt-1 pt-0 flex-grow-1 d-flex flex-column">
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
            onFocus={() => setHighlightFocused(true)}
            onBlur={() => setHighlightFocused(false)}
            onChange={handleChange}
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
