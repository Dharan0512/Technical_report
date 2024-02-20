import React, { useEffect, useState } from "react";
import { Button, Card, Dropdown, Table } from "react-bootstrap";
import DescriptonList from "../Common/Description/DescriptonList";
import Description from "../Common/Description/Description";
import {
  IconBellFilled,
  IconBellRingingFilled,
  IconChecks,
  IconSquareRoundedPlusFilled,
  IconDots,
  IconCircleOff,
  IconTrash,
} from "@tabler/icons-react";
import { useEnrichmentContext } from "../../context/enrichmentContext/enrichmentContext";
import {
  IconWorldDownload,
  IconCircleCheck,
  IconCircleCheckFilled,
} from "@tabler/icons-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import CreateAPCodeModal from "./CreateAPCodeModal";
import SkeletonLoading from "../Common/SkeletonLoading";
import { useParams } from "react-router-dom";
import { handleLeads, handleStatus } from "./utils";
import { useHover } from "../../CustomHooks/useHover";
import {toast} from "react-toastify"
import { SetupLoader } from "../Common/utils";
// import CustomerGroupingModal from "./CustomerGroupingModal";
import ExistingGroupingModal from "./ExistingGroupingModal";
import ReasonModal from "./ReasonModal";

const notify = (message,type=null) => {
  if(type === "red"){
    toast.error(message,{theme:"colored"})
  }else{
    toast(message,{theme:"colored"})
  }
  } 


export const EnrichmentInformationCard = ({ title }) => {
  const { getEnrichmentIdData,isInProgress } = useEnrichmentContext();
  const {
    id,
    customerName,
    customerBpCode,
    representativeEmail,
    representativeName,
    loaScope,
    status,
    createdAt,
    updatedAt,
    loaCreationDate,
    loaSignedDate,
  } = getEnrichmentIdData;
 let statusText;
    switch(status){
      case "In-progress":
         statusText = ["green",status]
      break;      
      case "New":
        break;
      default:
        break;
    }
      
  useEffect(()=>{},[isInProgress])
  return (
    <>
      <Card>
        <Card.Title>
          <h3 className="titles">{title}</h3>
        </Card.Title>
        <Card.Body>
          <DescriptonList>
            <Description dt={"Enrichment ID"} dd={id} />
            <Description dt={"Customer Name"} dd={customerName} />
            <Description dt={"Customer BP Code"} dd={customerBpCode} />
            <Description dt={"Representative Name"} dd={representativeName} />
            <Description
              dt={"Representative e-mail"}
              dd={representativeEmail}
            />
            <Description dt={"Loa Scope"} dd={loaScope} />
            <Description dt={"Status"} status={ isInProgress && ["green","In-progress"] || statusText} />
            <Description dt={"Loa Signed Date"} dd={loaSignedDate} />
            <Description dt={"Loa Creation Date"} dd={loaCreationDate} />
            <Description dt={"Requested Date"} dd={createdAt} />
            {/* <Description dt={"Enrichment Date"} dd={updatedAt} /> */}
          </DescriptonList>
        </Card.Body>
      </Card>
    </>
  );
};

// export const CustomerApCode = ({ title }) => {
//   const { getEnrichmentIdData,displayAPDetails,displayCustomerAPCodeDetails } = useEnrichmentContext();
//   const { id, customerBpCode,customerApCode,platformName } = getEnrichmentIdData;
//   const [showButton, setShowButton] = useState(false);
//   const [isInfo, setIsInfo] = useState(false)

//   const handleModal = ()=>{
//     setShowButton(true)
//   }
//   useEffect(()=>{
//     console.log("data",getEnrichmentIdData)
//     if(customerApCode && (isInfo === false)){
//       console.log("displayCustomer",displayCustomerAPCodeDetails)
//       displayAPDetails(customerApCode)
//       if(Object.keys(displayCustomerAPCodeDetails).length > 1){
//         setIsInfo(true) // set isInfo to false if data is not empty
//       }
//     }
//   },[customerApCode,displayCustomerAPCodeDetails])

