import React from 'react';
import { Row, Col, Form, Button, Spinner, Card } from 'react-bootstrap';
import { IconFile, IconCloudUpload, IconSquareRoundedXFilled, IconUpload } from '@tabler/icons-react';
import { FileUploadWrapper } from './Wrapper';

const FileUploader = ({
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
      <div className="d-flex justify-content-center" style={{ cursor: 'pointer' }}>
        <Form onSubmit={handleAttachments}>
          {selectedFile === null && (
            <Row style={{ width: '100%' }}>
              <label htmlFor="file-upload" className="custom-file-upload">
                <div className="image-upload-wrap">
                  <input
                    id="file-upload"
                    type="file"
                    multiple
                    onChange={(e)=>handleFileChange(e)}
                  />
                  <div className="drag-text">
                    <div>
                      <IconFile size={60} color="#5E5E5E" stroke={1.5} className="icon-wrapper" />
                      <span className="icon-wrapper-circle">
                        <IconCloudUpload size={12} color="white" className="icon-wrapper-2" />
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
            <Row className="mt-4" style={{ width: '110%' }}>
              <div className="d-flex justify-content-center">
                <Card
                  className="px-6 pb-2 pt-2"
                  style={{
                    backgroundColor: '#CCCCCC',
                    border: '2px solid lightgrey',
                    cursor: 'pointer',
                    position: 'relative',
                  }}
                  data-bs-toggle="tooltip"
                  data-bs-placement="top"
                  title={selectedFile[0]?.name}
                >
                  <div className="row d-flex justify-content-between" style={{ alignItems: 'center' }}>
                    <div className="col-auto">
                      {handleFileExtensionIcon(getFileExtension(selectedFile[0]?.name || 'file'))}
                      <div
                        className="top-0 end-0 me-1"
                        style={{ cursor: 'pointer', position: 'absolute' }}
                        onClick={removeUpload}
                      >
                        <IconSquareRoundedXFilled size={20} fill="red" />
                      </div>
                    </div>
                    <div className="col">
                      <span style={{ display: 'inline-block' }}>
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
              <Button className="btn btn-block" onClick={handleAttachments} size="xl">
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

export default FileUploader;