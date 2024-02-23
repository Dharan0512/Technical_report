import { IconTrash } from "@tabler/icons-react";
import { IconTrashFilled } from "@tabler/icons-react";
import React, { useState, useEffect, Suspense } from "react";
import Select from "react-select";
import { Form, Col, Row, Modal, Button, Table } from "react-bootstrap";
import ReactPaginate from "react-paginate";
import { useEnrichmentContext } from "../../context/enrichmentContext/enrichmentContext";
import { toast } from "react-toastify";
import { DropdownIndicatorCustoms } from "../../utils/reactSelectCustoms";
import TextArea from "../Common/TextArea";
import useHandleObjChange from "../../CustomHooks/useHandleObjChange";
import PropTypes from "prop-types";
import usePagination from "../../CustomHooks/usePagination";

const AUTOCLOSE = 3000
const notifyError = (str) => {
  toast.error(str, { theme: "colored",autoClose: AUTOCLOSE});
};

const CustomerGroupingModal = ({ itemsPerPage, onClose, ids }) => {
  console.log("customerGroupingIds", ids);
  const { handleObjChange, nameLabel } = useHandleObjChange();
  const [currentItems, setCurrentItems] = useState(null);
  const [pageCount, setPageCount] = useState(0);
  const {
    isAddPartnerLoading,
    laraPartnerData,
    GetPlatformDataLara,
    isPlatformGroupLoading,
    displayCustomerAPCodeDetails,
    getGroupingLevelExisitingList,
    partnerCodesGroupingforCustomer,
    skipPartnerCodesGroupingforCustomer,
    alertText,
    showAlert,
    existingProductListInEnrichProduct,
    displayEnrichmentProductsList,
    getEnrichmentIdData,
  } = useEnrichmentContext();
  const { id } = getEnrichmentIdData;
  // Here we use item offsets; we could also use page offsets
  // following the API or data you're working with.
  const limit = 1000;
  const [itemOffset, setItemOffset] = useState(0);

  const [formData, setFormData] = useState({ textarea: "", messageCode: "" });
  const [limitReached, setLimitReached] = useState(false);
  const [charCount, setCharCount] = useState(0);
  const [nameLabels, setNameLabel] = useState({});

  const selectedValue = existingProductListInEnrichProduct
    .map((item) => item.message)
    .join(",");
  const [selectedValues, setSelectedValues] = useState(selectedValue);

  const [suggestions, setSuggestions] = useState([]);

  const [filterType, setFilterType] = useState(null);
  const [inputValue, setInputValue] = useState("");

  const [customerValue, setCustomerValue] = useState("");
  const [countryValue, setCountryValue] = useState("");
  const [uoCodeValue,setUoCodeValue] = useState("")

  // pagination
    const totalCount = 10
  const pageSize = 10
  const [currentPage, setCurrentPage] = useState(1);
  const [range, setRange] = useState("0-24");
  const paginationRange = usePagination({ totalCount, pageSize, currentPage });
  const handlePageClick = (event) => {
    console.log("event trigger",event)
    const newOffset = (event.selected * itemsPerPage) % 15;
    setItemOffset(newOffset);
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
      lowerBound = (newPage - 1) * 10;
      upperBound = newPage * 10 - 1;
    }

    let rangeStr = `${lowerBound}-${upperBound}`;
    setRange(rangeStr);

    setCurrentPage(newPage);
    // fetchDataFromApi({ rangeValue: rangeStr });
  };

  // update selectedValues state based on checkbox selection
  const handleCheckboxChange = (e) => {
    const value = e.target.value;
    if (e.target.checked) {
      console.log(">checkValue", value, e);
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

  const customStyles = {
    control: (provided, state) => ({
      ...provided,
      // borderRadius: "none"
      height: "30px",
      width: "240px",
    }),
    indicatorSeparator: (provided) => ({
      ...provided,
      display: "none",
    }),
    singleValue: (provided) => ({
      ...provided,
      height: "20px", // Adjust the height of the selected value
    }),
  };

  // const handlePageClick = (event) => {
  //   const newOffset = (event.selected * itemsPerPage) % 15;
  //   setItemOffset(newOffset);
  // };

  const partnerSelectionOptionList = [
    { value: 1, label: "Partner Details" },
    { value: 2, label: "UO Code" },
    { value: 3, label: "Retreive from Product Group" },
  ];
  const [selectedPlatformOption, setSelectedPlatformOption] = useState(
    partnerSelectionOptionList[0]
  );
  const [apiType,setApiType] = useState("Platform")
  const messageProductCount = 30;

  const handleGroupPartner = (exisitingProductListMessage) => {
    console.log("partnercodesGrouping id", exisitingProductListMessage);
    partnerCodesGroupingforCustomer({
      requestId: ids.reqId,
      productId: ids.prodId,
      messages: selectedValues,
      partnerCodes: formData.textarea,
      userId: 1001,
    });
  };

  const handleGroupBySkipPartner = (exisitingProductListMessage) => {
    console.log("partnercodesGrouping id", exisitingProductListMessage);
    skipPartnerCodesGroupingforCustomer({
      requestId: ids.reqId,
      productId: ids.prodId,
      // messages: selectedValues,
      // partnerCodes: formData.textarea,
      userId: 1001,
    });
  }

  const handleInputChange = (e) => {
    const inputText = e.target.value;
    const charCount = inputText.length;
    if (inputText.length <= Number(limit)) {
      console.log(e.target.name, e.target.value);
      setFormData({ ...formData, [e.target.name]: e.target.value });
      setCharCount(charCount);
      setLimitReached(false);
    } else {
      console.log("limit is reached");
      setLimitReached(true);
    }
  };
  const handleCheckbox = (e, id) => {
    console.log("checkbox", e, id);
    if (e.target.checked) {
      // setFormData(prevValues => prevValues.textarea + (prevValues.textarea.length > 0 ? ',' : '') + {textarea: id});
      const splitValue = formData.textarea.split(",");
      console.log("splitValues", splitValue.length);
      if (splitValue.length < 10) {
        setFormData((prevValues) => {
          const existingValue = prevValues.textarea;
          let updatedValue = id.toString();
          if (existingValue) {
            updatedValue = `${existingValue},${id}`;
          }
          return { ...prevValues, textarea: updatedValue };
        });
      } else {
        notifyError("Don't add more than 10 values");
      }
    } else if (!e.target.checked) {
      // setFormData(prevValues => prevValues.split(",").filter(val => val !== id).join(","));
      setFormData((prevValues) => {
        const existingValue = prevValues.textarea;
        if (existingValue) {
          const valueArray = existingValue.split(",");
          const updatedValue = valueArray
            .filter((val) => val !== id.toString())
            .join(",");
          return { ...prevValues, textarea: updatedValue };
        }
        return prevValues;
      });
    }
  };
  const handleAllCheckBox = (e) => {
    console.log("checkbox", e);
    if (e.target.checked) {
      setFormData({ ...formData, textarea: "" });
    } else {
      setFormData({ ...formData, textarea: "" });
    }
  };
  const handleApiType = (input, meta, type) => {
    setFilterType(type);
    //  setInputValue(input);
    //  if (input.length >= 3) {
    console.log("handleApiType cgm", input, meta, type);
    if (type === "Partner" || filterType === "Country") {
      GetPlatformDataLara(
        {
          requestId: id,
          PartnerName: customerValue,
          Environment: "PROD",
          UserId: 1001,
          SearchBy: "PA",
          Country: countryValue,
        },
        filterType
      );
    } else {
      GetPlatformDataLara(
        {
          requestId: id,
          Environment: "PROD",
          UserId: 1001,
          SearchBy: "UO",
          UoCode: uoCodeValue,
        },
        filterType
      );
    }
    // }
  };

  useEffect(() => {
    const endOffset = itemOffset + itemsPerPage;
    // setCurrentItems(.slice(itemOffset, endOffset));
    setPageCount(Math.ceil(15 / itemsPerPage));
  }, [itemOffset, itemsPerPage]);

  useEffect(() => {
    if (!isPlatformGroupLoading && showAlert) {
      onClose();
      console.log("cma cma", isPlatformGroupLoading, showAlert, "req", ids);
      getGroupingLevelExisitingList({
        requestId: id,
        productId: ids.prodId,
        partnerCode: displayCustomerAPCodeDetails.code,
      });
    }
    //   console.log("existingProductListInEnrichProduct in cgm",existingProductListInEnrichProduct,displayEnrichmentProductsList)
  }, [isPlatformGroupLoading]);

  useEffect(()=>{
    console.log("selectedPlatformOption",selectedPlatformOption)
      switch(selectedPlatformOption.label){
        case "Partner Details":
          setApiType("Partner")
          break;
        case "UO Code":
          setApiType("UO")
          break;
        case "Retreive from Product Group":
          setApiType("ProductGroup")
          break;
      }
  },[selectedPlatformOption])
  return (
    <Modal show onHide={onClose} fullscreen backdrop="static">
      {/* <Modal.Header> */}
      <div className="d-flex mt-2 justify-content-end">
        <div
          className="mt-1"
          onClick={() => onClose()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              onClose();
            }
          }}
          onTouchStart={() => onClose()}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="tabler-icon tabler-icon-circle-x-filled"
            id="close-btn"
          >
            <path
              d="M17 3.34a10 10 0 1 1 -14.995 8.984l-.005 -.324l.005 -.324a10 10 0 0 1 14.995 -8.336zm-6.489 5.8a1 1 0 0 0 -1.218 1.567l1.292 1.293l-1.292 1.293l-.083 .094a1 1 0 0 0 1.497 1.32l1.293 -1.292l1.293 1.292l.094 .083a1 1 0 0 0 1.32 -1.497l-1.292 -1.293l1.292 -1.293l.083 -.094a1 1 0 0 0 -1.497 -1.32l-1.293 1.292l-1.293 -1.292l-.094 -.083z"
              fill="currentColor"
              stroke-width="0"
            ></path>
          </svg>
        </div>
      </div>
      {/* </Modal.Header> */}
      <Modal.Body className="customer-grouping-modal">
        {/* two seperate component */}
        <Row>
          <Col xs={8}>
            <Form>
              {/* <div className="d-flex justify-content-between">
                <label htmlFor="customerName" className="new-form">
                  Search-by
                </label>

                {selectedPlatformOption.value === 1 && (
                  <>
                    <label
                      htmlFor="customerName"
                      className="new-form"
                      style={{ marginLeft: "15px" }}
                    >
                      Customer Name
                    </label>
                    <label
                      htmlFor="customerCountry"
                      className="new-form"
                      style={{ marginLeft: "15px" }}
                    >
                      Customer Country
                    </label>
                    <label></label>
                  </>
                )}
                {selectedPlatformOption.value === 2 && (
                  <>
                    <label
                      htmlFor="customerName"
                      className="new-form"
                      style={{ marginLeft: "35px" }}
                    >
                      UO Code
                    </label>
                    <div></div>
                  </>
                )}
                {selectedPlatformOption.value === 3 && (
                  <>
                    <label htmlFor="customerName" className="new-form">
                      Retreive from Product group
                    </label>
                    <label></label>
                    <label></label>
                  </>
                )}
                </div>
              <div className="d-flex justify-content-between">
                <Form.Group>
                  <Select
                    options={partnerSelectionOptionList}
                    // value={selectedPlatform}
                    defaultValue={partnerSelectionOptionList[0]}
                    onChange={setSelectedPlatformOption}
                    styles={customStyles}
                    isSearchable={false}
                  />
                </Form.Group>
                {selectedPlatformOption.value === 1 && (
                  <>
                    <Form.Group>
                      <Form.Control
                        as="input"
                        id="customerName"
                        name="customerName"
                        value={customerValue}
                        onChange={(e) => setCustomerValue(e.target.value)}
                        // placeholder='Search'
                      />
                    </Form.Group>
                    <label></label>
                    <Form.Group>
                      <Form.Control
                        as="input"
                        id="Country"
                        name="Country"
                        value={countryValue}
                        onChange={(e) => setCountryValue(e.target.value)}
                        // placeholder='Search'
                      />
                    </Form.Group>
                  </>
                )}
                {selectedPlatformOption.value === 2 && (
                  <>
                    <Form.Group>
                       <Form.Control
                        as="input"
                        id="UO"
                        name="Uocode"
                        value={countryValue}
                        onChange={(e) => setCountryValue(e.target.value)}
                        // placeholder='Search'
                      />
                    </Form.Group>
                  </>
                )}
                {selectedPlatformOption.value === 3 && (
                  <>
                  <Form.Group>
                    <Select
                      options={partnerSelectionOptionList}
                      // value={selectedPlatform}
                      defaultValue={partnerSelectionOptionList[0]}
                      onChange={setSelectedPlatformOption}
                      styles={customStyles}
                      isSearchable={false}
                    />
                  </Form.Group>
                  </>
                )}
                 <Button
                      onClick={() =>
                        handleApiType(customerValue, "", "Partner")
                      }
                    >
                      Search
                    </Button>
              </div> */}
              {/* test */}
              <div className={`d-flex ${selectedPlatformOption.value ===1 ? "justify-content-between" : "justify-content-between"}`}>
                <Form.Group>
                  <label htmlFor="customerName" className="new-form">
                  Search-by
                </label>
                  <Select
                    options={partnerSelectionOptionList}
                    // value={selectedPlatform}
                    defaultValue={partnerSelectionOptionList[0]}
                    onChange={setSelectedPlatformOption}
                    styles={customStyles}
                    isSearchable={false}
                  />
                </Form.Group>
                {selectedPlatformOption.value === 1 && (
                  <>
                    <Form.Group>
                      <label
                        htmlFor="customerName"
                        className="new-form"
                        style={{ marginLeft: "15px" }}
                      >
                        Customer Name
                      </label>
                      <Form.Control
                        as="input"
                        id="customerName"
                        name="customerName"
                        value={customerValue}
                        onChange={(e) => setCustomerValue(e.target.value)}
                      />
                    </Form.Group>
                    <Form.Group>
                      <label
                        htmlFor="Country"
                        className="new-form"
                        style={{ marginLeft: "15px" }}
                      >
                        Country Label
                      </label>
                      <Form.Control
                        as="input"
                        id="Country"
                        name="Country"
                        value={countryValue}
                        onChange={(e) => setCountryValue(e.target.value)}
                      />
                    </Form.Group>
                  </>
                )}
                {selectedPlatformOption.value === 2 && (
                  <>
                    <Form.Group>
                      <label
                        htmlFor="customerName"
                        className="new-form"
                        style={{ marginLeft: "35px" }}
                      >
                        UO Code
                      </label>
                      <Form.Control
                        as="input"
                        id="UO"
                        name="Uocode"
                        value={uoCodeValue}
                        onChange={(e) => setUoCodeValue(e.target.value)}
                      />
                    </Form.Group>
                    <div></div>
                    <div></div>
                    </>
                )}
                {selectedPlatformOption.value === 3 && (
                  <>
                    <Form.Group>
                      <label htmlFor="customerName" className="new-form">
                        Retrieve from Product group
                      </label>
                      <Select
                        options={partnerSelectionOptionList}
                        // value={selectedPlatform}
                        defaultValue={partnerSelectionOptionList[0]}
                        onChange={setSelectedPlatformOption}
                        styles={customStyles}
                        isSearchable={false}
                      />
                    </Form.Group>
                    <div></div>
                    <div></div>
                  </>
                )}
                {selectedPlatformOption.value <= 2 && (
                  <div className="mt-3">
                <Button
                  onClick={() => handleApiType(customerValue, "", apiType )}
                  >
                  Search
                </Button>
                </div>
                  )}
              </div>

              {/* test */}
              {/* </div> */}
              {/* components for table */}

              <div className="d-flex justify-content-between mt-2">
                <div className="mt-4 d-flex justify-content-between">
                  {existingProductListInEnrichProduct.map((id) => {
                    return (
                      <>
                        <Button variant="success">{id.message}</Button>
                        &nbsp;&nbsp;
                      </>
                    );
                  })}
                </div>
                <div className="justify-content-end">
                  <label>Search</label>
                  <input
                    type="text"
                    className="form-inputbox form-control"
                  ></input>
                </div>
              </div>
              {/* table */}
              <div
                // style={{
                //   maxHeight: "400px",
                //   overflowY: "scroll",
                //   marginTop: "2rem",
                // }}
              >
                <Table
                  className="table card-table table-vcenter table-hover table-bordered mt-4"
                  style={{ top: "0",overflowX: "hidden" }}
                >
                  <thead
                    style={{
                      position: "sticky",
                      top: "0",
                      zIndex: "1",
                      background: "white",
                    }}
                  >
                    <tr className="text-center">
                      <th>
                        <input
                          type="checkbox"
                          className="form-check-input mt-2"
                          onChange={(e) => handleAllCheckBox(e)}
                        />
                      </th>
                      <th>PARTNER CODE</th>
                      <th>NAME</th>
                      <th>ADDRESS</th>
                      <th>TOWN</th>
                      <th>COUNTRY</th>
                    </tr>
                  </thead>
                  {/* <tbody style={{overflowX:"-moz-initial",marginTop: "40px"}}> */}
                  <tbody>
                    {isAddPartnerLoading && (
                      <tr>
                        <td
                          colSpan="7"
                          className="text-center"
                          style={{ position: "relative" }}
                        >
                          <div
                            style={{
                              position: "relative",
                              top: "50%",
                              left: "50%",
                            }}
                          >
                            <div className="loader"></div>
                          </div>
                          {/* Loading... */}
                        </td>
                      </tr>
                    )}

                    {!isAddPartnerLoading && laraPartnerData.length === 0 && (
                      <tr>
                        <td colSpan="7" className="text-center">
                          No data found
                        </td>
                      </tr>
                    )}

                    {laraPartnerData.map((id, index) => {
                      return (
                        <tr className="text-center">
                          <td>
                            <input
                              type="checkbox"
                              className="form-check-input"
                              id={id.partnerDescription.code}
                              onChange={(e) =>
                                handleCheckbox(e, id.partnerDescription.code)
                              }
                              value={id.partnerDescription.code}
                            ></input>
                          </td>
                          <td>{id.partnerDescription.code}</td>
                          <td>{id.partnerDescription.fullName}</td>
                          <td>
                            {id.addresses.map((address, addrIndex) => (
                              <div key={addrIndex}>{address.addressLine1}</div>
                            ))}
                          </td>
                          <td>
                            {id.addresses.map((address, addressIndex) => (
                              <div key={addressIndex}>{address.town.name}</div>
                            ))}
                          </td>
                          <td data-bs-toggle="tooltip" data-bs-placement="top">
                            {id.addresses.map((address, addressIndex) => (
                              <div
                                key={addressIndex}
                                title={address.country.name}
                              >
                                {address.country.code}
                              </div>
                            ))}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </Table>
              </div>
                <div className="footer d-flex justify-content-end">
              {/* <div> */}
                {/* <div className="mb-1">
                  {`Showing ${itemOffset <= 0 ? 1 : itemOffset + 1} to ${
                    itemOffset + 20 >= messageProductCount
                      ? messageProductCount
                      : itemOffset + 20
                  } of ${messageProductCount} entries`}
                </div> */}
                {/* ------- */}
                    <div className="pagination-container">
              <div className="pagination-controls">
                <button
                  className="pagination-button switchPage previousPage"
                  onClick={handlePageControlClick}
                  disabled={currentPage === 1}
                >
                  {"<< Previous"}
                </button>
              </div>
              <div className="pagination-pages">
                {paginationRange.map((page, index) => (
                  <input
                    key={index}
                    type="button"
                    value={page}
                    className={`pagination-button pageNumber ${
                      page === currentPage ? "active" : ""
                    }`}
                    onClick={(e) => handlePageClick(e)}
                  />
                ))}
              </div>
              <button
                className="pagination-button switchPage nextPage"
                onClick={handlePageControlClick}
                disabled={paginationRange.length === currentPage}
              >
                {"Next >>"}
              </button>
            </div>
            </div>
           
            </Form>
          </Col>
          <Col
            xs={2}
            className="border-end"
            style={{ marginLeft: "10px" }}
          ></Col>
          <Col xs={3} style={{ marginLeft: "15px", flex: "1 0 auto" }}>
            <h2>Customer Grouping</h2>
            <i>Partner codes will be added to the selected messages</i>
            <div className="d-flex justify-content-between mt-6">
              <div>
                <h5>Message</h5>
              </div>
              {existingProductListInEnrichProduct.map((id) => {
                return (
                  <h4 key={id}>
                    <input
                      type="checkbox"
                      className="form-input"
                      key={id.message}
                      value={id.message}
                      size={25}
                      defaultChecked={selectedValues.includes(id.message)}
                      onChange={handleCheckboxChange}
                    />
                    &nbsp;{id.message}
                  </h4>
                );
              })}
              <div></div>
            </div>
            <div className="d-flex justify-content-between mt-3">
              <div className="mt-2">
                <h5>Partner Code</h5>
                 {/* {selectedValues} {ids.prodId}{" "} */}
                {/* {"set limit to 10"} */}
              </div>
            </div>
            <div>
              <textarea
                style={{ width: "400px", height: "110px" }}
                className="form-control"
                name="textarea"
                onChange={handleInputChange}
                value={formData.textarea}
                placeholder="Enter Partner Codes"
                disabled={false}
              ></textarea>
            </div>
            <i>Comma Seperated Values</i>
            <div className="mt-5 d-flex justify-content-evenly">
              <Button
                onClick={() =>
                  handleGroupPartner(existingProductListInEnrichProduct)
                }
                variant="danger"
                key={1}
                name="add-partners"
              >
                ADD Partners
              </Button>
              <Button
                onClick={() =>
                  handleGroupBySkipPartner(existingProductListInEnrichProduct)
                }
                variant="primary"
                key={1}
                name="skip-partners"
              >
                Skip Partners
              </Button>
            </div>
          </Col>
        </Row>
      </Modal.Body>
    </Modal>
  );
};
CustomerGroupingModal.propTypes = {
  ids: PropTypes.shape({
    reqId: PropTypes.string.isRequired,
    prodId: PropTypes.string.isRequired,
    // Add other expected properties of ids here
  }).isRequired,
};
export default CustomerGroupingModal;
