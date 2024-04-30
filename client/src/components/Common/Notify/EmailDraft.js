import React, { useEffect,useState } from 'react'
import {Modal, Button, Form,Row,Col, Container} from "react-bootstrap"
import { ReactComponent as CloseBtn } from "../../../assets/images/icons/close-btn.svg";
import { useEnrichmentContext } from '../../../context/enrichmentContext/enrichmentContext';
// imports quill
import { useQuill } from 'react-quilljs';
import ReactQuill from 'react-quill';
import "quill/dist/quill.snow.css";
import SkeletonLoading from '../SkeletonLoading';
const EmailDraft = ({onClose,to,cc,bcc,subject}) => {
  const {getEnrichmentIdData,sendNotification,loadEmailTemplate,isTemplateLoading} = useEnrichmentContext()
  const {platformEmail,representativeEmail} = getEnrichmentIdData;
    // quill editor dependencies
const [editorContent, setEditorContent] = useState("");
  const theme = "snow";

  const modules = {
    toolbar: [["bold", "italic", "underline", "strike"]],
  };

  const formats = ["bold", "italic", "underline", "strike"];
  const { quill, quillRef } = useQuill({
    theme,
    modules,
    formats,
  });


const handleQuillChange = (delta, oldDelta,source)=>{
    // setEditorContent(delta);
}
  return (
    <>
    <Modal show onHide={onClose} fullscreen>
         <div className="d-flex justify-content-between mt-2">
          <span></span>
          <div className="text-center mt-2">
            <h2>Notify Draft</h2>
          </div>
          <div className="mt-1" onClick={() => onClose()}>
            <CloseBtn />
          </div>
        </div>
        <Modal.Body>
            <Container>
            <Row>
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
            </Row>
            <Row className='mt-5'>
                <Col xs={8}>
                    {isTemplateLoading ?
                        <SkeletonLoading count={1} height={400} width={638}/>
                    :(

                    <div style={{ pointerEvents: "none" }}>
                        <div dangerouslySetInnerHTML={{__html:loadEmailTemplate}}></div>
                    </div>
                    )}
                </Col>
                <Col xs={4}></Col>
            </Row>
        <Row className='mt-5'>
            <Col className='text-center'>
                <Button variant="danger" size="md" style={{ borderRadius: "4px",justifyContent:"center"}}>
                   NOTIFY 
                </Button>
            </Col>
            </Row>
            </Container>
        </Modal.Body>
    </Modal>
    </>
  )
}

export default EmailDraft