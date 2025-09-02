import React from "react";
import { Row, Col, Form, Button, Spinner, Card, OverlayTrigger, Tooltip } from "react-bootstrap";
import {
  IconFile,
  IconCloudUpload,
  IconSquareRoundedXFilled,
  IconUpload,
  IconDownload,
  IconTrash,
} from "@tabler/icons-react";
import handleFileExtensionIcon from "../utils/handleFileExtensionIcon";
import { FileUploadWrapper } from "./Wrapper";
import { progress } from "framer-motion";

const FileUploaders = ({
  selectedFile,
  handleFileChange,
  handleAttachments,
  removeUpload,
  getFileExtension,
  handleFileExtensionIcon,
  truncateText,
  progress,
  isAttachmentProgressLoading,
  attachmentedFileCollectionData,
  handleDeleteAttachment,
}) => {
  return (
    <FileUploadWrapper>
      <div
        className="d-flex justify-content-center"
        style={{ cursor: "pointer" }}
      >
        <Form onSubmit={handleAttachments}>
          {selectedFile === null && (
            <Row style={{ width: "100%" }}>
              <label htmlFor="file-upload" className="custom-file-upload">
                <div className="image-upload-wrap">
                  <input
                    id="file-upload"
                    type="file"
                    multiple
                    onChange={(e) => handleFileChange(e)}
                  />
                  <div className="drag-text">
                    <div>
                      <IconFile
                        size={60}
                        color="#5E5E5E"
                        stroke={1.5}
                        className="icon-wrapper"
                      />
                      <span className="icon-wrapper-circle">
                        <IconCloudUpload
                          size={12}
                          color="white"
                          className="icon-wrapper-2"
                        />
                      </span>
                    </div>
                    <div className="mt-3 hightlighter">
                      <b>
                        <u>Click to Browse File</u>
                      </b>
                    </div>
                  </div>
                </div>
              </label>
            </Row>
          )}

          {selectedFile && (
            <Row className="mt-4" style={{ width: "110%" }}>
              <div className="d-flex justify-content-center">
                <Card
                  className="px-6 pb-2 pt-2"
                  style={{
                    backgroundColor: "#CCCCCC",
                    border: "2px solid lightgrey",
                    cursor: "pointer",
                    position: "relative",
                  }}
                  data-bs-toggle="tooltip"
                  data-bs-placement="top"
                  title={selectedFile[0]?.name}
                >
                  <div
                    className="row d-flex justify-content-between"
                    style={{ alignItems: "center" }}
                  >
                    <div className="col-auto">
                      {handleFileExtensionIcon(
                        getFileExtension(selectedFile[0]?.name || "file")
                      )}
                      <div
                        className="top-0 end-0 me-1"
                        style={{ cursor: "pointer", position: "absolute" }}
                        onClick={removeUpload}
                      >
                        <IconSquareRoundedXFilled size={20} fill="red" />
                      </div>
                    </div>
                    <div className="col">
                      <span style={{ display: "inline-block" }}>
                        <i>{truncateText(selectedFile[0]?.name, 5)}</i>
                      </span>
                    </div>
                  </div>
                </Card>
              </div>
            </Row>
          )}

          <Row className="mt-2">
            {progress?.started && (
              <>
                <progress max={100} value={progress.pc}></progress>
                <span>{progress.pc}%</span>
              </>
            )}
          </Row>

          <Row className="mt-3">
            <div className="d-flex justify-content-center">
              <Button
                className="btn btn-block"
                onClick={handleAttachments}
                size="xl"
              >
                {isAttachmentProgressLoading ? (
                  <Spinner size="sm" />
                ) : (
                  <IconUpload size={20} stroke={2} />
                )}
                <span className="px-1">Upload</span>
              </Button>
            </div>
          </Row>
        </Form>
      </div>
    </FileUploadWrapper>
  );
};
const FileUploader = ({
  attachments,
  uploadedFiles,
  uploadedFileNotify,
  dragActive,
  error,
  uploading,
  uploadProgress,
  fileInputRef,

  handleDrag,
  handleDrop,
  handleChanges,
  openFileDialog,
  removeFile,
  removeUploadedFile,
  handleFileDownload,

  formatFileName,
  formatFileSize,
  isDeleteAttachmentLoading,
  isAttachmentDownloadLoading,
  handleUploadModalClose,
  uploadFilesToNotify
}) => {

  const handleFileUpload = (files) => {
    handleUploadModalClose();
    uploadFilesToNotify();
  }
  return (
    <FileUploadWrapper>
      {/* Upload Area */}

      <div
        className={`image-upload-wrap ${dragActive ? "drag-active" : ""}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        style={{ cursor: "pointer" }}
        onClick={openFileDialog}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          style={{ display: "none" }}
          onChange={handleChanges}
        />
        <div className="drag-text">
          <IconFile size={60} color="#5E5E5E" stroke={1.5} />
          <span className="icon-wrapper-circle">
            <IconCloudUpload size={12} color="white" />
          </span>
          <div className="mt-3 hightlighter">
            <b>
              <u>Click or Drag files here</u>
            </b>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}
      {/* Pending Attachments (Not yet uploaded) */}
      <div className="d-flex flex-row gap-2 flex-wrap">

      {attachments?.map((file,index) => (
         <OverlayTrigger
          placement="top"
          overlay={<Tooltip id={`tooltip-${index}`}>{file.name}</Tooltip>}
        >

        <Card
          key={index}
          className="mt-2 px-3 py-2"
          style={{
            backgroundColor: "#CCCCCC",
            border: "2px solid lightgrey",
            paddingLeft: "1rem !important",
          }}
        >
          <div className="d-flex justify-content-between align-items-center">
            <div className="me-2">
               {handleFileExtensionIcon(file.mimeType)}
            </div>
            <div>
              <i>{formatFileName(file.name)}</i>
            </div>
            <div>
              {uploading ? (
                <span>{uploadProgress[file.id] || 0}%</span>
              ) : (
                <IconSquareRoundedXFilled
                  size={20}
                  fill="red"
                  style={{ cursor: "pointer" }}
                  onClick={() => removeFile(file)}
                />
              )}
            </div>
          </div>
        </Card>
        </OverlayTrigger>
      ))}
      </div>

      {/* Uploaded Files */}
      <div className="d-flex flex-row gap-2 flex-wrap">
      {uploadedFiles?.map((file, index) => (
        <OverlayTrigger
          placement="top"
          overlay={<Tooltip id={`tooltip-${index}`}>{file.fileName}</Tooltip>}
        >

        <Card
          key={index}
          className="mt-2 px-3 py-2"
          style={{
            // backgroundColor: "grey",
            // border: "1px solid #ddd",
            // position: "relative",
            backgroundColor: "#CCCCCC",
            border: "2px solid lightgrey",
            cursor: "pointer",
            paddingLeft: "1rem !important",
          }}

        >
          <div className="d-flex justify-content-between align-items-center">
            <div className="me-2">
               {handleFileExtensionIcon(file.fileExtension)}
            </div>
            <div>
              <i>{formatFileName(file.fileName)}</i>
            </div>
            <div className="d-inline-flex gap-1">
              <Button
                size="sm"
                variant="outline-success"
                onClick={() => handleFileDownload(file?.filepath)}
                disabled={isAttachmentDownloadLoading}
              >
                {isAttachmentDownloadLoading ? (
                  <Spinner size="sm" />
                ) : (
                  <IconDownload size={16} />
                )}
              </Button>
              <Button
                size="sm"
                variant="outline-danger"
                onClick={(e) => removeFile(file)}
                disabled={isDeleteAttachmentLoading}
              >
                {isDeleteAttachmentLoading ? (
                  <Spinner size="sm" />
                ) : (
                  <IconTrash size={16} />
                )}
              </Button>
            </div>
          </div>
        </Card>
        </OverlayTrigger>
      ))}
      </div>
      {/* <Row className="mt-2">
                    {progress && (
                      <>
                        <progress max={100} value={uploadProgress}></progress>
                        <span>{uploadProgress}%</span>
                      </>
                    )}
      </Row> */}
      <Row className="mt-3">
        <div className="d-flex justify-content-center">
          <Button
            // variant="primary"
            className="btn btn-block"
            onClick={handleFileUpload}
            size="xl"
            disabled={uploadedFiles?.length < 1}
          >
            <IconUpload size={20} stroke={2} />
            <span className="px-1">Upload</span>
          </Button>
        </div>
      </Row>
    </FileUploadWrapper>
  );
};

export default FileUploader;
