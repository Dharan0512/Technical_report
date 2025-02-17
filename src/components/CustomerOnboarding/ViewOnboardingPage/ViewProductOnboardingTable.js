import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Card, Button, Dropdown, Table } from "react-bootstrap";
import {
  handleLeads,
  handleReqIconStatus,
  handleStatus,
} from "../../Enrichment/utils";
import ThreeStateToggle from "../../Enrichment/ThreeStateToggle";
import { Link, useParams } from "react-router-dom";
import { useBoardingContext } from "../../../context/customerOnboardingContext/onBoardingContext";
import {
  IconChecks,
  IconCloudLock,
  IconCloudLockOpen,
  IconDots,
  IconLoader,
  IconSquareRoundedPlusFilled,
  IconTrash,
} from "@tabler/icons-react";
import { toast } from "react-toastify";
import { getUserId } from "../../Common/utils/localStorage";
import { SetupLoader } from "../../Common/utils";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useAuthValidator } from "../../../utils/validators";
import OnboardExistingModal from "./OnboardExistingModal";
import ExistingGroupingModal from "../../Enrichment/ExistingGroupingModal";
import TableHead from "../../Common/Tables/TableHead";
import { REDIRECTDOMAIN } from "../../../context/globalContext/redirectContext";
import ReasonModal from "../../Enrichment/ReasonModal";
import NotifyEmailAttachment from "./NotifyEmailAttachment";
const ViewProductOnboardingTable = ({ title, env }) => {
  const {
    isRequestedProductsLoading,
    getOnboardingRequestProductId,
    onboardingProductsList,
    handleOnboardingMessageSetup,
    loadingMessageSetupRows,
    applicativeCodeDetailsPRD,
    applicativeCodeDetailsUAT,
    cockpitClientDetailsPRD,
    cockpitClientDetailsUAT,
    showApCodeAlert,
    alertMsg,
    setColor,
    showAlert,
    onboardingPartnerScope,
    loadingScopeSetupRows,
    loadingGroupSetupRows,
    loadingUatRows,
    getOnboardExistingPartnersList,
    isPlatformMessageLoading,
    viewOnboardingData,
    getAllRequestsReasonType,
    getOnboardingEmailLogs,
    getOnboardingAuditLogs,

    isProductBlockLoading,
    isProductUnBlockLoading,
    isProductCancelLoading,

    onboardingProductsUATComplete,

  } = useBoardingContext();
  const { hasAnyPermission } = useAuthValidator();
  const hasProjectFullAccess = hasAnyPermission(["PROJECTS_FULLACCESS"]);
  const [existingModal,setExistingModal] = useState(false);
  const [productId,setProductId] = useState(null);
  const [requestId, setRequestId] = useState("");
  const AUTOCLOSE = 3000;
const notify = (message, type = null) => {
  if (type === "red") {
    toast.error(message, { theme: "colored", autoClose: AUTOCLOSE });
  } else {
    toast.success(message, { theme: "colored", autoClose: AUTOCLOSE });
  }
};
  const { id } = useParams();
  const {cockpitClientDetails} = viewOnboardingData;
  const userId = getUserId();
  const [selectedRow, setSelectedRow] = useState([]);
  const [range, setRange] = useState("0-7");

  // block & unblock & cancel products
  const [blockModal, setBlockModal] = useState(false);
  const [unBlockModal, setUnBlockModal] = useState(false);
  const [cancelModal, setCancelModal] = useState(false);

  const [productNotifyModal,setProductNotifyModal] = useState(false);


  const productsOnboardHeadPRD = [
    "REQ",
    "API",
    "LEAD",
    "PROJECT",
    "OFFER",
    "STATUS",
    "MESSAGE",
    "GROUPING",
    "SCOPE",
    "NOTIFY",
    " ",
  ]
  const productsOnboardHeadUAT = [
    "REQ",
    "API",
    "LEAD",
    "PROJECT",
    "OFFER",
    "STATUS",
    "MESSAGE",
    "GROUPING",
    "SCOPE",
    "NOTIFY",
    "UAT",
  ]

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

  const handleChecks = () => {
    return (
      <>
        <IconChecks color={"green"} />
      </>
    );
  };

  const handleCheckWithAdd = ({
    type,
    req={},
    isDisabled=false,
  })=>{
    const handleUpdateOption = (req)=>{
      // open existing
      setProductId(req?.productId);
      setExistingModal(true);
      getOnboardExistingPartnersList(
      {
        partnerCode: req?.partnerCode,
        productId: req?.productId,
        requestId: req?.requestId,
        environment: env,
      },range)
    }
    return(
      <>
      <IconChecks color={isDisabled ? `gray` : `green`} />
            {/* <IconSquareRoundedPlusFilled */}
              {/* size={20}
              id={isDisabled ? "close-btn-none" : "close-btn"}
              onClick={() => handleUpdateOption()}
              style={{ color: isDisabled ? "gray" : "red" }}
            /> */}
          {hasProjectFullAccess ? (
            <IconSquareRoundedPlusFilled
              size={20}
              id={isDisabled ? "close-btn-none" : "close-btn"}
              onClick={() => handleUpdateOption(req)}
              style={{ color: isDisabled ? "gray" : "red" }}
            />
          ) : (
            <IconSquareRoundedPlusFilled
              size={20}
              id={"close-btn-none"}
              style={{ color: "gray" }}
            />
          )}
      </>
    )
  }
  const SetupButton = useCallback(({
    label = "",
    isDisabled = false,
    variant,
    req = {},
    index,
    isMessageSetupSuccess,
  }) => {
    const handleSetupButtonClick = () => {
      handleOnboardingMessageSetup({ req }, index,env);
    };
    return (
      <>
        {isMessageSetupSuccess || loadingMessageSetupRows[index] === "Done" ? (
          <IconChecks color={"green"} />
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
  },[loadingMessageSetupRows]);

  const GroupingButton = (({
    label = "",
    isDisabled = false,
    variant,
    req = {},
    index,
    isGroupingSuccess,
  }) => {
    const handleOnboardingExistingModal = ()=>{
      setSelectedRow((prevSelectedRows)=> [...prevSelectedRows, index])
      setExistingModal(true)
      setProductId(req?.productId)                       
      getOnboardExistingPartnersList(
      {
        partnerCode: req?.partnerCode,
        productId: req?.productId,
        requestId: req?.requestId,
        environment: env,
      },range)
    }
    return (
      <>
      {
      existingModal && 
      <div>
        <OnboardExistingModal isCloseModal={()=>setExistingModal(false)} 
        req={{
          partnerCode: req?.partnerCode,
          productId: productId,
          requestId: req?.requestId,
          environment: env
        }}
        />
      </div>
      }
        {isGroupingSuccess ? (
          <>
          {handleCheckWithAdd({type:"2",req:{
            partnerCode: req?.partnerCode,
            productId: req?.productId,
            requestId: req?.requestId,
            environment: env
          },isDisabled:false})}
          </>
        ) : loadingGroupSetupRows[index] === true ? (
          <div>
            <SetupLoader />
          </div>
        ) : (
          <Button
            variant={variant}
            size="xl"
            className="btn btn-block"
            key={index}
            id={index}
            onClick={handleOnboardingExistingModal}
            disabled={isDisabled || !hasProjectFullAccess}
          >
            {label}
          </Button>
        )}
      </>
    )
  });

   const ScopeButton = useCallback(({
    label = "",
    isDisabled = false,
    variant,
    req = {},
    index,
    isScopeSetupSuccess,
  }) => {
    const handleScopeButtonClick = () => {
      onboardingPartnerScope({ req }, index,env);
    };
    return (
      <>
        {isScopeSetupSuccess || loadingScopeSetupRows[index] === "Done" ? (
          <IconChecks color={"green"} />
        ) : loadingScopeSetupRows[index] === true ? (
          <div>
            <SetupLoader />
          </div>
        ) : (
          <Button
            variant={variant}
            size="xl"
            className="btn btn-block"
            key={index}
            onClick={handleScopeButtonClick}
            disabled={isDisabled || !hasProjectFullAccess}
          >
            {label}
          </Button>
        )}
      </>
    );
  });
 
  const NotifyButton = useCallback(({isNotifySuccess,loader,variant,isDisabled,label,index})=>{
    const handleNotifyButtonClick = ()=>{
      setProductNotifyModal(false)
    }
    return(
      <>
      {isNotifySuccess?(
        <IconChecks/>
      ) : loader ? (
        <div>
          <SetupLoader/>
        </div>
      ) :
      (
        <Button
          variant={variant}
          size="xl"
          className="btn btn-block"
          key={index}
          onClick={handleNotifyButtonClick}
          disabled={isDisabled || !hasProjectFullAccess}
        >
          {label}
        </Button>
      )}
      </>
    )
  },[])

  const UATButton = useCallback(({
  label = "",
  isDisabled = false,
  variant,
  req = {},
  index,
  isUATSetupSuccess,
}) => {
  const handleUATButtonClick = () => {
    console.log("loadingUatRows",loadingUatRows);
    onboardingProductsUATComplete({ req }, index, env);
  };
  return (
    <>
      {isUATSetupSuccess || loadingUatRows[index] === "Done" ? (
        <IconChecks color={"green"} />
      ) : loadingUatRows[index] === true ? (
        <div>
          <SetupLoader />
        </div>
      ) : (
        <Button
          variant={variant}
          size="xl"
          className="btn btn-block"
          key={index}
          onClick={handleUATButtonClick}
          disabled={isDisabled || !hasProjectFullAccess}
        >
          {label}
        </Button>
      )}
    </>
  );
},[loadingUatRows]);

  useEffect(()=>{
    if(showApCodeAlert){
      notify(alertMsg, setColor);
    }
  },[showApCodeAlert])

  useEffect(()=>{
  if(!isPlatformMessageLoading && setColor === "red"){
      notify(alertMsg[0],setColor)
    }
  if(!isPlatformMessageLoading && setColor==="green" ){
      setExistingModal(false)
      notify(alertMsg[0],setColor)
    }
  },[isPlatformMessageLoading])

  useEffect(()=>{
   
    getOnboardingEmailLogs({id},"0-7")
    getOnboardingAuditLogs({id},"0-7")
    // getAllRequestsReasonType({reasontype:"Cancel"})
  },[])
  useEffect(()=>{
    getOnboardingRequestProductId(id, env === "UAT" ? "UAT" : "PRD");
  },[env])
  return (
    <>
    {blockModal && 
    <ReasonModal 
      type={"Onboard Block"} 
      ids={{reqId:requestId,prodId:productId,env}} 
      onClose={()=>{setBlockModal(false)}} 
      reason="block" 
      isOnboardModule={true} 
      loader={isProductBlockLoading}
      loaderSetColor={setColor}
      loaderShowAlert={showAlert}
    />}
    {cancelModal && 
    <ReasonModal 
      type={"Onboard Cancel"} 
      ids={{reqId:requestId,prodId:productId,env}} 
      onClose={()=>{setCancelModal(false)}} 
      reason="cancell" 
      isOnboardModule={true}
      loader={isProductCancelLoading}
      loaderSetColor={setColor}
      loaderShowAlert={showAlert}
    />}
    {unBlockModal && 
    <ReasonModal 
      type={"Onboard Unblock"} 
      ids={{reqId:requestId,prodId:productId,env}} 
      onClose={()=>{setUnBlockModal(false)}} 
      reason="unblock" 
      isOnboardModule={true}
      loader={isProductUnBlockLoading}
      loaderSetColor={setColor}
      loaderShowAlert={showAlert}
    />
    }
    {productNotifyModal &&
      <NotifyEmailAttachment onClose={()=>setProductNotifyModal(false)}/>
    }

      <Card>
        <Card.Title>
          <div style={{ display: "flex", justifyContent: "content-between" }}>
            <h3 className="titles" style={{ alignSelf: "flex-start" }}>
              {title}
            </h3>
            <div
              style={{ alignSelf: "flex-end", marginRight: "10px" }}
              //   {...hoverProps}
            >
            </div>
            <div className="d-flex flex-end">
              <div
                className={`status ${
                  env === "UAT" ? "status-red" : "status-green"
                }`}
              >
                {env}
              </div>
            </div>
          </div>
        </Card.Title>
        <Card.Body>
          {/* <Table className="table card-table table-vcenter table-hover table-bordered" style={{display: "block",width:"100%"}} > */}
          <div
            // className="table-container"
          >
            <Table
              className={`table card-table table-vcenter table-bordered `}
              style={{ overflowX: "hidden" }}
            >
              <TableHead props={env === "PRD" ? productsOnboardHeadPRD:productsOnboardHeadUAT} tableType={env==="PRD"?"ONBOARD_EXISTING_PRD":"ONBOARD_EXISTING_UAT"}/>
              {/* <tbody style={{overflowY:"scroll",height: "500px",display:"block",width:"100%",tableLayout:"fixed"}}> */}
              <tbody style={{ overflowX: "auto",tableLayout:"fixed"}}>
                {isRequestedProductsLoading &&
                  onboardingProductsList.length === 0 && (
                    <>
                  {isRequestedProductsLoading && env === "PRD" && (
                  <tr>
                     {productsOnboardHeadPRD.map((item,index)=>{
                      return(
                        <td key={index} colSpan="0" className="text-center">
                            {index === Math.floor(productsOnboardHeadPRD.length/2) && <div className="loader" style={{margin:"auto"}}></div>}
                        </td>
                         )
                    })}
                  </tr>
                )}
                  {isRequestedProductsLoading && env === "UAT" && (
                  <tr>
                     {productsOnboardHeadUAT.map((item,index)=>{
                      return(
                        <td key={index} colSpan="0" className="text-center">
                            {index === Math.floor(productsOnboardHeadUAT.length/2) && <div className="loader" style={{margin:"auto"}}></div>}
                        </td>
                         )
                    })}
                  </tr>
                )}
                    </>
                  )}
                {onboardingProductsList?.map((id, index) => {
                  return (
                    <tr key={index} style={{zIndex:100}} id={id?.id}>
                      <td>
                        {handleReqIconStatus({ status: id.isSetRequired === "N" && id.isScopeRequired === "N" ? "N" :id.status })}
                      </td>
                      <td className="text-center">{id.productName}</td>
                      <td
                        data-bs-toggle="tooltip"
                        data-bs-placement="top"
                        title={id.lead}
                        style={{ position: "relative" }}
                        className="text-center"
                      >
                        <div
                          className="avatar-list avatar-list-stacked d-flex justify-content-center align-content-center"
                          style={{
                            zIndex: 0,
                            position: "absolute",
                            top: "10px",
                            margin:"5px"
                          }}

                        >
                          {handleLeads(id.projectLeadName.split(","))}
                        </div>
                      </td>
                      <td className="text-center">
                        <span>
                          <Link
                            to={`https://${REDIRECTDOMAIN}/projects/show/${id.projectId}`}
                            target="_blank"
                          >
                            {id.projectId}
                          </Link>
                        </span>
                      </td>
                      <td className="text-center">{id?.offerName}</td>
                      <td>{handleStatus(id.status)}</td>
                      <td
                        className="text-center"
                        data-bs-toggle="tooltip"
                        data-bs-placement="top"
                        key={id.id}
                        id={index}
                        // title={`${id.prdMessageSetupAt || ""}`}
                      >
                        <span>
                          {SetupButton({
                            label: "Setup",
                            varient: "danger",
                            req: {
                              requestId: id.requestId,
                              productId: id.productId,
                              Environment: env,
                              UserId: userId,
                            },
                            index: id.id,
                            isDisabled:
                              id.isSetRequired === "N" ||
                              id.status === "Cancelled" || id.status === "Blocked" || (env=== "PRD" ?  !applicativeCodeDetailsPRD?.apCode : !applicativeCodeDetailsUAT?.apCode),
                            isMessageSetupSuccess: loadingMessageSetupRows[index] === "Done" || env==="PRD" ? id.prdMessageSetupAt : id.uatMessageSetupAt})}
                        </span>
                      </td>
                      {/* grouping button */}
                      <td
                        className="text-center"
                        data-bs-toggle="tooltip"
                        data-bs-placement="top"
                        key={id?.productId}
                        id={id?.id}
                        // title={`${id.prdCustomerGroupingAt || ""}`}
                      >
                        <span className="">
                        {
                        GroupingButton({
                          label:"Group",
                          variant:"primary",
                          index:id.id,
                          req:{
                            requestId: id.requestId,
                            productId: id.productId,
                            Environment:env,
                            UserId: userId,
                            partnerCode: applicativeCodeDetailsPRD?.apCode
                          },
                          isDisabled: id.isSetRequired === "N" || id.status === "Blocked" || 
                          id.status === "Cancelled" || (env === "PRD" && !id.prdMessageSetupAt) || (env==="UAT" && !id.uatMessageSetupAt),
                          isGroupingSuccess: loadingGroupSetupRows[index] === "Done" || (env==="PRD" ? id.prdPartnerGroupingAt : id.uatPartnerGroupingAt)
                        })
                        }
                       </span>
                      </td>
                      <td
                        className="text-center"
                        data-bs-toggle="tooltip"
                        data-bs-placement="top"
                        title={`${id.prdPlatformGroupingAt || ""}`}
                      >
                        <span>
                          {ScopeButton({
                            label: "Scope",
                            varient: "danger",
                            req: {
                              requestId: id.requestId,
                              productId: id.productId,
                              Environment: env,
                              UserId: userId,
                            },
                            index: id.id,
                            isDisabled:
                              id.isScopeRequired === "N" ||
                              id.status === "Cancelled" || (env=== "PRD" ?  !cockpitClientDetails?.prdClientId : !cockpitClientDetails?.uatClientId),
                            isScopeSetupSuccess : loadingScopeSetupRows[index] === "Done" || (env==="PRD" ? id.prdApiRequestedAt : id.uatApiRequestedAt)
                          })}
                        </span>
                      </td>
                      <td>
                        <span>
                          {NotifyButton({
                            label: "Notify",
                            variant: "warning",
                            isDisabled: (env === "PRD" ? id?.prdscopeCompletedAt : id?.uatscopeCompletedAt),
                          })}
                        </span>
                      </td>
                      {env === "UAT" && (
                        <td className="text-center">
                          {UATButton({
                            label: "Done",
                            varient: "danger",
                            req: {
                              requestId: id.requestId,
                              productId: id.productId,
                              Environment: env,
                              UserId: userId,
                            },
                            index: id.id,
                            isDisabled:
                              id.isScopeRequired === "N" ||
                              id.status === "Cancelled" || (env=== "PRD" ?  !cockpitClientDetails?.prdClientId : !cockpitClientDetails?.uatClientId),
                            isUATSetupSuccess : loadingUatRows[index] === "Done" || (env==="PRD" ? id.prdApiRequestedAt : id.uatApiRequestedAt)
                          })}
                        </td>
                      )}
                      {env === "PRD" && (
                        <td>
                          {
                          // id.status !== "No setup Required" && (
                            (id.statusId !== 75) && (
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
                                  {id.statusId !== 45 && (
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
                                  {id.statusId === 45 && (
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
                                    onClick={()=>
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
                            // )
                          )
                          }
                        </td>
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

export default ViewProductOnboardingTable;
