import React, { useEffect, useRef, useState } from "react";
import { Row, Col, Button, Card } from "react-bootstrap";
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
  } = useBoardingContext();

  const {cockpitClientDetails}=viewOnboardingData;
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
    // if (!isInfo) {
    //   return null;
    // }

    return applicativeCodeDetailsPRD?.apCode ? (
      <DescriptonList>
        <Description
          dt={"Applicative Partner Code"}
          dd={applicativeCodeDetailsPRD?.apCode}
        />
        <Description
          dt={"Applicative Partner Name"}
          dd={applicativeCodeDetailsPRD?.name}
        />
        <Description
          dt={"AP Created/Updated Date"}
          dd={applicativeCodeDetailsPRD?.createdAt}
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
    const {clientDetails} = cockpitClientDetailsPRD;
    const {name, status }= clientDetails ? clientDetails : {};

    return cockpitClientDetailsPRD?.clientDetails ? (
      <DescriptonList>
        <Description dt={"Name"} dd={name} />
        {status === "Active" && (
          <Description dt={"Status"} 
            status={["green",status]}
          />
        )}
        {status !== "Active" && (
        <Description dt={"Status"} 
          status={["red",status]}
        />
        )}
        
        <Description
          dt={"Created At"}
          dd={cockpitClientDetailsPRD?.clientDetails?.createdAt}
        />
      </DescriptonList>
    ) : cockpitDetailsPRDLoading ? (
      renderLoading()
    ) : null;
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
          dt={"APPLICATIVE PARTNER NAME"}
          dd={applicativeCodeDetailsUAT?.name}
        />
        <Description
          dt={"AP CREATED/UPDATE DATE"}
          dd={applicativeCodeDetailsUAT?.updatedAt}
        />
      </DescriptonList>
    ) : apCodeDetailsUATLoading ? (
      renderLoading()
    ) : null;
  };

  const renderUATCockpitAPCodeDescription = () => {
    return cockpitClientDetailsUAT?.clientDetails ? (
      <DescriptonList>
        <Description
          dt={"Name"}
          dd={cockpitClientDetailsUAT?.clientDetails?.name}
        />
        {/* <Description
          dt={"Status"}
          status={["red",cockpitClientDetailsUAT?.clientDetails?.status]}
        /> */}
        {cockpitClientDetailsUAT?.clientDetails?.status === "Active" && (
          <Description dt={"Status"} 
            status={["green",cockpitClientDetailsUAT?.clientDetails?.status]}
          />
        )}
        {cockpitClientDetailsUAT?.clientDetails?.status !== "Active" && (
        <Description dt={"Status"} 
          status={["red",cockpitClientDetailsUAT?.clientDetails?.status]}
        />
        )}
        <Description
          dt={"Created At"}
          dd={cockpitClientDetailsUAT?.clientDetails?.createdAt}
        />
      </DescriptonList>
    ) : cockpitDetailsUATLoading ? (
      renderLoading()
    ) : null;
  };

  const handleTabSelect = (e) => {
    const targetId = e.target.id
    setActiveTab(targetId);
    if( activeTab !== targetId){
      if (targetId === "1") {
        if(!applicativeCodeDetailsPRD?.apCode){
          getAPCodeDetails(id, "PRD");
        }
        if(!cockpitClientDetailsPRD?.clientDetails?.name){
          getCockpitClientDetails(id, "PRD");
        }
    } else if (targetId === "2") {
        if(!applicativeCodeDetailsUAT?.apCode){
          getAPCodeDetails(id, "UAT");
        }
        if(!cockpitClientDetailsUAT?.clientDetails?.name){
          getCockpitClientDetails(id, "UAT");
        }
    }
    }else{
      return;
    }
  };

    const handleRefreshScopeAPI = async (env,index) => {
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
    console.log("filteredProducts",filteredProducts);

    if (filteredProducts.length === 0) {
      // console.warn("⚠️ No valid products found for scope update.");

      return;
    }

    try {
      const promises = filteredProducts.map((product) =>
        getProductsScope({
          requestId: product.requestId,
          productId: product.productId,
          environment: env,
          userId: getUserId(),
        },product?.id)
      );

      await Promise.all(promises);
      console.log("✅ All requests completed successfully");
    } catch (error) {
      console.error("❌ Error during batch API calls:", error);
    }
  };

  useEffect(() => {
    if(applicativeCodeDetailsPRD?.apCode){
      getAPCodeDetails(id, "PRD");
    }
    // if(!cockpitClientDetails?.prdClientId){
      getCockpitClientDetails(id, "PRD");
      getCockpitClientDetails(id, "UAT");
    // }
  }, []);

  useEffect(()=>{
    if(activeTab === "1" && !hasTriggeredScopeRefreshPRD.current && onboardingProductsList?.length > 0){
      handleRefreshScopeAPI("PRD");
      hasTriggeredScopeRefreshPRD.current = true;
    }
     if(activeTab === "2" && !hasTriggeredScopeRefreshUAT.current && onboardingProductsList?.length > 0){
      handleRefreshScopeAPI("UAT");
      hasTriggeredScopeRefreshUAT.current = true;
    }
  },[onboardingProductsList])
  
  return (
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
                  <CardTitle title={"APPLICATIVE PARNTER CODE"} env={"PROD"}/>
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
                  <CardTitle title={"API COCKPIT DETAILS"} env={"PROD"}/>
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
                  <CardTitle title={"APPLICATIVE PARNTER CODE"} env={"UAT"}/>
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
                  <CardTitle title={"API COCKPIT DETAILS"} env={"UAT"}/>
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
          <ViewProductOnboardingTable title={"Products to onboard"} env={activeTab === "1" ? "PRD": "UAT"}/>
        </div>
      </div>
    </div>
  );
};

const CardTitle = ({title,env})=>{
  return(
  <Card.Title className="d-flex justify-content-between modal-head">
    <h3 className="titles">{title}</h3>
    <div className="d-flex flex-end">
    <div className={`status ${env==="UAT" ? "status-red":"status-green"}`}>{env}</div>
    </div>
  </Card.Title>
   )
}
export default ViewCustomerAPCode;
