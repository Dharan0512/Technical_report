import React, { useEffect, useState } from "react";
import {
  Button,
  Card,
  Dropdown,
  Form,
  Modal,
  Spinner,
  Table,
} from "react-bootstrap";
import DescriptonList from "../Common/Description/DescriptonList";
import Description from "../Common/Description/Description";
import notifyBell from "../../assets/audio/notify-bell.mp3";
import {
  IconBellFilled,
  IconBellRingingFilled,
  IconChecks,
  IconSquareRoundedPlusFilled,
  IconDots,
  IconCircleOff,
  IconTrash,
  IconCloudLockOpen,
  IconCloudLock,
  IconEdit,
} from "@tabler/icons-react";
import { useEnrichmentContext } from "../../context/enrichmentContext/enrichmentContext";
import {
  IconWorldDownload,
  IconCircleCheck,
  IconCircleCheckFilled,
} from "@tabler/icons-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircleCheck,
  faCircleXmark,
} from "@fortawesome/free-solid-svg-icons";
import CreateAPCodeModal from "./CreateAPCodeModal";
import SkeletonLoading from "../Common/SkeletonLoading";
import { useParams } from "react-router-dom";
import { handleLeads, handleReqIconStatus, handleStatus } from "./utils";
import { useHover } from "../../CustomHooks/useHover";
import { toast } from "react-toastify";
import { SetupLoader } from "../Common/utils";
// import CustomerGroupingModal from "./CustomerGroupingModal";
import ExistingGroupingModal from "./ExistingGroupingModal";
import ReasonModal from "./ReasonModal";
import { saveAs } from "file-saver";
import axios from "axios";
import { ModalClose } from "./utils/modalClose";
import EditForm from "./EditForm";
import { useAuthValidator } from "../../utils/validators";
import { getUserId } from "../Common/utils/localStorage";
import EmailDraft from "../Common/Notify/EmailDraft";
import ThreeStateToggle from "./ThreeStateToggle";

const AUTOCLOSE = 3000;
const notify = (message, type = null) => {
  if (type === "red") {
    toast.error(message, { theme: "colored", autoClose: AUTOCLOSE });
  } else {
    toast.success(message, { theme: "colored", autoClose: AUTOCLOSE });
  }
};

