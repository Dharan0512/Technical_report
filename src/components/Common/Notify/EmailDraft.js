import React, { memo, useEffect, useState } from "react";
import {
  Modal,
  Button,
  Form,
  Row,
  Col,
  Card,
  Spinner,
} from "react-bootstrap";
import { ReactComponent as CloseBtn } from "../../../assets/images/icons/close-btn.svg";
import { useEnrichmentContext } from "../../../context/enrichmentContext/enrichmentContext";
// imports quill
import SkeletonLoading from "../SkeletonLoading";
import CustomTextArea from "../FormFields/CustomTextArea";
import styled from "styled-components";
import {
  IconDownload,
  IconFile,
  IconCloudUpload,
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
import MultiSelectCreatable from "../FormFields/MultiSelectCreatable";
import { getArrayToString } from "../utils";
import handleFileExtensionIcon from "../utils/handleFileExtensionIcon"
// import DomainModal from "./DomainModal";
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
    emailNotifyQueryOption,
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
    platformName,
    id,
  } = getEnrichmentIdData;
  const [handleModal, setHandleModal] = useState(false);
  const [handleDomainModal, setHandleDomainModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  // notification
  const [sendNotificationQuery, setSendNotificationQuery] = useState({
    mappedId: id,
    emailTo: getArrayToString(emailNotifyQuery?.To),
    emailCc: getArrayToString(emailNotifyQuery?.Cc),
    emailBcc: getArrayToString(emailNotifyQuery?.Bcc),
    subject: `${customerName} - Enrichment Completed for ${platformName}!`,
    attachments: null,
    userId: getUserId(),
  });

  // const emailRegex = /^(?:[a-zA-Z0-9._%+-]+@gmail\.com|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(?:com|mx))(?:,[a-zA-Z0-9._%+-]+@gmail\.com|,[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(?:com|mx))*$/
  

// const domains = [
//   'com', 'COM', 'com.mx', 'eu', 'pt', 'cn', 'com.ar', 'it', 'co', 'se', 'dk', 'co.uk', 'COM.AR', 'de', 'olc-group.com'
// ];

// Create a regex pattern to match the domains
// const domainPattern = domains.map(domain => domain).join("|");

// Create the final email regex
// const emailRegex1 = new RegExp(`^(?:[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.(?:${domainPattern}))(?:,[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.(?:${domainPattern}))*$`);
const emailRegex = new RegExp(`^(?!-)[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$`)
// const emailRegex =  new RegExp(`^(?![-A-Za-z0-9])(?=[A-Za-z0-9-]{1,})(?!.*[/?><|\\[\\]\\\\]).{2,}$`)

  // start
  const [imageSrc, setImageSrc] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setImageSrc(reader.result);
    };
    reader.readAsDataURL(file);
  };

  // const removeUpload = () => {
  //   // setImageSrc(null);
  //   setSelectedFile(null);
  // };