//   return (
//     <>
//       <Card>
//         <Card.Title className="d-flex justify-content-start">
//           <h3 className="titles">{title}</h3>
//         </Card.Title>
//         <Card.Body>
//           {showButton && (
//             <>
//               <CreateAPCodeModal onClose={()=>setShowButton(false)}/>
//             </>
//           )}
//           {isInfo ? (
//           <>
//             <DescriptonList>
//               <Description dt={"Customer AP Code"} dd={displayCustomerAPCodeDetails.code} />
//               <Description
//                 dt={"Customer Name"}
//                 dd={displayCustomerAPCodeDetails.label}
//               />
//               {/* <Description dt={"Receiver ID"} dd={platformName?.slice(0, 10) || ''} /> */}
//               <Description dt={"Receiver ID"} dd={displayCustomerAPCodeDetails.receiverId} />
//             </DescriptonList>
//           </>
//           ):(
//             <>
//             {!id && !displayCustomerAPCodeDetails.code && !isInfo ? (
//               <SkeletonLoading count={3} height={16} width={"80%"} style={{marginTop: "10px"}} baseColor={"#f0f0f0"} highlightColor={"#e0e0e0"}/>
//             ):(
//             <>
//               <Button
//               variant="danger"
//               size="md"
//               style={{ borderRadius: "3px" }}
//               onClick={() => handleModal()}
//               >
//                 <IconSquareRoundedPlusFilled size={15} />
//                 &nbsp;CREATE/ADD
//               </Button>
//             </>
//                 )}
//             </>
//           )}
//         </Card.Body>
//       </Card>
//     </>
//   );
// };

export const CustomerApCode = ({ title }) => {
  const {
    getEnrichmentIdData,
    displayAPDetails,
    displayCustomerAPCodeDetails,
  } = useEnrichmentContext();
  const { id, customerBpCode, customerApCode, platformName, setterLoader } =
    getEnrichmentIdData;
  const [showButton, setShowButton] = useState(false);
  const [isInfo, setIsInfo] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const handleModal = () => {
    setShowButton(true);
  };

  useEffect(() => {
    console.log("customerAP code", isInfo, !isInfo);
    if (customerApCode && !isInfo) {
      setIsLoading(true);
      displayAPDetails(customerApCode);
      console.log("displayCustomer", displayCustomerAPCodeDetails);
      if (Object.keys(displayCustomerAPCodeDetails).length > 1) {
        setIsInfo(true);
        setIsLoading(false);
      }
    }
    // for display button
    if (!customerApCode && customerBpCode) {
      setIsInfo(false);
      setIsLoading(false);
    }
    // reload data
    if (customerApCode && displayCustomerAPCodeDetails.code) {
      setIsInfo(true)
      setIsLoading(false)
    }
  }, [customerApCode, displayCustomerAPCodeDetails, customerBpCode,setterLoader]);

  const renderLoading = () => {
    if (isLoading || setterLoader) {
      return (
        <SkeletonLoading
          count={3}
          height={16}
          width={"80%"}
          style={{ marginTop: "10px" }}
          baseColor={"#f1f0f0"}
          highlightColor={"#e1e0e0"}
        />
      );
    }
  };

  const renderButton = () => {
    if (true) {
      return (
        <Button
          variant="danger"
          size="md"
          style={{ borderRadius: "4px" }}
          onClick={handleModal}
        >
          <IconSquareRoundedPlusFilled size={15} />
          &nbsp;CREATE/ADD
        </Button>
      );
    }
  };
  const renderDescription = () => {
    if (!isInfo) {
      return null;
    }

    return (
      <DescriptonList>
        <Description
          dt={"Customer AP Code"}
          dd={displayCustomerAPCodeDetails.code}
        />
        <Description
          dt={"Customer Name"}
          dd={displayCustomerAPCodeDetails.label}
        />
        <Description
          dt={"Receiver ID"}
          dd={displayCustomerAPCodeDetails.receiverId}
        />
      </DescriptonList>
    );
  };

  
  return (
    <>
      <Card>
        <Card.Title className="d-flex justify-content-start">
          <h3 className="titles">{title}</h3>
        </Card.Title>
        <Card.Body>
          {showButton && (
            <CreateAPCodeModal onClose={() => setShowButton(false)} />
          )}
          {/* {isInfo ? renderDescription: renderButton()} */}
          {isInfo && isLoading === false
            ? renderDescription()
            : isLoading || setterLoader === true
            ? renderLoading()
            : renderButton()}
        </Card.Body>
      </Card>
    </>
  );
};

