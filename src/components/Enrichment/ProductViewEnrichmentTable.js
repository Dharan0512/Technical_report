import React, { useState, useEffect, useCallback } from "react";
import { useEnrichmentContext } from "../../context/enrichmentContext/enrichmentContext";
import {
  Button,
  Card,
  Dropdown,
  Form,
  Modal,
  Spinner,
  Table,
} from "react-bootstrap";
import { debounce } from "lodash";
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
  IconPlayerSkipForward,
  IconPlayerSkipForwardFilled,
} from "@tabler/icons-react";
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
import CustomModal from "../Common/Modal/CustomModal";
import CustomModalBody from "../Common/Modal/CustomModalBody";
import ModalHeader from "../Common/Modal/ModalHeader";

const AUTOCLOSE = 3000;
const notify = (message, type = null) => {
  if (type === "red") {
    toast.error(message, { theme: "colored", autoClose: AUTOCLOSE });
  } else {
    toast.success(message, { theme: "colored", autoClose: AUTOCLOSE });
  }
};
const ProductViewEnrichmentTable = ({ title }) => {
  const {
    getEnrichmentIdData,
    getEnrichmentRequestById,
    displayEnrichmentProducts,
    displayEnrichmentProductsList,
    messageSetupAPI,
    getGroupingLevelExisitingList,
    partnerCodesGroupingforPlatform,
    displayCustomerAPCodeDetails,
    showAlert,
    alertMsg,
    setColor,
    setterLoader,
    setCustomerLoader,
    isEnrichmentProductsListLoading,
    isExtractionLoading,
    setterPlatformLoader,
    // notification
    sendNotification,
    skipNotifyEmail,
    getPolPodNotifyAttachment,
    handleReduceElement,
    attachmentedFileCollectionData,
    isPolPodEnable,
    isUpdateProductsGroupingLevelLoading,
    selectedRowsIndex,
    isSkipLoading,
    loadingMessageSetupRows,
    loadingPlatformGroupingRows,
    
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
    notifiedStatus,
    skipped,
  } = getEnrichmentIdData;
  const [isHovered, setIsHovered] = useState(false);
  const [isSelected, setIsSelected] = useState(false);
  const [selectedRow, setSelectedRow] = useState([]);
  const [isHover, hoverProps] = useHover();
  const [isHoverSkip,hoverPropsSkip] = useHover();
  const [isModal, setIsModal] = useState(false);
  const [isEmailModal, setIsEmailModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [blockModal, setBlockModal] = useState(false);
  const [cancelModal, setCancelModal] = useState(false);
  const [unBlockModal, setUnBlockModal] = useState(false);
  const [skipIsTrue, setSkipIsTrue] = useState(true);
  const [requestId, setRequestId] = useState("");
  const [productId, setProductId] = useState("");
  const [hkPlafromGrouping,setHKPlatformGrouping] = useState(false);
  const [isPolPodLoading, setIsPolPodLoading] = useState(false);
  const [isFileDownload, setIsFileDownload] = useState(false);
  const [skipConfirmationModal,setSkipConfirmationModal] = useState(false);
  const [tempAPCodeDetails,setTempApCodeDetails] = useState({})
  const { id } = useParams();
  const { hasPermission, hasAnyPermission } = useAuthValidator();
  const hasProjectFullAccess = hasAnyPermission(["PROJECTS_FULLACCESS"]);
  const defaultPaginationRange = "0-7";
  const handleMessageSetupAPI = (req,index) => {
    if (true || displayCustomerAPCodeDetails.codes) {
      messageSetupAPI({
        requestId: req.requestId,
        productId: req.productId,
        userId: getUserId(),
        index: index,
      })
    } else {
      notify("Please wait for AP Code...", "red");
    }
  };

  const handleGroupLevel1 = (req,partnerCode) => {
    if (partnerCode === platformApCode || displayCustomerAPCodeDetails.code) {
      setHKPlatformGrouping(partnerCode === platformApCode)
      getGroupingLevelExisitingList(
        {
          requestId: req.requestId,
          productId: req.productId,
          // partnerCode: isLayer1 ? platformApCode:displayCustomerAPCodeDetails.code,
          partnerCode: partnerCode,
        },
        defaultPaginationRange
      );
      setRequestId(req.requestId);
      setProductId(req.productId);
    } else {
        notify("Please wait for Customer details...", "red");
    }
  };

  const handleGroupLevel2 = (req,index,apCode) => {
    console.log("displayCustomerAPCodeDetails",displayCustomerAPCodeDetails,tempAPCodeDetails);
    if (displayCustomerAPCodeDetails?.code || tempAPCodeDetails?.code) {
      partnerCodesGroupingforPlatform({
        requestId: req.requestId.toString(),
        productId: req.productId.toString(),
        partnerCodes: apCode,
        userId: getUserId(),
        index: index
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
    const handleButtonClick =  () => {
      // setSelectedRow(index); // handle the selected row as array append the index in the array
      setSelectedRow((prevSelectedRows)=> [...prevSelectedRows, index])
      switch (type) {
        case 1:
           handleMessageSetupAPI(req,index)
          break;
        case 2:
          handleGroupLevel1(req,req.partnerCode);
          handleModal();
          break;
        case 3:
          handleGroupLevel2(req,index);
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
            isLayer1={hkPlafromGrouping}
          />
        )}
        <Button
          variant={varient}
          size="xl"
          className="btn btn-block"
          disabled={
            isDisabled ||
            !displayCustomerAPCodeDetails?.code && req?.layer === "2" || //false
            !displayCustomerAPCodeDetails?.code && req?.layer === "1" || 
            !hasProjectFullAccess
          }
          key={index}
          // onClick={()=>messageSetupAPI({requestId: req.requestId, productId: req.productId, userId: 1001})}
          onClick={handleButtonClick}
        >
          {label}
        </Button>
      </>
    );
  };

  const SetupButtonNewVersion = useCallback(({
    label = "",
    isDisabled = false,
    variant = "primary",
    req = {},
    index,
    isMessageSetupSuccess,
  }) => {
    const handleSetupButtonClick = () => {
      handleMessageSetupAPI(req, index);
    };

    return (
      <>
        {isMessageSetupSuccess || loadingMessageSetupRows[index] === "Done" ? (
          <IconChecks color={isDisabled ? "grey" : "green"} />
        ) : loadingMessageSetupRows[index] === true ? (
          <div>
            <SetupLoader />
          </div>
        ) : (
          <Button
            variant={variant}
            size="xl"
            className="btn btn-block"
            key={index}
            onClick={handleSetupButtonClick}
            disabled={isDisabled || !hasProjectFullAccess}
          >
            {label}
          </Button>
        )}
      </>
    );
  },
  [loadingMessageSetupRows])




 const PlatformGroupingButtonLayer2 = useCallback(
  ({
    label = "",
    isDisabled = false,
    variant = "danger",
    req = {},
    index,
    apCode,
    isGroupingSuccess,
  }) => {
    const handleGroupingButtonClick = (apCode) => {
      handleGroupLevel2(
        {
          productId: req?.productId,
          partnerCodes: displayCustomerAPCodeDetails.code,
          requestId: req?.requestId,
        },
        index,
        apCode?.code
      );
    };

    return (
      <>
      {isGroupingSuccess || loadingPlatformGroupingRows[index] === "Done" ? (
        <IconChecks color={isDisabled ? "grey" : "green"} />
      ):loadingPlatformGroupingRows[index] === true ? (
        <div>
          <SetupLoader/>
        </div>
      ):(
        <Button
           variant={variant}
            size="xl"
            className="btn btn-block"
            key={index}
            onClick={()=>handleGroupingButtonClick(apCode)}
            disabled={isDisabled || !hasProjectFullAccess}
        >
          {label}
        </Button>
      )
    }
      </>
    )
  },
  [loadingPlatformGroupingRows]
);
  const handleLoader = (index) => {
    return <SetupLoader />;
  };

  const handleChecks = ({ type, req = {}, disabled = false }) => {
    const handleUpdateOption = () => {
      switch (type) {
        case 2:
          setSkipIsTrue(true);
        if (req.partnerCode === platformApCode || displayCustomerAPCodeDetails.code) {
            if (!disabled) {
              handleGroupLevel1(req,req.partnerCode);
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
            isLayer1={hkPlafromGrouping}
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

  const handleSkipNotify = ()=>{
    setSkipConfirmationModal(true);
    // skipNotifyEmail({mappedId: id,userId:getUserId()})
  }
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

  const handleNotifyClose = () => {
    setIsEmailModal(false);
    handleReduceElement("attachmentedFileCollectionData", []);
  };

  const renderContent = (id,index) => {
  // Call handleLoader if all the conditions are true
  if (setterLoader && isUpdateProductsGroupingLevelLoading && selectedRowsIndex.includes(index)) {
    handleLoader();
  }

  if (!setterLoader && !isUpdateProductsGroupingLevelLoading && !selectedRowsIndex.includes(index) &&
      id.layer === "2" && id.isSetupRequired === "Y") {

    if (id.prdMessageSetupAt === "") {
      if (id.cancelledAt !== "" || id.productBlocked === "Y" || getEnrichmentIdData.status === "Cancelled") {
        return SetupButton({ label: "Setup", isDisabled: true });
      } else {
        return SetupButton({ label: "Setup", req: { ...id, layer: "2" }, index: index, type: 1 });
      }
    } else {
      if (id.cancelledAt !== "" || id.productBlocked === "Y") {
        return handleChecks({ type: 1, disabled: true });
      } else {
        return handleChecks({ type: 1 });
      }
    }
  }

  // Default case
  if(id.isSetupRequired === "N"){
    SetupButton({ label: "Setup", isDisabled: true });
  }
};

  useEffect(() => {
    displayEnrichmentProducts(id);
  }, [id]);

  useEffect(() => {
    if (showAlert) {
        notify(alertMsg[0], setColor);
      if(isSkipLoading && setColor === "green"){
        getEnrichmentRequestById(id)
        setSkipConfirmationModal(false)
      }
      displayEnrichmentProducts(id);
    }
  }, [showAlert]);

  useEffect(()=>{
    console.log("display useeffect apcode",displayCustomerAPCodeDetails);
    setTempApCodeDetails(displayCustomerAPCodeDetails)
  },[displayCustomerAPCodeDetails])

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
      {skipConfirmationModal && (
        <CustomModal show onHide={()=>setSkipConfirmationModal(false)} 
      aria-labelledby="contained-modal-title-vcenter"
      size="sm" 
      centered
      backdrop="static">
      <ModalHeader title={"Skip Notification Confirmation"} onClose={()=>setSkipConfirmationModal(false)}/>
  <CustomModalBody>
  <div className='d-flex justify-content-center align-items-center'>
    <span>{"Do you want to skip this notification?"}</span> {/* Added a question mark */}
  </div>
  <div className='d-flex justify-content-center mt-5'>
    <Button 
      variant='danger' 
      onClick={() => skipNotifyEmail({ mappedId: id, userId: getUserId() })}
    >
      Confirm &nbsp;
      {isSkipLoading && (
        <Spinner as="span" animation="border" size="sm" />
      )}
    </Button>
  </div>
</CustomModalBody>

    </CustomModal>
      )}
      <Card>
        <Card.Title>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <h3 className="titles" style={{ alignSelf: "flex-start" }}>
              {title}
            </h3>
            <div
              style={{ alignSelf: "flex-end", marginRight: "10px" }}
            >
              {isEnrichmentProductsListLoading && isExtractionLoading ? (
                <Button variant="secondary" disabled>
                  Notify
                  <span className="px-2">
                    <Spinner animation="border" size="sm" />
                  </span>
                </Button>
              ) : hasProjectFullAccess &&
                notifiedAt === undefined &&
                notifiedStatus === "Y" && skipped !== "Y" ? (
                <Card variant="primary" className="d-flex flex-row align-items-center mb-0" >
                  {/* <h3 className="inline-flex mb-0 pt-1">NOTIFY</h3> */}
                  <Button variant="primary" onClick={()=>handleNotify()} className="mx-2"
                                 {...hoverProps} 
                    >SEND
                  {isHover ? (
                    <IconBellRingingFilled size={20} />
                  ) : isHovered ? (
                    <IconBellRingingFilled size={20} />
                  ) : (
                    <IconBellFilled size={20} />
                  )}
                  
                  </Button>
                  <Button variant="danger"{...hoverPropsSkip} onClick={()=>handleSkipNotify()}>SKIP
                  {isSkipLoading ? (
                    <span className="px-1">
                      <Spinner animation="border" size="sm" />
                    </span>
                      ) : isHoverSkip ? (
                      <IconBellRingingFilled size={20} />
                      ) : (
                      <IconBellFilled size={20} />
                  )}
                  </Button>
                </Card>
              ) : (notifiedAt || skipped === "Y" ) ? (
                <Button variant="secondary" disabled>
                  {notifiedAt ? "Notified" : "Skipped"}
                  <span className="px-1">
                    <IconChecks size={20} />
                  </span>
                </Button>
              ) : (
                <></>
              )}
            </div>
          </div>
        </Card.Title>
        <Card.Body>
          {/* <Table className="table card-table table-vcenter table-hover table-bordered" style={{display: "block",width:"100%"}} > */}
          <div
            // className="table-container custom-scrollbar"
            className="table-container"
            style={{
              minHeight: "300px",
              // overflowY: "scroll",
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
                  zIndex: "2",
                  background: "white",
                  fontSize: "6px",
                }}
              >
                <tr>
                  <th>REQ</th>
                  <th className="px-5">API</th>
                  <th>LEAD</th>
                  <th className="px-5">STATUS</th>
                  <th className="px-1">GROUPING LEVEL</th>
                  <th>MESSAGE</th>
                  <th>PARTNER GROUPING</th>
                  <th>PLATFORM GROUPING</th>
                  {id.status !== "Go Live" && (
                    <th style={{ width: "0px" }}></th>
                  )}
                </tr>
              </thead>
              {/* <tbody style={{overflowY:"scroll",height: "500px",display:"block",width:"100%",tableLayout:"fixed"}}> */}
              <tbody style={{ overflowX: "auto" }}>
                {isEnrichmentProductsListLoading &&
                  displayEnrichmentProductsList.length === 0 && (
                    <>
                      <tr>
                        <td
                          colSpan="8"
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
                    <tr key={index} style={{zIndex: 100}}>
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
                      <td className="text-center">
                        {/* {id.status} */}
                        {handleStatus(id.status)}
                      </td>
                      {/* user grouping level */}
                      <td onClick={() => setIsSelected(index)}>
                        <ThreeStateToggle
                          productDetails={id}
                          defaultValue={
                            id.layer === "2" && id.isSetupRequired === "Y"
                              ? 3
                              : parseInt(id.layer)
                          }
                          isAlreadyLevelFixedOrIsDisabled={id.isSetupRequired === "N" || id.prdMessageSetupAt || id.prdPartnerGroupingAt ||
                            id.cancelledAt !== "" ||
                              id.productBlocked === "Y" ||
                              getEnrichmentIdData.status === "Cancelled" || getEnrichmentIdData.status === "Blocked"}
                              index={index}
                        />
                      </td>
                      {/* message setup */}
                      {/* <td
                        className="text-center"
                        data-bs-toggle="tooltip"
                        data-bs-placement="top"
                        title={`${id.prdMessageSetupAt || ""}`}
                      >
                        {
                        setterLoader &&
                        isUpdateProductsGroupingLevelLoading &&
                         selectedRowsIndex.includes(index)
                          ? handleLoader(index)
                          : 
                          id.layer === "2" && id.isSetupRequired === "Y"
                          ? id.prdMessageSetupAt === ""
                            ? id.cancelledAt !== "" ||
                              id.productBlocked === "Y" ||
                              getEnrichmentIdData.status === "Cancelled" || getEnrichmentIdData.status === "Blocked"
                              ? SetupButton({
                                  label: "Setup",
                                  isDisabled: true,
                                })
                              : SetupButton({
                                  label: "Setup",
                                  req: {...id,layer: "2"},
                                  index: index,
                                  type: 1,
                                })
                            : id.cancelledAt !== "" || id.productBlocked === "Y"
                            ? handleChecks({ type: 1, disabled: true })
                            : handleChecks({ type: 1 })
                          : SetupButton({ label: "Setup", isDisabled: true })
                          }

                      </td> */}
                      <td
  className="text-center"
  data-bs-toggle="tooltip"
  data-bs-placement="top"
  title={`${id.prdMessageSetupAt || ""}`}
>
  <span>
    {SetupButtonNewVersion({
      label: "Setup",
      variant: "primary",
      req: { ...id, layer: "2" },
      index: id?.id,
      isDisabled:
        id.layer === "" || id.layer === "1" || id.isSetupRequired === "N" || 
        // !id.prdMessageSetupAt ||
        id.cancelledAt !== "" ||
        id.productBlocked === "Y" ||
        getEnrichmentIdData.status === "Cancelled" ||
        getEnrichmentIdData.status === "Blocked" || !displayCustomerAPCodeDetails?.code,
      isMessageSetupSuccess: loadingMessageSetupRows[id?.id] === "Done" || id.prdMessageSetupAt,
    })}
  </span>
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
                            ? id.cancelledAt !== "" || id.productBlocked === "Y" || getEnrichmentIdData.status === "Cancelled" || getEnrichmentIdData.status === "Blocked"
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
                            : id.cancelledAt !== "" || id.productBlocked === "Y" || getEnrichmentIdData.status === "Cancelled" || getEnrichmentIdData.status === "Blocked"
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
                      {/* platform grouping*/}
                      <td
                        className="text-center"
                        data-bs-toggle="tooltip"
                        data-bs-placement="top"
                        title={`${id.prdPlatformGroupingAt || ""}`}
                      >
                        {setterPlatformLoader && selectedRowsIndex.includes(index)
                          ? handleLoader()
                          : (
                              id.layer === "1" ?
                              (id.prdPartnerGroupingAt === ""
                                ? id.cancelledAt !== "" ||
                                  id.productBlocked === "Y" || getEnrichmentIdData.status === "Cancelled" || getEnrichmentIdData.status === "Blocked"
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
                                      type: 2,
                                      req: {
                                        productId: id.productId,
                                        partnerCode:
                                          platformApCode,
                                        requestId: id.requestId,
                                      },
                                    })
                                : id.cancelledAt !== "" ||
                                id.productBlocked === "Y" ||  getEnrichmentIdData.status === "Cancelled" || getEnrichmentIdData.status === "Blocked"
                              ? handleChecks({ type: 2, disabled: true })
                              : handleChecks({ type: 2,req: {productId: id.productId,partnerCode: platformApCode,requestId: id.requestId}, })) 
                                //layer === 2 part
                              :
                             id.layer === "2" && (
                              PlatformGroupingButtonLayer2({
                                label:"Group L2",
                                req:{
                                   productId: id.productId,
                                      partnerCodes:
                                        displayCustomerAPCodeDetails.code,
                                      requestId: id.requestId,
                                },
                                isDisabled: !id?.prdMessageSetupAt || !id.prdCustomerGroupingAt || id.cancelledAt !== "" || id.productBlocked === "Y" ||
                                getEnrichmentIdData?.status === "Cancelled" ||
                                getEnrichmentIdData.status === "Blocked" ,
                                variant:"danger",
                                index:id?.id,
                                isGroupingSuccess: loadingPlatformGroupingRows[index]==="done" || id?.prdPartnerGroupingAt,
                                apCode:tempAPCodeDetails || displayCustomerAPCodeDetails
                              })
                             ) 
                              
                            //   id.layer === "2" ? (
                            //             id.prdMessageSetupAt !== "" &&
                            //                   id.prdCustomerGroupingAt !== ""
                            //                   ? id.prdPartnerGroupingAt === "" //not yet done
                            //                     ? id.cancelledAt !== "" ||
                            //                     id.productBlocked === "Y" ||  getEnrichmentIdData.status === "Cancelled" || getEnrichmentIdData.status === "Blocked"
                            //                 ? SetupButton({
                            //         label: "Group L2",
                            //         isDisabled: true,
                            //         varient: "danger",
                            //       })
                            //     : SetupButton({
                            //         label: "Group L2",
                            //         isDisabled: false,
                            //         varient: "danger",
                            //         index: index,
                            //         type: 3,
                            //         req: {
                            //           productId: id.productId,
                            //           partnerCodes:
                            //             displayCustomerAPCodeDetails.code,
                            //           requestId: id.requestId,
                            //         },
                            //       })
                            //   : id.cancelledAt !== "" ||
                            //     id.productBlocked === "Y" ||  getEnrichmentIdData.status === "Cancelled" || getEnrichmentIdData.status === "Blocked"
                            //   ? handleChecks({ type: 3, disabled: true })
                            //   : handleChecks({ type: 3 })
                            // : id.layer === "2" &&
                            //   SetupButton({
                            //     label: "Group L2",
                            //     isDisabled: true,
                            //     varient: "danger",
                            //   })): "")


                          //   ) (id.layer === "2" &&
                          // (id.prdMessageSetupAt !== "" &&
                          // id.prdCustomerGroupingAt !== ""
                          //   ? id.prdPartnerGroupingAt === "" //not yet done
                          //     ? id.cancelledAt !== "" ||
                          //       id.productBlocked === "Y"
                          //       ? SetupButton({
                          //           label: "Group L2",
                          //           isDisabled: true,
                          //           varient: "danger",
                          //         })
                          //       : SetupButton({
                          //           label: "Group L2",
                          //           isDisabled: false,
                          //           varient: "danger",
                          //           index: index,
                          //           type: 3,
                          //           req: {
                          //             productId: id.productId,
                          //             partnerCodes:
                          //               displayCustomerAPCodeDetails.code,
                          //             requestId: id.requestId,
                          //           },
                          //         })
                          //     : id.cancelledAt !== "" ||
                          //       id.productBlocked === "Y"
                          //     ? handleChecks({ type: 3, disabled: true })
                          //     : handleChecks({ type: 3 })
                          //   : id.layer === "2" &&
                          //     SetupButton({
                          //       label: "Group L2",
                          //       isDisabled: true,
                          //       varient: "danger",
                          //     }))
                            )
                            }
                        

                        {id.layer === "" 
                          ? SetupButton({
                              label: "Group L2",
                              isDisabled: true,
                              varient: "danger",
                            })
                          : null}
                      </td>
                      {
                      id.status !== "Go Live" &&
                      getEnrichmentIdData.status !== "Cancelled" && getEnrichmentIdData.status !== "Completed" && getEnrichmentIdData.status !== "Blocked" ? (
                        <td>
                          {id.status !== "No setup Required" ? (
                            id.cancelledAt === "" && (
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
                                          hasProjectFullAccess
                                            ? "black"
                                            : "grey"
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
                                          hasProjectFullAccess
                                            ? "black"
                                            : "grey"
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
                            )
                          ) : (
                            <td></td>
                          )}
                        </td>
                      ) : (
                        <td className="px-5">&nbsp;</td>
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

export default ProductViewEnrichmentTable;
