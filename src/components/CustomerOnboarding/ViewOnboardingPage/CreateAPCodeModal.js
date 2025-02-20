import React, { useEffect, useState } from "react";
import {
  Modal,
  Button,
  Form,
  Row,
  Col,
  Spinner
} from "react-bootstrap";
import { toast } from "react-toastify";
import { useParams } from "react-router-dom";
import { getUserId } from "../../Common/utils/localStorage";
import CustomModal from "../../Common/Modal/CustomModal";
import CustomModalBody from "../../Common/Modal/CustomModalBody";
import CustomModalTitle from "../../Common/Modal/CustomModalTitle";
import { useBoardingContext } from "../../../context/customerOnboardingContext/onBoardingContext";

const AUTOCLOSE = 3000;
const errorNotify = (str)=>{toast.error(str,{theme:"colored",autoClose: AUTOCLOSE})}
const successNotify = (str)=>{toast.success(str,{theme:"colored",autoClose: AUTOCLOSE})}

const CreateAPCodeModal = ({onClose, env,data}) => {
  const {getAPCodeDetails,showApCodeAlert,alertMsg,getOnboardingInformationById,applicativeCodeDetailsPRD,applicativeCodeDetailsUAT} = useBoardingContext()
  const [activeTab, setActiveTab] = useState("1");
  const {id} = useParams();
  const handleTabSelect = (str)=>{
    setActiveTab(str.target.id)
  }

    useEffect(()=>{
    if(showApCodeAlert && alertMsg[0] !== "AP code created successfully"){
      errorNotify(alertMsg[0])
    }

    if(showApCodeAlert && alertMsg[0] === "AP code created successfully"){
      getOnboardingInformationById(id); 
      successNotify(alertMsg[0]);
      getAPCodeDetails(id,env==="UAT"?"UAT":"PRD");
      onClose();
    }
  },[showApCodeAlert])

  return (
    <div>
      <CustomModal
        show
        onHide={onClose}
        style={{ display:"block",top:"65%",left:"50%",transform: "translate(-50%, -50%)",margin: "0 auto",height: "100%", width: "100%",alignItems:"center",justifyContent:"center" }}
        size="md"
      >
        <CustomModalTitle title={" "} redirectFun={()=>onClose()}/>
        <CustomModalBody>
          <div className="tab-container ml-2 mr-2">
            <Row className=" d-flex tabs-header justify-content-center">
                <Col className="tab-item1" id="1" name="1" onClick={(e)=>handleTabSelect(e)}
                  // style={{ paddingRight: "0px" }}
                >
                 <Button variant={activeTab === "1"? "primary" : "secondary"} id="1" size="lg"
                  className={activeTab === "1"? "tabs-header" : "btn-block btn-lg"}
                  >
                  CREATE NEW
                  </Button>
                </Col>
                <Col className="tab-item2" id="2" name="2" onClick={(e)=>handleTabSelect(e)}
                  // style={{ paddingLeft: "0px" }}
                >
                  <Button
                  variant={activeTab === "2"? "primary" : "secondary"}
                  id="2"
                  size="lg"
                  className={activeTab === "2"? "tabs-header" : "btn-block"}
                  >
                   ADD EXISTING 
                  </Button>
                </Col>
             </Row>
          </div>
          <div className="tab-content d-flex justify-content-center mt-4">
              {/* createNew  */}
              <div className={`tab-pane ${activeTab === "1"? "active" : ""}`} key={"1"}>
                <CreateNew env={env}/>
              </div>
              {/* existing */}
              <div className={`tab-pane ${activeTab === "2"? "active" : ""}`} key={"2"}>
                <ExistingAPCodeCreation env={env}/>
              </div>
          </div>
        </CustomModalBody>
      </CustomModal>
    </div>
  )
}

