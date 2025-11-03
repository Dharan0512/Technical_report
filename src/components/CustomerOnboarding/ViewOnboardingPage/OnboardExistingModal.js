import React, { useCallback, useEffect, useState } from "react";
import { Row, Modal, Button, Table, Col, Spinner } from "react-bootstrap";
import { IconInfoCircle, IconTrash } from "@tabler/icons-react";
import { useBoardingContext } from "../../../context/customerOnboardingContext/onBoardingContext";
import ReasonModal from "../../Enrichment/ReasonModal";
import usePagination from "../../../CustomHooks/usePagination";
import { getUserId } from "../../Common/utils/localStorage";
import styled from "styled-components";
import { toast } from "react-toastify";
import TableHead from "../../Common/Tables/TableHead";
import CustomModal from "../../Common/Modal/CustomModal";
import CustomModalBody from "../../Common/Modal/CustomModalBody";
import CustomModalTitle from "../../Common/Modal/CustomModalTitle";
import SkeletonLoading from "../../Common/SkeletonLoading";
import GroupingTextarea from "../../Common/TextArea/GroupingTextarea";
import OnboardPartnerSearch from "./OnboardPartnerSearch";
import { useParams } from "react-router-dom";

const AUTOCLOSE = 3000;
const notifyError = (str) => {
  toast.error(str, { theme: "colored", autoClose: AUTOCLOSE });
};
const notifySuccess = (str) => {
  toast.success(str, { theme: "colored", autoClose: AUTOCLOSE });
};