const removeUpload = (indexToRemove) => {
  if (!selectedFile) return; // nothing to remove

  // Convert FileList (or single File) into array
  const filesArray = Array.from(selectedFile);

  // Filter out the one we want to remove
  const updatedFiles = filesArray.filter((_, index) => index !== indexToRemove);

  if (updatedFiles.length === 0) {
    setSelectedFile(null);
  } else {
    // Convert array back to FileList
    const dataTransfer = new DataTransfer();
    updatedFiles.forEach((file) => dataTransfer.items.add(file));
    setSelectedFile(dataTransfer.files);
  }
};

  // end
  function getFileExtension(filePath) {
    // Use the split method to get the part after the last dot
    return filePath.split('.').pop();
}
  const handleFileChange = (event) => {
    setSelectedFile(event.target.files);
  };

  const handleAttachments = async () => {
    if (!selectedFile) {
      notify("Please select a file", "red");
      return;
    }
    // console.log("selectedFile",selectedFile);
    const fd = new FormData();
    // for(let i =0; i<selectedFile.length; i++){
    //   fd.append(`file${i+1}`, selectedFile[i]);
    // }
    Array.from(selectedFile).forEach((file, index) => {
      fd.append("files", file);
    });
    // fd.append("files", selectedFile[0]);
    try {
      setTimeout(()=>{
        uploadNotifyAttachment(fd);
      },0)
    } catch (error) {
      notify(error.response.data.message, "red");
    }
  };
  const handleUpload = () => {
    setHandleModal((prevValue) => !prevValue);
  };
  const handleClose = () => {
    setHandleModal(false);
    setSelectedFile(null);
  };

  const handleChange = (e,action) => {
    const name = action?.name;
    let value = e;
    if(action?.action === "select-option"){
      if(value?.length > 1){
        value?.forEach((obj)=>{
        handleValueChange(obj, { ...action, name: name });
      })
    }else{
      // console.log("handleChange:",e,action,sendNotificationQuery);
      const getValue = Array.isArray(e) && value.length > 0 ? value[0] : value
      if(Array.isArray(getValue) && value.length === 0){
        // handleValueChange(null, { ...action, name: name });
        return;
      }else{
        handleValueChange(getValue, { ...action, name: name });
      }
    }
    }else{
      handleValueChange(value,{...action,name:name})
    }
  };

  function truncateText(text, maxLength) {
    if (text.length > maxLength) {
      return text.substring(0, maxLength) + ".."; // Truncate and add ellipsis
    }
    return text;
  }
  const handleDownload = async (filePath) => {
    try {
      const response = await axios.get(
        // "http://localhost:4000/api/apienrichment/notify/download",
        `${process.env.REACT_APP_API_URL}/api/apienrichment/notify/download`,
        {
          responseType: "blob",
          params: {
            fileName: filePath,
          },
        }
      );

      const contentType = response.headers["content-type"];
      const fileName = filePath.split("/")[filePath.split("/").length - 1];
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

        const jsonError = JSON.parse(text);
        notify(jsonError.errors[0], "red");
      };
      reader.readAsText(error.response.data);
    }
  };

  const handleDelete = (index) => {
    handleReduceElement(attachmentedFileCollectionData, index);
  };

  const handleSentEmail = () => {
    if (!emailNotifyQuery?.To) {
      notify("A recipient address is required", "red");
      return;
    }else {
      // console.log("sendNotificationQuery",sendNotificationQuery)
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
        emailTo: getArrayToString(emailNotifyQuery?.To),
        emailCc: getArrayToString(emailNotifyQuery?.Cc),
        emailBcc: getArrayToString(emailNotifyQuery?.Bcc),
      }));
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


  useEffect(()=>{
    if (Object.keys(emailNotifyQuery).length === 0) {
      if(platformEmail){
        handleValueChange({label: platformEmail, value: platformEmail},{action:"select-option",name:"To"});
      }
      if(representativeEmail){
        handleValueChange({label: representativeEmail, value: representativeEmail},{action:"select-option",name:"Cc"});
      }
      // handleValueChange({label: `ho.api-ecommerce@cma-cgm.com`, value: `ho.api-ecommerce@cma-cgm.com` },{action:"select-option",name:"Cc"});
      handleChange({label: `ho.api-ecommerce@cma-cgm.com`, value: `ho.api-ecommerce@cma-cgm.com` },{action:"select-option",name:"Cc"})
    }
  },[])

  return (
    <>
      {handleModal && (
        <Modal onClose={handleClose} show className="modal-small" centered>
          <Modal.Title className="text-center w-100">
            <div className="d-flex justify-content-between align-items-center">
              <div
                style={{ marginLeft: "auto", marginRight: "auto" }}
                className="mt-3 title"
              >
                <h2>UPLOAD FILE</h2>
              <div className="title-close">
              <ModalClose handleClose={handleClose} />
              </div>
              </div>
            </div>
          </Modal.Title>

          <Modal.Body className="p-0">
            <FileUploadWrapper>
              <div className="d-flex justify-content-center flex-wrap mx-2" style={{cursor:"pointer"}}>
                <Form onSubmit={handleAttachments} >
                    {selectedFile === null && (
                  <Row style={{width:"100"}}>
                      <label
                        htmlFor="file-upload"
                        className="custom-file-upload"
                      >
                        <div className="image-upload-wrap">
                          <input
                            id="file-upload"
                            // className="file-upload-input"
                            type="file"
                            multiple
                            onChange={handleFileChange}
                            // accept="image/*"
                          />
                          <div className="drag-text">
                            <div className="">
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
                    {/* {selectedFile && (
                      <>
                        <Row className="mt-4" style={{width:"110%"}}>
                          <div className="d-flex justify-content-center">
                            {/* <div className="file-upload-content"> 
                              <Card
                                className="px-6 pb-2 pt-2"
                                style={{
                                  backgroundColor: "#CCCCCC",
                                  border: "2px solid lightgrey",
                                  cursor: "pointer",
                                  paddingLeft: "1rem !important"
                                }}
                                data-bs-toggle="tooltip"
                                data-bs-placement="top"
                                title={selectedFile[0].name}
                              >
                                <div
                                  className="row d-flex justify-content-between"
                                  style={{ alignItems: "center" }}
                                >
                                  <div className="col-auto">
                                    {handleFileExtensionIcon(getFileExtension(selectedFile[0].name || "file"))}
                                    <div
                                    className="top-0 end-0 me-1"
                                    style={{
                                      cursor: "pointer",
                                      position: "absolute",
                                    }}
                                    onClick={() => removeUpload()}
                                  >
                                    <IconSquareRoundedXFilled
                                      size={20}
                                      fill="red"
                                    />
                                  </div>
                                  </div>
                                  <div className="col">
                                    <span style={{display:"inline-block"}}>
                                      <i>
                                        {truncateText(selectedFile[0].name, 5)}
                                      </i>
                                    </span>
                                  </div>
                                </div>
                              </Card>
                          </div>
                        </Row>
                        {/* <Row>
                          <div className="d-flex justify-content-center">
                            <div className="image-title-wrap">
                              <Button
                                type="button"
                                onClick={removeUpload}
                                className="remove-image"
                              >
                                Remove{" "}
                                <span className="image-title">
                                  Uploaded Image
                                </span>
                              </Button>
                            </div>
                          </div>
                        </Row> 
                      </>
                    )} */}
                    {selectedFile && (
  <>
    <Row className="mt-4" style={{ width: "110%" }}>
      <div className="d-flex justify-content-center flex-wrap gap-3">
        {Array.from(selectedFile).map((file, index) => (
          <Card
            key={index}
            className="px-6 pb-2 pt-2"
            style={{
              backgroundColor: "#CCCCCC",
              border: "2px solid lightgrey",
              cursor: "pointer",
              paddingLeft: "1rem !important",
              position: "relative"
            }}
            data-bs-toggle="tooltip"
            data-bs-placement="top"
            title={file.name}
          >
            <div
              className="row d-flex justify-content-between"
              style={{ alignItems: "center" }}
            >
              <div className="col-auto">
                {handleFileExtensionIcon(getFileExtension(file.name || "file"))}
                <div
                  className="top-0 end-0 me-1"
                  style={{
                    cursor: "pointer",
                    position: "absolute"
                  }}
                  onClick={() => removeUpload(index)}
                >
                  <IconSquareRoundedXFilled size={20} fill="red" />
                </div>
              </div>
              <div className="col">
                <span style={{ display: "inline-block" }}>
                  <i>{truncateText(file.name, 5)}</i>
                </span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Row>
  </>
)}
                  <Row className="mt-2">
                    {progress.started && (
                      <>
                        <progress max={100} value={progress.pc}></progress>
                        <span>{progress.pc}%</span>
                      </>
                    )}
                  </Row>
                  <Row className="mt-3">
                    <div className="d-flex justify-content-center">
                      <Button
                        // variant="primary"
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
          </Modal.Body>
        </Modal>
      )}
      {/* {handleDomainModal && (
            <DomainModal isCloseModal={()=>setHandleDomainModal(false)}/>
      )} */}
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
                        isExtractionLoading === true ||
                        isSendNotifyLoading
                      }
                      onClick={() => handleSentEmail()}
                    >
                      <span>
                        {isSendNotifyLoading ? (
                          <Spinner size="lg" />
                        ) : (
                          <IconSend2 size={30} />
                        )}
                        <h2>SEND</h2>
                      </span>
                    </Button>
                  </div>
                </Col>
                {/* field */}
                {/* <Col xs={1}>
                  <div className="header">
                    <h5>TO</h5>
                    <h5>CC</h5>
                    <h5>BCC</h5>
                  </div>
                </Col> */}
                {/* input field*/}
                <Col xs={9} style={{marginLeft:"3%"}}>
                  <Row>
                    <Col xs={1}>
                  <div className="mt-3">
                    <h6>To</h6>
                  </div>
                    </Col>
                    <Col xs={10}>
                    <MultiSelectCreatable 
                      defaultValue={emailNotifyQueryOption?.To.length>0 ?emailNotifyQueryOption?.To:null}
                      validated={emailRegex.test(getArrayToString(emailNotifyQuery?.To)) && emailNotifyQuery?.To?.length > 0}
                      handleChange={handleChange}
                      name={"To"}
                    />
                    </Col> 
                  </Row>
                  <Row>
                  <Col xs={1}>
                  <div className="mt-2">
                    <h6>Cc</h6>
                  </div>
                    </Col>
                    <Col xs={10}>
                    <MultiSelectCreatable 
                      // defaultValue={emailNotifyQuery?.Cc ? {value:emailNotifyQuery?.Cc,label:emailNotifyQuery?.Cc} : null}
                      defaultValue={emailNotifyQueryOption?.Cc.length>0 ? emailNotifyQueryOption?.Cc :null}
                      validated={emailRegex.test(getArrayToString(emailNotifyQuery?.Cc)) && emailNotifyQuery?.Cc?.length > 0}
                      handleChange={handleChange}
                      name={"Cc"}
                    />
                    </Col>
                  </Row>
                  {/* <CustomTextArea name={"CC"} handleChange={handleChange} data={["dharan@gmail.com","joy@gmail.com"]}/> */}
                  <Row>
                  <Col xs={1}>
                  <div className="mt-2">
                    <h6>Bcc</h6>
                  </div>
                    </Col>
                    <Col xs={10}>
                    <MultiSelectCreatable 
                      // defaultValue={emailNotifyQuery?.Bcc ? {value:emailNotifyQuery?.Bcc,label:emailNotifyQuery?.Bcc} : null}
                      defaultValue={emailNotifyQueryOption?.Bcc.length>0 ? emailNotifyQueryOption?.Bcc:null}
                      validated={Boolean(emailNotifyQuery?.Bcc) && emailRegex.test(getArrayToString(emailNotifyQuery?.Bcc)) && emailNotifyQuery?.Bcc?.length > 0 || null}
                      handleChange={handleChange}
                      name={"Bcc"}
                    />
                    </Col>
                  </Row>
                  {/* <CustomTextArea name={"BCC"} handleChange={handleChange} data={["dharan@gmail.com","joy@gmail.com"]}/> */}
                </Col>
               
              </Row>
              <Row>
                <Col xs={1}></Col>
                <Col xs={1} className="mt-4">
                  <div className="attach-icon">
                    <Button
                      variant="primary"
                      size="xl"
                      disabled={
                        isExtractionWithoutLoading === true ||
                        isExtractionLoading === true ||
                        isSendNotifyLoading
                      }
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
                    readOnly={true}
                    actAs={"textarea"}
                    data={`${customerName} - Enrichment Completed for ${platformName} !`}
                    validated={null}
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
                    {attachmentedFileCollectionData?.map((file, index) => {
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
                                style={{ alignItems: "start" }}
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
    margin-top: 0.5rem;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .send-icon span {
    padding-bottom: 0.3rem;
    padding-top: 1.3rem;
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


const FileUploadWrapper = styled.div`
 *{
cursor:pointer;
}
.hightlighter > b > u:hover{
  font-weight: 700;
}

  input[type="file"] {
    display: none;
  }

  .icon-wrapper {
    display: inline-block;
    background-color: #fefefe;
  }
  .icon-wrapper-circle {
    width: 20px; /* Adjust size as needed */
    height: 20px; /* Adjust size as needed */
    background-color: #04246a; /* Background color of the circle */
    border-radius: 50%; /* Make the element round */
    display: flex;
    justify-content: center;
    align-items: center;
    position: absolute;
    left: 229px;
    bottom: 62px;
  }
  .icon-wrapper-2 {
    color: white;
  }

  .image-upload-wrap {
    margin-top: 20px;
    border: 1px dashed #5e5e5e;
    position: relative;
  }

  .image-dropping,
  .image-upload-wrap:hover {
    border: 1px dashed #5e5e5e;
  }

  .image-title-wrap {
    padding: 0 15px 15px 15px;
    color: #222;
  }

  .drag-text {
    text-align: center;
    width: 450px;
    padding: 25px 50px;
  }

  .drag-text h3 {
    font-weight: 100;
    text-transform: uppercase;
    color: #5e5e5e;
    padding: 60px 0;
  }

  .file-upload-image {
    max-height: 200px;
    max-width: 200px;
    margin: auto;
    padding: 20px;
  }

  .card{
    padding-right:10px
  }
  .remove-image {
    width: 200px;
    margin: 0;
    color: #fff;
    background: #cd4535;
    border: none;
    padding: 10px;
    border-radius: 4px;
    border-bottom: 4px solid #b02818;
    transition: all 0.2s ease;
    outline: none;
    text-transform: uppercase;
    font-weight: 700;
  }

  .remove-image:hover {
    background: #c13b2a;
    color: #ffffff;
    transition: all 0.2s ease;
    cursor: pointer;
  }

  .remove-image:active {
    border: 0;
    transition: all 0.2s ease;
  }
`;

export default EmailDraft;