const CreateNew = ({env}) => {
  const { viewOnboardingData, isOnboardingDataLoading,createNewAPCode,isCreateApCodeLoading} = useBoardingContext();
  const { partnerInformation, requestInformation } = viewOnboardingData;
  const getEnrichmentIdData = {}
  const isLoading= false;
  const customerName="";
  const {id} = useParams();
  const platformName = ""
  

  const [customerValue, setCustomerValue] = useState(partnerInformation?.partner);
 const [platformPrefix, setPlatformPrefix] = useState(
    `${requestInformation?.customerName.toLocaleUpperCase().split(' ')[0]} ${partnerInformation?.partner.split(' ')[0]} APIAPP` 
  ); 
  const [receiverId, setReceiverId] = useState(requestInformation?.customerName.toLocaleUpperCase().split(' ').join('')?.slice(0,10) || '');
  const [isSubmitted,setIsSubmitted] = useState(false);
  const partnerValue =
    platformPrefix.length < 29
      ? `${platformPrefix}`
      : `${platformPrefix.slice(0, 28)} APIAPP`;

  const [formData, setFormData] = useState({
    apDetails: {
      label: 'B2B use only',
      receiverId: receiverId,
      name: partnerValue,
    },
    requestId: id,
    userId: getUserId(),
    environment: env === "UAT" ? "UAT":'PRD',
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    setFormData((prevData) => ({
      ...prevData,
      apDetails: {
        ...prevData.apDetails,
        name: partnerValue,
        receiverId: receiverId,
        label: 'B2B use only',
      },
    }));

    setIsSubmitted(true)
    setTimeout(()=>{
      setIsSubmitted(false)
    },0)
  };

  useEffect(() => {
    if(isSubmitted){
      console.log("formData",formData)
      // createNewAPCode(formData)
    }
    console.log("formData",formData,"platformPrefix",platformPrefix.length,partnerValue,viewOnboardingData)
  }, [formData]);

  return (
    <>
      <Row>
        <div>
          <label>
            Partner Name
            <span style={{ color: 'red' }}>&nbsp;*</span>
          </label>
          <Form.Control
            as="input"
            id="customerName"
            name="customerName"
            value={customerValue}
            onChange={(e) => setCustomerValue(e.target.value)}
          />
        </div>

        <div className="mt-3">
          <label>
            Applicative Partner Name
            <span style={{ color: 'red' }}>&nbsp;*</span>
          </label>
          <Form.Control
            as="input"
            id="applicativePartnerName"
            name="applicativePartnerName"
            value={platformPrefix}
            onChange={(e) => setPlatformPrefix(e.target.value.toLocaleUpperCase())}
          />
          <label style={{ color: 'grey' }}>
            <i>APIAPP will be appended to the customer name (max: 35 characters)</i>
          </label>
        </div>

        <div className="mt-3">
          <label>
            Receiver Id
            <span style={{ color: 'red' }}>&nbsp;*</span>
          </label>
          <Form.Control
            as="input"
            id="receiverId"
            name="receiverId"
            value={receiverId}
            onChange={(e) => setReceiverId(e.target.value.toLocaleUpperCase())}
          />
          <label style={{ color: 'grey' }}>
            <i>Customer identifier (max: 10 characters)</i>
          </label>
        </div>

        <div className="mt-4 d-flex justify-content-center">
          <button className="btn btn-danger" onClick={handleSubmit}>
            <span className="px-2">
              Create New
            </span>
             {isCreateApCodeLoading ? <Spinner animation="border" /> : null}
          </button>
        </div>
      </Row>
    </>
  );
};

const ExistingAPCodeCreation = ({env})=>{
  const [ApCode, setApCode] = useState("");
  const {createExistingAPCode,createNewAPCode,isExistingApCodeLoading} = useBoardingContext()
  const getEnrichmentIdData = {}
  const isLoading= false;
  const customerName="";
  const {id} = useParams();
  const platformName = ""
  // retreive userID
  const userId = getUserId();
 
  const handleSubmit = (e)=>{
    e.preventDefault()
    createExistingAPCode({apcode:ApCode,requestId:id,userId,environment:env==="UAT"?"UAT":"PRD"})
    // - if the request is successed close the modal otherwise stay there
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
            <button className="btn btn-danger" onClick={(e)=>handleSubmit(e)}> 
            <span className="px-2">
              Add Existing
            </span>
             {isExistingApCodeLoading ? <Spinner animation="border" /> : null}
             </button>
          </div>
      </Row>
    </>
  ) 
}
export default CreateAPCodeModal