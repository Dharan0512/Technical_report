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
        style={{ display:"block",top:"60%",left:"50%",transform: "translate(-50%, -50%)" }}
        // style={{ margin: "0 auto", alignItems: "center", justifyContent: "center"}}
        size="md"
      >
        <CustomModalTitle title={" "} redirectFun={()=>onClose()}/>
        <CustomModalBody>
          {/* <div className="tab-container ml-2 mr-2"> */}
          <div className="tab-container mt-3">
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
          <div className="tab-content d-flex justify-content-center mt-3">
              {/* createNew  */}
              <div className={`w-100 tab-pane ${activeTab === "1"? "active" : ""}`} key={"1"}>
                <CreateNew env={env}/>
              </div>
              {/* existing */}
              <div className={`w-100 tab-pane ${activeTab === "2"? "active" : ""}`} key={"2"}>
                <ExistingAPCodeCreation env={env}/>
              </div>
          </div>
        </CustomModalBody>
      </CustomModal>
    </div>
  )
}

const CreateNewOld = ({env}) => {
  const { viewOnboardingData, isOnboardingDataLoading,createNewAPCode,isCreateApCodeLoading} = useBoardingContext();
  const { partnerInformation, requestInformation } = viewOnboardingData || {};
  const getEnrichmentIdData = {}
  const isLoading= false;
  const customerName="";
  const {id} = useParams();
  const platformName = ""
  

  const [customerValue, setCustomerValue] = useState(partnerInformation?.partner);
 const [platformPrefix, setPlatformPrefix] = useState(
    `${requestInformation?.customerName.toLocaleUpperCase()} APIAPP` 
    // `${requestInformation?.customerName.toLocaleUpperCase()}` 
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
      createNewAPCode(formData)
    }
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
            maxLength={10}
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

const CreateNew = ({ env }) => {
  const {
    viewOnboardingData,
    createNewAPCode,
    isCreateApCodeLoading,
  } = useBoardingContext();

  const { partnerInformation, requestInformation } = viewOnboardingData || {};
  const { id } = useParams();

  const [customerValue, setCustomerValue] = useState(partnerInformation?.partner || "");

  const [platformPrefix, setPlatformPrefix] = useState(
    `${requestInformation?.customerName?.toLocaleUpperCase() || ""} APIAPP`
  );

  const [receiverId, setReceiverId] = useState(
    requestInformation?.customerName?.toLocaleUpperCase()?.split(" ").join("")?.slice(0, 10) || ""
  );

  const [isSubmitted, setIsSubmitted] = useState(false);

  const partnerValue =
    platformPrefix.length < 35
      ? platformPrefix
      : `${platformPrefix.slice(0, 34)} APIAPP`;

  const [formData, setFormData] = useState({
    apDetails: {
      label: "B2B use only",
      receiverId: receiverId,
      name: partnerValue,
    },
    requestId: id,
    userId: getUserId(),
    environment: env === "UAT" ? "UAT" : "PRD",
  });

  // 🧩 Submit Handler
  const handleSubmit = (e) => {
    e.preventDefault();

    setFormData((prev) => ({
      ...prev,
      apDetails: {
        ...prev.apDetails,
        name: partnerValue,
        receiverId: receiverId,
        label: "B2B use only",
      },
    }));

    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 0);
  };

  // 🧩 API Trigger
  useEffect(() => {
    if (isSubmitted) {
      createNewAPCode(formData);
    }
  }, [formData]);

  // 🧩 Render
  return (
    <Row className="mt-3 d-flex">
      <Col xs={12}> {/* ensures full width in all screen sizes */}
        <Form onSubmit={handleSubmit}>
          {/* Partner Name */}
          <Form.Group controlId="customerName" className="mb-3 w-100">
            <Form.Label>
              Partner Name<span style={{ color: "red" }}>&nbsp;*</span>
            </Form.Label>
            <Form.Control
              type="text"
              name="customerName"
              value={customerValue}
              onChange={(e) => setCustomerValue(e.target.value)}
              className="w-100"
            />
          </Form.Group>

          {/* Applicative Partner Name */}
          <Form.Group controlId="applicativePartnerName" className="mb-3 w-100">
            <Form.Label>
              Applicative Partner Name<span style={{ color: "red" }}>&nbsp;*</span>
            </Form.Label>
            <Form.Control
              type="text"
              name="applicativePartnerName"
              value={platformPrefix}
              onChange={(e) => setPlatformPrefix(e.target.value.toUpperCase())}
              maxLength={35}
              className="w-100"
            />
            <Form.Text className="text-muted">
              APIAPP will be appended to the customer name (max: 35 characters)
            </Form.Text>
          </Form.Group>

          {/* Receiver ID */}
          <Form.Group controlId="receiverId" className="mb-4 w-100">
            <Form.Label>
              Receiver ID<span style={{ color: "red" }}>&nbsp;*</span>
            </Form.Label>
            <Form.Control
              type="text"
              name="receiverId"
              value={receiverId}
              onChange={(e) => setReceiverId(e.target.value.toUpperCase())}
              maxLength={10}
              className="w-100"
            />
            <Form.Text className="text-muted">
              Customer identifier (max: 10 characters)
            </Form.Text>
          </Form.Group>

          {/* Submit Button */}
          <div className="d-flex justify-content-center mt-5">
            <Button
              variant="danger"
              type="submit"
              disabled={isCreateApCodeLoading}
              className="px-4 py-2"
            >
              <span className="px-2">Create New</span>
              {isCreateApCodeLoading && (
                <Spinner animation="border" size="sm" />
              )}
            </Button>
          </div>
        </Form>
      </Col>
    </Row>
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

  // const handleInputValueChange = (e)=>{
  //   if(e.target.value.length <=10){
  //     setApCode(e.target.value?.toLocaleUpperCase())
  //   }else{
  //     errorNotify("Ap code should be maximum 10 characters")
  //   }
  // }
  const handleInputValueChange = (e) => {
  const value = e.target.value.toUpperCase();

  // Allow ONLY letters and numbers
  const allowedPattern = /^[A-Z0-9]*$/;

  // Block special characters
  if (!allowedPattern.test(value)) {
    errorNotify("Special characters are not allowed");
    return; 
  }

  // Length validation
  if (value.length > 10) {
    errorNotify("AP code should be maximum 10 characters");
    return;
  }

  setApCode(value);
};

 
  const handleSubmit = (e)=>{
    e.preventDefault()
    createExistingAPCode({apcode:ApCode,requestId:id,userId,environment:env==="UAT"?"UAT":"PRD"})
    // - if the request is successed close the modal otherwise stay there
    // onclose() 
  }

  return(
    <>
      {/* <Row>
        <div className="mt-3">
          <label>
            Applicative Partner Code
            <span style={{ color: 'red' }}>&nbsp;*</span>
          </label>
          <Form>
             <Form.Control as={"input"} id="existingApcode" name="apcode" value={ApCode} onChange={handleInputValueChange} maxLength={10}>
            </Form.Control>
          </Form>
       </div>
        
         <div className="mt-3 d-flex justify-content-center" >
            <button className="btn btn-danger" onClick={(e)=>handleSubmit(e)} type="submit"> 
            <span className="px-2">
              Add Existing
            </span>
             {isExistingApCodeLoading ? <Spinner animation="border" /> : null}
             </button>
          </div>
      </Row> */}
     {/* <Row className="mt-3 d-flex">
    <Form onSubmit={handleSubmit} className="w-100">
      <Form.Group controlId="existingApcode" className="w-100">
        <Form.Label>
          Applicative Partner Code
          <span style={{ color: "red" }}>&nbsp;*</span>
        </Form.Label>

        <Form.Control
          type="text"
          name="apcode"
          value={ApCode}
          onChange={handleInputValueChange}
          maxLength={10}
          placeholder="Enter AP Code"
          className="w-100"
        />
      </Form.Group>

      <div className="d-flex justify-content-end mt-5">
        <Button
          variant="danger"
          type="submit"
          disabled={isExistingApCodeLoading}
          className="px-4 py-2"
        >
          <span className="px-2">Add Existing</span>
          {isExistingApCodeLoading && (
            <Spinner animation="border" size="sm" />
          )}
        </Button>
      </div>
    </Form>
  </Col>
</Row> */}

<Row className="mt-3 d-flex w-100">
  <div> {/* Centers form and limits width for good layout */}
    <Form onSubmit={handleSubmit}>
      {/* Input Field */}
      <Form.Group controlId="existingApcode" className="mb-3 w-100">
        <Form.Label>
          Applicative Partner Code
          <span style={{ color: "red" }}>&nbsp;*</span>
        </Form.Label>

        <Form.Control
          type="text"
          name="apcode"
          value={ApCode}
          onChange={handleInputValueChange}
          maxLength={10}
          placeholder="Enter AP Code"
          className="w-100"
        />
      </Form.Group>

      {/* Centered Button */}
      <div className="d-flex justify-content-center mt-5">
        <Button
          variant="danger"
          type="submit"
          disabled={isExistingApCodeLoading}
          className="px-4 py-2"
        >
          <span className="px-2">Add Existing</span>
          {isExistingApCodeLoading && (
            <Spinner animation="border" size="sm" />
          )}
        </Button>
      </div>
    </Form>
  </div>
</Row>


    </>
  ) 
}
export default CreateAPCodeModal