const OnboardExistingModal = ({ req = {}, isCloseModal }) => {
  const {
    isPlatformGroupLoading,
    isOnboardPartnerGroupingsetColor,
    isProductMessageLoading,
    onboardProductMessageList,
    getOnboardExistingPartnersList,
    getOnboardingRequestProductId,
    skipOnboardingExistingPartnersList,
    onboardingPartnerGrouping,
    retreiveFromProductGroupOption,
    setColor,
    alertMsg,
    isPlatformMessageLoading,
    showAlert,
    isOnboardPartnerGrouping,
    isDeleteOnboardExistingGrouping,
  } = useBoardingContext();
  const { id } = useParams();

  // handle query
  const [productId, setProductId] = useState(req?.productId);
  const [requestId, setRequestId] = useState(req?.requestId);
  const [partnerCode, setPartnerCode] = useState(req?.partnerCode);

  const [isPlatformGroupModal, setPlatformGroupModal] = useState(false);

  const [selectedValues, setSelectedValues] = useState([]);
  const [formData, setFormData] = useState({ textarea: "" });
  const [range, setRange] = useState("0-7");
  const [messageProduct, setMessageProduct] = useState(0);
  const [deletePartner, setDeletePartner] = useState("");
  const [messageCode, setMessageCode] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [reasonModal, setReasonModal] = useState("");
  const [bodyData, setBodyData] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);

  const handleReasonClose = () => {
    setReasonModal(false);
    // refresh selected values
    // setDeletePartner([])
  };
  const handlePartnerDelete = (id, selectedPartnerCode) => {
    setBodyData({
      productId: req.productId,
      requestId: req.requestId,
      userId: getUserId(),
      partnerCodes: selectedPartnerCode,
      message: id.messageSetups[0].messageCode,
      partnerCode: partnerCode || req.partnerCode,
      environment: req?.environment,
    });
    setReasonModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const headerConstant = [
    "",
    "PARTNER CODE",
    "NAME",
    "ADDRESS",
    "TOWN",
    "COUNTRY",
    "",
  ];

  const handleCheckboxChange = (e) => {
    const value = e.target.value;
    if (e.target.checked) {
      // setSelectedValues(value);
      setSelectedValues(
        (prevValues) => prevValues + (prevValues.length > 0 ? "," : "") + value
      );
    } else {
      setSelectedValues((prevValues) => {
        const valuesArray = prevValues.split(",");
        const filteredValues = valuesArray.filter((val) => val !== value);
        return filteredValues.join(",");
      });
    }
  };

  const handleSearchExistingProduct = (e) => {
    setSearchValue(e.target.value);
    if (searchValue.length > 2 && e.ctrlKey === false) {
      // setRange("0-7")
      // setCurrentPage(1)
      getOnboardExistingPartnersList(
        {
          requestId: requestId,
          productId: productId,
          partnerCode: partnerCode,
          environment: req?.environment,
          AffiliateNameContains: searchValue.toLocaleUpperCase(),
        },
        range
      );
    } else if (
      (e.keyCode === 8 && searchValue.length === 1) ||
      (e.keyCode === 8 && e.ctrlKey)
    ) {
      // setRange("0-7");
      // setCurrentPage(1);
      getOnboardExistingPartnersList(
        {
          requestId: req?.requestId,
          productId: req?.productId,
          partnerCode: req?.partnerCode,
          environment: req?.environment,
          AffiliateNameContains: "",
        },
        range
      );
    }
  };

  const handleGroupBySkipPartner = (exisitingProductListMessage) => {
    skipOnboardingExistingPartnersList({
      requestId: req.requestId,
      productId: req.productId,
      partnerCode: req?.partnerCode,
      environment: req?.environment,
      userId: getUserId(),
    });
    // skipPartnerCodesGroupingforCustomer({
    //   requestId: ids.reqId,
    //   productId: ids.prodId,
    //   // messages: selectedValues,
    //   // partnerCodes: formData.textarea,
    //   userId: getUserId(),
    // });
  };

  const handleRemovePartners = () => {
    if (deletePartner.length > 11) {
      setBodyData({
        productId: req.productId,
        requestId: req.requestId,
        userId: getUserId(),
        partnerCodes: deletePartner,
        message: messageCode,
        partnerCode: req?.partnerCode || partnerCode,
      });
      // handleReasonOpen()
      setReasonModal(true);
    }
  };

  const handleTable = (e) => {
    if (messageProduct !== e.target.name) {
      setMessageProduct(parseInt(e.target.name));
    }
  };

  const handleGroupPartner = (exisitingProductListMessage) => {
    if (selectedValues.length > 0 && formData.textarea.length > 1) {
      onboardingPartnerGrouping({
        requestId: req.requestId,
        productId: req.productId,
        messages: selectedValues,
        partnerCodes: formData.textarea
          .replace(/\n/g, "") // remove all newlines
          .split(",")
          .filter((val) => val.trim() !== "")
          .join(","),
        userId: getUserId(),
        environment: req.environment,
      },0);
    } else {
      if (selectedValues.length === 0) {
        notifyError("Please select atleast one message");
      } else {
        notifyError("The PartnerCodes field is required");
      }
    }
  };

  const handleCheckbox = (e, id) => {
    const value = e.target.name;
    if (e.target.checked) {
      setDeletePartner(
        (prevValues) => prevValues + (prevValues.length > 0 ? "," : "") + value
      );
      setMessageCode(id.messageSetups[0].messageCode);
    } else {
      setDeletePartner((prevValues) =>
        prevValues
          .split(",")
          .filter((val) => val !== value)
          .join(",")
      );
      if (deletePartner.length < 11) {
        setMessageCode("");
      }
    }
    // setDeletePartner([deletePartner, e.target.id])
  };

  const handleOpenModal = () => {
    setPlatformGroupModal(true);
    retreiveFromProductGroupOption({
      requestId: id,
      environment: req?.environment,
    });
  };
  const handleCloseModal = () => {
    setPlatformGroupModal(false);
  };

  const handlePageControlClick = (e) => {
    const switcher = e.target.className;
    let newPage = currentPage;

    if (switcher.indexOf("previousPage") > -1) {
      newPage = currentPage - 1;
    } else {
      newPage = currentPage + 1;
    }

    let lowerBound;
    let upperBound;
    if (newPage) {
      lowerBound = (newPage - 1) * 8;
      upperBound = newPage * 8 - 1;
    }

    let rangeStr = `${lowerBound}-${upperBound}`;
    setRange(rangeStr);

    setCurrentPage(newPage);
    // fetchDataFromApi({ rangeValue: rangeStr });
    getOnboardExistingPartnersList(
      {
        requestId: req.requestId,
        productId: req.productId,
        partnerCode: req?.partnerCode,
        environment: req?.environment,
      },
      rangeStr
    );
  };

  // useEffect(() => {
  //   if (
  //     !isOnboardPartnerGrouping &&
  //     isOnboardPartnerGroupingsetColor === "green"
  //   ) {
  //     getOnboardExistingPartnersList(
  //       {
  //         requestId: req?.requestId,
  //         productId: req?.productId,
  //         partnerCode: req?.partnerCode,
  //         environment: req?.environment,
  //         AffiliateNameContains: "",
  //       },
  //       range
  //     );
  //   }

  //   // skip
  //   if (isPlatformMessageLoading && setColor === "green") {
  //     notifySuccess(alertMsg[0]);
  //     isCloseModal();
  //   }
  // }, [isPlatformMessageLoading, isOnboardPartnerGroupingsetColor]);

  useEffect(() => {
    const selectedValue = onboardProductMessageList
      .map((item) => item.message)
      .join(",");
    setSelectedValues(selectedValue);
  }, [onboardProductMessageList]);

  // useEffect(() => {
  //   if (
  //     !isOnboardPartnerGrouping &&
  //     isOnboardPartnerGroupingsetColor === "red"
  //   ) {
  //     notifyError(alertMsg);
  //   }
  // }, [isOnboardPartnerGroupingsetColor]);
  return (
    <>
      {isPlatformGroupModal && (
        <OnboardPartnerSearch
          itemsPerPage={7}
          onClose={() => handleCloseModal()}
          req={{ ...req, userId: getUserId() }}
          isOnboarding={true}
        />
      )}
      {reasonModal && (
        <ReasonModal
          onClose={() => handleReasonClose()}
          reason="delete"
          type={"Delete"}
          data={{ ...bodyData, env: req?.environment }}
          ids={{
            reqId: req.requestId,
            prodId: req.productId,
            layer: false,
            partnerCode: req.partnerCode,
            environment: req.environment,
          }}
          isOnboardModule={true}
          loaderShowAlert={showAlert}
          loaderSetColor={setColor}
          loader={isDeleteOnboardExistingGrouping}
        />
      )}
      <CustomModal
        show
        style={{ margin: "auto 0" }}
        onHide={isCloseModal}
        centered
        className="lg"
        fullscreen
        backdrop="static"
        id="enrichment-grouping-modal"
      >
        <CustomModalTitle
          title={"Business Partner Grouping"}
          redirectFun={isCloseModal}
        ></CustomModalTitle>
        <CustomModalBody className="customer-grouping-modal">
          <Row>
            <Col xs={12} lg={12} md={12} xl={8}>
              <div className="d-flex justify-content-between">
                <div className="d-flex">
                  <h5>Existing Message Grouping</h5>
                  &nbsp;&nbsp;
                  <Button onClick={handleOpenModal} size="sm">
                    <p>Search Partners Code</p>
                  </Button>
                  &nbsp;&nbsp;
                  <Button
                    onClick={() => handleGroupBySkipPartner()}
                    variant="danger"
                    disabled={selectedValues?.length < 1}
                    size="lg"
                    //  disabled={ existingProductListInEnrichProduct[messageProduct]?.partnerDetails.length === 0 || isProductDetailLoading}>
                  >
                    <p>Skip Partners</p>
                    <span
                      data-bs-toggle="tooltip"
                      data-bs-placement="top"
                      title="add existing partners for grouping"
                      className="px-1"
                    >
                      {isPlatformMessageLoading ? (
                        <Spinner animation="border" size="sm" />
                      ) : (
                        <IconInfoCircle size={20} />
                      )}
                    </span>
                  </Button>
                </div>
                <div className="flex-end">
                  &nbsp;&nbsp;
                  <Button
                    onClick={() => handleRemovePartners()}
                    variant="danger"
                    disabled={deletePartner.length < 11}
                  >
                    Remove partners
                  </Button>
                </div>
              </div>
              <div className="d-flex justify-content-between">
                <div className="mt-4 justify-content-between">
                  {!isProductMessageLoading &&
                    onboardProductMessageList.map((item, index) => {
                      if (!item.message || item.message.length === 0) {
                        return (
                          <Button variant="danger" disabled key={index}>
                            {"None"}
                          </Button>
                        );
                      } else {
                        return (
                          <Button
                            variant={
                              index === messageProduct ? "success" : "secondary"
                            }
                            key={`${index}`}
                            name={`${index}`}
                            onClick={handleTable}
                            size="lg"
                            style={{ marginRight: "5px" }}
                          >
                            {item.message}
                          </Button>
                        );
                      }
                    })}
                </div>
                <div className="justify-content-end">
                  <label htmlFor="existingGroupingSearch">Search</label>
                  <input
                    type="text"
                    className="form-inputbox form-control"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    onKeyDown={handleSearchExistingProduct}
                    // onChange={(e)=>handleSearchExistingProduct(e)}
                    id="existingGroupingSearch"
                  />
                </div>
              </div>
              <div className="table-scroll mt-3">
                <Table
                  className="table table-vcenter table-hover table-bordered flex-widths table-responsive"
                  style={{ height: "100px" }}
                >
                  <TableHead
                    props={headerConstant}
                    tableType={"Existing Grouping"}
                  />
                  <tbody className="scroll">
                    {isProductMessageLoading && (
                      <tr>
                        {headerConstant.map((item, index) => {
                          return (
                            <td key={index} colSpan="0" className="text-center">
                              {index === Math.floor(6 / 2) && (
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
                    {!isProductMessageLoading &&
                      (onboardProductMessageList[messageProduct]?.partnerDetails
                        .length === 0 ? (
                        <tr>
                          {headerConstant.map((item, index) => {
                            return (
                              <td
                                key={index}
                                colSpan="0"
                                className="text-center"
                              >
                                {index === Math.floor(6 / 2) && (
                                  <span>No Data Found</span>
                                )}
                              </td>
                            );
                          })}
                        </tr>
                      ) : (
                        onboardProductMessageList[
                          messageProduct
                        ]?.partnerDetails.map((id, pIndex) => {
                          return (
                            <tr className="" key={pIndex}>
                              <td style={{ width: "2%" }}>
                                <input
                                  type="checkbox"
                                  className="form-check-input"
                                  name={id.partnerDescription.code}
                                  id={pIndex}
                                  onClick={(e) => handleCheckbox(e, id)}
                                  checked={deletePartner
                                    ?.split(",")
                                    .includes(id.partnerDescription.code ?? "")}
                                ></input>
                              </td>
                              <td
                                style={{ width: "12%" }}
                                className="text-center display-code"
                              >
                                {id?.partnerDescription?.code ?? "N/A"}
                              </td>
                              <td
                                style={{ width: "10%" }}
                                className="text-center"
                              >
                                {id?.partnerDescription?.fullName ?? "N/A"}
                              </td>
                              <td
                                style={{ width: "12%" }}
                                className="text-center"
                              >
                                {id.addresses.map((address, addressIndex) => (
                                  <div key={addressIndex}>
                                    {address?.addressLine1 ?? "No Address"}
                                  </div>
                                ))}
                              </td>
                              <td
                                style={{ width: "10%" }}
                                className="text-center"
                              >
                                {id.addresses.map((address, addressIndex) => (
                                  <div key={addressIndex}>
                                     {address?.town?.name ?? "Unknown Town"}
                                  </div>
                                ))}
                              </td>
                              <td
                                data-bs-toggle="tooltip"
                                data-bs-placement="top"
                                style={{ width: "2%" }}
                                className="text-center"
                              >
                                {(id?.addresses ?? [] ).map((address, addressIndex) => (
                                  <div
                                    key={addressIndex}
                                    title={address?.country?.name ?? "Unknown Country"}
                                  >
                                    {address?.country?.code ?? "N/A"}
                                  </div>
                                ))}
                              </td>
                              <td>
                                <div
                                  key={pIndex}
                                  onClick={() =>
                                    handlePartnerDelete(
                                      id,
                                      id?.partnerDescription?.code ?? ""
                                    )
                                  }
                                >
                                  <IconTrash
                                    role="button"
                                    size={20}
                                    color={
                                      deletePartner?.length > 11
                                        ? "grey"
                                        : "darkred"
                                    }
                                  />
                                </div>
                              </td>
                            </tr>
                          );
                        })
                      ))}
                  </tbody>
                </Table>
                {/* <div className="d-flex justify-content-end mt-3">
          <div className="pagination-container">
            <button
              className="pagination-button switchPage previousPage"
              onClick={handlePageControlClick}
              disabled={currentPage === 1}
            >
              {"<< Prev"}
            </button>
            <button
              className="pagination-button switchPage nextPage"
              onClick={handlePageControlClick}
              disabled={!onboardProductMessageList[messageProduct]?.nextCount}
            >
              {"Next >>"}
            </button>
          </div>
        </div> */}
              </div>
              <div className="d-flex justify-content-end mt-3">
                <div className="pagination-container">
                  <button
                    className="pagination-button switchPage previousPage"
                    onClick={handlePageControlClick}
                    disabled={currentPage === 1}
                  >
                    {"<< Prev"}
                  </button>
                  <button
                    className="pagination-button switchPage nextPage"
                    onClick={handlePageControlClick}
                    disabled={
                      !onboardProductMessageList[messageProduct]?.nextCount
                    }
                  >
                    {"Next >>"}
                  </button>
                </div>
              </div>
            </Col>
            <Col
              xs={1}
              lg={1}
              md={1}
              xl={1}
              className="border-end"
              style={{ marginLeft: "10px" }}
            ></Col>
            <Col
              xs={12}
              lg={12}
              md={12}
              xl={3}
              style={{ marginLeft: "15px", flex: "1 0 auto" }}
            >
              <h2>Add New Partners</h2>
              <i>Partner codes will be added to below choosed messages</i>
              <div className="d-flex justify-content-between mt-6">
                <div>
                  <strong>Message</strong>
                </div>
                <CheckboxWrapper>
                  {
                    // isProductMessageLoading ?
                    // <SkeletonLoading count={1} height={1} baseColor={'grey'}/>
                    // :
                    onboardProductMessageList?.map((id, index) => {
                      return (
                        <label
                          key={id.message}
                          className="d-flex align-items-center mb-2"
                        >
                          <input
                            type="checkbox"
                            className="form-input"
                            key={id?.message}
                            value={id?.message}
                            id={`checkbox-${index}`}
                            size={25}
                            checked={selectedValues.includes(id?.message)}
                            onChange={handleCheckboxChange}
                            style={{ marginRight: "8px" }}
                          />
                          {/* <label className='ms-0' htmlFor={`checkbox-${index}`}> */}
                          <small>{id?.message}&nbsp;&nbsp;</small>
                          {/* </label> */}
                        </label>
                      );
                    })
                  }
                </CheckboxWrapper>
                <div>
                  {/* <span>Search partner code</span>
                <span>
                  <Button>Search Partner Code</Button>
                </span> */}
                </div>
              </div>
              <div className="mt-3">
                <div className="mt-2">
                  <strong>Partner Code</strong>
                </div>
                <div>
                  <GroupingTextarea
                    value={formData?.textarea
                      .trim()
                      .replace(/(\d{10})(?=\d)/g, "$1,")}
                    onChange={handleInputChange}
                    placeholder="Enter Partner Codes"
                    isDisabled={false}
                  />
                </div>
                <i>Comma Seperated Values</i>
                <div className="mt-5 d-flex justify-content-between">
                  <div>
                    <Button
                      onClick={() => {
                        handleGroupPartner(onboardProductMessageList);
                      }}
                      variant="primary"
                      key={1}
                      name="add-partners"
                      disabled={
                        selectedValues?.length < 1 || isOnboardPartnerGrouping
                      }
                    >
                      <span className="px-2">Add Partners</span>
                      {isOnboardPartnerGrouping && (
                        <Spinner animation="border" />
                      )}
                    </Button>
                  </div>
                  <div>
                    {/* <Button 
                // onClick={()=>handleGroupBySkipPartner()}  
                variant='danger'
                //  disabled={ existingProductListInEnrichProduct[messageProduct]?.partnerDetails.length === 0 || isProductDetailLoading}>
                >
                  <span>
                    Skip Partners
                  </span>
                  <span data-bs-toggle="tooltip" data-bs-placement="top" title="add existing partners for grouping" className="px-1">
                    <IconInfoCircle size={20}/> 
                  </span>
              </Button> */}
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </CustomModalBody>
      </CustomModal>
    </>
  );
};
const CheckboxWrapper = styled.label`
  display: flex;
  align-items: center;
  cursor: pointer;

  input {
    appearance: none; /* Remove default styling */
    width: 18px;
    height: 18px;
    border: 2px solid #007bff; /* Blue border */
    border-radius: 4px;
    position: relative;
    cursor: pointer;
    outline: none;
    margin-right: 8px;

    &:checked {
      background-color: #007bff; /* Blue background */
      border-color: #007bff;
    }

    &:checked::after {
      content: "✔";
      color: white;
      font-size: 14px;
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
    }
  }
`;
export default OnboardExistingModal;
