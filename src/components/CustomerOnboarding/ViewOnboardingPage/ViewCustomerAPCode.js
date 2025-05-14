import React, { useEffect, useRef, useState } from "react";
import { Row, Col, Button, Card,Table } from "react-bootstrap";
import TableHead from "../../Common/Tables/TableHead";
import CreateAPCodeModel from "./CreateAPCodeModal";
import SkeletonLoading from "../../Common/SkeletonLoading";
import { IconSquareRoundedPlusFilled } from "@tabler/icons-react";
import DescriptonList from "../../Common/Description/DescriptonList";
import Description from "../../Common/Description/Description";
import { useBoardingContext } from "../../../context/customerOnboardingContext/onBoardingContext";
import { useParams } from "react-router-dom";
import CreateAPCodeModal from "./CreateAPCodeModal";
import CockpitClientModal from "./CockpitClientModal";
import ViewProductOnboardingTable from "./ViewProductOnboardingTable";
import { getUserId } from "../../Common/utils/localStorage";
import CustomModal from "../../Common/Modal/CustomModal";
import CustomModalTitle from "../../Common/Modal/CustomModalTitle";
import CustomModalBody from "../../Common/Modal/CustomModalBody";
const ViewCustomerAPCode = () => {
  const [activeTab, setActiveTab] = useState("1");
  const [showProdNiyaButton, setShowProdNiyaButton] = useState(false);
  const [showProdCockpitButton, setShowProdCockpitButton] = useState(false);
  const [showUatNiyaButton, setShowUatNiyaButton] = useState(false);
  const [showUatCockpitButton, setShowUatCockpitButton] = useState(false);
  const { id } = useParams();
  const displayCustomerAPCodeDetails = {};
  const {
    getAPCodeDetails,
    apCodeDetailsPRDLoading,
    applicativeCodeDetailsPRD,
    apCodeDetailsUATLoading,
    applicativeCodeDetailsUAT,

    getCockpitClientDetails,
    cockpitDetailsPRDLoading,
    cockpitClientDetailsPRD,
    cockpitDetailsUATLoading,
    cockpitClientDetailsUAT,
    viewOnboardingData,
    getProductsScope,
    onboardingProductsList,
    showApCodeAlert,
    setColor,
    alertMsg,
    getOnboardingRequestProductId,
  } = useBoardingContext();

  const { cockpitClientDetails, partnerInformation } = viewOnboardingData || {};
  const cockpitPrdClientId = cockpitClientDetails?.prdClientId;
  const cockpitUatClientId = cockpitClientDetails?.uatClientId;
  const [cockpitModalPrd, setCockpitPrdModal] = useState(false);
  const [cockpitModalUat, setCockpitUatModal] = useState(false);
  const hasTriggeredScopeRefreshPRD = useRef(false);
  const hasTriggeredScopeRefreshUAT = useRef(false);
  const renderLoading = () => {
    // if (isLoading || setterLoader) {
    return (
      <div className="mb-1">
        <SkeletonLoading
          count={3}
          height={19}
          width={"80%"}
          style={{ marginTop: "6px" }}
          baseColor={"#f1f0f0"}
          highlightColor={"#e1e0e0"}
        />
      </div>
    );
  };
  const handleCockpitModalPRD = () => {
    setCockpitPrdModal((prev) => !prev);
  };
  const handleCockpitModalUAT = () => {
    setCockpitUatModal((prev) => !prev);
  };

  const renderButton = (setModelOpen, isCockpit = false) => {
    const handleModalClick = () => {
      setModelOpen(true);
    };
    return (
      <Button
        variant="danger"
        size="md"
        style={{ borderRadius: "4px", marginBottom: "59px" }}
        onClick={handleModalClick}
        // disabled={getEnrichmentIdData.status === "Cancelled"}
      >
        <IconSquareRoundedPlusFilled size={15} />
        &nbsp; {isCockpit ? "FETCH/MODIFY" : "CREATE/ADD"}
      </Button>
    );
  };

  const renderPRDNiyaAPCodeDescription = () => {
    return applicativeCodeDetailsPRD?.apCode ? (
      <DescriptonList>
        <Description
          dt={"Customer AP Code"}
          dd={applicativeCodeDetailsPRD?.apCode}
        />
        <Description
          dt={"Applicative Partner Name"}
          dd={applicativeCodeDetailsPRD?.name}
        />
        <Description
          dt={"AP Created/Updated Date"}
          dd={reverseDate(applicativeCodeDetailsPRD?.createdAt?.split("T")[0] || "-")}
        />
      </DescriptonList>
    ) : apCodeDetailsPRDLoading ? (
      renderLoading()
    ) : null;
  };

  const renderPRDCockpitAPCodeDescription = () => {
    // if (!isInfo) {
    //   return null;
    // }
    // console.log("render cockpit",cockpitClientDetailsPRD?.clientDetails)
    const { clientDetails } = cockpitClientDetailsPRD || {};
    const { name, status } = clientDetails ? clientDetails : {};

    return cockpitClientDetailsPRD?.clientDetails ? (
      <DescriptonList>
        {/* <Description dt={"Name"} dd={name} /> */}

        <dt className={`col-${5}`}>{"Name"} :</dt>
        <dd className={`col-${5}`}>
          <a
            href="#"
            onClick={() => {
              setCockpitPrdModal(true);
            }}
          >
            {name}
          </a>
        </dd>
        {status === "Active" && (
          <Description dt={"Status"} status={["green", status]} />
        )}
        {status !== "Active" && (
          <Description dt={"Status"} status={["red", status]} />
        )}

        <Description
          dt={"Created At"}
          dd={reverseDate(cockpitClientDetailsPRD?.clientDetails?.creationDate)|| "-"}
        />
      </DescriptonList>
    ) : cockpitDetailsPRDLoading ? (
      renderLoading()
    ) : null;
  };

  const RenderPRDCockpitInfoDescription = (show, onHide) => {
    const { clientDetails } = cockpitClientDetailsPRD;
    const {
      name,
      status,
      applicativePartnerCode,
      businessPartnerCode,
      contacts,
      authorizedApis,
    } = clientDetails ? clientDetails : {};
    <CustomModal
      show={show}
      onHide={onHide}
      style={{ margin: "auto 0" }}
      centered
      className="modal-lg"
    >
      <CustomModalTitle title="Cockpit Client Details" redirectFun={onHide} />
      <CustomModalBody>
        <div className="row">
          <div className="col-md-6">
            <table className="table table-borderless">
              <tbody>
                {/* <DescriptionList> */}
                {/* <Description dt="Client Name" dd={name || "-"} /> */}
                {/* <Description dt="Business Profile" dd={businessProfile || "-"} /> */}
                {/* <Description dt="Country" dd={country || "-"} /> */}
                {/* <Description dt="Status" dd={status || "-"} /> */}
                {/* <Description dt="Quota Request" dd={quotaRequest || "-"} /> */}
                {/* </DescriptionList> */}
              </tbody>
            </table>
          </div>
          <div className="col-md-6">
            <table className="table table-borderless">
              <tbody>
                {/* <DescriptionList> */}
                {/* <Description dt="Regional Office" dd={regionalOffice || "-"} /> */}
                {/* <Description dt="Business Partner Code" dd={businessPartnerCode || "-"} /> */}
                {/* <Description dt="Applicative Partner Code" dd={applicativePartnerCode || "-"} /> */}
                {/* <Description dt="Creation Date" dd={creationDate || "-"} /> */}
                {/* </DescriptionList> */}
              </tbody>
            </table>
          </div>
        </div>

        <div className="row">
          <div className="col-md-6">
            <h5>Contact Details</h5>
            <table className="table table-borderless">
              <tbody>
                {/* <DescriptionList> */}
                {contacts.length > 0 ? (
                  contacts.map((contact, index) => (
                    <React.Fragment key={index}>
                      {/* <Description dt="Type" dd={contact.type || "-"} /> */}
                      {/* <Description dt="Name" dd={contact.name || "-"} /> */}
                      {/* <Description dt="Email" dd={contact.email || "-"} /> */}
                    </React.Fragment>
                  ))
                ) : (
                  <Description dt="No Contacts Available" dd="-" />
                )}
                {/* </DescriptionList> */}
              </tbody>
            </table>
          </div>
        </div>
      </CustomModalBody>
    </CustomModal>;
  };

  const renderUATNiyaAPCodeDescription = () => {
    // if (!isInfo) {
    //   return null;
    // }

    return applicativeCodeDetailsUAT?.apCode ? (
      <DescriptonList>
        <Description
          dt={"Customer AP Code"}
          dd={applicativeCodeDetailsUAT?.apCode}
        />
        <Description
          dt={"Applicative Partner Name"}
          dd={applicativeCodeDetailsUAT?.name}
        />
        <Description
          dt={"AP Created/Updated Date"}
          // dd={applicativeCodeDetailsUAT?.updatedAt}
          dd={reverseDate(applicativeCodeDetailsUAT?.createdAt?.split("T")[0])||"-"}
        />
      </DescriptonList>
    ) : apCodeDetailsUATLoading ? (
      renderLoading()
    ) : null;
  };

  const renderUATCockpitAPCodeDescription = () => {
    return cockpitClientDetailsUAT?.clientDetails ? (
      <DescriptonList>
        {/* <Description
          dt={"Name"}
          dd={cockpitClientDetailsUAT?.clientDetails?.name}
        /> */}
        <dt className={`col-${5}`}>{"Name"} :</dt>
        <dd className={`col-${5}`}>
          <a href="#" onClick={() => setCockpitUatModal(true)}>
            {cockpitClientDetailsUAT?.clientDetails?.name}
          </a>
        </dd>
        {/* <Description
          dt={"Status"}
          status={["red",cockpitClientDetailsUAT?.clientDetails?.status]}
        /> */}
        {cockpitClientDetailsUAT?.clientDetails?.status === "Active" && (
          <Description
            dt={"Status"}
            status={["green", cockpitClientDetailsUAT?.clientDetails?.status]}
          />
        )}
        {cockpitClientDetailsUAT?.clientDetails?.status !== "Active" && (
          <Description
            dt={"Status"}
            status={["red", cockpitClientDetailsUAT?.clientDetails?.status]}
          />
        )}
        <Description
          dt={"Created At"}
          dd={reverseDate(cockpitClientDetailsUAT?.clientDetails?.creationDate)}
        />
      </DescriptonList>
    ) : cockpitDetailsUATLoading ? (
      renderLoading()
    ) : null;
  };

  const handleTabSelect = (e) => {
    const targetId = e.target.id;
    setActiveTab(targetId);
    if (activeTab !== targetId) {
      if (targetId === "1") {
        // if (!applicativeCodeDetailsPRD?.apCode && applicativeCodeDetailsPRD?.requestId !== id) {
        // console.log("API PROD",!applicativeCodeDetailsPRD?.apCode && applicativeCodeDetailsPRD?.requestId !== Number(id));
        // if (!applicativeCodeDetailsPRD?.apCode && applicativeCodeDetailsPRD?.requestId !== Number(id)) {
        //   getAPCodeDetails(id, "PRD");
        // }
        if (cockpitPrdClientId) {
          if((cockpitClientDetailsPRD?.clientDetails?.id === undefined) ||cockpitClientDetailsPRD?.clientDetails?.id !== cockpitPrdClientId){
            getCockpitClientDetails(id, "PRD");
          }
        }
         getOnboardingRequestProductId(id, "PRD");
      } else if (targetId === "2") {
        // if (!applicativeCodeDetailsUAT?.apCode && applicativeCodeDetailsUAT?.requestId !== id) {
        // console.log("API UAT",!applicativeCodeDetailsUAT?.apCode && applicativeCodeDetailsUAT?.requestId !== Number(id));
        // if (!applicativeCodeDetailsUAT?.apCode && applicativeCodeDetailsUAT?.requestId !== Number(id)) {
        //   getAPCodeDetails(id, "UAT");
        // }
        if (cockpitUatClientId) {
          if((cockpitClientDetailsUAT?.clientDetails?.id === undefined) || cockpitClientDetailsUAT?.clientDetails?.id !== cockpitUatClientId){
            getCockpitClientDetails(id, "UAT");
          }
        }
         getOnboardingRequestProductId(id, "UAT");
      }
    } else {
      return;
    }
  };

  const handleRefreshScopeAPI = async (env, index) => {
    const filteredProducts = onboardingProductsList.filter((item) => {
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

  const handleStatusColor = (str) => {
    let color = "";
    switch (str) {
      case "Active":
        return (color = "green");
      case "Deactivated":
        return (color = "red");
      default:
        return (color = "grey");
    }
  };
  const clientData = {
    clientName: "A ONE FREIGHT FORWARDERS INC",
    businessProfile: "Freight Forwarders",
    country: "US",
    status: "Active",
    regionalOffice: "North America",
    businessPartnerCode: "0007701577",
    applicativePartnerCode: "API0000781",
    creationDate: "2024-12-11",
    contact: {
      name: "Britin Bhandari",
      email: "britin@aoneff.com",
      role: "Technical",
    },
    authorizedApis: [
      {
        slNo: 1,
        apiName: "COMMERCIAL.PRODUCT.V2",
        activationDate: "2025-01-17",
        quota: "-",
      },
      {
        slNo: 2,
        apiName: "REFERENTIAL.GOODS.CODIFICATION.V2",
        activationDate: "2025-01-17",
        quota: "-",
      },
      {
        slNo: 3,
        apiName: "REFERENTIAL.LOCATION.V3",
        activationDate: "2025-01-17",
        quota: "-",
      },
      {
        slNo: 4,
        apiName: "REFERENTIAL.PACKAGING.V2",
        activationDate: "2025-01-17",
        quota: "-",
      },
      {
        slNo: 5,
        apiName: "REFERENTIAL.SHIPPING.COMPANY.V1",
        activationDate: "2025-01-17",
        quota: "-",
      },
      {
        slNo: 6,
        apiName: "SHIPPING.BOOKING.REQUEST.V1",
        activationDate: "2025-01-17",
        quota: "-",
      },
      {
        slNo: 7,
        apiName: "VESSEL.OPERATION.ROUTE.V2",
        activationDate: "2025-01-17",
        quota: "-",
      },
    ],
  };
  function reverseDate(dateStr) {
    const temp = null;
    return typeof dateStr === "string" ? dateStr.split('-').reverse().join('-'):"-";
}

// inital api page load 
  useEffect(() => {
    // console.log("AP Code",applicativeCodeDetailsPRD?.apCode && applicativeCodeDetailsPRD?.requestId !== id);
    // console.log("UAT AP Code",applicativeCodeDetailsUAT?.apCode && applicativeCodeDetailsUAT?.requestId !== id);
    // if (applicativeCodeDetailsPRD?.apCode && applicativeCodeDetailsPRD?.requestId !== id) {
    // }
    // if (applicativeCodeDetailsUAT?.apCode && applicativeCodeDetailsUAT?.requestId !== id) {
    // }
    // if(!cockpitClientDetails?.prdClientId){
    // getAPCodeDetails(id, "PRD");
    // getAPCodeDetails(id, "UAT");
    getCockpitClientDetails(id, "PRD");
    getCockpitClientDetails(id, "UAT");
    // }
  }, []);

  useEffect(() => {
    if (
      activeTab === "1" &&
      !hasTriggeredScopeRefreshPRD.current &&
      onboardingProductsList?.length > 0
    ) {
      handleRefreshScopeAPI("PRD");
      hasTriggeredScopeRefreshPRD.current = true;
    }
    if (
      activeTab === "2" &&
      !hasTriggeredScopeRefreshUAT.current &&
      onboardingProductsList?.length > 0
    ) {
      handleRefreshScopeAPI("UAT");
      hasTriggeredScopeRefreshUAT.current = true;
    }
  }, [onboardingProductsList]);

  useEffect(()=>{
    if(showApCodeAlert && setColor==="green" && alertMsg && alertMsg[0] === "Cockpit client created successfully"){
      setCockpitPrdModal(false)
      setCockpitUatModal(false)
    }
  },[showApCodeAlert])

  return (
    <>
      {cockpitModalPrd && (
        <CustomModal
          show
          onHide={handleCockpitModalPRD}
          style={{ margin: "auto 0" }}
          centered
          className="modal-lg"
        >
          <CustomModalTitle
            title={"Cockpit Client Details"}
            redirectFun={handleCockpitModalPRD}
            env={"PROD"}
          />
          <CustomModalBody>
            <div className="row">
              <div className="col-md-6">
                <DescriptonList>
                  <Description
                    dt={"Client Name"}
                    dd={cockpitClientDetailsPRD?.clientDetails?.name}
                  />
                  <Description
                    dt={"Business Profile"}
                    dd={partnerInformation?.category}
                  />
                  <Description
                    dt={"Country"}
                    dd={cockpitClientDetailsPRD?.clientDetails?.country || "-"}
                  />
                  <Description
                    dt={"Status"}
                    status={[
                      handleStatusColor(
                        cockpitClientDetailsPRD?.clientDetails?.status
                      ),
                      cockpitClientDetailsPRD?.clientDetails?.status || "-",
                    ]}
                  />
                </DescriptonList>
              </div>
              <div className="col-md-6">
                <DescriptonList>
                  <Description
                    dt={"Regional Office"}
                    dd={cockpitClientDetailsUAT?.clientDetails?.regionalOffice}
                    colsize={6}
                  />
                  <Description
                    dt={"Business Partner Code"}
                    dd={
                      `${cockpitClientDetailsPRD?.clientDetails
                        ?.businessPartnerCode || "-"}`
                    }
                    colsize={6}
                  />
                  <Description
                    dt={"Applicative Partner Code"}
                    dd={
                      cockpitClientDetailsPRD?.clientDetails
                        ?.applicativePartnerCode
                    }
                    colsize={6}
                  />
                </DescriptonList>
              </div>
            </div>
            <div className="row">
              <div className="col-md-6">
                <h4>Contact Details</h4>
                <DescriptonList>
                  {cockpitClientDetailsPRD?.clientDetails?.contacts?.map((item, index) => (
                    <div key={index}>
                      <dd>
                      {`${item.name} - ${item.email} - (${item.role})`}
                      </dd>
                    </div>
                  ))}
                </DescriptonList>
              </div>
            </div>
            <div className="row" style={{ maxHeight: "300px", overflowY: "auto" }}>
              <Table className="table-vcenter">
                <TableHead
                  props={["SL.NO", "API NAME", "ACTIVATION DATE"]}
                  tableType={null}
                />
                <tbody>
                  {cockpitClientDetailsPRD?.clientDetails?.authorizedApis?.map(
                    (apiItem, index) => (
                      <React.Fragment key={`platform-${index}`}>
                        <tr key={`${index}`}>
                          <td className="text-center">{index + 1}</td>
                          <td className="text-center">{apiItem?.apiName}</td>
                          <td className="text-center">
                            {reverseDate(apiItem?.activationDate)}
                          </td>
                        </tr>
                      </React.Fragment>
                    )
                  )}
                </tbody>
              </Table>
            </div>
          </CustomModalBody>
        </CustomModal>
      )}
      {cockpitModalUat && (
        <CustomModal
          show
          onHide={handleCockpitModalUAT}
          style={{ margin: "auto 0" }}
          centered
          className="modal-lg"
        >
          <CustomModalTitle
            title={"Cockpit Client Details"}
            redirectFun={handleCockpitModalUAT}
            env={"UAT"}
          />
          <CustomModalBody>
            <div className="row">
              <div className="col-md-6">
                <DescriptonList>
                  <Description
                    dt={"Client Name"}
                    dd={cockpitClientDetailsUAT?.clientDetails?.name}
                  />
                  <Description
                    dt={"Business Profile"}
                    dd={partnerInformation?.category}
                  />
                  <Description
                    dt={"Country"}
                    dd={cockpitClientDetailsUAT?.clientDetails?.country || "-"}
                  />
                  <Description
                    dt={"Status"}
                    status={[
                      handleStatusColor(
                        cockpitClientDetailsUAT?.clientDetails?.status
                      ),
                      cockpitClientDetailsUAT?.clientDetails?.status || "-",
                    ]}
                  />
                </DescriptonList>
              </div>
              <div className="col-md-6">
                <DescriptonList>
                  <Description
                    dt={"Regional Office"}
                    dd={cockpitClientDetailsUAT?.clientDetails?.regionalOffice}
                    colsize={6}
                  />
                  <Description
                    dt={"Business Partner Code"}
                    dd={
                      cockpitClientDetailsUAT?.clientDetails
                        ?.businessPartnerCode || "-"
                    }
                    colsize={6}
                  />
                  <Description
                    dt={"Applicative Partner Code"}
                    dd={
                      cockpitClientDetailsUAT?.clientDetails
                        ?.applicativePartnerCode || "-"
                    }
                    colsize={6}
                  />
                </DescriptonList>
              </div>
            </div>
            <div className="row">
              <div className="col-md-10">
                <h4>Contact Details</h4>
                <DescriptonList>
                  {cockpitClientDetailsUAT?.clientDetails?.contacts?.map((item, index) => (
                    <div key={item?.role}>
                      <dd>
                      {`${item?.name} - ${item?.email} - (${item?.role})`}
                      </dd>
                    </div>
                  ))}
                </DescriptonList>
              </div>
            </div>
            <div className="row" style={{ maxHeight: "300px", overflowY: "auto" }}>
              <Table className="table-vcenter">
                <TableHead
                  props={["SL.NO", "API NAME", "ACTIVATION DATE"]}
                  tableType={null}
                />
                <tbody>
                  {cockpitClientDetailsUAT?.clientDetails?.authorizedApis?.map(
                    (apiItem, index) => (
                      <React.Fragment key={`platform-${index}`}>
                        <tr key={`${index}`}>
                          <td className="text-center" style={{color: "#182433"}}>{index + 1}</td>
                          <td className="text-center" style={{color: "#182433"}}>{apiItem?.apiName}</td>
                          <td className="text-center" style={{color: "#182433"}}>
                            {reverseDate(apiItem?.activationDate)}
                          </td>
                        </tr>
                      </React.Fragment>
                    )
                  )}
                </tbody>
              </Table>
            </div>
          </CustomModalBody>
        </CustomModal>
      )}
      <div>
        <div className="tab-container ml-2 mr-2">
          <Row className=" d-flex tabs-header justify-content-center">
            <Col
              className="tab-item1 pr-0"
              id="1"
              name="1"
              onClick={(e) => handleTabSelect(e)}
              style={{ paddingRight: "0px" }}
            >
              <Button
                variant={activeTab === "1" ? "success" : "secondary"}
                id="1"
                size="lg"
                className={
                  activeTab === "1" ? "tabs-header" : "btn-block btn-lg "
                }
                style={{ marginLeft: "0" }}
              >
                PROD DETAILS
              </Button>
            </Col>
            <Col
              className="tab-item2"
              id="2"
              name="2"
              onClick={(e) => handleTabSelect(e)}
              style={{ paddingLeft: "0px" }}
            >
              <Button
                variant={activeTab === "2" ? "success" : "secondary"}
                id="2"
                size="lg"
                className={activeTab === "2" ? "tabs-header" : "btn-block"}
              >
                UAT DETAILS
              </Button>
            </Col>
          </Row>
          {/* */}
          <div className="d-flex"></div>
          {/*  */}
          <div className="tab-content mt-4">
            <div
              className={`tab-pane ${activeTab === "1" ? "active" : ""}`}
              key={"1"}
            >
              <Row>
                <Col>
                  <Card style={{ height: "92%" }}>
                    <CardTitle
                      title={"APPLICATIVE PARNTER CODE"}
                      env={"PROD"}
                    />
                    <Card.Body>
                      {showProdNiyaButton && (
                        <CreateAPCodeModel
                          onClose={() => setShowProdNiyaButton(false)}
                          env={"PRD"}
                        />
                      )}
                      {/*
                  {
                    isInfo && isLoading === false
                      ? renderDescription()
                      : isLoading || setterLoader
                      ? renderLoading()
                      : renderButton()
                  } */}

                      {renderPRDNiyaAPCodeDescription()
                        ? renderPRDNiyaAPCodeDescription()
                        : renderButton(setShowProdNiyaButton)}
                    </Card.Body>
                  </Card>
                </Col>
                <Col>
                  <Card style={{ height: "92%" }}>
                    <CardTitle title={"API COCKPIT DETAILS"} env={"PROD"} />
                    <Card.Body>
                      {showProdCockpitButton && (
                        <CockpitClientModal
                          onClose={() => setShowProdCockpitButton(false)}
                          env={"PRD"}
                        />
                      )}
                      {/* 
                  {
                    isInfo && isLoading === false
                      ? renderDescription()
                      : isLoading || setterLoader
                      ? renderLoading()
                      : renderButton()
                  } */}
                      {renderPRDCockpitAPCodeDescription()
                        ? renderPRDCockpitAPCodeDescription()
                        : renderButton(setShowProdCockpitButton, true)}
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </div>
            {/* UAT TABLE */}
            <div
              className={`tab-pane ${activeTab === "2" ? "active" : ""}`}
              key={"2"}
            >
              <Row>
                <Col>
                  <Card style={{ height: "92%" }}>
                    <CardTitle title={"APPLICATIVE PARNTER CODE"} env={"UAT"} />
                    <Card.Body>
                      {showUatNiyaButton && (
                        <CreateAPCodeModal
                          onClose={() => setShowUatNiyaButton(false)}
                          env={"UAT"}
                        />
                      )}
                      {/*
                  {
                    isInfo && isLoading === false
                      ? renderDescription()
                      : isLoading || setterLoader
                      ? renderLoading()
                      : renderButton()
                  } */}
                      {renderUATNiyaAPCodeDescription()
                        ? renderUATNiyaAPCodeDescription()
                        : renderButton(setShowUatNiyaButton)}
                    </Card.Body>
                  </Card>
                </Col>
                <Col>
                  <Card style={{ height: "92%" }}>
                    <CardTitle title={"API COCKPIT DETAILS"} env={"UAT"} />
                    <Card.Body>
                      {showUatCockpitButton && (
                        <CockpitClientModal
                          onClose={() => setShowUatCockpitButton(false)}
                          env={"UAT"}
                        />
                      )}

                      {renderUATCockpitAPCodeDescription()
                        ? renderUATCockpitAPCodeDescription()
                        : renderButton(setShowUatCockpitButton, true)}
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </div>
          </div>
          <div>
            <ViewProductOnboardingTable
              // title={"Products to onboard"}
              title={"PRODUCTS TO ONBOARD"}
              env={activeTab === "1" ? "PRD" : "UAT"}
            />
          </div>
        </div>
      </div>
    </>
  );
};

const CardTitle = ({ title, env }) => {
  return (
    <Card.Title className="d-flex justify-content-between modal-head">
      <h3 className="titles">{title}</h3>
      <div className="d-flex flex-end">
        <div
          className={`status ${env === "UAT" ? "status-red" : "status-green"}`}
        >
          {env}
        </div>
      </div>
    </Card.Title>
  );
};
export default ViewCustomerAPCode;