export const EnrichmentInformationCard = ({ title }) => {
  const {
    getEnrichmentIdData,
    isInProgress,
    isEnrichmentInfoLoading,
    isLoading,
    setColor,
    isCompleted,
  } = useEnrichmentContext();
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
  const { hasPermission, hasAnyPermission } = useAuthValidator();
  const hasProjectFullAccess = hasPermission("PROJECTS_FULLACCESS");
  const [isHover, setIsHover] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [statusText, setStatusText] = useState(["blue", "To be Started"]);

  const handleIsHover = () => {
    setIsHover(true);
  };
  const handleIsHoverOut = () => {
    setIsHover(false);
  };

  const handleEditForm = () => {
    setShowModal(true);
  };
  // switch (status) {
  //   case "In-progress":
  //     statusText = ["green", status];
  //     break;
  //   case "Completed":
  //     statusText = ["green", status];
  //     break;
  //   case "Cancelled":
  //     statusText = ["red", status];
  //     break;
  //   case "To be Started":
  //     statusText = ["blue", status];
  //     break;
  //   case "Blocked":
  //     statusText = ["orange", status];
  //   default:
  //     break;
  // }
  const renderLoading = () => {
    // if (isLoading || setterLoader) {
    return (
      <SkeletonLoading
        count={10}
        height={20}
        width={"80%"}
        style={{ marginTop: "8px" }}
        baseColor={"#f1f0f0"}
        highlightColor={"#e1e0e0"}
      />
    );
  };

  useEffect(() => {
  // if (isInProgress && isCompleted) {
    // setStatusText(["green", "Completed"]);
  // } else if (isInProgress) {
    // setStatusText(["green", "In-progress"]);
  // } else 
  if (isCompleted) {
    setStatusText(["green", "Completed"]);
  } else {
    switch (status) {
      case "In-progress":
        setStatusText(["green", status]);
        break;
      case "Completed":
        setStatusText(["green", status]);
        break;
      case "Cancelled":
        setStatusText(["red", status]);
        break;
      case "To be Started":
        setStatusText(["blue", status]);
        break;
      case "Blocked":
        setStatusText(["orange", status]);
        break;
      default:
        setStatusText(["gray", "Unknown"]);
        break;
    }
  }
  console.log(isInProgress,status,isCompleted)
  }, [isInProgress,status,isCompleted]);
  return (
    <>
      {showModal && (
        <EditForm
          onClose={() => {
            setShowModal(false);
          }}
        />
      )}
      <Card onMouseOver={handleIsHover} onMouseOut={handleIsHoverOut}>
        <Card.Title>
          <div className="d-flex justify-content-between">
            <h3 className="titles">{title}</h3>
            {isHover &&
              (hasProjectFullAccess && status !== "Completed" ? (
                <IconEdit onClick={handleEditForm} className={"icon-eye"} />
              ) : (
                <IconEdit className="icon-eye-disabled" />
              ))}
          </div>
        </Card.Title>
        <Card.Body>
          {isEnrichmentInfoLoading ? (
            renderLoading()
          ) : (
            <DescriptonList>
              <Description dt={"Enrichment ID"} dd={id} />
              <Description dt={"Partner Name"} dd={customerName} />
              <Description dt={"Partner BP Code"} dd={customerBpCode} />
              <Description dt={"Representative Name"} dd={representativeName} />
              <Description
                dt={"Representative e-mail"}
                dd={representativeEmail}
              />
              <Description dt={"LOA Scope"} dd={loaScope} />
              <Description
                dt={"Status"}
                status={
                  // ((isInProgress && isCompleted) && ["green", "Completed"])|| (isInProgress && ["green", "In-progress"]) || (isCompleted && ["green", "Completed"]) || statusText
                  statusText
                }
              />
              <Description dt={"LOA Signed Date"} dd={loaSignedDate} />
              {/* <Description dt={"LOA Creation Date"} dd={loaCreationDate} /> */}
              <Description dt={"Requested Date"} dd={createdAt} />
              {/* <Description dt={"Enrichment Date"} dd={updatedAt} /> */}
            </DescriptonList>
          )}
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

  const renderLoading = () => {
    // if (isLoading || setterLoader) {
    return (
      <div className="mb-1">
      <SkeletonLoading
        count={3}
        height={18}
        width={"80%"}
        style={{ marginTop: "8px" }}
        baseColor={"#f1f0f0"}
        highlightColor={"#e1e0e0"}
        />
        </div>
    );
  };

  const renderButton = () => {
    return (
      <Button
        variant="danger"
        size="md"
        style={{ borderRadius: "4px" }}
        onClick={handleModal}
        disabled={getEnrichmentIdData.status === "Cancelled"}
      >
        <IconSquareRoundedPlusFilled size={15} />
        &nbsp;CREATE/ADD
      </Button>
    );
  };
  const renderDescription = () => {
    // if (!isInfo) {
    //   return null;
    // }

    return displayCustomerAPCodeDetails.code ? (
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
    ) : (
      renderLoading()
    );
  };

  useEffect(() => {
    // for display button
    if (!customerApCode && customerBpCode) {
      setIsInfo(false);
      // setIsLoading(false);
    } else if (customerApCode && !isInfo) {
      displayAPDetails(customerApCode);
    }
    if (Object.keys(displayCustomerAPCodeDetails).length > 1) {
      setIsInfo(true);
      setIsLoading(false);
    }
  }, [displayCustomerAPCodeDetails?.code, customerBpCode, setterLoader]);

  // // test
  useEffect(() => {
    if (displayCustomerAPCodeDetails.code !== customerApCode) {
      setIsLoading(true);
      setIsInfo(false);
      setTimeout(()=>{
        setIsLoading(false)
      },3000)
      displayAPDetails(customerApCode);
    } else if (displayCustomerAPCodeDetails.code === customerApCode) {
      setIsLoading(false);
      setIsInfo(true);
    }
  }, [customerApCode]);

  return (
    <>
      <Card style={{height:"92%"}}>
        <Card.Title className="d-flex justify-content-start">
          <h3 className="titles">{title}</h3>
        </Card.Title>
        <Card.Body>
          {showButton && (
            <CreateAPCodeModal onClose={() => setShowButton(false)} />
          )}
          {/* {isInfo ? renderDescription() : renderButton()} */}
          {
            isInfo && isLoading === false
            ? renderDescription()
            : isLoading || setterLoader
            ? renderLoading()
            : renderButton()
          }

        </Card.Body>
      </Card>
    </>
  );
};

export const ThirdPartyDetails = ({ title }) => {
  const { getEnrichmentIdData, isEnrichmentInfoLoading } =
    useEnrichmentContext();
  const { platformApCode, platformName, platformEmail } = getEnrichmentIdData;
  const [isLoading, setIsLoading] = useState(true);
  const renderContent = () => {
    return (
      <>
        <DescriptonList>
          <Description dt={"Platform AP Code"} dd={platformApCode} />
          <Description dt={"Platform Name"} dd={platformName} />
          <Description dt={"Platform E-mail"} dd={platformEmail} />
        </DescriptonList>
      </>
    );
  };

  const renderLoading = () => {
    // if (isLoading || setterLoader) {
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
        <Card.Body>
          {isEnrichmentInfoLoading ? renderLoading() : renderContent()}
        </Card.Body>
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
    customerApCode,
    representativeEmail,
    representativeName,
    loaScope,
    status,
    createdAt,
    updatedAt,
    loaCreationDate,
    loaSignedDate,
    platformApCode,
  } = getEnrichmentIdData;
  const { enrichmentExtractBpCodes, isPolPodEnable } = useEnrichmentContext();
  const [showModal, setShowModal] = useState(false);
  const [customerValue, setCustomerValue] = useState(customerName);
  const [countryValue, setCountryValue] = useState("");
  const [isFrighted, setIsFrighted] = useState("N");
  const [validated, setValidated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isPolPodLoading, setIsPolPodLoading] = useState(false);
  const [isFileDownload, setIsFileDownload] = useState(false);

  const checkMandatoryFields = () => {
    return customerValue && customerValue.length > 3 ? true : false;
  };
  // enrichmentExtractBpCodes({Name: customerName,Country:"India",UserId:1001,RequestId: id})
  const downloadExcel = async () => {
    setIsFileDownload(false);
    if (checkMandatoryFields && customerValue) {
      try {
        setValidated(false);
        setIsLoading(true);
        const response = await axios.get(
          `${process.env.REACT_APP_API_URL}/api/apienrichment/codes/extraction`,
          {
            responseType: "blob", // Ensure response is treated as a blob
            params: {
              Name: customerValue,
              Country: countryValue,
              UserId: getUserId(),
              RequestId: id,
            },
            crossdomain: true,
          }
        );
        const blob = new Blob([response.data], {
          type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        });
        saveAs(
          blob,
          `List of Extraction BP Codes_${customerName.toLowerCase()}.xlsx`
        );
        setIsLoading(false);
        setIsFileDownload(false);
      } catch (error) {
        // notify(error.response.data,"red")
        console.error("Error downloading Excel file:", error);
        // Assuming error.response.data is a blob
        const reader = new FileReader();
        reader.onload = function () {
          const text = reader.result; // This will be the blob data as a string

          const jsonError = JSON.parse(text);
          notify(jsonError.errors[0], "red");
        };
        setIsLoading(false);
        reader.readAsText(error.response.data);
      }
    } else {
      setValidated(true);
      setIsFileDownload(false);
    }
  };

  const downloadPolPodExcell = async () => {
    if (isPolPodEnable) {
      if (platformApCode && customerApCode) {
        setIsFileDownload(false);
        setIsPolPodLoading(true);
        try {
          const response = await axios.get(
            // "http://localhost:4000/api/apienrichment/pairs/extraction",
            `${process.env.REACT_APP_API_URL}/api/apienrichment/pairs/extraction`,
            
            {
              responseType: "blob",
              params: {
                Name: customerName,
                CustomerApCode: customerApCode,
                UserId: getUserId(),
                RequestId: id,
                PartnerCode: platformApCode,
                FmcContract: isFrighted,
              },
            }
          );
          const blob = new Blob([response.data], {
            type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          });
          saveAs(
            blob,
            `List of POLPOD Extraction_${customerName.toLowerCase()}.xlsx`
          );
          setIsFileDownload(true);
          setIsPolPodLoading(false);
        } catch (error) {
          console.error("Error downloading POL-POD Excel file:", error);
          // Assuming error.response.data is a blob
          const reader = new FileReader();
          setIsPolPodLoading(false);
          reader.onload = function () {
            const text = reader.result; // This will be the blob data as a string

            const jsonError = JSON.parse(text);
            notify(jsonError.errors[0], "red");
          };
          reader.readAsText(error.response.data);
        }
      } else {
        if (!platformApCode && !customerApCode) {
          notify("Platform & Customer AP Code not found", "red");
        } else if (!customerApCode) {
          notify("Customer AP Code not created", "red");
        } else {
          notify("Platform AP Code not created", "red");
        }
      }
    }
  };

  const throwRequired = (str) => {
    return (
      <i style={{ color: "red" }} className="mt-1">
        {str} is a required
      </i>
    );
  };

  const handleCheckBoxChange = (e) => {
    if (e.target.checked) {
      setIsFrighted("Y");
    } else {
      setIsFrighted("N");
    }
  };

  const handleCustomerDetails = () => {
    setShowModal(true);
    // downloadExcel()
  };
  const handleClose = () => {
    setShowModal(false);
  };

  useEffect(() => {
    if (!isLoading && isFileDownload) {
      setShowModal(false);
    }
  }, [isLoading]);
  return (
    <>
      {showModal && (
        <Modal
          onClose={() => setShowModal(false)}
          show
          className="modal-small"
          centered
        >
          <Modal.Title className="text-center w-100">
            <div className="d-flex justify-content-between align-items-center">
              <div
                style={{ marginLeft: "auto", marginRight: "auto" }}
                className="mt-3"
              >
                <h2>EXTRACT BP CODE</h2>
              </div>
              <ModalClose handleClose={handleClose} />
            </div>
          </Modal.Title>
          <Modal.Body>
            <div>
              <Form onSubmit={downloadExcel}>
                <Form.Group>
                  <Form.Label htmlFor="customerName" className="new-form">
                    Customer Name
                    <span style={{ color: "red" }}>&nbsp;*</span>
                  </Form.Label>
                  <Form.Control
                    as="input"
                    id="customerName"
                    name="customerName"
                    required
                    value={customerValue}
                    defaultValue={customerValue}
                    onChange={(e) => setCustomerValue(e.target.value)}
                  />
                </Form.Group>
                {validated && !customerValue && throwRequired("Customer Name")}
                <Form.Group className="mt-3">
                  <Form.Label htmlFor="Country" className="new-form">
                    Country
                  </Form.Label>
                  <Form.Control
                    as={"input"}
                    className="form-inputbox"
                    id="Country"
                    name="Country"
                    value={countryValue}
                    onChange={(e) => setCountryValue(e.target.value)}
                  />
                </Form.Group>
                <div className="d-flex justify-content-center">
                  <Button
                    type="button"
                    onClick={downloadExcel}
                    className="mt-4"
                  >
                    <span className="px-2">Download</span>
                    {isLoading ? <Spinner animation="border" /> : null}
                  </Button>
                </div>
              </Form>
            </div>
          </Modal.Body>
        </Modal>
      )}
      <Card>
        <Card.Title className="d-flex justify-content-start">
          <h3 className="titles">{title}</h3>
        </Card.Title>
        <Card.Body>
          <div className="d-flex justify-content-between">
            <span>Extract BP Codes as per Scope</span>

            <span>
              <IconWorldDownload
                color="#BD0000"
                id="close-btn"
                onClick={handleCustomerDetails}
              />
            </span>
          </div>
          <div className="d-flex justify-content-between mt-3">
            <span className={isPolPodEnable ? "" : "text-muted"}>
              Extract Sample POL-POD pairs
              {/* <span data-bs-toggle="tooltip" data-bs-placement="top" title="Frighted product" style={{marginLeft: "10px"}}>
               <input
                  type="checkbox"
                  aria-label="frighted checkbox"
                  id="isFrighted"
                  name="isFrighted"
                  className="form-check-input"
                  style={{borderColor: isPolPodEnable?"black":"grey"}}
                  onChange={(e) => handleCheckBoxChange(e)}
                  disabled={!isPolPodEnable}
                />
              </span> */}
            </span>
            <span>
              {/* <input
                  type="checkbox"
                  aria-label="frighted checkbox"
                  id="isFrighted"
                  name="isFrighted"
                  className="form-check-input"
                  style={{borderColor: isPolPodEnable?"black":"grey",marginLeft: "10px"}}
                  onChange={(e) => handleCheckBoxChange(e)}
                  disabled={!isPolPodEnable}
                /> */}
              {/* <IconWorldDownload
                color={isPolPodEnable ? "#BD0000" : "grey"}
                id={isPolPodEnable ? "close-btn" : "close-btn-none"}
                onClick={downloadPolPodExcell}
              /> */}
            </span>
          </div>
          <div className="d-flex justify-content-between">
            <div
              className="d-flex form-check form-switch"
              data-bs-toggle="tooltip"
              data-bs-placement="top"
              title="Default as No"
            >
              <label className="text-muted">
                <small>FMC contract for pol-pod Extraction:</small>
              </label>
              <input
                type="checkbox"
                aria-label="frighted checkbox"
                role="switch"
                id="isFrighted"
                name="isFrighted"
                className="form-check-input"
                style={{
                  borderColor: isPolPodEnable ? "none" : "grey",
                  marginLeft: "10px",
                }}
                onChange={(e) => handleCheckBoxChange(e)}
                disabled={!isPolPodEnable}
              />
            </div>
            <span className="d-flex justify-content-end">
              {isPolPodLoading ? (
                <Spinner animation="border" className="me-3" />
              ) : (
                <IconWorldDownload
                  color={isPolPodEnable ? "#BD0000" : "grey"}
                  id={isPolPodEnable ? "close-btn" : "close-btn-none"}
                  onClick={downloadPolPodExcell}
                />
              )}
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
    isEnrichmentProductsListLoading,
    setterPlatformLoader,
    blockEnrichmentProduct,
    displayEnrichmentComments,
    // notification
    sendNotification,
    getPolPodNotifyAttachment,
    handleReduceElement,
    attachmentedFileCollectionData,
    isPolPodEnable,
    isCompleted,
    notifiedStatus,
    skipNotifyEmail
  } = useEnrichmentContext();
  const {
    platformEmail,
    representativeEmail,
    customerName,
    customerBpCode,
    customerApCode,
    platformApCode,
    status,
    notifiedAt,
  } = getEnrichmentIdData;
  const [isHovered, setIsHovered] = useState(false);
  const [isSelected, setIsSelected] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isHover, hoverProps] = useHover();
  const [isModal, setIsModal] = useState(false);
  const [isEmailModal, setIsEmailModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [blockModal, setBlockModal] = useState(false);
  const [cancelModal, setCancelModal] = useState(false);
  const [unBlockModal, setUnBlockModal] = useState(false);
  const [skipIsTrue, setSkipIsTrue] = useState(true);
  const [requestId, setRequestId] = useState("");
  const [productId, setProductId] = useState("");
  const [isPolPodLoading, setIsPolPodLoading] = useState(false);
  const [isFileDownload, setIsFileDownload] = useState(false);
  const { id } = useParams();
  const { hasPermission, hasAnyPermission } = useAuthValidator();
  const hasProjectFullAccess = hasAnyPermission(["PROJECTS_FULLACCESS"]);
  const defaultPaginationRange = "0-7";
  const handleMessageSetupAPI = (req) => {
    if (displayCustomerAPCodeDetails.code) {
      messageSetupAPI({
        requestId: req.requestId,
        productId: req.productId,
        userId: getUserId(),
      });
    } else {
      notify("Please wait for AP Code...", "red");
    }
  };

  const handleGroupLevel1 = (req) => {
    if (displayCustomerAPCodeDetails.code) {
      getGroupingLevelExisitingList(
        {
          requestId: req.requestId,
          productId: req.productId,
          partnerCode: displayCustomerAPCodeDetails.code,
        },
        defaultPaginationRange
      );
      setRequestId(req.requestId);
      setProductId(req.productId);
    } else {
      notify("Please wait for Customer details...", "red");
    }
  };

  const handleGroupLevel2 = (req) => {
    if (displayCustomerAPCodeDetails.code) {
      partnerCodesGroupingforPlatform({
        requestId: req.requestId.toString(),
        productId: req.productId.toString(),
        partnerCodes: displayCustomerAPCodeDetails.code,
        userId: getUserId(),
      });
    } else {
      notify("Please wait to fetch the AP code...", "red");
    }
  };

  const handleModal = () => {
    setIsModal(true);
  };
  const handleCloseModal = () => {
    setIsModal(false);
    setSkipIsTrue(false);
  };
  const SetupButton = ({
    label = "",
    isDisabled = false,
    varient = "primary",
    req = {},
    index,
    type,
  }) => {
    // setSelectedRow(()=>{index})
    const handleButtonClick = () => {
      setSelectedRow(index);
      switch (type) {
        case 1:
          handleMessageSetupAPI(req);
          break;
        case 2:
          handleGroupLevel1(req);
          handleModal();
          break;
        case 3:
          handleGroupLevel2(req);
          break;
      }
    };
    return (
      <>
        {type === 2 && isModal && (
          <ExistingGroupingModal
            itemsPerPage={8}
            onClose={handleCloseModal}
            ids={{ reqId: requestId, prodId: productId }}
            skip={skipIsTrue}
          />
        )}
        <Button
          variant={varient}
          size="xl"
          className="btn btn-block"
          disabled={
            isDisabled ||
            !displayCustomerAPCodeDetails?.code ||
            !hasProjectFullAccess
          }
          // onClick={()=>messageSetupAPI({requestId: req.requestId, productId: req.productId, userId: 1001})}
          onClick={handleButtonClick}
        >
          {label}
        </Button>
      </>
    );
  };

  const handleLoader = () => {
    return <SetupLoader />;
  };

  const handleChecks = ({ type, req = {}, disabled = false }) => {
    const handleUpdateOption = () => {
      switch (type) {
        case 2:
          setSkipIsTrue(true);
          if (displayCustomerAPCodeDetails.code) {
            if (!disabled) {
              handleGroupLevel1(req);
              handleModal();
            }
            break;
          } else {
            notify("Customer Details Loading Please wait..", "red");
          }
        default:
          break;
      }
    };
    return (
      <>
        {type === 2 && isModal && (
          <ExistingGroupingModal
            itemsPerPage={8}
            onClose={handleCloseModal}
            ids={{ reqId: requestId, prodId: productId }}
            skip={true}
          />
        )}
        <IconChecks color={disabled ? `gray` : `green`} />
        {type === 2 &&
          (hasProjectFullAccess ? (
            <IconSquareRoundedPlusFilled
              size={20}
              id={disabled ? "close-btn-none" : "close-btn"}
              onClick={() => handleUpdateOption()}
              style={{ color: disabled ? "gray" : "red" }}
            />
          ) : (
            <IconSquareRoundedPlusFilled
              size={20}
              id={"close-btn-none"}
              style={{ color: "gray" }}
            />
          ))}
      </>
    );
  };

  const handleBlockClose = () => {
    setBlockModal(false);
  };
  const handleCancelClose = () => {
    setCancelModal(false);
  };
  const handleUnblockClose = () => {
    setUnBlockModal(false);
  };
  const handleClose = () => {
    setDeleteModal(false);
  };
  const handleFeatureOption = (str, prodId, reqId) => {
    switch (str) {
      case "block":
        setBlockModal(true);
        // blockEnrichmentProduct(body)
        // new try:
        setProductId(prodId);
        setRequestId(reqId);
        break;
      case "cancel":
        setCancelModal(true);

        setProductId(prodId);
        setRequestId(reqId);
        break;
      case "Unblock":
        setProductId(prodId);
        setRequestId(reqId);
        setUnBlockModal(true);
        break;
      default:
        break;
    }
  };

  const downloadPolPodExcell = async () => {
    if (platformApCode && customerApCode) {
      setIsFileDownload(false);
      setIsPolPodLoading(true);
      try {
        const response = await axios.get(
          "http://localhost:4000/api/apienrichment/pairs/notify/extraction",
          {
            params: {
              Name: customerName,
              // CustomerApCode: customerApCode,
              CustomerApCode: "0007143685",
              UserId: getUserId(),
              RequestId: id,
              // PartnerCode: platformApCode,
              PartnerCode: "0006619696",
              // FmcContract: isFrighted,
              FmcContract: "N",
            },
          }
        );
        setIsFileDownload(true);
        setIsPolPodLoading(false);
      } catch (error) {
        console.error("Error downloading POL-POD Excel file:", error);
        // Assuming error.response.data is a blob
        const reader = new FileReader();
        setIsPolPodLoading(false);
        reader.onload = function () {
          const text = reader.result; // This will be the blob data as a string

          const jsonError = JSON.parse(text);
          notify(jsonError.errors[0], "red");
        };
        reader.readAsText(error.response.data);
      }
    } else {
      if (!platformApCode && !customerApCode) {
        notify("Platform & Customer AP Code not found", "red");
      } else if (!customerApCode) {
        notify("Customer AP Code not created", "red");
      } else {
        notify("Platform AP Code not created", "red");
      }
    }
  };
  const handleNotify = () => {
    // setTimeout(()=>{
    //   setIsHovered(true)
    //   const audio = new Audio(notifyBell);
    //   audio.play();
    // },2500)
    setIsEmailModal(true);
    sendNotification({ id });
    if (attachmentedFileCollectionData.length < 1 && isPolPodEnable) {
      // test request
      // getPolPodNotifyAttachment({
      //         Name: customerName,
      //         CustomerApCode: "0007143685",
      //         UserId: getUserId(),
      //         RequestId: id,
      //         PartnerCode: "0006619696",
      //         Storage: true,
      //         FmcContract: "N",
      //        })
      getPolPodNotifyAttachment({
        Name: customerName,
        CustomerApCode: customerApCode,
        UserId: getUserId(),
        RequestId: id,
        PartnerCode: platformApCode,
        Storage: true,
        FmcContract: "N",
      });
      getPolPodNotifyAttachment({
        Name: customerName,
        CustomerApCode: customerApCode,
        UserId: getUserId(),
        RequestId: id,
        PartnerCode: platformApCode,
        Storage: true,
        FmcContract: "Y",
      });
    }
  };

  const handleSkipNotify = ()=>{
    skipNotifyEmail({ id }); 
  }

  const handleNotifyClose = () => {
    setIsEmailModal(false);
    handleReduceElement("attachmentedFileCollectionData", []);
  };

  useEffect(() => {
    displayEnrichmentProducts(id);
  }, [id]);

  useEffect(() => {
    if (showAlert) {
      notify(alertMsg[0], setColor);
      displayEnrichmentProducts(id);
      // displayEnrichmentComments(id);
    }
  }, [showAlert]);

  return (
    <>
      {blockModal && (
        <ReasonModal
          type="Block"
          onClose={() => {
            handleBlockClose();
          }}
          reason="block"
          ids={{ reqId: requestId, prodId: productId }}
        />
      )}
      {cancelModal && (
        <ReasonModal
          type="Cancell"
          onClose={() => {
            handleCancelClose();
          }}
          reason="cancel"
          ids={{ reqId: requestId, prodId: productId }}
        />
      )}
      {unBlockModal && (
        <ReasonModal
          type="Unblock"
          onClose={() => {
            handleUnblockClose();
          }}
          reason="unblock"
          ids={{ reqId: requestId, prodId: productId }}
        />
      )}
      {isEmailModal && (
        <EmailDraft
          onClose={handleNotifyClose}
          to={platformEmail}
          cc={representativeEmail}
          bcc={null}
          subject={{
            customerName: customerName,
            customerBpCode: customerBpCode,
          }}
        />
      )}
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
              {/* {isEnrichmentProductsListLoading ? (
                 <Button variant="secondary" disabled>
                  Notify <IconBellFilled size={20} />
                </Button>
              ):
              (hasProjectFullAccess && notifiedAt === undefined && status === "Completed") ? ( 
                <Button variant="primary" onClick={()=>handleNotify()}>
                  Notify
                  {isHover ? (
                    <IconBellRingingFilled size={20} />
                  ) : (
                      isHovered ? (
                        <IconBellRingingFilled size={20} />
                      ):(
                        <IconBellFilled size={20} />
                      )
                    )}
                </Button>
              ): (
               {notifiedAt ? (
                 <Button variant="secondary" disabled>
                 Notify <IconBellFilled size={20} />
                 </Button>
               ):(
                 <Button variant="secondary" disabled>
                 Notify <IconBellFilled size={20} />
                 </Button>
                )}
              )
              } */}
              {isEnrichmentProductsListLoading ? (
                <Button variant="secondary" disabled>
                  Notify 
                  <span className="px-2">
                    <Spinner animation="border" size="sm" />
                  </span>
                </Button>
              ) : (hasProjectFullAccess &&
                notifiedAt === undefined &&
                notifiedStatus === "Y") || isCompleted ? (
                <Button variant="primary" onClick={() => handleNotify()}>
                  Notify 
                  {isHover ? (
                    <IconBellRingingFilled size={20} />
                  ) : isHovered ? (
                    <IconBellRingingFilled size={20} />
                  ) : (
                    <IconBellFilled size={20} />
                  )}
                </Button>
              ) : notifiedAt ? (
                <Button variant="secondary" disabled>
                  Notified
                  <span className="px-1">
                    <IconChecks size={20} />
                  </span>
                </Button>
              ) : (
                <Button variant="secondary" disabled>
                  Notify
                  <IconBellFilled size={20} />
                </Button>
              )}
            </div>
          </div>
        </Card.Title>
        <Card.Body>
          {/* <Table className="table card-table table-vcenter table-hover table-bordered" style={{display: "block",width:"100%"}} > */}
          <div
            className="table-container"
            style={{
              maxHeight: "300px",
              overflowY: "scroll",
              // overflow:
              //   displayEnrichmentProductsList.length <= 3 ? "visible" : "hidden",
            }}
          >
            <Table
              className={`table card-table table-vcenter table-bordered ${
                !isEnrichmentProductsListLoading && "table-hover"
              }`}
              style={{ overflowX: "hidden" }}
            >
              <thead
                style={{
                  position: "sticky",
                  top: "0",
                  zIndex: "1",
                  background: "white",
                  fontSize: "6px",
                }}
              >
                <tr>
                  <th>REQ</th>
                  <th className="px-5">API</th>
                  <th>LEAD</th>
                  <th>STATUS</th>
                  <th>GROUPING LEVEL</th>
                  <th>MESSAGE</th>
                  <th>PARTNER GROUPING</th>
                  <th>PLATFORM GROUPING</th>
                  {id.status !== "Go Live" && (
                    <th style={{ width: "1px" }}></th>
                  )}
                </tr>
              </thead>
              {/* <tbody style={{overflowY:"scroll",height: "500px",display:"block",width:"100%",tableLayout:"fixed"}}> */}
              <tbody style={{ overflowX: "auto" }}>
                {isEnrichmentProductsListLoading &&
                  displayEnrichmentProductsList.length === 0 && (
                    <>
                      {/* <tr className="text-center mt-3">
                  <td colSpan={11}>
                    <div className="loader"></div>
                  </td>
                </tr> */}
                      <tr>
                        <td
                          colSpan="7"
                          style={{ position: "relative", overflow: "hidden" }}
                        >
                          <div
                            style={{
                              position: "relative",
                              top: "50%",
                              left: "50%",
                            }}
                          >
                            <span className="loader"></span>
                            {/* <div className="setup-loader"></div> */}
                          </div>
                          {/* Loading... */}
                        </td>
                      </tr>
                    </>
                  )}
                {displayEnrichmentProductsList.map((id, index) => {
                  return (
                    <tr key={index}>
                      <td>{handleReqIconStatus({ status: id.status })}</td>
                      <td>{id.productName}</td>
                      <td
                        data-bs-toggle="tooltip"
                        data-bs-placement="top"
                        title={id.lead}
                        style={{ position: "relative" }}
                      >
                        <div
                          className="avatar-list avatar-list-stacked d-flex justify-content-center align-content-center"
                          style={{
                            zIndex: 0,
                            position: "absolute",
                            top: "10px",
                          }}
                        >
                          {/* {id.lead} */}
                          {handleLeads(id.lead.split(","))}
                        </div>
                      </td>
                      <td>
                        {/* {id.status} */}
                        {handleStatus(id.status)}
                      </td>
                      {/* user grouping level */}
                      <td>
                        <ThreeStateToggle/>
                      </td>
                      {/* message setup */}
                      <td
                        className="text-center"
                        data-bs-toggle="tooltip"
                        data-bs-placement="top"
                        title={`${id.prdMessageSetupAt || ""}`}
                      >
                        {setterLoader && index === selectedRow
                          ? handleLoader()
                          : id.isSetupRequired === "Y"
                          ? id.prdMessageSetupAt === ""
                            ? id.cancelledAt !== "" ||
                              id.productBlocked === "Y" ||
                              getEnrichmentIdData.status === "Cancelled"
                              ? SetupButton({
                                  label: "Setup",
                                  isDisabled: true,
                                })
                              : SetupButton({
                                  label: "Setup",
                                  req: id,
                                  index: index,
                                  type: 1,
                                })
                            : id.cancelledAt !== "" || id.productBlocked === "Y"
                            ? handleChecks({ type: 1, disabled: true })
                            : handleChecks({ type: 1 })
                          : SetupButton({ label: "Setup", isDisabled: true })}
                        {/* {renderLoaderOrSetupButton(index, selectedRow, id, getEnrichmentIdData, setterLoader)} */}
                      </td>
                      {/* customer grouping*/}
                      <td
                        className="text-center"
                        data-bs-toggle="tooltip"
                        data-bs-placement="top"
                        title={`${id.prdCustomerGroupingAt || ""}`}
                      >
                        {/* {id.prdMessageSetupAt !== "" ? id.prdCustomerGroupingAt === "" ? SetupButton("Clickme") : "view" : SetupButton("Group L1",true,"danger")} */}
                        {setCustomerLoader && index === selectedRow
                          ? handleLoader()
                          : id.prdMessageSetupAt !== ""
                          ? id.prdCustomerGroupingAt === "" //not yet done
                            ? id.cancelledAt !== "" || id.productBlocked === "Y"
                              ? SetupButton({
                                  label: "Group L1",
                                  isDisabled: true,
                                  varient: "danger",
                                })
                              : SetupButton({
                                  label: "Group L1",
                                  isDisabled: false,
                                  varient: "danger",
                                  index: index,
                                  type: 2,
                                  req: {
                                    productId: id.productId,
                                    partnerCode:
                                      displayCustomerAPCodeDetails.code,
                                    requestId: id.requestId,
                                  },
                                })
                            : id.cancelledAt !== "" || id.productBlocked === "Y"
                            ? handleChecks({ type: 2, disabled: true })
                            : handleChecks({
                                type: 2,
                                req: {
                                  productId: id.productId,
                                  partnerCode:
                                    displayCustomerAPCodeDetails.code,
                                  requestId: id.requestId,
                                },
                              })
                          : SetupButton({
                              label: "Group L1",
                              isDisabled: true,
                              varient: "danger",
                            })}
                      </td>
                      {/* partner grouping*/}
                      <td
                        className="text-center"
                        data-bs-toggle="tooltip"
                        data-bs-placement="top"
                        title={`${id.prdPlatformGroupingAt || ""}`}
                      >
                        {/* {id.prdMessageSetupAt !== "" ? id.prdPartnerGroupingAt === "" ? SetupButton("Clickme") : "view" : SetupButton("Group L2",true,"danger")} */}
                        {setterPlatformLoader && index === selectedRow
                          ? handleLoader()
                          : // : id.prdMessageSetupAt !== ""
                          // ? id.prdPartnerGroupingAt !== "" && id.cancelledAt === "" && id.productBlocked !== "Y"
                          //   ? handleChecks({ type: 3 })
                          //   : id.prdCustomerGroupingAt
                          //   ? SetupButton({
                          //       label: "Group L2",
                          //       isDisabled: false,
                          //       varient: "danger",
                          //       index: index,
                          //       type: 3,
                          //       req: {
                          //         productId: id.productId,
                          //         partnerCodes:
                          //           displayCustomerAPCodeDetails.code,
                          //         requestId: id.requestId,
                          //       },
                          //     })
                          //   : SetupButton({
                          //       label: "Group L2",
                          //       isDisabled: true,
                          //       varient: "danger",
                          //     })
                          // : id.prdCustomerGroupingAt === "" ? SetupButton({
                          //     label: "Group L2",
                          //     isDisabled: true,
                          //     varient: "danger",
                          //   }) : handleChecks({type:3, disabled: true})
                          id.prdMessageSetupAt !== "" &&
                            id.prdCustomerGroupingAt !== ""
                          ? id.prdPartnerGroupingAt === "" //not yet done
                            ? id.cancelledAt !== "" || id.productBlocked === "Y"
                              ? SetupButton({
                                  label: "Group L2",
                                  isDisabled: true,
                                  varient: "danger",
                                })
                              : SetupButton({
                                  label: "Group L2",
                                  isDisabled: false,
                                  varient: "danger",
                                  index: index,
                                  type: 3,
                                  req: {
                                    productId: id.productId,
                                    partnerCodes:
                                      displayCustomerAPCodeDetails.code,
                                    requestId: id.requestId,
                                  },
                                })
                            : id.cancelledAt !== "" || id.productBlocked === "Y"
                            ? handleChecks({ type: 3, disabled: true })
                            : handleChecks({ type: 3 })
                          : SetupButton({
                              label: "Group L2",
                              isDisabled: true,
                              varient: "danger",
                            })}
                      </td>
                      {id.status !== "Go Live"  || 
                       getEnrichmentIdData.status !== "Cancelled"   ? (
                        <td>
                          {id.status !== "No setup Required" ? (

                          (id.cancelledAt === "" && (
                            <Dropdown>
                              <Dropdown.Toggle
                                variant="outline"
                                id="dropdown-basic"
                              >
                                <IconDots
                                  size={10}
                                  role="button"
                                  className="custom-dropdown product-list"
                                />
                              </Dropdown.Toggle>
                              <Dropdown.Menu
                                style={{
                                  position: "absolute",
                                  whiteSpace: "normal",
                                }}
                                className="small-width"
                              >
                                {id.productBlocked === "N" && (
                                  <Dropdown.Item
                                    href="#"
                                    className="small-width"
                                    disabled={!hasProjectFullAccess}
                                    onClick={() =>
                                      handleFeatureOption(
                                        "block",
                                        id.productId,
                                        id.requestId
                                      )
                                    }
                                  >
                                    <IconCloudLock
                                      size={20}
                                      color={
                                        hasProjectFullAccess ? "black" : "grey"
                                      }
                                    />{" "}
                                    &nbsp;Block
                                  </Dropdown.Item>
                                )}
                                {id.productBlocked === "Y" && (
                                  <Dropdown.Item
                                    href="#"
                                    className="small-width"
                                    disabled={!hasProjectFullAccess}
                                    onClick={() =>
                                      handleFeatureOption(
                                        "Unblock",
                                        id.productId,
                                        id.requestId
                                      )
                                    }
                                  >
                                    <IconCloudLockOpen
                                      size={25}
                                      color={
                                        hasProjectFullAccess ? "black" : "grey"
                                      }
                                    />{" "}
                                    &nbsp;Unblock
                                  </Dropdown.Item>
                                )}
                                <Dropdown.Item
                                  href="#"
                                  className="small-width"
                                  disabled={!hasProjectFullAccess}
                                  onClick={() =>
                                    handleFeatureOption(
                                      "cancel",
                                      id.productId,
                                      id.requestId
                                    )
                                  }
                                >
                                  <IconTrash
                                    size={20}
                                    color={
                                      hasProjectFullAccess ? "black" : "grey"
                                    }
                                  />
                                  &nbsp;&nbsp;Cancel
                                </Dropdown.Item>
                              </Dropdown.Menu>
                            </Dropdown>
                          ))
                        ) : (
                          <td></td>
                        )}
                        </td>
                      ) : (
                        <td></td>
                      )}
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
