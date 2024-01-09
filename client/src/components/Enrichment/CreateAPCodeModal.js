import React, { useEffect, useState } from "react";
import {
  Modal,
  Table,
  Button,
  Form,
  Tab,
  NavItem,
  Nav,
  Row,
  Col
} from "react-bootstrap";
import { IconCircleXFilled, IconClock } from "@tabler/icons-react";
import { useEnrichmentContext } from "../../context/enrichmentContext/enrichmentContext";
import {toast} from "react-toastify"
// import GroupingSnippet from "./Grouping-Snippet.js";
const notify = (str)=>{toast(str)}
const CreateAPCodeModal = ({ onClose, data }) => {
  const [activeTab, setActiveTab] = useState("1");
  const {showAlert,alertMsg} = useEnrichmentContext()
  const handleTabSelect = (str)=>{
    setActiveTab(str.target.id)
  }
  useEffect(()=>{
    console.log("showAlert",showAlert,alertMsg)
    if(showAlert){
      console.log("showAlert true",showAlert,alertMsg)
      notify(alertMsg[0])
    }

    if(alertMsg[0] === "AP code created successfully"){
      onClose()
    }
  },[showAlert])
  return (
    <div>
      <Modal
        show
        onHide={onClose}
        style={{ marginTop: "80px", height: "100%", width: "100%" }}
        size="md"
      >
         <div class="d-flex mt-4 justify-content-between modal-head">
          <div></div>
         {/* <div class="justify-content-center mt-4"><h2>Applicative partner </h2></div> */}
         <div class="mt-4" onClick={()=>onClose()}><svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="tabler-icon tabler-icon-circle-x-filled" id="close-btn"><path d="M17 3.34a10 10 0 1 1 -14.995 8.984l-.005 -.324l.005 -.324a10 10 0 0 1 14.995 -8.336zm-6.489 5.8a1 1 0 0 0 -1.218 1.567l1.292 1.293l-1.292 1.293l-.083 .094a1 1 0 0 0 1.497 1.32l1.293 -1.292l1.293 1.292l.094 .083a1 1 0 0 0 1.32 -1.497l-1.292 -1.293l1.292 -1.293l.083 -.094a1 1 0 0 0 -1.497 -1.32l-1.293 1.292l-1.293 -1.292l-.094 -.083z" fill="currentColor" stroke-width="0"></path></svg></div></div>
        <Modal.Body>
          <div className="tab-container">
            <Row className=" d-flex tabs-header d-flex justify-content-center">
                <Col className="tab-item1" id="1" name="1" onClick={(e)=>handleTabSelect(e)}>
                 <Button variant={activeTab === "1"? "danger" : "secondary"} id="1" size="lg" className="btn-block">
                  CREATE NEW 
                  </Button>
                </Col>
                <Col className="tab-item2" id="2" name="2" onClick={(e)=>handleTabSelect(e)}>
                  <Button
                  variant={activeTab === "2"? "danger" : "secondary"}
                  id="2"
                  size="lg"
                  className="btn-block"
                  >
                   ADD EXISTING 
                  </Button>
                </Col>
             </Row>

            {/*  */}
            <div className="d-flex">

            </div>
            {/*  */}

            <div className="tab-content d-flex justify-content-center mt-4">

              {/* createNew  */}
              <div className={`tab-pane ${activeTab === "1"? "active" : ""}`} key={"1"}>
                <CreateNew/>
              </div>

              {/* existing */}
              <div className={`tab-pane ${activeTab === "2"? "active" : ""}`} key={"2"}>
                <ExistingAPCodeCreation/>
              </div>
              {/* <ExistingAPCodeCreation/> */}
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </div>
  );
};

const CreateNew = ()=>{
  const {getEnrichmentIdData,createNewAPCode} = useEnrichmentContext();
  const {customerName,id,platformName} = getEnrichmentIdData;
  console.log("getEnrichment1",getEnrichmentIdData)
  const [customerValue, setCustomerValue] = useState(customerName)
  const [partnerValue, setPartnerValue] = useState(platformName?.length < 29 ? platformName+` APIAPP` : platformName?.slice(0,28)+` APIAPP`)
  const [receiverId, setReceiverId] = useState(platformName.slice(0,10))
  const [formData, setFormData] = useState({
    apDetails: {
      label: "B2B use only",
      receiverId: receiverId,
      name: partnerValue,

    },
    requestId: id,
    userId: 1001,
    environment: "PRD"
  })
  console.log("customerValue",customerValue)


  const handleSubmit = (e)=>{
    e.preventDefault()
    console.log("customerValue",customerValue)
    console.log("partnerValue",partnerValue)
    console.log("receiverId",receiverId)
    setFormData({...formData,apDetails:{name: partnerValue,receiverId:receiverId}})
    createNewAPCode(formData)
  }


  return(
    <>
      <Row>
        <div>
          <label>
            Customer Name
            <span style={{ color: 'red' }}>&nbsp;*</span>
            </label>
          <Form.Control as={"input"} id="customerName" name="customerName" value={customerValue} onChange={(e)=>{setCustomerValue(e.target.value)}}>

          </Form.Control>
        </div>
        <div className="mt-3">
          <label>Applicative Partner Name
            <span style={{ color: 'red' }}>&nbsp;*</span>
          </label>
          <Form.Control as={"input"} id="applicativePartnerName" name="applicativePartnerName" Value={partnerValue} onChange={(e)=>{setPartnerValue(e.target.value)}}>
              
          </Form.Control>
          <label style={{color:"grey"}}>
            <i>APIAPP will be appened to the customer name (max: 35 character)</i>
          </label>

        </div>
        <div className="mt-3">
          <label>Receiver Id
            <span style={{ color: 'red' }}>&nbsp;*</span>
          </label>
          <Form.Control as={"input"} id="receiverId" name="receiverId" value={receiverId} onChange={(e)=>{setReceiverId(e.target.value)}}>

          </Form.Control>
          <label style={{color:"grey"}}>
            <i>Customer identifier (max: 10 character)</i>
          </label>
        </div>
        <div className="mt-4 d-flex justify-content-center" >
          <button className="btn btn-danger" onClick={(e)=>handleSubmit(e)}> Create New </button>
        </div>
      </Row>
    </>
  )
}

const ExistingAPCodeCreation = ()=>{
  const [ApCode, setApCode] = useState("");
  const {createExistingAPCode,getEnrichmentIdData} = useEnrichmentContext()
  const {id} = getEnrichmentIdData
  // retreive userID
  const userId = 10001;
 
  const handleSubmit = (e)=>{
    e.preventDefault()
    createExistingAPCode({ApCode,id,userId})
    // onclose() 
  }

  return(
    <>
      <Row>
        <div className="mt-3">
          <label>
            Applicative Partner Code
            <span style={{ color: 'red' }}>&nbsp;*</span>
          </label>
          <Form>
            <Form.Control as={"input"} id="existingApcode" name="apcode" value={ApCode} onChange={(e)=>setApCode(e.target.value.toLocaleUpperCase())}>
            </Form.Control>
          </Form>
        </div>
        
         <div className="mt-3 d-flex justify-content-center" >
            <button className="btn btn-danger" onClick={(e)=>handleSubmit(e)}> Add Existing </button>
          </div>
      </Row>
    </>
  ) 
}

export default CreateAPCodeModal;
