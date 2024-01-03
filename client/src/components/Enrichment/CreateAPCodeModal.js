import React, { useEffect, useState } from "react";
import { Modal, Table, Button,Form } from "react-bootstrap";
import { IconCircleXFilled } from "@tabler/icons-react";
const CreateAPCodeModal = ({ onClose, data }) => {
  return (
    <div>
      <Modal
        show
        onHide={onClose}
        style={{ marginTop: "80px", height: "100%", width: "100%" }}
        size="lg"
      >
        <Modal.Header>
          <div className="d-flex flex-end">
              <IconCircleXFilled
                onClick={() => onClose()}
                size={30}
                id="close-btn"
              />
          </div>
        </Modal.Header>
        <Modal.Body>
            <div className="d-flex ">
                <div style={{width: "70%"}}>
                    <h3 className="d-flex">
                        <span className="mt-2">
                            Existing AP Code
                        </span>
                        &nbsp;
                        &nbsp;
                       {/* <Form.Control 
                        as="input" 
                        className="form-inputbox"
                        style={{width: "40%"}}
                        placeholder="search"
                       /> */}
                    </h3>
                    <div className="mt-4 d-flex align-items-center" >
                       <label>Customer Name</label> 
                       &nbsp;
                       &nbsp;
                       <Form.Control 
                        as="input" 
                        className="form-inputbox"
                        style={{width: "50%"}}
                       />
                    </div>
                    {/* <div className="mt-4 d-flex align-items-center">
                       <label>Customer Country</label> 
                       &nbsp;
                       &nbsp;
                       <Form.Control 
                        as="input" 
                        className="form-inputbox"
                        style={{width: "50%"}}
                       />
                    </div> */}
                    <div>
                        {/* table */}
                        <Table>
                            

                        </Table>
                    </div>
                </div>
                <div>
                    <h3>Create AP Code</h3>
                </div>
            </div>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default CreateAPCodeModal;