export const ThirdPartyDetails = ({ title }) => {
  const { getEnrichmentIdData } = useEnrichmentContext();
  const { platformApCode, platformName, platformEmail } = getEnrichmentIdData;
  const [isLoading, setIsLoading] = useState(true);
  const renderContent = () => {
    return (
      <>
        <DescriptonList>
          <Description dt={"Third Party AP Code"} dd={platformApCode} />
          <Description dt={"Thrid Party Name"} dd={platformName} />
          <Description dt={"Thrid Party E-mail"} dd={platformEmail} />
        </DescriptonList>
      </>
    );
  };
  return (
    <>
      <Card>
        <Card.Title className="d-flex justify-content-start">
          <h3 className="titles">{title}</h3>
          {/* <div className='mx-3'>
                <Button variant='danger' size='sm' style={{borderRadius: "3px"}}><IconSquareRoundedPlusFilled size={15}/>&nbsp;CREATE/ADD</Button>
            </div> */}
        </Card.Title>
        <Card.Body>{renderContent()}</Card.Body>
      </Card>
    </>
  );
};

export const DataExtraction = ({ title }) => {
  const { getEnrichmentIdData } = useEnrichmentContext();
  const {
    id,
    customerName,
    customerBpCode,
    representativeEmail,
    representativeName,
    loaScope,
    status,
    createdAt,
    updatedAt,
    loaCreationDate,
    loaSignedDate,
  } = getEnrichmentIdData;
  return (
    <>
      <Card>
        <Card.Title className="d-flex justify-content-start">
          <h3 className="titles">{title}</h3>
        </Card.Title>
        <Card.Body>
          <div className="d-flex justify-content-between">
            <span>Extract BP Codes as per Scope</span>
            <span>
              <IconWorldDownload color="#BD0000" />
            </span>
          </div>
          <div className="d-flex justify-content-between mt-3">
            <span>Extract Sample POL-POD pairs</span>
            <span>
              <IconWorldDownload color="#BD0000" />
            </span>
          </div>
        </Card.Body>
      </Card>
    </>
  );
};

