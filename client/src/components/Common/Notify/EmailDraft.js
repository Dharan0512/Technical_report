import React, { useEffect, useState } from "react";
import { Modal, Button, Form, Row, Col, Container } from "react-bootstrap";
import { ReactComponent as CloseBtn } from "../../../assets/images/icons/close-btn.svg";
import { useEnrichmentContext } from "../../../context/enrichmentContext/enrichmentContext";
// imports quill
import { useQuill } from "react-quilljs";
import ReactQuill from "react-quill";
import "quill/dist/quill.snow.css";
import SkeletonLoading from "../SkeletonLoading";
import CustomTextArea from "../FormFields/CustomTextArea";
import styled from "styled-components";
import { IconFileUpload, IconSend2, IconUpload } from "@tabler/icons-react";
import { ModalClose } from "../../Enrichment/utils/modalClose";
import axios from "axios";

const EmailDraft = ({ onClose, to, cc, bcc, subject }) => {
  const {
    handleValueChange,
    getEnrichmentIdData,
    sendNotification,
    loadEmailTemplate,
    isTemplateLoading,
  } = useEnrichmentContext();
  const { platformEmail, representativeEmail } = getEnrichmentIdData;
  const [handleModal, setHandleModal] = useState(false);
  // quill editor dependencies
  const [editorContent, setEditorContent] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [progress,setProgress] = useState({started:false,pc:0});
  const [msg, setMsg] = useState(null);

  const handleFileChange = (event) => {
    setSelectedFile(Array.from(event.target.files));
  };

  const handleUploads = () => {
     if (!selectedFile) {
       return
       // You can upload the file using fetch or another method here
      } 
    console.log("Uploading file:", selectedFile);
    const fd = new FormData();
    fd.append("file", selectedFile[0]);
    setMsg("Uploading...")
    setProgress(prevState =>{
      return {...prevState,started:true}
    })
    axios.post(`/api/enrichment/upload`, fd,{
      onUploadProgress: (progressEvent) => {
        setProgress(prevState =>{
          return{
            ...prevState, pc: progressEvent.progress * 100
          }
        })
      },
      headers: {
        "Content-Type": "multipart/form-data",
      }
    })
    setTimeout(()=>{
    setProgress(prevState =>{
      return {...prevState,started:false}
    })
    },3000)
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
            <div className="d-flex justify-content-center">
              <Form onSubmit={handleUploads}>
                <Row>
                <input type="file" multiple onChange={handleFileChange}  />
                </Row>
                <Row>
                  {progress.started && <progress max={100} value={progress.pc}></progress>}
                  {msg && <span>{msg}</span>}
                </Row>
                <Row className="mt-4">
                <Button variant="primary" onClick={handleUploads} size="xl">
                  <IconUpload size={18} stroke={2} />
                  Upload
                </Button>
                </Row>
              </Form>
            </div>
          </Modal.Body>
        </Modal>
      )}
      <Modal show onHide={onClose} fullscreen>
        <div className="d-flex justify-content-between mt-2">
          <span></span>
          <div className="text-center mt-2">
            <h1>Notify Draft</h1>
          </div>
          <div className="mt-1" onClick={() => onClose()}>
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
                <Col xs={1}>
                  <div className="send-icon">
                    <span>
                      <IconSend2 size={50} stroke={1.5} />
                      <h2>SEND</h2>
                    </span>
                  </div>
                </Col>
                {/* field */}
                <Col xs={1}>
                  <div className="header">
                    <h4>TO</h4>
                    <h4>CC</h4>
                    <h4>BCC</h4>
                    <h4>SUBJECT</h4>
                  </div>
                </Col>
                {/* input field*/}
                <Col xs={7}>
                  <CustomTextArea name={"To"} handleChange={handleChange} />
                  <CustomTextArea name={"CC"} handleChange={handleChange} />
                  <CustomTextArea name={"BCC"} handleChange={handleChange} />
                  <CustomTextArea
                    name={"Subject"}
                    handleChange={handleChange}
                  />
                </Col>
              </Row>
              {/* header end*/}
            </Wrapper>
            <hr></hr>
            {/* attachment */}
            <Row>
              <Col xs={1}></Col>
              <Col xs={7} className="d-flex align-items-center">
                <span className="d-flex flex-column align-items-center">
                  <div>
                    <IconFileUpload
                      size={30}
                      style={{ cursor: "pointer", color: "red" }}
                      onClick={handleUpload}
                    />
                  </div>
                  <i>attachments</i>
                </span>
              </Col>
              <Col xs={1}></Col>
            </Row>

            <hr></hr>
            {/* <Row>
                <Col xs={1} className='mt-2'>
                   <h4>TO</h4> 
                </Col>
                <Col xs={10}>
                    <input
                        type='text'
                        style={{width: "100%"}}
                        className='form-control form-inputbox'
                        value={platformEmail}
                        onDragOver={(e) => e.preventDefault()}
                    >
                    </input>
                </Col>
            </Row>
            <Row>
                <Col xs={1} className='mt-2'>
                   <h4>CC</h4> 
                </Col>
                <Col xs={10}>
                    <input
                        type='text'
                        style={{width: "100%"}}
                        className='form-control form-inputbox'
                        value={representativeEmail}
                        onDragOver={(e) => e.preventDefault()}
                    >
                    </input>
                </Col>
            </Row>
            <Row>
                <Col xs={1} className='mt-2'>
                   <h4>BCC</h4> 
                </Col>
                <Col xs={10}>
                    <input
                        type='text'
                        style={{width: "100%"}}
                        className='form-control form-inputbox'
                        onDragOver={(e) => e.preventDefault()}
                        readOnly
                    >
                    </input>
                </Col>
            </Row>
            <Row>
                <Col xs={1} className='mt-2'>
                   <h4>SUBJECT</h4> 
                </Col>
                <Col xs={10}>
                    <input
                        type='text'
                        style={{width: "100%"}}
                        className='form-control form-inputbox'
                        // value={`Enrichment Request is Completed for ${customerName} (${customerBpCode})`}
                        value={`${subject.customerName} (${subject.customerBpCode}) Enrichment Completed for Platform name!`}
                        readOnly
                    >
                    </input>
                </Col>
            </Row> */}
            <Row className="mt-5">
              <Col xs={3}></Col>
              <Col xs={6}>
                {isTemplateLoading ? (
                  <SkeletonLoading count={1} height={700} width={638} />
                ) : (
                  <div>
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
  .header h4 {
    margin-bottom: 1.8rem;
    margin-left: 1rem;
  }
  .send-icon {
    margin-top: 0.3rem;
    border: 1px solid grey;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    padding: 1rem; /* Add padding to give some space inside the border */
  }
  .send-icon span {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
`;

export default EmailDraft;
