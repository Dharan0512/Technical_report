import {  IconSquareRoundedArrowRightFilled } from '@tabler/icons-react';
import React from 'react'
import { Button, Offcanvas } from 'react-bootstrap'

const OffCanvasComponent = ({ heading, body, onClose, placement, size=null}) => {

  console.log(onClose)
  return (
    <div>
      <div style={{zIndex: 100, position: 'absolute', top: 0, left: "66.7%",opacity: 1,transition: "left 2s ease-in-out 3s", transitionDelay: "1s", marginTop: "3.4%"}}>
     <IconSquareRoundedArrowRightFilled size={35} fill='white' fillOpacity={1} onClick={onClose} className='offcanvas-comments'/>
      </div>
    <Offcanvas show onHide={onClose} placement={placement} backdrop="static" className={size} style={{zIndex: 100, marginTop: "3.7%"}} >
      <Offcanvas.Header closeButton>
        <Offcanvas.Title>
          <h1>{heading}</h1>
        </Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body className={placement === 'top'?'pt-0':""}>
        <p className="mb-0">{body}</p>
      </Offcanvas.Body>
      <hr className="hr"/>
      <div className="d-flex d-sm-flex">
        <Button className="btn btn-lg btn-danger ms-3 mb-2 mt-3" onClick={onClose}>
          Save
        </Button>
      </div>
    </Offcanvas>
    </div>
  );
};

export default OffCanvasComponent