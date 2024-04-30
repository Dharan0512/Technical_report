import React, { useEffect } from 'react'
import {Modal, Button, Form,Row,Col, Container} from "react-bootstrap"
import { ReactComponent as CloseBtn } from "../../../assets/images/icons/close-btn.svg";
// imports quill
import { useQuill } from 'react-quilljs';

import "quill/dist/quill.snow.css";
const EmailDraft = ({onClose}) => {

    // quill editor dependencies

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

  useEffect(()=>{},[quill])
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
                    >
                    </input>
                </Col>
            </Row>
            <Row className='mt-5'>
                {/* quill email editor */}
                <div style={{ height: "100px" }} ref={quillRef}>
                     
                </div> 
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