export const ProductViewEnrichmentTable = ({ title }) => {
  const {
    getEnrichmentIdData,
    displayEnrichmentProducts,
    displayEnrichmentProductsList,
    messageSetupAPI,
    getGroupingLevelExisitingList,
    partnerCodesGroupingforPlatform,
    handleInProgress,
    displayCustomerAPCodeDetails,
    showAlert,
    alertMsg,
    setColor,
    setterLoader,
    setCustomerLoader,
    setterPlatformLoader,
    blockEnrichmentProduct
  } = useEnrichmentContext();
  const [isHovered, setIsHovered] = useState(false);
  const [isSelected, setIsSelected] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isHover, hoverProps] = useHover();
  const [isModal, setIsModal] = useState(false)
  const [deleteModal, setDeleteModal ] = useState(false)
  const [requestId,setRequestId] = useState("")
  const [productId,setProductId] = useState("")
  const { id } = useParams();


  const handleMessageSetupAPI = (req)=>{
    if(displayCustomerAPCodeDetails.code){
      messageSetupAPI({requestId: req.requestId, productId: req.productId, userId: 1001})
    }else{
      console.log("req",displayCustomerAPCodeDetails)
      notify("Can't able to set message setup. Please create AP Code first")
    }
  }

  const handleGroupLevel1 = (req)=>{
    if(displayCustomerAPCodeDetails.code){
      console.log("req groupingLevel",{requestId: req.requestId, productId: req.productId, partnerCode: displayCustomerAPCodeDetails.code})
      getGroupingLevelExisitingList({requestId: req.requestId, productId: req.productId, partnerCode: displayCustomerAPCodeDetails.code})
      setRequestId(req.requestId)
      setProductId(req.productId)
    }else{
      console.log("req",displayCustomerAPCodeDetails)
      notify("Please wait to fetch the AP code...")
    }
  }

  const handleGroupLevel2 = (req)=>{
    console.log("req groupingLevel2",{requestId: req.requestId, productId: req.productId, partnerCodes: displayCustomerAPCodeDetails.code, userId: 1001,messages: null})
    if(displayCustomerAPCodeDetails.code){
      partnerCodesGroupingforPlatform({requestId: req.requestId.toString(), productId: req.productId.toString(), partnerCodes: displayCustomerAPCodeDetails.code,userId: "1001"})
    }else{
      console.log("req",displayCustomerAPCodeDetails)
      notify("Please wait to fetch the AP code...")
    }
  }

  const handleModal = ()=>{
      setIsModal(true)
    } 
  const handleCloseModal = ()=>{
    setIsModal(false)
  }
  const SetupButton = ({label = "", isDisabled = false, varient = "primary",req={},index,type}) => {
    console.log("setup button card",req,type)
    // setSelectedRow(()=>{index})
    const handleButtonClick = ()=>{
      setSelectedRow(index);
      switch(type){
        case 1:
          handleMessageSetupAPI(req)
          break;
        case 2:
          handleGroupLevel1(req)
          handleModal()
          break;
        case 3: 
          handleGroupLevel2(req)
          break;
      }
    }
    return (
      <>
      {(type === 2  && isModal) && <ExistingGroupingModal onClose={handleCloseModal} ids={{reqId:requestId,prodId:productId}}/>}
        <Button
          variant={varient}
          size="xl"
          className="btn btn-block"
          disabled={isDisabled}
          // onClick={()=>messageSetupAPI({requestId: req.requestId, productId: req.productId, userId: 1001})} 
          onClick={handleButtonClick} 
        >
          {label}
        </Button>
      </>
    );
  };

  const handleLoader = ()=>{
    return(
      <SetupLoader/>
    )
  }

  const handleChecks = ({type,req={}}) => {
    const handleUpdateOption = ()=>{
      console.log("handleUpdateOption",type,req)
      switch(type){
        case 2:
          if(displayCustomerAPCodeDetails.code){
            handleGroupLevel1(req)
            handleModal()
            break;
          }else{
            notify("Please wait to fetch the AP code...")
          }
        default:
          break;
        }
      }
    return (
      <>
      {(type === 2  && isModal) && <ExistingGroupingModal onClose={handleCloseModal} ids={{reqId:requestId,prodId:productId}}/>}
        <IconChecks color="green" />
        {type===2 && (
          <IconSquareRoundedPlusFilled color="#BD0000" size={20} id="close-btn" onClick={()=>handleUpdateOption()}/>
        )}
      </>
    );
  };

  const handleClose = () => {
    setDeleteModal(false) 
  }
  const handleFeatureOption = (str,body)=>{
    console.log("handleFeatureOption",body)
    switch(str){
      case "block":
        setDeleteModal(true)
        // blockEnrichmentProduct(body)
        break;
      default:
        break;
    }
  }

  console.log("displayEnrichmentProductsList", displayEnrichmentProductsList);

  useEffect(() => {
    displayEnrichmentProducts(id);
  }, [id]);

  useEffect(()=>{
     if(showAlert){
      console.log("showAlert-card true",showAlert,alertMsg)
      notify(alertMsg[0],setColor)
      displayEnrichmentProducts(id)
    }
  },[showAlert])


  return (
    <>
    {deleteModal && <ReasonModal onClose={()=>{handleClose()}}/>}
      <Card>
        <Card.Title>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <h3 className="titles" style={{ alignSelf: "flex-start" }}>
              {title}
            </h3>
            <div
              style={{ alignSelf: "flex-end", marginRight: "10px" }}
              {...hoverProps}
            >
              <Button variant="primary">
                Notify
                {isHover ? (
                  <IconBellRingingFilled size={20} />
                ) : (
                  <IconBellFilled size={20} />
                )}
              </Button>
            </div>
          </div>
        </Card.Title>
        <Card.Body>
          {/* <Table className="table card-table table-vcenter table-hover table-bordered" style={{display: "block",width:"100%"}} > */}
          <div style={{ maxHeight: "300px", overflowY: "scroll"}}>

          <Table className="table card-table table-vcenter table-hover table-bordered">
            <thead style={{ position: "sticky", top: "0", zIndex: "1", background: "white" }}>
              <tr className="text-center">
                <th>REQUESTED</th>
                <th>API</th>
                <th>LEAD</th>
                <th>STATUS</th>
                <th>MESSAGE</th>
                <th>CUSTOMER GROUPING</th>
                <th>THIRD PARTY GROUPING</th>
                <th style={{ width: "1px" }}></th>
              </tr> 
            </thead>
            {/* <tbody style={{overflowY:"scroll",height: "500px",display:"block",width:"100%",tableLayout:"fixed"}}> */}
            <tbody style={{overflowX:"auto",marginTop: "40px"}}>
              {displayEnrichmentProductsList.map((id,index) => {
                console.log(
                  "displayEnrichmentProducts",
                  displayEnrichmentProductsList
                );
                return (
                  <tr className="text-center" key={index}>
                    <td>
                      <FontAwesomeIcon
                        icon={faCircleCheck}
                        color="green"
                        size="lg"
                      />{id.productId}
                    </td>
                    <td>{id.productName}</td>
                    <td
                      data-bs-toggle="tooltip"
                      data-bs-placement="top"
                      title={id.lead}
                    >
                      {/* {id.lead} */}
                      {handleLeads(id.lead.split(","))}
                    </td>
                    <td>
                      {/* {id.status} */}
                      {handleStatus(id.status)}
                    </td>
                    {/* message setup */}
                    <td 
                      className="text-center"
                      data-bs-toggle="tooltip"
                      data-bs-placement="top"
                      title={`${id.prdMessageSetupAt}`}
                    >
                      { (setterLoader &&
                       index === selectedRow)  ? handleLoader()  : (
                        id.isSetupRequired === "Y" 
                        ? id.prdMessageSetupAt === ""
                        ? SetupButton({label: "Setup",req: id,index: index, type: 1})
                        : handleChecks({type:1}) 
                        // : handleLoader()
                        : SetupButton({label: "Setup", isDisabled: true})
                        )}
                    </td>
                    {/* customer grouping*/}
                    <td
                      className="text-center"
                      data-bs-toggle="tooltip"
                      data-bs-placement="top"
                      title={`${id.prdCustomerGroupingAt}`}
                    >
                      {/* {id.prdMessageSetupAt !== "" ? id.prdCustomerGroupingAt === "" ? SetupButton("Clickme") : "view" : SetupButton("Group L1",true,"danger")} */}
                      {(setCustomerLoader && index === selectedRow)? handleLoader() :(id.prdMessageSetupAt !== ""
                        ? id.prdCustomerGroupingAt !== ""
                          ? handleChecks({type:2,req:{productId: id.productId, partnerCode: displayCustomerAPCodeDetails.code, requestId: id.requestId}})
                          : id.prdMessageSetupAt
                          ? SetupButton({label: "Group L1", isDisabled: false, varient: "danger", index: index, type: 2,req:{productId: id.productId, partnerCode: displayCustomerAPCodeDetails.code, requestId: id.requestId}})
                          : SetupButton({label: "Group L1", isDisabled: true, varient: "danger"})
                        : SetupButton({label: "Group L1",isDisabled:  true, varient: "danger"}))}
                    </td>
                    {/* partner grouping*/}
                    <td>
                      {/* {id.prdMessageSetupAt !== "" ? id.prdPartnerGroupingAt === "" ? SetupButton("Clickme") : "view" : SetupButton("Group L2",true,"danger")} */}
                      {(setterPlatformLoader &&
                       index === selectedRow)?handleLoader():(id.prdMessageSetupAt !== ""
                        ? id.prdPartnerGroupingAt !== ""
                          ? handleChecks({type:3})
                          : id.prdCustomerGroupingAt
                          ? SetupButton({label: "Group L2", isDisabled: false, varient:"danger",index:index,type:3,req:{productId:id.productId,partnerCodes:displayCustomerAPCodeDetails.code,requestId:id.requestId}})
                          : SetupButton({label: "Group L2", isDisabled: true, varient: "danger"})
                        : SetupButton({label: "Group L2",isDisabled: true, varient: "danger"}))}
                    </td>
                    <td>
                      <Dropdown>
                        <Dropdown.Toggle variant="outline" id="dropdown-basic">
                          <IconDots size={10} role="button" />
                        </Dropdown.Toggle>
                        <Dropdown.Menu style={{position: "relative", whiteSpace: "normal" }} className="small-width">
                          <Dropdown.Item href="#" className="small-width" onClick={()=>handleFeatureOption("block",id.productId)}>
                            <IconCircleOff size={20} color="black" />&nbsp;&nbsp;Block
                          </Dropdown.Item>
                          <Dropdown.Item href="#" className="small-width" onClick={()=>handleFeatureOption("cancel",id)}><IconTrash size={20}/>&nbsp;&nbsp;Cancel</Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
          </div>
        </Card.Body>
      </Card>
    </>
  );
};
