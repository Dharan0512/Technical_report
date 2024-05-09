import React, { useEffect, useState } from "react";
import {
  Modal,
  Button,
  Form,
  Row,
  Col,
  Container,
  Card,
} from "react-bootstrap";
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
  IconSend2,
  IconSquareRoundedXFilled,
  IconUpload,
} from "@tabler/icons-react";
import { saveAs } from "file-saver";
import { ModalClose } from "../../Enrichment/utils/modalClose";
import axios from "axios";
import { toast } from "react-toastify";
import ModalHeader from "../Modal/ModalHeader";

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
    handleReduceElement,
  } = useEnrichmentContext();
  const { platformEmail, representativeEmail } = getEnrichmentIdData;
  const [handleModal, setHandleModal] = useState(false);
  // quill editor dependencies
  const [editorContent, setEditorContent] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  // const [progress,setProgress] = useState({started:false,pc:0});
  const [msg, setMsg] = useState(null);

  const handleFileChange = (event) => {
    console.log("handleFileChanges",event.target.files[0].name)
    setSelectedFile(event.target.files);
  };

  const handleUploads = async () => {
    if (!selectedFile) {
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
      // setProgress(prevState =>{
      //   return {...prevState,started:true}
      // })
      // axiosInstance.post(`/api/apienrichment/notify/upload`, fd,{
      //  const response =  await axiosInstance.post("/api/apienrichment/notify/upload", fd, {
      //     onUploadProgress: (progressEvent) => {
      //       // setProgress(prevState =>{
      //       //   return{
      //       //     ...prevState, pc: progressEvent.progress * 100
      //       //   }
      //       // })
      //     },
      //     headers: {
      //       "Content-Type": "multipart/form-data",
      //     }
      //   })
      uploadNotifyAttachment(fd);
      setMsg("reponse");
    } catch (error) {
      console.log("error", error);
    } finally {
      // setTimeout(()=>{
      //   setProgress(prevState =>{
      //     return {...prevState,started:false}
      //   })
      // },3000)
    }
  };
  const handleUpload = () => {
    setHandleModal((prevValue) => !prevValue);
  };
  const handleClose = () => {
    setHandleModal(false);
  };
  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    console.log("email draft:", name, value);
    handleValueChange(value, { name: value });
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
      return text.substring(0, maxLength) + "..."// Truncate and add ellipsis
    }
    return text;
  }
  const handleDownload = async (filePath) => {
    console.log("log filePath:",filePath)
    try {
      const response = await axios.get(
        "http://localhost:4000/api/apienrichment/notify/download",
        {
          responseType: "blob",
          params: {
            fileName:filePath
          },
        }
      );
      
        const contentType = response.headers["content-type"];
        const fileName = filePath.split("/")[filePath.split("/").length -1]
        console.log("handle response:",response.data,contentType,response.headers)
        saveAs(response.data,fileName);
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
              <Form onSubmit={handleUploads}>
                <div>
                  {/* <input type="file" id="file-upload" className="custom-file-input" multiple onChange={handleFileChange} /> */}
                  <label for="file-upload" className="custom-file-upload">
                    <span className="d-flex jusity-content-evenly">
                      <IconFileSearch stroke={2} size={18}/> Select File
                    </span>
                  </label>
                  <input id="file-upload" type="file" multiple onChange={handleFileChange}/>
                </div>
                <Row className="mt-2">
                  {progress.started && (
                    <>
                      <progress max={100} value={progress.pc}></progress>
                      <span>{progress.pc}%</span>
                    </>
                  )}
                  {/* {msg && <span>{msg[0].fileName?msg[0].fileName:msg}</span>} */}
                </Row>
                  <span>{selectedFile && (selectedFile[0]?.name)}</span>
                <Row className="mt-4">
                  <Button variant="primary" onClick={handleUploads} size="xl">
                    <span className="d-flex jusity-content-evenly">
                    <IconUpload size={18} stroke={2} />
                      Upload
                    </span>
                  </Button>
                </Row>
              </Form>
            </div>
            </FileUploadWrapper>
          </Modal.Body>
        </Modal>
      )}
      <Modal show onHide={onClose} className="modal-lg">
        <ModalHeader title="Notification Draft" onClose={onClose} />
        <Modal.Body>
          <Container>
            {/* header start */}
            <Wrapper>
              <Row>
                {/* send button */}
                <Col xs={1}></Col>
                <Col xs={1}>
                  <div className="send-icon">
                    <Button variant="primary">
                      <span>
                        <IconSend2 size={30} stroke={1.5} />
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
                  <CustomTextArea name={"To"} handleChange={handleChange} />
                  <CustomTextArea name={"CC"} handleChange={handleChange} />
                  <CustomTextArea name={"BCC"} handleChange={handleChange} />
                </Col>
              </Row>
              <Row>
                <Col xs={1}></Col>
                <Col xs={1} className="mt-2">
                  <div>
                      <h4>SUBJECT</h4>
                  </div>
                </Col>
                <Col xs={9} className="subject-header">
                  <CustomTextArea name={"Subject"} handleChange={handleChange} textarea={true}/> 
                </Col>
              </Row>
              <Row className="d-flex mt-3">
                <Col xs={1}></Col>
                <Col xs={10}>
                  <Row>
                    {attachmentedFileCollectionData.map((file, index) => {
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
                                      {truncateText(file.fileName, 6)}.
                                      {file.fileExtension}
                                    </i>
                                  </span>
                                </div>
                                <div
                                  className="col-auto"
                                  style={{ marginRight: "10px" }}
                                  onClick={() => handleDownload(file.filepath)}
                                >
                                  <IconDownload color="#04246A" size={18} />
                                </div>
                              </div>
                            </Card>
                          </Col>
                        </>
                      );
                    })}
                  </Row>
                </Col>
                <Col xs={1}>
                  <span className="d-flex flex-column align-items-center">
                    <div>
                      <IconUpload
                        size={30}
                        style={{ cursor: "pointer", color: "red" }}
                        onClick={handleUpload}
                      />
                    </div>
                    <i>Add</i>
                    <i>Attachments</i>
                  </span>
                </Col>
              </Row>
              {/* attachment */}
              {/* header end*/}
            </Wrapper>

            <hr></hr>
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
    padding-top: 1.7rem;
  }
  .subject-header{
    margin-left: 2rem;
  }
`;

const FileUploadWrapper = styled.div`

  
  input[type="file"] {
    display: none;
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
