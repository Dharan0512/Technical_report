import React, { useEffect, useMemo, useState } from "react";
import {
  Modal,
  Button,
  Form,
  Row,
  Col,
  Container,
  Card,
  Spinner,
} from "react-bootstrap";
import { ReactComponent as CloseBtn } from "../../../assets/images/icons/close-btn.svg";
import { useEnrichmentContext } from "../../../context/enrichmentContext/enrichmentContext";
// imports quill
import SkeletonLoading from "../SkeletonLoading";
import CustomTextArea from "../FormFields/CustomTextArea";
import styled from "styled-components";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFileExcel, faFilePdf } from "@fortawesome/free-solid-svg-icons";
import {
  IconDownload,
  IconFileSearch,
  IconFileTypePng,
  IconPaperclip,
  IconSend2,
  IconSquareRoundedXFilled,
  IconUpload,
} from "@tabler/icons-react";
import { saveAs } from "file-saver";
import { ModalClose } from "../../Enrichment/utils/modalClose";
import axios from "axios";
import { toast } from "react-toastify";
import ModalHeader from "../Modal/ModalHeader";
import { getUserId } from "../utils/localStorage";

const AUTOCLOSE = 3000;
const notify = (message, type = null) => {
  if (type === "red") {
    toast.error(message, { theme: "colored", autoClose: AUTOCLOSE });
  } else {
    toast.success(message, { theme: "colored", autoClose: AUTOCLOSE });
  }
};

