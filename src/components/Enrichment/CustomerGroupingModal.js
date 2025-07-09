import { IconTrash } from "@tabler/icons-react";
import { IconTrashFilled } from "@tabler/icons-react";
import React, { useState, useEffect } from "react";
import Select from "react-select";
import { Form, Col, Row, Modal, Button, Table, Spinner } from "react-bootstrap";
import ReactPaginate from "react-paginate";
import { useEnrichmentContext } from "../../context/enrichmentContext/enrichmentContext";
import { toast } from "react-toastify";
import { DropdownIndicatorCustoms } from "../../utils/reactSelectCustoms";
import useHandleObjChange from "../../CustomHooks/useHandleObjChange";
import PropTypes from "prop-types";
import usePagination from "../../CustomHooks/usePagination";
import { ModalClose } from "./utils/modalClose";
import { getUserId } from "../Common/utils/localStorage";

const AUTOCLOSE = 3000;
const notifyError = (str) => {
  toast.error(str, { theme: "colored", autoClose: AUTOCLOSE });
};

const CustomerGroupingModal = ({ itemsPerPage, onClose, ids }) => {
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
    productGroupOptionList,
    retreiveFromProductGroupList,
    laraPartnerIsNext,
  } = useEnrichmentContext();
  const { id, platformApCode } = getEnrichmentIdData;
  // Here we use item offsets; we could also use page offsets
  // following the API or data you're working with.
  const limit = 10000;
  const [itemOffset, setItemOffset] = useState(0);

  const [formData, setFormData] = useState({ textarea: "", messageCode: "" });
  const [selectAllCheckbox, setSelectAllCheckbox] = useState(false);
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
  const [uoCodeValue, setUoCodeValue] = useState("");
  const [productGroupValue, setProductGroup] = useState({});
  const [groupLayer,setGroupingLayer] = useState(0);
  const [searchValue, setSearchValue] = useState("")

  // pagination
  const totalCount = 10;
  const pageSize = 10;
  const [currentPage, setCurrentPage] = useState(1);
  const [range, setRange] = useState("0-7");
  const paginationRange = usePagination({ totalCount, pageSize, currentPage });
  const handlePageClick = (event) => {
    const newOffset = (event.selected * itemsPerPage) % 15;
    setItemOffset(newOffset);
  };

  const retrieveProductGroupList = productGroupOptionList.map(
    (value, index) => {
      // values are changed
      return {
        idValue: [value.application, value.message],
        label: value.name + " (" + value.message + ")",
        value: index,
        layer: value.layer
      };
    }
  );

  // update selectedValues state based on checkbox selection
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

  const partnerSelectionOptionList = [
    { value: 1, label: "Partner Details" },
    { value: 2, label: "UO Code" },
    { value: 3, label: "Retreive from Product Groups" },
  ];
  const [selectedPlatformOption, setSelectedPlatformOption] = useState(
    partnerSelectionOptionList[0]
  );
  const [apiType, setApiType] = useState("Platform");
  const messageProductCount = 30;

  const handleApiType = (input, meta, type, range = "0-7") => {
    setFilterType(type);
    //  setInputValue(input);
    //  if (input.length >= 3) {
    if (type === "Partner" || filterType === "Country") {
      GetPlatformDataLara(
        {
          requestId: id,
          PartnerName: customerValue,
          Environment: "PROD",
          UserId: getUserId(),
          SearchBy: "PA",
          Country: countryValue,
        },
        range
      );
    } else if (type === "ProductGroup") {
      retreiveFromProductGroupList(
        {
          partnerCode: displayCustomerAPCodeDetails.code,
          Application: productGroupValue.applicationValue,
          Message: productGroupValue.messageValue,
          // AffiliateNameContains: searchValue.toLocaleLowerCase()
        },
        range
      );
    } else {
      GetPlatformDataLara(
        {
          requestId: id,
          Environment: "PROD",
          UserId: getUserId(),
          SearchBy: "UO",
          UoCode: uoCodeValue,
        },
        range
      );
    }
    // }
  };

  const handlePageControlClick = (e) => {
    e.preventDefault();
    const switcher = e.target.className;
    //user selected the selectall button & if user is on page 2, returns to page 1, 
    //if the matched data is on page 1 the select all button should true.
    setSelectAllCheckbox(false);
    // selectAllCheckbox && setSelectAllCheckbox(false);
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
    handleApiType(customerValue, "", apiType, rangeStr);
    setSelectAllCheckbox(false);
  };

  const handleGroupPartner = (exisitingProductListMessage) => {

    if (selectedValues.length > 0 && formData.textarea.length > 1) {
      partnerCodesGroupingforCustomer({
        requestId: ids.reqId,
        productId: ids.prodId,
        messages: selectedValues,
        partnerCodes: formData.textarea.split(',').filter(val => val.trim() !== '').join(','),
        userId: getUserId(),
      });
    } else {
      if (selectedValues.length === 0) {
        notifyError("Please select atleast one message");
      } else {
        notifyError("The PartnerCodes field is required");
      }
    }
  };

  const handleGroupBySkipPartner = (exisitingProductListMessage) => {
    skipPartnerCodesGroupingforCustomer({
      requestId: ids.reqId,
      productId: ids.prodId,
      // messages: selectedValues,
      // partnerCodes: formData.textarea,
      userId: getUserId(),
    });
  };

  const handleInputChange = (e) => {
    const inputText = e.target.value;
    const charCount = inputText.length;
    if (inputText.length <= Number(limit)) {
      setFormData({ ...formData, [e.target.name]: e.target.value });
      setCharCount(charCount);
      setLimitReached(false);
    } else {
      setLimitReached(true);
    }
  };
  const handleCheckbox = (e, id) => {
    if (e.target.checked) {
      // setFormData(prevValues => prevValues.textarea + (prevValues.textarea.length > 0 ? ',' : '') + {textarea: id});
      const splitValue = formData.textarea.split(",");
      if (splitValue.length < 1000) {
        setFormData((prevValues) => {
          const existingValue = prevValues.textarea;
          let updatedValue = id.toString();
          if (existingValue) {
            updatedValue = `${existingValue},${id}`;
          }
          return { ...prevValues, textarea: updatedValue };

        });
      } else {
        notifyError("Don't add more than 1000 values");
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
    if (e.target.checked) {
      const allIds = laraPartnerData.map(partner=>partner.partnerDescription.code)
      setSelectAllCheckbox(true)
      // handleCheckbox(e,allIds)
      setFormData((prevValues) => {
          const existingValue = prevValues.textarea;
          const combinedArray = [...allIds, ...existingValue.split(",")];
          const uniqueArray = Array.from(new Set(combinedArray));
          let updatedValue = allIds.toString();
          if (existingValue) {
            updatedValue = `${existingValue},${updatedValue}`;
          }
          return { ...prevValues, textarea: uniqueArray.toString()};
        });
    } else{
      const allIds = laraPartnerData.map(partner=>partner.partnerDescription.code)
      const textAreaArray = formData.textarea.split(",");
      const allIdSet = new Set(allIds);
      const filterArray = Array.from(new Set(textAreaArray.filter(id => !allIdSet.has(id))))
      setSelectAllCheckbox(false)
      setFormData({ ...formData, textarea: filterArray.join(',') });
    }
  };

  const headerConstant = [
    "INPUT",
    "PARTNER CODE",
    "NAME",
    "ADDRESS",
    "TOWN",
    "COUNTRY",
  ];
  // const handleRetrieveFromProductOptions =
  const handleRetrieveFromProductGroup = (value) => {
    const [applicationValue, messageValue] = value.idValue;
    setProductGroup({ applicationValue, messageValue });
    setGroupingLayer(value.layer)
    // console.log("handleRetrieveFromProduct?",value)
    retreiveFromProductGroupList(
      {
        partnerCode: value.layer === '2' ? displayCustomerAPCodeDetails.code : platformApCode,
        Application: applicationValue,
        Message: messageValue,
        Layer: value.layer,
        AffiliateName: ""
      },
      range
    );
  };

   const handleSearchProductGroup = (e)=>{
    setSearchValue(e.target.value)
    if(laraPartnerData.length === 0 && searchValue.length > 1){
      if(searchValue.length > 2 && e.ctrlKey === false){
      setRange("0-7")
      setCurrentPage(1)
      retreiveFromProductGroupList(
      {
        // partnerCode: displayCustomerAPCodeDetails.code,
        partnerCode: groupLayer === '2' ? displayCustomerAPCodeDetails.code : platformApCode,
        Application: productGroupValue.applicationValue,
        Message: productGroupValue.messageValue,
        Layer: groupLayer,
        AffiliateNames: searchValue.toLocaleUpperCase()
      },
      range
    );

      // getGroupingLevelExisitingList({requestId: ids.reqId, productId: ids.prodId, partnerCode: displayCustomerAPCodeDetails.code,AffiliateNameContains:searchValue.toLocaleUpperCase()},range);
      }else if((e.keyCode === 8 && searchValue.length === 1) || (e.keyCode === 8 && searchValue.length === 0) || (e.keyCode === 8 && e.ctrlKey)){
        setRange("0-7");
        setCurrentPage(1);
      retreiveFromProductGroupList(
      {
        partnerCode: groupLayer === '2' ? displayCustomerAPCodeDetails.code : platformApCode,
        Application: productGroupValue.applicationValue,
        Message: productGroupValue.messageValue,
        Layer: groupLayer,
        AffiliateNames: ""
      },
      range
      );
      // getGroupingLevelExisitingList({
      //   requestId: ids.reqId,
      //   productId: ids.prodId,
      //   partnerCode: displayCustomerAPCodeDetails.code,
      //   AffiliateNameContains: ""
      // }, range);
    }
    }else{
      notifyError("Please select product group first");
    }
  }

  useEffect(() => {
    const endOffset = itemOffset + itemsPerPage;
    // setCurrentItems(.slice(itemOffset, endOffset));
    setPageCount(Math.ceil(15 / itemsPerPage));
  }, [itemOffset, itemsPerPage]);

  useEffect(() => {
    if (!isPlatformGroupLoading && showAlert) {
      onClose();
      getGroupingLevelExisitingList({
        requestId: id,
        productId: ids.prodId,
        partnerCode: displayCustomerAPCodeDetails.code,
      });
    }
  }, [isPlatformGroupLoading]);

  useEffect(()=>{
    if(!isAddPartnerLoading){

      const laraIds = laraPartnerData.map(partner=>partner.partnerDescription.code)
      const formIdsArray = formData.textarea.split(",");
      const allMapped = laraIds.every(id => formIdsArray.includes(id));
      if(allMapped && formIdsArray.length > 1){
        setSelectAllCheckbox(true) 
      }else{
        setSelectAllCheckbox(false)
      }
    }
  },[isAddPartnerLoading])

  useEffect(() => {
    switch (selectedPlatformOption.value) {
      case 1:
        setApiType("Partner");
        break;
      case 2:
        setApiType("UO");
        break;
      case 3:
        setApiType("ProductGroup");
        break;
    }
  }, [selectedPlatformOption]);
  return (
    <Modal show onHide={onClose} fullscreen backdrop="static">
      <ModalClose handleClose={onClose} />
      <Modal.Body className="customer-grouping-modal">
        {/* two seperate component */}
        <Row>
          <Col xs={8}>
            <Form>
              <div
                className={`d-flex ${
                  selectedPlatformOption.value === 1
                    ? "justify-content-between"
                    : "justify-content-between"
                }`}
              >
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
                        style={{ marginLeft: "2px" }}
                      >
                        Partner Name
                        <span style={{ color: "red" }}>&nbsp;*</span>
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
                        style={{ marginLeft: "2px" }}
                      >
                        Country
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
                        style={{ marginLeft: "2px" }}
                      >
                        UO Code
                        <span style={{ color: "red" }}>&nbsp;*</span>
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
                        <span style={{ color: "red" }}>&nbsp;*</span>
                      </label>
                      <Select
                        options={retrieveProductGroupList}
                        onChange={handleRetrieveFromProductGroup}
                        styles={customStyles}
                        isSearchable={false}
                      />
                    </Form.Group>
                    {selectedPlatformOption.value == 3 && (
                    <div className="justify-content-end">
                    <label className="new-form">Search</label>
                      {/* <input */}
                      <Form.Control
                        as={"input"}
                        // type="text"
                      // apply handle search
                        onChange={(e) => setSearchValue(e.target.value)}
                        onKeyDown={handleSearchProductGroup}
                        // className="form-inputbox form-control"
                        placeholder=""
                        />
                      {/* // ></input> */}
                  </div>
                  )}
                    <div></div>
                    <div></div>
                  </>
                )}
                {selectedPlatformOption.value <= 2 && (
                  <div className="mt-3">
                    <Button
                      onClick={() => {
                        // apply handle search
                        if (customerValue.length < 3 && selectedPlatformOption.value === 1) {
                          if(customerValue.length === 1){
                            notifyError(
                              `Enter atleast 3 characters to Partner Name`
                            );
                          }
                        }else if(uoCodeValue.length < 10 && selectedPlatformOption.value === 2){
                          if(uoCodeValue.length < 10){
                            notifyError(
                              "Enter 10 characters to UO Code"
                            );
                          }
                        }else {
                          handleApiType(customerValue, "", apiType, "0-7");
                        }
                      }}
                      className="btn btn-primary mt-1"
                    >
                      Search
                    </Button>
                  </div>
                )}
              </div>

              {/* test */}
              {/* </div> */}
              {/* components for table */}

              {/* <div className="d-flex justify-content-end">
                {selectedPlatformOption.value == 3 && (
                  <div className="justify-content-end">
                    <label>Search</label>
                    <input
                      type="text"
                      // apply handle search
                      onChange={(e) => setSearchValue(e.target.value)}
                      onKeyDown={handleSearchProductGroup}
                      className="form-inputbox form-control"
                      placeholder=""

                    ></input>
                  </div>
                )}
              </div> */}
              {/* table */}
              <div className="table-scroll">
                <Table className="table card-table table-vcenter table-hover table-bordered mt-4 flex-widths">
                  <thead
                    style={{
                      position: "sticky",
                      top: "0px",
                      overflowY: "auto",
                      background: "white",
                    }}
                  >
                    <tr className="text-center">
                      {/* <th> */}
                      {/* <input
                          type="checkbox"
                          className="form-check-input mt-2"
                          onChange={(e) => handleAllCheckBox(e)}
                        /> */}
                      {/* </th> */}
                      {headerConstant.map((data, index) => (
                        <th key={index}>
                        {data === "INPUT" ? 
                          <input type="checkbox"
                            className="form-check-input mt-2"
                            name="selectAll"
                            onChange={(e) => handleAllCheckBox(e)}
                            checked={ selectAllCheckbox && laraPartnerData.every(id => formData.textarea.includes(id.partnerDescription.code))}
                            /> 
                            : data}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  {/* <tbody style={{overflowX:"-moz-initial",marginTop: "40px"}}> */}
                  <tbody className="scroll">
                    {isAddPartnerLoading && (
                      <tr>
                        {headerConstant.map((item, index) => {
                          return (
                            <td key={index} colSpan="0" className="text-center">
                              {index ===
                                Math.floor(headerConstant.length / 2) && (
                                <div className="loader"></div>
                              )}
                            </td>
                          );
                        })}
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
                              checked={formData.textarea.includes(id.partnerDescription.code)}
                            ></input>
                          </td>
                          <td>
                            <small>{id.partnerDescription.code}</small>
                          </td>
                          <td>
                            <small>{id.partnerDescription.fullName}</small>
                          </td>
                          <td>
                            <small>
                              {id.addresses.map((address, addrIndex) => (
                                <div key={addrIndex}>
                                  {address.addressLine1}
                                </div>
                              ))}
                            </small>
                          </td>
                          <td>
                            <small>
                              {id.addresses.map((address, addressIndex) => (
                                <div key={addressIndex}>
                                  {address.town.name}
                                </div>
                              ))}
                            </small>
                          </td>
                          <td data-bs-toggle="tooltip" data-bs-placement="top">
                            {id.addresses.map((address, addressIndex) => (
                              <div
                                key={addressIndex}
                                title={address.country.name}
                              >
                                <small>{address.country.code}</small>
                              </div>
                            ))}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </Table>
              </div>
              {/* pagination */}
              <div className=" d-flex justify-content-end">
                {/* ------- */}
                <div className="pagination-container">
                  <div className="pagination-controls">
                    <button
                      className="pagination-button switchPage previousPage"
                      onClick={handlePageControlClick}
                      disabled={currentPage === 1}
                    >
                      {"<< Prev"}
                    </button>
                  </div>
                  {/* <div className="pagination-pages"> */}
                  {/* {paginationRange.map((page, index) => (
                      <input
                        key={index}
                        type="button"
                        value={page}
                        className={`pagination-button pageNumber ${
                          page === currentPage ? "active" : ""
                        }`}
                        onClick={(e) => handlePageClick(e)}
                      />
                    ))} */}
                  {/* </div> */}
                  {/* TODO: my next btn clicks the reload the page */}
                  <button
                    className="pagination-button switchPage nextPage"
                    onClick={handlePageControlClick}
                    disabled={!laraPartnerIsNext}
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
            <h2>Partner Grouping</h2>
            <i>Partner codes will be added to the selected messages</i>
            <div className="d-flex justify-content-between mt-6">
              <div>
                <strong>Messages</strong>
              </div>
              {/* {existingProductListInEnrichProduct.map((id) => {
                return (
                  <strong key={id} className='d-flex align-items-center mb-2'>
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
                    <label className="ms-2">
                      <small>
                        {id.message}
                      </small>
                    </label>
                  </strong>
                );
              })} */}
              {existingProductListInEnrichProduct.map((item, index) => {
  const value = item.message;
  return (
    <label
      key={value}
      htmlFor={`checkbox-${index}`}
      className="d-flex align-items-center mb-2"
      style={{ cursor: "pointer" }}
    >
      <input
        type="checkbox"
        className="form-input me-2"
        id={`checkbox-${index}`}
        size={25}
        value={value}
        checked={selectedValues.includes(value)}
        onChange={handleCheckboxChange}
        style={{marginRight: '8px'}}
      />
      <small>{value}</small>
    </label>
  );
})}
              <div></div>
            </div>
            <div className="d-flex justify-content-between mt-3">
              <div className="mt-2">
                <strong>Partner Code</strong>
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
                // value={formData.textarea.split(',').filter(val => val.trim() !== '').join(',')}
                value={formData.textarea.trim().replace(/(\d{10})(?=\d)/g, '$1,')}
                placeholder="Enter Partner Codes"
                disabled={false}
              ></textarea>
            </div>
            <i>Comma Seperated Values</i>
            <div className="mt-5 d-flex justify-content-end">
              <Button
                onClick={() =>
                  handleGroupPartner(existingProductListInEnrichProduct)
                }
                variant="primary"
                key={1}
                name="add-partners"
              >
                <span className="px-2">Add Partners</span>
                {isPlatformGroupLoading && <Spinner animation="border" /> }
              </Button>
              {/* <Button
                onClick={() =>
                  handleGroupBySkipPartner(existingProductListInEnrichProduct)
                }
                variant="danger"
                key={1}
                name="skip-partners"
              >
                Skip Partners
              </Button> */}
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
