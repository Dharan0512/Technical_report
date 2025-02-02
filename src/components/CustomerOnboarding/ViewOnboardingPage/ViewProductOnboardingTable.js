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
    onboardingPartnerScope,
    loadingScopeSetupRows,
    loadingGroupSetupRows,
    getOnboardExistingPartnersList,
    isPlatformMessageLoading,
  } = useBoardingContext();
  const { hasAnyPermission } = useAuthValidator();
  const hasProjectFullAccess = hasAnyPermission(["PROJECTS_FULLACCESS"]);
  const [existingModal,setExistingModal] = useState(false)
  const [productId,setProductId] = useState(null);
  const AUTOCLOSE = 3000;
const notify = (message, type = null) => {
  if (type === "red") {
    toast.error(message, { theme: "colored", autoClose: AUTOCLOSE });
  } else {
    toast.success(message, { theme: "colored", autoClose: AUTOCLOSE });
  }
};
  const { id } = useParams();
  const userId = getUserId();
  const [selectedRow, setSelectedRow] = useState([]);
  const [range, setRange] = useState("0-7");

  const productsOnboardHeadPRD = [
    "REQ",
    "API",
    "LEAD",
    "PROJECT",
    "OFFER",
    "STATUS",
    "ENV",
    "MESSAGE",
    "GROUPING",
    "SCOPE",
    "NOTIFY",
  ]
  const productsOnboardHeadUAT = [
    "REQ",
    "API",
    "LEAD",
    "PROJECT",
    "OFFER",
    "STATUS",
    "ENV",
    "MESSAGE",
    "GROUPING",
    "SCOPE",
    "NOTIFY",
    "UAT",
  ]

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
      console.log("UpdateOption",req)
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
          handleChecks()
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
  });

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
          handleChecks()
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
 

  useEffect(() => {
    // console.log("env",applicativeCodeDetailsPRD,applicativeCodeDetailsPRD?.apCode , applicativeCodeDetailsUAT?.apCode)
      getOnboardingRequestProductId(id, env === "UAT" ? "UAT" : "PRD");
  }, [env,id]);

  useEffect(()=>{
    if(showApCodeAlert){
      notify(alertMsg, setColor);
      // getOnboardingRequestProductId(id, env === "UAT" ? "UAT" : "PRD");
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
  return (
    <>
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
            className="table-container"
            style={{
              overflowY: "scroll",
              // overflow:
              //   displayEnrichmentProductsList.length <= 3 ? "visible" : "hidden",
            }}
          >
            <Table
              className={`table card-table table-vcenter table-bordered `}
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
                  <th>PROJECT</th>
                  {env === "PRD" && <th>OFFER</th>}
                  <th>STATUS</th>
                  <th>MESSAGE</th>
                  <th>GROUPING</th>
                  <th>SCOPE</th>
                  <th>NOTIFY</th>
                  {env === "UAT" && <th>UAT</th>}
                  {id.status !== "Go Live" && (
                    <th style={{ width: "1px" }}></th>
                  )}
                </tr>
              </thead>
              {/* <TableHead props={productsOnboardHeadPRD} tableType={"Existing Grouping"}/> */}
              {/* <tbody style={{overflowY:"scroll",height: "500px",display:"block",width:"100%",tableLayout:"fixed"}}> */}
              <tbody style={{ overflowX: "auto",tableLayout:"fixed" }}>
                {isRequestedProductsLoading &&
                  onboardingProductsList.length === 0 && (
                    <>
                      {/* <tr className="text-center mt-3">
                        <td>
                          <span className="loader"></span>
                        </td>
                      </tr>
                      <tr> */}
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
                      <td>{handleReqIconStatus({ status: id.isSetRequired === "N" && id.isScopeRequired === "N" ? "N" :id.status })}</td>
                      <td className="text-center">{id.productName}</td>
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
                          {handleLeads(id.projectLeadName.split(","))}
                        </div>
                      </td>
                      <td className="text-center">
                        <span>
                          <Link
                            to={`https://niya-uat.cma-cgm.com/projects/show/${id.projectId}`}
                            target="_blank"
                          >
                            {id.projectId}
                          </Link>
                        </span>
                      </td>
                      {env === "PRD" && (
                        <td className="text-center">{id.offerName}</td>
                      )}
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
                              id.status === "Cancelled" || (env=== "PRD" ?  !applicativeCodeDetailsPRD?.apCode : !applicativeCodeDetailsUAT?.apCode),
                            isMessageSetupSuccess: loadingMessageSetupRows[index] === "Done" || id.prdMessageSetupAt ||  id.uatMessageSetupAt
                          })}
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
                              id.status === "Cancelled" || (env=== "PRD" ?  !cockpitClientDetailsPRD?.apCode : !cockpitClientDetailsUAT?.apCode),
                            isScopeSetupSuccess : loadingScopeSetupRows[index] === "Done" || (env==="PRD" ? id.prdApiRequestedAt : id.uatApiRequestedAt)
                          })}
                        </span>
                      </td>
                      <td>
                        <span>
                          {SetupButton({
                            label: "Notify",
                            variant: "warning",
                          })}
                        </span>
                      </td>
                      {env === "UAT" && (
                        <td className="text-center">
                          {SetupButton({
                            label: "UAT",
                            variant: "warning",
                          })}
                        </td>
                      )}
                      {id.status !== "Go Live" ||
                      onboardingProductsList.status !== "Cancelled" ? (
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
                                      // disabled={!hasProjectFullAccess}
                                      // onClick={() =>
                                      //   // handleFeatureOption(
                                      //   //   "block",
                                      //   //   id.productId,
                                      //   //   id.requestId
                                      //   // )
                                      // }
                                    >
                                      <IconCloudLock
                                        size={20}
                                        // color={
                                        //   hasProjectFullAccess ? "black" : "grey"
                                        // }
                                      />{" "}
                                      &nbsp;Block
                                    </Dropdown.Item>
                                  )}
                                  {id.productBlocked === "Y" && (
                                    <Dropdown.Item
                                      href="#"
                                      className="small-width"
                                      // disabled={!hasProjectFullAccess}
                                      // onClick={() =>
                                      // handleFeatureOption(
                                      //   "Unblock",
                                      //   id.productId,
                                      //   id.requestId
                                      // )
                                      // }
                                    >
                                      <IconCloudLockOpen
                                        size={25}
                                        // color={
                                        //   hasProjectFullAccess ? "black" : "grey"
                                        // }
                                      />{" "}
                                      &nbsp;Unblock
                                    </Dropdown.Item>
                                  )}
                                  <Dropdown.Item
                                    href="#"
                                    className="small-width"
                                    // disabled={!hasProjectFullAccess}
                                    // onClick={
                                    // handleFeatureOption(
                                    //   "cancel",
                                    //   id.productId,
                                    //   id.requestId
                                    // )
                                    // }
                                  >
                                    <IconTrash
                                      size={20}
                                      // color={
                                      //   // hasProjectFullAccess ? "black" : "grey"
                                      // }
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

export default ViewProductOnboardingTable;