const EmailDraft = ({ onClose, to, cc, bcc, subject }) => {
  const {
    handleValueChange,
    getEnrichmentIdData,
    sendNotification,
    loadEmailTemplate,
    isTemplateLoading,
    // attachments context
    isAttachmentProgressLoading,
    progress,
    uploadNotifyAttachment,
    attachmentedFileCollectionData,
    isExtractionLoading,
    isExtractionWithoutLoading,
    isNotifyModalOpen,
    handleReduceElement,
    emailNotifyQuery,
    isPolPodEnable,
    sendNotifyEmailDraft,
    showAlert,
    setColor,
    isSendNotifyLoading,
    getEnrichmentRequestById,
  } = useEnrichmentContext();
  const {
    platformEmail,
    representativeEmail,
    customerName,
    customerApCode,
    platformApCode,
    platformName,
    id,
  } = getEnrichmentIdData;
  const [handleModal, setHandleModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [msg, setMsg] = useState(null);
  const [isPolPodLoading, setIsPolPodLoading] = useState(false);
  const [isFileDownload, setIsFileDownload] = useState(false);
  const [sendNotificationQuery, setSendNotificationQuery] = useState({
    mappedId: id,
    emailTo: emailNotifyQuery?.To,
    emailCc: emailNotifyQuery?.CC,
    emailBcc: emailNotifyQuery?.BCC,
    subject: `${customerName} - Enrichment Completed for ${platformName}!`,
    attachments: null,
    userId: getUserId(),
  });

  const handleFileChange = (event) => {
    console.log("handleFileChanges", event.target.files[0].name);
    setSelectedFile(event.target.files);
  };

  const handleAttachments = async () => {
    if (!selectedFile) {
      notify("Please select a file", "red");
      return;
    }
    console.log("Uploading file:", selectedFile);
    const fd = new FormData();
    // for(let i =0; i<selectedFile.length; i++){
    //   fd.append(`file${i+1}`, selectedFile[i]);
    // }
    fd.append("file", selectedFile[0]);
    setMsg("Uploading...");
    try {
      uploadNotifyAttachment(fd);
      setMsg("reponse");
    } catch (error) {
      notify(error.response.data.message, "red");
      console.log("error", error);
    }
  };
  const handleUpload = () => {
    setHandleModal((prevValue) => !prevValue);
  };
  const handleClose = () => {
    setHandleModal(false);
    setSelectedFile(null)
  };

  function convertInput(input) {
    console.log("input convertInput", input);
    if (input.endsWith(".com,")) {
      return input.slice(0, -1); // Remove the last character (comma)
    }
    return input;
  }
  const handleChange = (e) => {
    const name = e.target.name;
    let value = e.target.value;

    if (e.key === "Backspace") {
      value = convertInput(value); // Remove the comma if present
    } else {
      value = convertInput(value);
      if (value.endsWith(".com")) {
        value = value.replace(/\.com$/, ".com,"); // Append comma after .com
      }
    }

    handleValueChange(value, { name: name });
    console.log(
      "email draft:",
      name,
      value,
      emailNotifyQuery,
      sendNotificationQuery
    );
  };

  const handleFileExtensionIcon = (extension) => {
    switch (extension) {
      case "pdf":
        return <FontAwesomeIcon icon={faFilePdf} size="md" color="#ff0000" />;
      case "xlsx":
        return <FontAwesomeIcon icon={faFileExcel} size="xl" color="#006400" />;
      default:
        return <IconFileTypePng />;
    }
  };
  function truncateText(text, maxLength) {
    if (text.length > maxLength) {
      return text.substring(0, maxLength) + ".."; // Truncate and add ellipsis
    }
    return text;
  }
  const handleDownload = async (filePath) => {
    console.log("log filePath:", filePath);
    try {
      const response = await axios.get(
        "http://localhost:4000/api/apienrichment/notify/download",
        {
          responseType: "blob",
          params: {
            fileName: filePath,
          },
        }
      );

      const contentType = response.headers["content-type"];
      const fileName = filePath.split("/")[filePath.split("/").length - 1];
      console.log(
        "handle response:",
        response.data,
        contentType,
        response.headers
      );
      saveAs(response.data, fileName);
      // Check the Content-Type and download the file accordingly
      //   if (
      //     contentType ===
      //     "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      //   ) {
      //     // Download Excel file
      //   saveAs(response.data,fileName);

      // } else if (contentType === "application/pdf") {
      //   // Download PDF file
      //   saveAs(response.data, fileName);
      // } else {
      //   console.error("Unsupported file type:", contentType);
      //   // Handle unsupported file types here
      // }
    } catch (error) {
      console.error("Error downloading POL-POD Excel file:", error);
      // Assuming error.response.data is a blob
      const reader = new FileReader();
      reader.onload = function () {
        const text = reader.result; // This will be the blob data as a string

        console.log("Blob data:", text, JSON.parse(text));
        const jsonError = JSON.parse(text);
        notify(jsonError.errors[0], "red");
      };
      reader.readAsText(error.response.data);
    }
  };

  const handleDelete = (index) => {
    console.log("find handleDelete index", index);
    handleReduceElement("attachmentedFileCollectionData", index);
  };

  const handleSentEmail = () => {
    if (!emailNotifyQuery?.To) {
      notify("A recipient address is required", "red");
      return;
    } else {
      sendNotifyEmailDraft(sendNotificationQuery);
    }
  };

  useEffect(() => {
    if (attachmentedFileCollectionData) {
      setSelectedFile(null);
      setHandleModal(false);
      const filePathString = attachmentedFileCollectionData
        .map((obj) => obj.filepath)
        .join(",");
      setSendNotificationQuery((prevState) => ({
        ...prevState,
        attachments: filePathString,
      }));
    }
    if (emailNotifyQuery) {
      setSendNotificationQuery((prevState) => ({
        ...prevState,
        emailTo: emailNotifyQuery?.To,
        emailCc: emailNotifyQuery?.CC,
        emailBcc: emailNotifyQuery?.BCC,
      }));
    }
    if (Object.keys(emailNotifyQuery).length === 0) {
      handleValueChange(platformEmail, { name: "To" });
      handleValueChange(representativeEmail, { name: "CC" });
    }

    if (!isSendNotifyLoading && showAlert) {
      if (setColor === "green") {
        onClose();
        getEnrichmentRequestById(id);
      }
    }
  }, [
    attachmentedFileCollectionData,
    isExtractionWithoutLoading,
    isExtractionLoading,
    emailNotifyQuery,
    showAlert,
  ]);
  return (
    <>
      {handleModal && (
        <Modal onClose={handleClose} show className="modal-small" centered>
          <Modal.Title className="text-center w-100">
            <div className="d-flex justify-content-between align-items-center">
              <div
                style={{ marginLeft: "auto", marginRight: "auto" }}
                className="mt-3"
              >
                <h2>UPLOAD FILE</h2>
              </div>
              <ModalClose handleClose={handleClose} />
            </div>
          </Modal.Title>
         
          <Modal.Body>
            <FileUploadWrapper>
              <div className="d-flex justify-content-center">
                <Form onSubmit={handleAttachments}>
                  <Row>
                    <div>
                      <label
                        htmlFor="file-upload"
                        className="custom-file-upload"
                      >
                        <span className="d-flex justify-content-evenly">
                          <IconFileSearch stroke={2} size={18} /> 
                          <span className="px-1">Select File</span>
                        </span>
                      </label>
                      <input
                        id="file-upload"
                        type="file"
                        multiple
                        onChange={handleFileChange}
                      />
                    </div>
                  </Row>
                  <Row className="mt-2">
                    {progress.started && (
                      <>
                        <progress max={100} value={progress.pc}></progress>
                        <span>{progress.pc}%</span>
                      </>
                    )}
                  </Row>
                  <span>{selectedFile && selectedFile[0]?.name}</span>
                  <Row className="mt-4">
                    <Button
                      // variant="primary"
                      className="btn btn-block"
                      onClick={handleAttachments}
                      size="xl"
                    >
                        {isAttachmentProgressLoading ? (
                            <Spinner size="sm" /> 
                        ):
                        (  
                          <IconUpload size={20} stroke={2} />
                        )}
                          <span className="px-1">
                            Upload
                          </span>
                    </Button>
                  </Row>
                </Form>
              </div>
            </FileUploadWrapper>
          </Modal.Body>

          {/* {msg && <span>{msg[0].fileName?msg[0].fileName:msg}</span>} */}
        </Modal>
      )}
      <Modal show onHide={onClose} className="modal-lg">
        {/* <ModalHeader title="NOTIFY DRAFT" onClose={onClose} /> */}
        <div className="d-flex justify-content-between mt-2">
          <span></span>
          <div className="text-center mt-2">
            <h1>NOTIFY DRAFT</h1>
          </div>
          <div className="mt-1" onClick={onClose}>
            <CloseBtn />
          </div>
        </div>
        <Modal.Body>
          <Container>
            {/* header start */}
            <Wrapper>
              <Row>
                {/* send button */}
                <Col xs={1}></Col>
                <Col xs={1} style={{ marginBottom: "0px" }}>
                  <div className="send-icon">
                    <Button
                      variant="primary"
                      disabled={
                        isExtractionWithoutLoading === true ||
                        isExtractionLoading === true || isSendNotifyLoading
                      }
                      onClick={() => handleSentEmail()}
                    >
                      <span>
                        {isSendNotifyLoading ? <Spinner size="lg" />:
                          <IconSend2 size={30} />
                        }
                        <h3>SEND</h3>
                      </span>
                    </Button>
                  </div>
                </Col>
                {/* field */}
                <Col xs={1}>
                  <div className="header">
                    <h5>TO</h5>
                    <h5>CC</h5>
                    <h5>BCC</h5>
                  </div>
                </Col>
                {/* input field*/}
                <Col xs={8}>
                  <CustomTextArea
                    name={"To"}
                    handleChange={handleChange}
                    data={emailNotifyQuery?.To}
                    defaultValue={platformEmail}
                  />
                  {/* <CustomTextArea name={"To"} handleChange={handleChange} data={["dharan@gmail.com","joy@gmail.com"]}/> */}
                  <CustomTextArea
                    name={"CC"}
                    handleChange={handleChange}
                    data={emailNotifyQuery?.CC}
                    defaultValue={representativeEmail}
                  />
                  {/* <CustomTextArea name={"CC"} handleChange={handleChange} data={["dharan@gmail.com","joy@gmail.com"]}/> */}
                  <CustomTextArea
                    name={"BCC"}
                    handleChange={handleChange}
                    data={emailNotifyQuery?.BCC}
                  />
                  {/* <CustomTextArea name={"BCC"} handleChange={handleChange} data={["dharan@gmail.com","joy@gmail.com"]}/> */}
                </Col>
              </Row>
              <Row>
                <Col xs={1}></Col>
                <Col xs={1}>
                  <div className="attach-icon">
                    <Button
                      variant="primary"
                      size="xl"
                      data-bs-toggle="tooltip"
                      onClick={handleUpload}
                      data-bs-placement="bottom"
                      title={"Add Attachments"}
                    >
                      <span>
                        <IconPaperclip
                          size={30}
                          className="paper-clip-rotate  mx-1"
                        />
                      </span>
                    </Button>
                  </div>
                </Col>
                <Col xs={9} className="subject-header">
                  <CustomTextArea
                    name={"Subject"}
                    handleChange={handleChange}
                    textarea={true}
                    data={`${customerName} - Enrichment Completed for ${platformName}!`}
                  />
                </Col>
              </Row>
              <Row className="d-flex mt-3">
                <Col xs={1}></Col>
                <Col xs={10}>
                  <Row>
                    {(isExtractionLoading || isExtractionWithoutLoading) &&
                    isPolPodEnable ? (
                      <div className="d-flex justify-content-center mt-1 ">
                        <span className="loader-dots">
                          FINDING POL POD PAIRS...
                        </span>
                      </div>
                    ) : attachmentedFileCollectionData.length < 1 &&
                      isPolPodEnable ? (
                      <div className="d-flex justify-content-center mt-1 ">
                        <b style={{ fontFamily: "monospace" }}>
                          NO POL-POD PAIRS FOUND
                        </b>
                      </div>
                    ) : (
                      ""
                    )}
                    {attachmentedFileCollectionData.map((file, index) => {
                      console.log(
                        "attachmentedFileCollectionData find index:",
                        index
                      );
                      return (
                        <>
                          <Col xs={4}>
                            {/* {`${handleFileExtensionIcon(file.fileExtension)} ${file.fileName}.${file.fileExtension}`} */}
                            <Card
                              className="px-3 pb-2 pt-2"
                              style={{
                                backgroundColor: "#CCCCCC",
                                border: "2px solid lightgrey",
                                cursor: "pointer",
                              }}
                              key={index}
                              data-bs-toggle="tooltip"
                              data-bs-placement="top"
                              title={`${file.fileName}`}
                            >
                              <div
                                className="row d-flex justify-content-between"
                                style={{ alignItems: "center" }}
                              >
                                <div className="col-auto">
                                  {handleFileExtensionIcon(file.fileExtension)}
                                  <div
                                    className="top-0 end-0 me-1"
                                    style={{
                                      cursor: "pointer",
                                      position: "absolute",
                                    }}
                                    onClick={() => handleDelete(index)}
                                  >
                                    <IconSquareRoundedXFilled
                                      size={15}
                                      fill="red"
                                    />
                                  </div>
                                </div>
                                <div className="col">
                                  <span key={file.filepath}>
                                    <i>
                                      {truncateText(file.fileName, 3)}.
                                      {file.fileExtension}
                                    </i>
                                  </span>
                                </div>
                                <div
                                  className="col-auto"
                                  style={{ marginRight: "10px" }}
                                  onClick={() => handleDownload(file.filepath)}
                                >
                                  <IconDownload
                                    color="#04246A"
                                    className="icon-eye"
                                    size={18}
                                  />
                                </div>
                              </div>
                            </Card>
                          </Col>
                        </>
                      );
                    })}
                  </Row>
                </Col>
              </Row>
              {/* attachment */}
              {/* header end*/}
            </Wrapper>

            <Row className="mt-5">
              <Col xs={1}></Col>
              <Col xs={4}>
                {isTemplateLoading ? (
                  <div style={{ marginLeft: "-30px" }}>
                    <SkeletonLoading count={1} height={700} width={638} />
                  </div>
                ) : (
                  <div style={{ marginLeft: "-30px" }}>
                    <div
                      dangerouslySetInnerHTML={{ __html: loadEmailTemplate }}
                    ></div>
                  </div>
                )}
              </Col>
              <Col xs={3}></Col>
            </Row>
            <Row className="mt-5"></Row>
          </Container>
        </Modal.Body>
      </Modal>
    </>
  );
};
const Wrapper = styled.div`
  .header h5 {
    margin-top: 1rem;
    margin-bottom: 1.8rem;
    margin-left: 1rem;
  }
  .send-icon {
    margin-top: 0.8rem;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .send-icon span {
    padding-bottom: 0.3rem;
    padding-top: 1.6rem;
  }
  .attach-icon {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .subject-header {
    margin-left: 2rem;
  }
  .paper-clip-rotate {
    // rotate a icon 45dege
    transform: rotate(45deg);
  }
  .col-1 {
    height: 0px !important;
  }
  .col-10 {
    margin-left: -14px;
  }
  button {
    border-radius: 10px;
  }
`;

// const FileUploadWrapper = styled.div`
//   input[type="file"] {
//     display: none;
//   }

//   .custom-file-upload {
//     background-color: #04246a;
//     color: white;
//     border: 1px solid #ccc;
//     display: inline-block;
//     padding: 6px 12px;
//     cursor: pointer;
//     justify-content: center;
//     border-radius: 5px;
//   }
// `;
const FileUploadWrapper = styled.div`
  input[type="file"] {
    display: none;
  }

  .icon-wrapper{
    position: absolute;
  }

  .custom-file-upload {
    background-color: #04246a;
    color: white;
    border: 1px solid #ccc;
    display: inline-block;
    padding: 6px 12px;
    cursor: pointer;
    justify-content: center;
    border-radius: 5px;
  }
`;

export default EmailDraft;
