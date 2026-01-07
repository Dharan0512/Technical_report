import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Card, Button, Dropdown, Table, Spinner } from "react-bootstrap";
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
  IconHourglass,
  IconList,
  IconLoader,
  IconMail,
  IconSquareRoundedPlusFilled,
  IconTelescope,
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
import CustomModal from "../../Common/Modal/CustomModal";
import ModalHeader from "../../Common/Modal/ModalHeader";
import CustomModalBody from "../../Common/Modal/CustomModalBody";
import styled from "styled-components";
import EmailDraft from "../../Common/Notify/EmailDraft";
import OnboardEmailDraft from "../../Common/Notify/OnboardEmailDraft";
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
    isProductControlColor,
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

    getProductsScope,
    isRefreshScopeLoading,
    onboardingProductsUATComplete,

    notifySkipOnboardProducts,
    isSkipNotifyLoading,
    getNotificationTemplate,
    getNotificationTemplateProducts,
    onboardNotificationTemplateProductsList,
    isNotificationTemplateProductsLoading,
    isTemplateLoading,
    handleReduceElement,
    loadEmailTemplate,
  } = useBoardingContext();
  const { hasAnyPermission } = useAuthValidator();
  const hasProjectFullAccess = hasAnyPermission(["PROJECTS_FULLACCESS"]);
  const hasTriggeredScopeRefresh = useRef(false);
  const [existingModal, setExistingModal] = useState(false);
  const [productId, setProductId] = useState(null);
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
  const { cockpitClientDetails, requestInformation,isAllProductsCompleted } = viewOnboardingData || {};
  const userId = getUserId();
  const [selectedRow, setSelectedRow] = useState([]);
  const [range, setRange] = useState("0-7");

  // block & unblock & cancel products
  const [blockModal, setBlockModal] = useState(false);
  const [unBlockModal, setUnBlockModal] = useState(false);
  const [cancelModal, setCancelModal] = useState(false);

  const [productNotifyModal, setProductNotifyModal] = useState(false);
  const [productName, setProductName] = useState("");
  const [reqBody, setReqBody] = useState({});
  const [rowIndex, setRowIndex] = useState("");
  const [openNotifyModal, setOpenNotifyModal] = useState(false);
  const [isNotifyDisabled, setIsNotifyDisabled] = useState(false);
  const [isAllProductsShowOnTemplate, setAllProductsShowOnTemplate] =
    useState(false);

  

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
  ];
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
  ];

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

  const handleCheckWithAdd = ({ type, req = {}, isDisabled = false }) => {
    const handleUpdateOption = (req) => {
      // open existing
      setProductId(req?.productId);
      setExistingModal(true);
      getOnboardExistingPartnersList(
        {
          partnerCode: req?.partnerCode,
          productId: req?.productId,
          requestId: req?.requestId,
          environment: env,
        },
        range
      );
    };
    return (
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
    );
  };
  const SetupButton = useCallback(
    ({
      label = "",
      isDisabled = false,
      variant,
      req = {},
      index,
      isMessageSetupSuccess,
    }) => {
      const handleSetupButtonClick = () => {
        handleOnboardingMessageSetup({ req }, index, env);
      };
      return (
        <>
          {isMessageSetupSuccess ||
          loadingMessageSetupRows[index] === "Done" ? (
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
    [loadingMessageSetupRows]
  );

  const GroupingButton = ({
    label = "",
    isDisabled = false,
    variant,
    req = {},
    index,
    isGroupingSuccess,
  }) => {
    const handleOnboardingExistingModal = () => {
      setSelectedRow((prevSelectedRows) => [...prevSelectedRows, index]);
      setExistingModal(true);
      setProductId(req?.productId);
      getOnboardExistingPartnersList(
        {
          partnerCode: req?.partnerCode,
          productId: req?.productId,
          requestId: req?.requestId,
          environment: env,
        },
        range
      );
    };
    return (
      <>
        {existingModal && (
          <div>
            <OnboardExistingModal
              isCloseModal={() => setExistingModal(false)}
              req={{
                partnerCode: req?.partnerCode,
                productId: productId,
                requestId: req?.requestId,
                environment: env,
              }}
            />
          </div>
        )}
        {isGroupingSuccess ? (
          <>
            <span className="d-inline-flex text-center" style={{marginLeft:"10%"}}>
              {handleCheckWithAdd({
                type: "2",
                req: {
                  partnerCode: req?.partnerCode,
                  productId: req?.productId,
                  requestId: req?.requestId,
                  environment: env,
                },
                isDisabled: isDisabled,
              })}
            </span>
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
    );
  };

  const ScopeButton = useCallback(
    ({
      label = "",
      isDisabled = false,
      variant,
      req = {},
      index,
      isScopeSetupSuccess,
      isScopePending,
    }) => {
      const handleScopeButtonClick = () => {
        onboardingPartnerScope({ req }, index, env);
      };
        const isB2B = cockpitClientDetailsPRD?.clientDetails?.typologies?.includes("b2b") 
           || cockpitClientDetailsPRD?.clientDetails?.typologies?.includes("B2b");
      return (
        <>
          {loadingScopeSetupRows[index] === "Done" || isScopePending ? (
            <IconHourglass size={22} color={isDisabled ? "grey" : "orange"} />
          ) : isScopeSetupSuccess ? (
            <IconChecks color={isDisabled ? "grey" : "green"} />
          ) : isDisabled === false && loadingScopeSetupRows[index] === true ? (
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
              disabled={isDisabled  || !hasProjectFullAccess || (env === "PRD" ?  !isB2B : false) }
            >
              {label}
            </Button>
          )}
        </>
      );
    }
  );


  const NotifyButton = useCallback(
    ({
      isNotifySuccess,
      loader,
      variant,
      isDisabled,
      label,
      index,
      productName,
      req,
      productId,
      isEventsAPI = false,
    }) => {
      const handleNotifyButtonClick = () => {
        if(env === "PRD"){
          setProductId(productId);
          setRowIndex(req?.index);
        // setProductNotifyModal(true);
          setAllProductsShowOnTemplate(false);
          setOpenNotifyModal(true);
        // api call for each product notify
        getNotificationTemplate({
          productId: index,
          requestId: req?.requestId,
          userId: req?.UserId,
          id: req?.index,
        });
        setProductName(productName);
        setReqBody(req);
        }else if(env === "UAT"){
          setProductId(productId);
          setRowIndex(req?.index);
          setProductNotifyModal(true)
        }
        // setRowIndex(index)
      };
      return (
        <>
          {isNotifySuccess ? (
            <div className="text-center">
              <IconChecks color="green" />
            </div>
          ) : loader ? (
            <div className="text-center">
              <SetupLoader />
            </div>
          ) : (
            <Button
              variant={variant}
              size="xl"
              className="btn btn-block"
              key={index}
              onClick={() => handleNotifyButtonClick(req)}
              disabled={
                isEventsAPI ? true : isDisabled || !hasProjectFullAccess
              }
            >
              {label}
            </Button>
          )}
        </>
      );
    },
    [isRefreshScopeLoading]
  );

  const UATButton = useCallback(
    ({
      label = "",
      isDisabled = false,
      variant,
      req = {},
      index,
      isUATSetupSuccess,
    }) => {
      const handleUATButtonClick = () => {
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
    },
    [loadingUatRows]
  );

  const handleRefreshScopeAPI = async (env, index) => {
    const filteredProducts = onboardingProductsList?.filter((item) => {
      const isPRDValid =
        env === "PRD" &&
        item.isScopeRequired === "Y" &&
        !item.prdscopeCompletedAt &&
        item.prdscopeRequestAt;
      const isUATValid =
        env === "UAT" &&
        item.isScopeRequired === "Y" &&
        !item.uatscopeCompletedAt &&
        item.uatscopeRequestAt;
      return isPRDValid || isUATValid;
    });

    if (filteredProducts.length === 0) {
      // console.warn("⚠️ No valid products found for scope update.");

      return;
    }

    try {
      const promises = filteredProducts.map((product) =>
        getProductsScope(
          {
            requestId: product.requestId,
            productId: product.productId,
            environment: env,
            userId: getUserId(),
          },
          product?.id
        )
      );

      await Promise.all(promises);
    } catch (error) {
      console.error("❌ Error during batch API calls:", error);
    }
  };
  const handleNotifyButton = async (env, props) => {
    setAllProductsShowOnTemplate(true);
    setOpenNotifyModal(true);
    getNotificationTemplateProducts({ requestId: id, userId: getUserId() },()=>{
      handleOnboardEmailClose();
    });
  };

  const handleSkipNotifyAPI = async (env) => {
    notifySkipOnboardProducts({...reqBody,productId:productId},()=>setProductNotifyModal(false));
  };
  const handleOnboardEmailClose = () => {
    setOpenNotifyModal(false);
    handleReduceElement("loadEmailTemplate", "");
  };

  const isAllProductNotified = (products = [], env = "PRD") => {
    if (!Array.isArray(products) || products.length === 0) return false;

    return products?.filter((item)=>[5,35,15,65].includes(item?.statusId)).find((product) => {
      if (env === "PRD") {
        return product.prdscopeCompletedAt;
      } else {
        return product.uatscopeCompletedAt;
      }
    });
  };

  useEffect(() => {
    if (showApCodeAlert) {
      notify(alertMsg, setColor);
    }
  }, [showApCodeAlert]);

  useEffect(() => {
    if (!isPlatformMessageLoading && setColor === "red") {
      notify(alertMsg[0], setColor);
    }
    if (!isPlatformMessageLoading && setColor === "green") {
      setExistingModal(false);
      notify(alertMsg[0], setColor);
    }
  }, [isPlatformMessageLoading]);

  useEffect(() => {
    if (!isSkipNotifyLoading && setColor === "red") {
      notify(alertMsg[0], setColor);
    }
    if (!isSkipNotifyLoading && setColor === "green") {
      setProductNotifyModal(false);
      notify(alertMsg[0], setColor);
    }
  }, [isSkipNotifyLoading]);
  // }, []);

  useEffect(() => {
    getOnboardingEmailLogs({ id }, "0-11");
    getOnboardingAuditLogs({ id }, "0-11");
    // getAllRequestsReasonType({reasontype:"Cancel"})
  }, []);

  useEffect(() => {
    getOnboardingRequestProductId(id, env === "UAT" ? "UAT" : "PRD");
    hasTriggeredScopeRefresh.current = false;
  }, [env]);

  useEffect(() => {
    if (onboardingProductsList[0]?.requestId !== Number(id)) {
      getOnboardingRequestProductId(id, env === "UAT" ? "UAT" : "PRD");
    }
  }, []);

  // When onboardingProductsList or requestInformation changes, re-evaluate
  // useEffect(() => {
  //   // Only run logic if products are available
  //   if (!onboardingProductsList || onboardingProductsList.length === 0) {
  //     // setIsNotifyDisabled(true);
  //     return;
  //   }

  //   const isStatusBlocked = [30, 40, 60, 70].includes(
  //     requestInformation?.statusId
  //   );

  //   const isAllValid = onboardingProductsList && onboardingProductsList
  // ?.filter((item) => [5,35,15,65].includes(item?.statusId))
  // .find((item) => {
  //   if (env === "PRD") {
  //     return (
  //       item?.prdPartnerGroupingAt &&
  //       (item?.isScopeRequired === "N" ||
  //         (item?.isScopeRequired === "Y" && item?.prdscopeCompletedAt))
  //     );
  //   } else {
  //     return (
  //       item?.uatPartnerGroupingAt &&
  //       (item?.isScopeRequired === "N" ||
  //         (item?.isScopeRequired === "Y" && item?.uatscopeCompletedAt))
  //     );
  //   }
  // });


  //   // setIsNotifyDisabled(isStatusBlocked || !isAllValid);
  // }, [onboardingProductsList, requestInformation, env]);
  return (
    <>
      {blockModal && (
        <ReasonModal
          type={"Onboard Block"}
          ids={{ reqId: requestId, prodId: productId, env }}
          onClose={() => {
            setBlockModal(false);
          }}
          reason="Block"
          isOnboardModule={true}
          loader={isProductBlockLoading}
          loaderSetColor={isProductControlColor}
          loaderShowAlert={showAlert}
        />
      )}
      {cancelModal && (
        <ReasonModal
          type={"Onboard Cancel"}
          ids={{ reqId: requestId, prodId: productId, env }}
          onClose={() => {
            setCancelModal(false);
          }}
          reason="cancell"
          isOnboardModule={true}
          loader={isProductCancelLoading}
          loaderSetColor={isProductControlColor}
          loaderShowAlert={showAlert}
        />
      )}
      {unBlockModal && (
        <ReasonModal
          type={"Onboard Unblock"}
          ids={{ reqId: requestId, prodId: productId, env }}
          onClose={() => {
            setUnBlockModal(false);
          }}
          reason="unblock"
          isOnboardModule={true}
          loader={isProductUnBlockLoading}
          loaderSetColor={isProductControlColor}
          loaderShowAlert={showAlert}
        />
      )}
      {productNotifyModal && (
        <CustomModal
          show
          onHide={() => setProductNotifyModal(false)}
          aria-labelledby="contained-modal-title-vcenter"
          size="sm"
          centered
          backdrop="static"
        >
          <ModalHeader
            title={"Confirm Notification Skip"}
            onClose={() => setProductNotifyModal(false)}
          />
          <CustomModalBody>
            <div className="d-flex justify-content-center align-items-center mt-2">
              <span>
                {`Do you confirm to skip notifcation for the`}
                <br />
                <span
                  style={{
                    display: "block",
                    textAlign: "center",
                    fontWeight: "bold",
                  }}
                >
                  {`${productName} product ?`}
                </span>
              </span>
            </div>
            <div
              className="d-flex justify-content-center align-items-center mt-5"
              style={{ width: "100%" }}
            >
              <Button
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
                variant="danger"
                onClick={() => handleSkipNotifyAPI()}
              >
                Confirm
                {isSkipNotifyLoading && (
                  <Spinner size="sm" animation="border" />
                )}
              </Button>
            </div>
          </CustomModalBody>
        </CustomModal>
      )}
      {openNotifyModal && (
        <OnboardEmailDraft
          onClose={handleOnboardEmailClose}
          notifyProducts={onboardNotificationTemplateProductsList}
          notifyProductsLoading={isNotificationTemplateProductsLoading}
          isTemplateLoading={isTemplateLoading}
          loadEmailTemplate={loadEmailTemplate}
          apiURL={getNotificationTemplate}
          meta={{ requestId: id, userId: getUserId(), productId: String(rowIndex),environment: env }}
          productId={String(productId)}
          isAllProductEnable={isAllProductsShowOnTemplate}
          productName={productName}
        />
      )}

      <Card>
        <Card.Title>
          <div
            style={{
              display: "flex",
              justifyContent: "content-between",
              alignItems: "center",
            }}
          >
            <h3 className="titles" style={{ alignSelf: "flex-start" }}>
              {title}
            </h3>
            <div style={{ alignSelf: "flex-end", marginRight: "10px" }}></div>
            <div className="d-flex flex-end mb-3">
              <div
                className={`status ${
                  env === "UAT" ? "status-red" : "status-green"
                }`}
              >
                {env === "PRD" ? "PROD" : "UAT"}
              </div>
            </div>
            <div
              style={{
                marginLeft: "auto",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              {env === "PRD" && (

              <Button
                variant={
                  isAllProductsCompleted
                    ? "success"
                    : "primary"
                }
                disabled={isNotifyDisabled || isAllProductsCompleted || !onboardingProductsList?.find(
                        (id) => id?.prdscopeCompletedAt || id?.isScopeRequired === "N" && id?.prdPartnerGroupingAt
                  )}
                onClick={() => handleNotifyButton(env, {})}
                className="d-flex align-items-center justify-content-center gap-1"
              >
                {isAllProductsCompleted && requestInformation?.status === "Completed"  ? (
                  <>
                    <span>
                      <IconChecks size={17} />
                    </span>
                    Notified
                  </>
                ) : (
                  <>
                    <span>
                      <IconMail size={17} />
                    </span>
                    Notify
                  </>
                )}
              </Button>

              )}
              <Button
                variant="primary"
                disabled={
                  [30].includes(requestInformation?.statusId) ||
                  (env === "PRD"
                    ? !onboardingProductsList?.find(
                        (id) => id.prdscopeRequestAt
                      )
                    : !onboardingProductsList?.find(
                        (id) => id.uatscopeRequestAt
                      ))
                }
                onClick={() => handleRefreshScopeAPI(env)}
                className="d-flex align-items-center justify-content-center gap-1"
              >
                <span>
                  {isRefreshScopeLoading ? (
                    <Spinner size="sm" animation="border" />
                  ) : (
                    <IconTelescope size={17} />
                  )}
                </span>
                Refresh Scope
              </Button>
            </div>
          </div>
        </Card.Title>
        <Card.Body>
          <div className="table-responsive" style={{
              minHeight: "300px",
            }}>
            <Table
              className={`table card-table table-vcenter table-bordered`}
              style={{ overflowX: "hidden" }}
            >
              <TableHead
                props={
                  env === "PRD"
                    ? productsOnboardHeadPRD
                    : productsOnboardHeadUAT
                }
                tableType={
                  env === "PRD"
                    ? "ONBOARD_EXISTING_PRD"
                    : "ONBOARD_EXISTING_UAT"
                }
              />
              {/* <tbody style={{overflowY:"scroll",height: "500px",display:"block",width:"100%",tableLayout:"fixed"}}> */}
              <tbody style={{ overflowX: "auto", tableLayout: "fixed" }}>
                {isRequestedProductsLoading &&
                  onboardingProductsList.length === 0 && (
                    <>
                      {isRequestedProductsLoading && env === "PRD" && (
                        <tr>
                          {productsOnboardHeadPRD.map((item, index) => {
                            return (
                              <td
                                key={index}
                                colSpan="0"
                                className="text-center"
                              >
                                {index ===
                                  Math.floor(
                                    productsOnboardHeadPRD.length / 2
                                  ) && (
                                  <div
                                    className="loader"
                                    style={{ margin: "auto" }}
                                  ></div>
                                )}
                              </td>
                            );
                          })}
                        </tr>
                      )}
                      {isRequestedProductsLoading && env === "UAT" && (
                        <tr>
                          {productsOnboardHeadUAT.map((item, index) => {
                            return (
                              <td
                                key={index}
                                colSpan="0"
                                className="text-center"
                              >
                                {index ===
                                  Math.floor(
                                    productsOnboardHeadUAT.length / 2
                                  ) && (
                                  <div
                                    className="loader"
                                    style={{ margin: "auto" }}
                                  ></div>
                                )}
                              </td>
                            );
                          })}
                        </tr>
                      )}
                    </>
                  )}
                {onboardingProductsList
                  ?.filter((item) => item?.requestId === Number(id))
                  ?.map((id, index) => {
                    // {onboardingProductsList?.map((id, index) => {
                    return (
                      <tr key={index} style={{ zIndex: 100 }} id={id?.id}>
                        <td>
                          {handleReqIconStatus({
                            status:
                              id.isSetRequired === "N" &&
                              id.isScopeRequired === "N"
                                ? "N"
                                : id.status,
                          })}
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
                              // position: "absolute",
                              // top: "10px",
                              // margin:"5px"
                            }}
                          >
                            {handleLeads(id.projectLeadName.split(","))}
                          </div>
                        </td>
                        <td className="text-center">
                          <b>
                            <CustomLink>
                              <Link
                                to={`https://${REDIRECTDOMAIN}/v2/projects/show/${id.projectId}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                title="open project"
                              >
                                {id.projectId}
                              </Link>
                            </CustomLink>
                          </b>
                        </td>
                        <td className="text-center">{id?.offerName}</td>
                        <td className="text-center">
                          {handleStatus(id.status)}
                        </td>
                        <td
                          className="text-center"
                          data-bs-toggle="tooltip"
                          data-bs-placement="top"
                          key={id.id}
                          id={index}
                          title={`${
                            env === "PRD"
                              ? id.prdMessageSetupAt
                              : id.uatMessageSetupAt || ""
                          }`}
                        >
                          <div>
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
                                [30, 40, 60, 70].includes(
                                  requestInformation?.statusId
                                ) ||
                                id.isSetRequired === "N" ||
                                id.status === "Cancelled" ||
                                id.status === "Blocked" ||
                                (env === "PRD"
                                  ? !applicativeCodeDetailsPRD?.apCode
                                  : !applicativeCodeDetailsUAT?.apCode),
                              isMessageSetupSuccess:
                                loadingMessageSetupRows[index] === "Done" ||
                                env === "PRD"
                                  ? id.prdMessageSetupAt
                                  : id.uatMessageSetupAt || "",
                            })}
                          </div>
                        </td>
                        {/* grouping button */}
                        <td
                          className="text-center"
                          data-bs-toggle="tooltip"
                          data-bs-placement="top"
                          key={id?.productId}
                          id={id?.id}
                          title={`${
                            env === "PRD"
                              ? id.prdPartnerGroupingAt
                              : id.uatPartnerGroupingAt || ""
                          }`}
                        >
                            {GroupingButton({
                              label: "Group",
                              variant: "primary",
                              index: id.id,
                              req: {
                                requestId: id.requestId,
                                productId: id.productId,
                                Environment: env,
                                UserId: userId,
                                partnerCode:
                                  env === "PRD"
                                    ? applicativeCodeDetailsPRD?.apCode
                                    : applicativeCodeDetailsUAT?.apCode,
                              },
                              isDisabled:
                                [30, 40, 60, 70].includes(
                                  requestInformation?.statusId
                                ) ||
                                id.isSetRequired === "N" ||
                                id.status === "Blocked" ||
                                id.status === "Cancelled" ||
                                (env === "PRD" && !id.prdMessageSetupAt) ||
                                (env === "UAT" && !id.uatMessageSetupAt),
                              isGroupingSuccess:
                                loadingGroupSetupRows[index] === "Done" ||
                                (env === "PRD"
                                  ? id.prdPartnerGroupingAt
                                  : id.uatPartnerGroupingAt),
                            })}
                        </td>
                        <td
                          className="text-center"
                          data-bs-toggle="tooltip"
                          data-bs-placement="top"
                          title={`${
                            env === "PRD"
                              ? id?.prdscopeRequestAt
                                ? `Requested: ${id.prdscopeRequestAt}\n`
                                : ""
                              : id?.uatscopeRequestAt
                              ? `Requested: ${id.uatscopeRequestAt}\n`
                              : ""
                          }${
                            env === "PRD"
                              ? id?.prdscopeCompletedAt
                                ? `Completed: ${id.prdscopeCompletedAt}\n`
                                : ""
                              : id?.uatscopeCompletedAt
                              ? `Completed: ${id.uatscopeCompletedAt}\n`
                              : ""
                          }`}
                        >
                          <span>
                            {(id.isScopeRequired === "N" ||
                              [30, 40, 60, 70].includes(
                                requestInformation?.statusId
                              ) ||
                              ![65, 75].includes(id.statusId)) &&
                            loadingScopeSetupRows[id.id] === true ? (
                              <div>
                                <SetupLoader />
                              </div>
                            ) : loadingScopeSetupRows[id.id] === "Done" ? (
                              <div>
                                <IconChecks color={"green"} />
                              </div>
                            ) : (
                              ScopeButton({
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
                                  [30, 40, 60, 70].includes(
                                    requestInformation?.statusId
                                  ) ||
                                  id.isScopeRequired === "N" ||
                                  id.status === "Cancelled" ||
                                  id.status === "Blocked" ||
                                  (env === "PRD"
                                    ? !cockpitClientDetails?.prdClientId
                                    : !cockpitClientDetails?.uatClientId),
                                isScopeSetupSuccess:
                                  env === "PRD"
                                    ? id?.prdscopeRequestAt &&
                                      id?.prdscopeCompletedAt
                                    : id?.uatscopeRequestAt &&
                                      id?.uatscopeCompletedAt,
                                isScopePending:
                                  env === "PRD"
                                    ? !id?.prdscopeCompletedAt &&
                                      id?.prdscopeRequestAt
                                    : !id?.uatscopeCompletedAt &&
                                      id?.uatscopeRequestAt,
                              })
                            )}
                          </span>
                        </td>
                        <td
                          className="text-center"
                          data-bs-toggle="tooltip"
                          data-bs-placement="top"
                          // key={id?.productId}
                          // id={id?.id}
                          title={`${
                            env === "PRD"
                              ? id?.prdNotificationSkippedAt
                              : id?.uatNotificationSkippedAt || ""
                          }`}
                        >
                          <span>
                            {NotifyButton({
                              productName: id.productName,
                              label: env=== "PRD" ? "NOTIFY" : "SKIP",
                              variant: "warning",
                              req: {
                                requestId: id.requestId,
                                productId: id.productId,
                                Environment: env,
                                UserId: userId,
                                index: id?.id,
                              },
                              isNotifySuccess:
                                env === "PRD"
                                  ? id.prdNotificationSkippedAt ||
                                    id.prdNotificationAt
                                  : id.uatNotificationSkippedAt ||
                                    id.uatNotificationAt,
                              isDisabled:
                                [30, 40, 60, 70].includes(
                                  requestInformation?.statusId
                                ) ||
                                //  id.isScopeRequired === "N" ||
                                id.status === "Cancelled" ||
                                id.status === "Blocked" ||
                                //  (env === "PRD" ?  !id?.prdscopeCompletedAt : !id?.uatscopeCompletedAt) ||
                                (env === "PRD"
                                  ? id.isScopeRequired === "Y" &&
                                    !id?.prdscopeCompletedAt || id.isSetRequired === "Y" &&
                                    !id?.prdPartnerGroupingAt
                                  : id.isScopeRequired === "Y" &&
                                    !id?.uatscopeCompletedAt),
                              index: id?.id,
                              productId: id?.productId,
                              isEventsAPI:
                                env === "PRD"
                                  ? id.isScopeRequired === "N" &&
                                    !id.prdPartnerGroupingAt
                                  : id.isScopeRequired === "N" &&
                                    !id.uatPartnerGroupingAt,
                            })}
                          </span>
                        </td>
                        {env === "UAT" && (
                          <td
                            className="text-center"
                            data-bs-toggle="tooltip"
                            data-bs-placement="top"
                            // key={id?.productId}
                            // id={id?.id}
                            title={`${id.uatNotificationSkippedAt || ""}`}
                          >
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
                                [30, 40, 50, 60, 70].includes(
                                  requestInformation?.statusId
                                ) ||
                                id.isScopeRequired === "N" ||
                                id.status === "Cancelled" ||
                                id.status === "Blocked" ||
                                // (env === "PRD"
                                // ? !cockpitClientDetails?.prdClientId
                                // : !cockpitClientDetais?.uatClientId)
                                (env === "PRD"
                                  ? !id.prdNotificationSkippedAt
                                  : !id.uatNotificationSkippedAt),
                              isUATSetupSuccess:
                                loadingUatRows[index] === "Done" ||
                                (env === "PRD"
                                  ? id.prdCompletedAt
                                  : id.uatCompletedAt),
                            })}
                          </td>
                        )}
                        {env === "PRD" && (
                          <td>
                            {[65, 75].includes(id.statusId) ||
                              (![30, 40, 50, 60, 70].includes(
                                requestInformation?.statusId
                              ) && (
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
                                            hasProjectFullAccess
                                              ? "black"
                                              : "grey"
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
                                          hasProjectFullAccess
                                            ? "black"
                                            : "grey"
                                        }
                                      />
                                      &nbsp;&nbsp;Cancel
                                    </Dropdown.Item>
                                  </Dropdown.Menu>
                                </Dropdown>
                                // )
                              ))}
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

const CustomLink = styled.span`
  text-decoration: none; /* Remove default underline */
  position: relative; /* Enable absolute positioning for pseudo-element */

  a{
    word-break: normal;
    overflow-wrap: normal;

  }

  &:hover::after {
    content: "";
    position: absolute;
    left: 0;
    bottom: -2px; /* Adjust to move the underline lower */
    width: 100%;
    height: 2px; /* Thickness of the underline */
    background-color: red; /* Underline color */
  }
`;

export default ViewProductOnboardingTable;
