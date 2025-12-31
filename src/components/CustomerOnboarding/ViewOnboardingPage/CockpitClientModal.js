import React,{useEffect, useState} from 'react'
import { useParams } from 'react-router-dom'
import CustomModal from '../../Common/Modal/CustomModal'
import CustomModalTitle from '../../Common/Modal/CustomModalTitle'
import CustomModalBody from '../../Common/Modal/CustomModalBody'
import { Row,Col,Button,Form,Spinner } from 'react-bootstrap'
import { getUserId } from '../../Common/utils/localStorage'
import DescriptonList from '../../Common/Description/DescriptonList'
import Description from '../../Common/Description/Description'
import { useBoardingContext } from '../../../context/customerOnboardingContext/onBoardingContext';
import { toast } from 'react-toastify'

const AUTOCLOSE = 3000;
const errorNotify = (str)=>{toast.error(str,{theme:"colored",autoClose: AUTOCLOSE})}
const successNotify = (str)=>{toast.success(str,{theme:"colored",autoClose: AUTOCLOSE})}

const CockpitClientModal = ({onClose,env}) => {
  const [activeTab, setActiveTab] = useState("1");
  const {getCockpitClientDetails,showApCodeAlert,alertMsg,getOnboardingInformationById,getAPCodeDetails,setColor} = useBoardingContext();
  const {id} = useParams();
  const handleTabSelect = (str)=>{
    setActiveTab(str.target.id)
  }
  useEffect(()=>{
    if(showApCodeAlert && setColor === "red"){
      errorNotify(alertMsg[0])
    }
    if(showApCodeAlert && setColor==="green" && alertMsg && alertMsg[0] === "Cockpit client created successfully"){
      getOnboardingInformationById(id); 
      successNotify(alertMsg[0]);
      // getAPCodeDetails(id,env==="UAT"?"UAT":"PRD");
      getCockpitClientDetails(id,env==="UAT"?"UAT":"PRD");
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
            <CustomModalTitle title={""} redirectFun={()=>onClose()}></CustomModalTitle>
            <CustomModalBody>
                {/* <div>
                Add an existing client ID / Create new client in
                <span className={`status ${env==="UAT" ? "status-red":"status-green"}`}>{env}</span>
                env
                </div> */}
            <div className="tab-container">
            <Row className=" d-flex tabs-header d-flex justify-content-center">
                <Col className="tab-item1" id="1" name="1" onClick={(e)=>handleTabSelect(e)}>
                 <Button variant={activeTab === "1"? "primary" : "secondary"} id="1" size="lg"
                  className={activeTab === "1"? "tabs-header" : "btn-block btn-lg"}
                  >
                  CREATE NEW
                  </Button>
                </Col>
                <Col className="tab-item2" id="2" name="2" onClick={(e)=>handleTabSelect(e)}>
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

            {/*  */}
            <div className="d-flex">

            </div>
            {/*  */}
            <div className="tab-content d-flex justify-content-center mt-4">

              {/* createNew  */}
              <div className={`tab-pane ${activeTab === "1"? "active" : ""}`} key={"1"}>
                {/* <CreateNew/> */}
                <CreateNewCockpitClientCreation env={env}/>
              </div>
              {/* existing */}
              <div className={`w-100 tab-pane ${activeTab === "2"? "active" : ""}`} key={"2"}>
                <ExistingCockpitClientCreation env={env}/>
              </div>
            </div>
          </div>
            </CustomModalBody>
        </CustomModal>
    </div>
  )
}


const CreateNewCockpitClientCreation = ({env})=>{
    const isLoading= false;
    const {isCockpitClientLoading,createNewCockpitClient,viewOnboardingData,applicativeCodeDetailsPRD,applicativeCodeDetailsUAT} = useBoardingContext();
    const { requestInformation,partnerInformation,contacts,ecommerceRo } = viewOnboardingData || {};

    const findIsTestNiya = ()=>{
      const isTest = process.env.REACT_APP_API_URL === "https://niya-uat.cma-cgm.com/" || "http://localhost:4000/" ? true : false
      return isTest ? `TEST-NIYA-${env} ` : null;
    }

    const paraseContacts = (input)=>{
      const parts = input.match(/(.*) - (.*) \((.*)\)/);
      if (parts) {
        return JSON.stringify({
        name: parts[1].trim().toUpperCase(), // Convert name to uppercase
        email: parts[2].trim(),
        role: parts[3].trim(),
      });
    }
  return null;
    }
    const [cockpitClientDetails,setCockpitClientDetails] = useState(
      {
        name:`${requestInformation?.customerName}`,
        businessProfile: partnerInformation?.category,
        country: requestInformation?.country,
        regionalOffice: ecommerceRo?.region,
        businessPartnerCode: partnerInformation?.partnerCode||"",
        applicativePartnerCode: env === "PRD" ? applicativeCodeDetailsPRD?.apCode : applicativeCodeDetailsUAT?.apCode,
        contacts: [JSON.parse(paraseContacts(contacts))]
      });
    const {id} = useParams();
    const userId = getUserId();

    const handleSubmit = (e)=>{
      e.preventDefault();
      createNewCockpitClient({requestId: id,environment: env==="UAT"?"UAT":"PRD",userId:String(userId),cockpitClientDetails:cockpitClientDetails})
    }
    return(
        <>
        <div className='mx-5 mt-3'>
        <div className='d-flex justify-content-center'>
        <DescriptonList>
        <Description
          dt={"Client Name"}
          dd={cockpitClientDetails?.name}
        />
        <Description
          dt={"Business Profile"}
          dd={partnerInformation?.category}
        />
        <Description
          dt={"Country"}
          dd={requestInformation?.country}
        />
        <Description
          dt={"Regional Office"}
          dd={ecommerceRo?.region}
        />
        <Description
          dt={"Business Partner Code"}
          dd={partnerInformation.partnerCode || "-"}
        />
        <Description
          dt={"Applicative Partner Code"}
          dd={env === "PRD" ? applicativeCodeDetailsPRD?.apCode : applicativeCodeDetailsUAT?.apCode || "-"}
        />
        <Description
          dt={"Contact Details"}
          dd={contacts}/>
      </DescriptonList>
        </div>
        <div className='d-flex justify-content-center pt-4'>
            <Button type='button' variant='danger' onClick={handleSubmit}>
              <span className='px-2'>
              Create New
              </span>
             {isCockpitClientLoading ? <Spinner animation="border" /> : null}
            </Button>
        </div>
        </div>
        </>
    )
}

const ExistingCockpitClientCreation = ({env})=>{
  const [cockpitClientCode, setCockpitClientCode] = useState("");
  const {createExistingCockpitClient,isExistingCockpitClientLoading} = useBoardingContext()
  const {id} = useParams();
  const userId = getUserId();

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
  if (value.length > 24) {
    errorNotify("Cockpit Client id should be maximum 24 characters");
    return;
  }

  setCockpitClientCode(value);
};
 
  const handleSubmit = (e)=>{
    e.preventDefault()
    createExistingCockpitClient({clientId:cockpitClientCode,requestId:id,userId,environment:env==="UAT"?"UAT":"PRD"})
    // - if the request is successed close the modal otherwise stay there
    // onclose() 
  }

  return(
    <>
      {/* <Row className='mt-3 d-flex w-100'>
        <div className="mt-3">
          <label>
            Existing Client Id
            <span style={{ color: 'red' }}>&nbsp;*</span>
          </label>
          <Form>
            <Form.Control as={"input"} id="existingApcode" name="apcode" value={cockpitClientCode} onChange={(e)=>setCockpitClientCode(e.target.value.toLocaleUpperCase())}>
            </Form.Control>
          </Form>
        </div>
        
        <div className="mt-5 d-flex justify-content-center" >
            <button className="btn btn-danger" onClick={(e)=>handleSubmit(e)}> 
            <span className="px-2">
              Add Existing
            </span>
             {isExistingCockpitClientLoading ? <Spinner animation="border" /> : null}
             </button>
        </div>
      </Row> */}
    <Row className="mt-3 d-flex w-100">
  <div> {/* Centers form and limits width for good layout */}
    <Form onSubmit={handleSubmit}>
      {/* Input Field */}
      <Form.Group controlId="existingApcode" className="mb-3">
        <Form.Label>
           Existing Client Id
          <span style={{ color: "red" }}>&nbsp;*</span>
        </Form.Label>

        <Form.Control
          type="text"
          name="apcode"
          value={cockpitClientCode}
          onChange={handleInputValueChange}
          // onChange={(e) => setCockpitClientCode(e.target.value.toUpperCase())}
          // maxLength={10}
          placeholder="Enter AP Code"
          className="w-100"
        />
      </Form.Group>

      {/* Centered Button */}
      <div className="d-flex justify-content-center mt-5">
        <Button
          variant="danger"
          type="submit"
          disabled={isExistingCockpitClientLoading}
          className="px-4 py-2"
        >
          <span className="px-2">Add Existing</span>
          {isExistingCockpitClientLoading && (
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

export default CockpitClientModal