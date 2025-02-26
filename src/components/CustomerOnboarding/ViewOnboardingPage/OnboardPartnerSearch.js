import { IconTrash } from "@tabler/icons-react";
import { IconTrashFilled } from "@tabler/icons-react";
import React, { useState, useEffect } from "react";
import Select from "react-select";
import { Form, Col, Row, Modal, Button, Table, Spinner } from "react-bootstrap";
import ReactPaginate from "react-paginate";
// import { useEnrichmentContext } from "../../context/enrichmentContext/enrichmentContext";
// import { useBoardingContext } from "../../context/customerOnboardingContext/onBoardingContext";
import { toast } from "react-toastify";
// import { DropdownIndicatorCustoms } from "../../utils/reactSelectCustoms";
// import useHandleObjChange from "../../CustomHooks/useHandleObjChange";
import PropTypes from "prop-types";
import usePagination from "../../../CustomHooks/usePagination";
import { ModalClose } from "../../Enrichment/utils/modalClose";
import { useBoardingContext } from "../../../context/customerOnboardingContext/onBoardingContext";
import { useParams } from "react-router-dom";
import { getUserId } from "../../Common/utils/localStorage";
import GroupingTextarea from "../../Common/TextArea/GroupingTextarea";
import styled from "styled-components";
// import { getUserId } from "../Common/utils/localStorage";

const AUTOCLOSE = 3000;
const notifyError = (str) => { 
 toast.error(str, { theme: "colored", autoClose: AUTOCLOSE });
};

const OnboardPartnerSearch = ({ itemsPerPage, onClose, req,isOnboarding=false }) => {
  const [pageCount, setPageCount] = useState(0);
  const {laraPartnerData,laraPartnerIsNext,isAddPartnerLoading,getSearchPartnerDetails,productGroupOptionList,retreiveFromProductGroupOption,
    onboardProductMessageList,
    onboardingPartnerGrouping,
    isOnboardPartnerGrouping,
    isPlatformGroupLoading, // add partners submit loading
    showAlert,
    isOnboardPartnerGroupingsetColor,
    alertMsg,
    setColor,
    getOnboardExistingPartnersList,
    
  } = useBoardingContext();

    // State management
  const {id} = useParams();
  const [loading, setLoading] = useState(false);
  const [partnerData, setPartnerData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(laraPartnerIsNext);

  const [messageListSelectedValue,setSelectedValue] = useState("")

  const [filterType, setFilterType] = useState(null);
  const [selectAllCheckbox,setSelectAllCheckbox] = useState("")
  const pageSize = 10 // Number of items per page
  // pagination
  const [range,setRange] = useState("0-7")
  const totalCount = 10;
  const paginationRange = usePagination({ totalCount, pageSize, currentPage });


  // Error notification handler
const notifyError = (str) => {
  toast.error(str, { theme: "colored", autoClose: AUTOCLOSE,closeOnClick:true, });
};

const notifySuccess = (str) => {
  toast.success(str, { theme: "colored", autoClose: AUTOCLOSE,closeOnClick:true, });
};
  const handleError = (message) => {
    notifyError(message);
  };

  // Success notification handler
  const handleSuccess = (message) => {
   toast.success(message); 
  };

  // Fetch partner data based on search criteria
  const handleSearch = async (searchParams) => {
    try {
      setLoading(true);
      const { searchBy, partnerName, country, uoCode } = searchParams;
      // Construct query parameters

      // Make API call
      getSearchPartnerDetails({...req,searchBy:searchBy,partnerName,country,uoCode},range)

      setPartnerData(laraPartnerData);
      setHasNextPage(laraPartnerIsNext);

    } catch (error) {
      handleError(error.message);
      setPartnerData([]);
      setHasNextPage(false);
    } finally {
      setLoading(false);
    }
  };

  // Handle product group search
  const handleProductGroupSearch = async (searchTerm,searchValue) => {
    try {
      setLoading(true);

      const queryParams = new URLSearchParams({
        page: currentPage,
        pageSize,
        Message:searchTerm,
        userId:getUserId(),
        environment: req?.environment,
        requestId: req?.requestId,
        searchBy: searchValue || ""
      });

      // getSearchPartnerDetails({...req,searchBy:searchBy,partnerName,country,uoCode},range)
        getOnboardExistingPartnersList(
        {
          partnerCode: req?.partnerCode,
          productId: req?.productId,
          requestId: req?.requestId,
          environment: req?.environment,
        },range
      );
      // getSearchPartnerDetails(queryParams,range)
      setPartnerData(laraPartnerData);
      setHasNextPage(laraPartnerIsNext);
      // handleSuccess('Product group data fetched successfully');

    } catch (error) {
      handleError(error.message);
      setPartnerData([]);
      setHasNextPage(false);
    } finally {
      setLoading(false);
    }
  };

  const handleApiType = (input, meta, type, range = "0-7") => {
    console.log("type",type)
    setFilterType(type);
    //  setInputValue(input);
    //  if (input.length >= 3) {
    if (type === "Partner" || filterType === "Country") {
      getSearchPartnerDetails(
        {
          requestId: id,
          // PartnerName: customerValue,
          Environment: "PROD",
          UserId: getUserId(),
          SearchBy: "PA",
          // Country: countryValue,
        },
        range
      );
    } else if (type === "ProductGroup") {
      retreiveFromProductGroupOption(
        {
          requestId: id,
          environment: req?.environment,
          // partnerCode: displayCustomerAPCodeDetails.code,
          // Application: productGroupValue.applicationValue,
          // Message: productGroupValue.messageValue,
      },range)
    } else {
      getSearchPartnerDetails(
        {
          requestId: id,
          Environment: "PROD",
          UserId: getUserId(),
          SearchBy: "UO",
          // UoCode: uoCodeValue,
        },
        range
      );
    }
    // }
  };

  // Handle page change
  const handlePageChange = (e) => {
    e.preventDefault();
    const switcher = e.target.className;
    // setSelectAllCheckbox(false);
    // let perPage = currentPage;
    setSelectAllCheckbox(false);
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
    handleApiType("", "", "", rangeStr);
    setSelectAllCheckbox(false);
  };

  useEffect(()=>{
    if(showAlert && isOnboardPartnerGroupingsetColor === "red"){
      notifyError(alertMsg)
    }
    console.log("isOnboard","load",isOnboardPartnerGrouping,"alert",showAlert,"color",isOnboardPartnerGroupingsetColor)

    if(!isOnboardPartnerGrouping && showAlert && isOnboardPartnerGroupingsetColor === "green"){
      notifySuccess(alertMsg[0])
      getOnboardExistingPartnersList(
        {
          partnerCode: req?.partnerCode,
          productId: req?.productId,
          requestId: req?.requestId,
          environment: req?.environment,
        },range
      );
      onClose()
    }
  },[isOnboardPartnerGroupingsetColor])

  useEffect(() => {
    const string = onboardProductMessageList
    .map((item) => item.message)
    .join(",");
    setSelectedValue(string)
    // console.log("selected Values",selectedValue)
}, [onboardProductMessageList])
  
  return (
    <Modal show onHide={onClose} fullscreen backdrop="static">
      <ModalClose handleClose={onClose} />
      <Modal.Body className="customer-grouping-modal">
        {/* two seperate component */}
        <PartnerSearch
            onSearch={handleSearch}
            onProductGroupSearch={handleProductGroupSearch}
            partnerData={laraPartnerData}
            isLoading={isAddPartnerLoading}
            currentPage={currentPage}
            hasNextPage={laraPartnerIsNext}
            onPageChange={handlePageChange}
            notifyError={handleError}
            productGroupOptionList={productGroupOptionList}
            getSearchPartnerDetails={getSearchPartnerDetails}
            retreiveFromProductGroupOption={retreiveFromProductGroupOption}
            payload={req}
            isOnboardPartnerGrouping={isOnboardPartnerGrouping}
            onboardingPartnerGrouping={onboardingPartnerGrouping}
            onboardProductMessageList={onboardProductMessageList}
            selectedValue={messageListSelectedValue}
        />
      </Modal.Body>
    </Modal>
  );
};
OnboardPartnerSearch.propTypes = {
  ids: PropTypes.shape({
    reqId: PropTypes.string.isRequired,
    prodId: PropTypes.string.isRequired,
    // Add other expected properties of ids here
  }).isRequired,
};


const usePartnerSearch = ({ onSearch, onProductGroupSearch, notifyError,productGroupOptionList,api={},payload,loader={},onboardProductMessageList }) => {
  const [selectedPlatformOption, setSelectedPlatformOption] = useState({ value: "PA", label: 'Partner' });
  const [customerValue, setCustomerValue] = useState('');
  const [countryValue, setCountryValue] = useState('');
  const [uoCodeValue, setUoCodeValue] = useState('');
  const [searchValue, setSearchValue] = useState('');
  const [formData, setFormData] = useState({ textarea: "" });
  const [selectAllCheckbox, setSelectAllCheckbox] = useState(false);
  // const selectedValue = "";
  // text area
  const [selectedValues,setSelectedValues] = useState([])

  const [currentPage, setCurrentPage] = useState(1);
  const [range,setRange] = useState("0-7");
  const [filterType,setFilterType] = useState(null);

  const partnerSelectionOptionList = [
    { value: "PA", label: 'Partner' },
    { value: "UO", label: 'UO Code' },
    { value: 3, label: 'Product Group' }
  ];

  // const retrieveProductGroupList = productGroupOptionList?.map((id,type)=>{
  //   return{
  //     id
  //   }
  // });
   const [retrieveProductGroupList,setRetrieveProductGroupList] = useState(productGroupOptionList.map(
    (value, index) => {
      // values are changed
      return {
        idValue: [value.application, value.message],
        label: value.name + " (" + value.message + ")",
        value: value?.message,
        layer: value.layer
      };
    }
  ))

  const headerConstant = ['INPUT', 'Partner Code', 'Partner Name', 'Address', 'City', 'Country'];

  const customStyles = {
    control: (base) => ({
      ...base,
      minHeight: 35,
    })
  };

  const handleCheckbox = (e, id) => {
    console.log("e",id,formData)
    const { checked } = e.target;
    if(checked){
      const splitValue = formData?.textarea.split(",");
      if(splitValue.length<1000){
           setFormData((prevValues) => {
          const existingValue = prevValues.textarea;
          let updatedValue = id.toString();
          if (existingValue) {
            updatedValue = `${existingValue},${id}`;
          }
          return { ...prevValues, textarea: updatedValue };
      });
    }else{
      notifyError("Don't add more than 1000 values")
    }
  }else if(!checked){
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

  const handleAllCheckBox = (e, partnerData) => {
    const { checked } = e.target;
    setSelectAllCheckbox(checked);
    if (checked) {
      // setFormData({
      //   textarea: partnerData.map(partner => partner.partnerDescription.code)
      // });
      
      const allIds = partnerData?.map(partner=>partner.partnerDescription.code)
      setFormData((prevValues) => {
        const existingValue = prevValues.textarea;
        const combinedArray = [...allIds, ...existingValue.split(",")];
        const uniqueArray = Array.from(new Set(combinedArray));
        let updatedValue = allIds.toString();
        if (existingValue) {
          updatedValue = `${existingValue},${updatedValue}`;
        }
        console.log("ids",formData,uniqueArray)
          return { ...prevValues, textarea: uniqueArray.join().trim()};
        });
      console.log("partnerData",formData)
    } else {
      const allIds = partnerData?.map(partner=>partner.partnerDescription.code);
      const textAreaArray = formData.textarea.split(",");
      const allIdSet = new Set(allIds);
      const filterArray = Array.from(new Set(textAreaArray.filter(id => !allIdSet.has(id))))
      setSelectAllCheckbox(false)
      setFormData({ ...formData, textarea: filterArray.join(',') });
    }
  };

   const handleCheckboxChange = (e) => {
    const value = e.target.value;
    console.log("value",value)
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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    let values = value.trim().replace(/(\d{10})(?=\d)/g,"$1,")
    setFormData((prev) => ({ ...prev, [name]: values }));
  };

  const handleGroupPartner = (exisitingProductListMessage) => {
    const {partnerCode,...others} = payload;

      if (selectedValues.length > 0 && formData.textarea.length > 1) {
        api.onboardingPartnerGrouping({
          ...others,
          messages: selectedValues,
          partnerCodes: formData.textarea.split(',').filter(val => val.trim() !== '').join(','),
        });
      } else {
        if (selectedValues.length === 0) {
          notifyError("Please select atleast one message");
        } else {
          notifyError("The PartnerCodes field is required");
        }
      }
  };

  const handleSearch = () => {
    if (selectedPlatformOption.value === 1 && customerValue.length < 3) {
      notifyError('Enter at least 3 characters for Partner Name');
      return;
    }
    
    if (selectedPlatformOption.value === 2 && uoCodeValue.length < 10) {
      notifyError('Enter 10 characters for UO Code');
      return;
    }
    console.log("customerValue",customerValue,selectedPlatformOption.value,uoCodeValue)

    if(selectedPlatformOption?.value === "PA"){
      onSearch({
        searchBy: selectedPlatformOption.value,
        partnerName: customerValue,
        country: countryValue,
        // uoCode: uoCodeValue
      });
    }else if(selectedPlatformOption?.value === "UO")
    {
      onSearch({
        searchBy: selectedPlatformOption.value,
        // partnerName: customerValue,
        // country: countryValue,
        uoCode: uoCodeValue
      });
    }

  };

  const handleSearchProductGroup = (e) => {
    if (e.key === 'Enter') {
      onProductGroupSearch("",searchValue);
    }else if(e.target.value > 4){
      onProductGroupSearch("",searchValue);
    }
  };

  const handleApiType = (input,payload,type,range="0-7")=>{

    setFilterType(type);
    if (type === "PA" || filterType === "Country") {
      api.getSearchPartnerDetails(
        {
          ...payload,
          // requestId: id,
          PartnerName: customerValue,
          // Environment: "PRD",
          // UserId: getUserId(),
          SearchBy: "PA",
          Country: countryValue,

        },
        range
      );
    } else if (type === 3) {
      api.retreiveFromProductGroupOption(
        {
          ...payload,
          // environment: req?.environment,
          // partnerCode: displayCustomerAPCodeDetails.code,
          // Application: productGroupValue.applicationValue,
          // Message: productGroupValue.messageValue,
      },range)
    } else {
      api.getSearchPartnerDetails(
        {
          ...payload,
          // requestId: id,
          // Environment: "PROD",
          // UserId: getUserId(),
          SearchBy: "UO",
          UoCode: uoCodeValue,
        },
        range
      );
    }
}
   const handlePageChange = (e) => {
    e.preventDefault();
    const switcher = e.target.className;
    // setSelectAllCheckbox(false);
    // let perPage = currentPage;
    setSelectAllCheckbox(false);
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
    console.log("customerValue: req",customerValue,selectedPlatformOption?.value,rangeStr,payload);
    handleApiType(customerValue, payload, selectedPlatformOption?.value, rangeStr);
    setSelectAllCheckbox(false);
  };

  useEffect(()=>{
      const selectedValue = onboardProductMessageList
    .map((item) => item.message)
    .join(",");
  setSelectedValues(selectedValue);

  setRetrieveProductGroupList(prev => 
  productGroupOptionList.map((value, index) => ({
    idValue: [value.application, value.message],
    label: `${value.name} (${value.message})`,
    value: value?.message,
    layer: value?.layer
  }))
);
  },[onboardProductMessageList,productGroupOptionList])
  return {
    state: {
      selectedPlatformOption,
      customerValue,
      countryValue,
      uoCodeValue,
      searchValue,
      formData,
      selectAllCheckbox,
      partnerSelectionOptionList,
      retrieveProductGroupList,
      headerConstant,
      customStyles,
      selectedValues,

      currentPage,
      range
    },
    handlers: {
      setSelectedPlatformOption,
      setCustomerValue,
      setCountryValue,
      setUoCodeValue,
      setSearchValue,
      handleCheckbox,
      handleAllCheckBox,
      handleCheckboxChange,
      handleInputChange,
      handleGroupPartner,
      handleSearch,
      handleSearchProductGroup,

      handlePageChange
    }
  };
};

const useAddPartnerGrouping = ({onSearch, notifyError,apiPartnerHit})=>{
  const [formData,setFormData] = useState({});

  const handleInputChange = ()=>{}
  return{
    state:{
      formData,
    },
    handlers:{
      handleInputChange,
    }
  }
}


const PartnerSearch = ({
  onSearch,
  onProductGroupSearch,
  partnerData = [],
  isLoading = false,
  currentPage = 1,
  hasNextPage = false,
  onPageChange,
  notifyError,
  productGroupOptionList,
  getSearchPartnerDetails,
  retreiveFromProductGroupOption,
  isOnboardPartnerGrouping,
  onboardingPartnerGrouping,
  onboardProductMessageList,
  selectedValue,
  payload,
}) => {
  const { state, handlers } = usePartnerSearch({
    onSearch,
    onProductGroupSearch,
    notifyError,
    productGroupOptionList,
    api:{
      getSearchPartnerDetails,
      retreiveFromProductGroupOption,
      onboardingPartnerGrouping
    },
    payload,
    onboardProductMessageList
  });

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

    const checkAllCodesSelectedInput  = [
  "000353554","0005524879","0007881435","0006205738","0007174552","0007807911","0007807914","0000304889"
];

  return (
    <Row>
      <Col xs={8}>
    <div className="partner-search">
      <Form>
        <div className="d-flex justify-content-between">
          <Form.Group>
            <label htmlFor="searchBy" className="new-form">
              Search-by
            </label>
            <Select
              options={state.partnerSelectionOptionList}
              defaultValue={state.partnerSelectionOptionList[0]}
              onChange={handlers.setSelectedPlatformOption}
              styles={customStyles}
              isSearchable={false}
            />
          </Form.Group>

          {state.selectedPlatformOption.value === "PA" && (
            <>
              <Form.Group>
                <label htmlFor="customerName" className="new-form">
                  Partner Name <span className="text-danger">*</span>
                </label>
                <Form.Control
                  id="customerName"
                  value={state.customerValue}
                  onChange={(e) => handlers.setCustomerValue(e.target.value)}
                />
              </Form.Group>

              <Form.Group>
                <label htmlFor="country" className="new-form">
                  Country
                </label>
                <Form.Control
                  id="country"
                  value={state.countryValue}
                  onChange={(e) => handlers.setCountryValue(e.target.value)}
                />
              </Form.Group>
            </>
          )}

          {state.selectedPlatformOption.value === "UO" && (
            <Form.Group>
              <label htmlFor="uoCode" className="new-form">
                UO Code <span className="text-danger">*</span>
              </label>
              <Form.Control
                id="uoCode"
                value={state.uoCodeValue}
                onChange={(e) => handlers.setUoCodeValue(e.target.value)}
              />
            </Form.Group>
          )}

          {state.selectedPlatformOption.value === 3 && (
            <>
              <Form.Group>
                <label htmlFor="productGroup" className="new-form">
                  Retrieve from Product group <span className="text-danger">*</span>
                </label>
                <Select
                  options={state.retrieveProductGroupList}
                  onChange={(option) => onProductGroupSearch(option.value,state.searchValue)}
                  styles={state.customStyles}
                  isSearchable={false}
                />
              </Form.Group>
              <Form.Group>
                <label className="new-form">Search</label>
                <Form.Control
                  value={state.searchValue}
                  onChange={(e) => handlers.setSearchValue(e.target.value)}
                  onKeyDown={handlers.handleSearchProductGroup}
                  placeholder="Search product groups..."
                />
              </Form.Group>
            </>
          )}

          {(state.selectedPlatformOption.value === "PA" || state.selectedPlatformOption.value === "UO") && (
            <div className="d-flex align-items-end">
              <Button onClick={handlers.handleSearch}>
                Search
              </Button>
            </div>
          )}
        </div>

        <div className="table-scroll">
          <Table className="table-vcenter table-hover table-bordered mt-4">
            <thead>
              <tr className="text-center">
                {state.headerConstant.map((header, index) => (
  
                  <th key={index}>
                    {header === 'INPUT' ? (
                      <input
                        type="checkbox"
                        className="form-check-input mt-2"
                        onChange={(e) => handlers.handleAllCheckBox(e, partnerData)}
                        checked={isLoading !== true && (state.selectAllCheckbox || partnerData.every(partner => 
                        {
                          console.log("state",state.selectAllCheckbox,partnerData,state.formData.textarea)
                          return state.formData.textarea.includes(partner.partnerDescription.code)
                          // state.formData.textarea.includes(partner);
                        })
                        )}
                      />
                    ) : header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  {state.headerConstant?.map((item,index)=>{
                    return(
                  <td key={index} colSpan="0" className="text-center">
                   {index === Math.floor(state.headerConstant.length / 2) && (
                     <div className="loader"></div>
                    )}
                   </td>
                  )
                  })}
                </tr>
              ) : partnerData.length === 0 ? (
                <tr>
                  <td colSpan={state.headerConstant.length} className="text-center">
                    No data found
                  </td>
                </tr>
              ) : (
                partnerData.map((partner) => (
                  <tr key={partner.partnerDescription.code} className="text-center">
                    <td>
                      <input
                        type="checkbox"
                        className="form-check-input"
                        onChange={(e) => handlers.handleCheckbox(e, partner.partnerDescription.code)}
                        checked={state.formData.textarea.includes(partner.partnerDescription.code)}
                      />
                    </td>
                    <td><small>{partner.partnerDescription.code}</small></td>
                    <td><small>{partner.partnerDescription.fullName}</small></td>
                    <td>
                      <small>
                        {partner.addresses.map((address, index) => (
                          <div key={index}>{address.addressLine1}</div>
                        ))}
                      </small>
                    </td>
                    <td>
                      <small>
                        {partner.addresses.map((address, index) => (
                          <div key={index}>{address.town.name}</div>
                        ))}
                      </small>
                    </td>
                    <td>
                      {partner.addresses.map((address, index) => (
                        <div key={index} title={address.country.name}>
                          <small>{address.country.code}</small>
                        </div>
                      ))}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        </div>

        <div className="d-flex justify-content-end mt-3">
          <div className="pagination-container">
            <button
              className="pagination-button switchPage previousPage"
              onClick={handlers.handlePageChange}
              disabled={state?.currentPage === 1}
            >
              {"<< Prev"}
            </button>
            <button
              className="pagination-button switchPage nextPage"
              onClick={handlers.handlePageChange}
              disabled={!hasNextPage}
            >
              {"Next >>"}
            </button>
          </div>
        </div>
      </Form>
    </div>
      </Col>
       <Col
          xs={2}
           className="border-end"
          style={{ marginLeft: "10px" }}
          ></Col>
          <Col xs={3} style={{ marginLeft: "15px", flex: "1 0 auto" }}>
           <h2>Partner Grouping</h2>
            <i>Partner codes will be added to the selected messages</i>
            <div className="d-flex mt-6">
              <div>
                <h5>Message</h5>
              </div>
              <div className="px-3"></div>
              <CheckboxWrapper>
              {onboardProductMessageList?.map((id,index) => {
                return (
                  <h4 key={index} className='d-flex align-items-center mb-2 mr-2'>
                    <input
                      type="checkbox"
                      className="form-input"
                      key={id.message}
                      value={id.message}
                      size={25}
                      checked={state.selectedValues?.includes(id?.message)}
                      onChange={(e)=>handlers.handleCheckboxChange(e)}
                    />
                    <label className="ms-2" htmlFor={index}>
                      {id?.message} &nbsp;&nbsp;
                    </label>
                  </h4>
                );
                })}
              </CheckboxWrapper>
            </div>
              <div></div>
              <div className="mt-3">
              <div className="mt-2">
                <h5>Partner Code</h5>
              </div>
                <div>
                  <GroupingTextarea
                  value={state.formData?.textarea}
                  // value={selectedPartnerCodes?.textarea}
                  onChange={(e)=>handlers.handleInputChange(e)}
                  placeholder='Enter Partner Codes'
                  isDisabled={false}
                />
                </div>
              <i>Comma Seperated values</i>
              <div className='mt-5 d-flex justify-content-between'>
                <div>
                <Button
                onClick={()=>{
                  handlers.handleGroupPartner()
                }}
                variant='primary'
                key={1}
                name="add-partners"
                disabled={state.selectedValues?.length < 1 || isOnboardPartnerGrouping}
                >
                <span className='px-2'>Add Partners</span>
                  { isOnboardPartnerGrouping && 
                  <Spinner animation="border" /> 
                  }
                </Button>
                </div>
              </div>
            </div>
          </Col>
    </Row>
  );
};

const AddPartnerComponent = ({isOnboardPartnerGrouping,onboardProductMessageList,onboardingPartnerGrouping,notifyError,payload,selectedPartnerCodes,handleTextAreaInputChange})=>{

  const {state,handlers} = usePartnerSearch({api:{onboardingPartnerGrouping},notifyError,payload})

  return(
    <>
      <h2>Partner Grouping</h2>
            <i>Partner codes will be added to the selected messages</i>
            <div className="d-flex mt-6">
              <div>
                <h5>Message</h5>
              </div>
              <div className="px-3"></div>
              <CheckboxWrapper>
              {onboardProductMessageList?.map((id,index) => {
                return (
                  <h4 key={index} className='d-flex align-items-center mb-2 mr-2'>
                    <input
                      type="checkbox"
                      className="form-input"
                      key={id.message}
                      value={id.message}
                      size={25}
                      checked={state.selectedValues?.includes(id?.message)}
                      onChange={(e)=>handlers.handleCheckboxChange(e)}
                    />
                    <label className="ms-2" htmlFor={index}>
                      {id?.message}
                    </label>
                  </h4>
                );
                })}
              </CheckboxWrapper>
            </div>
              <div></div>
              <div className="mt-3">
              <div className="mt-2">
                <h5>Partner Code</h5>
              </div>
                <div>
                  <GroupingTextarea
                  // value={state.formData?.textarea.trim().replace(/(\d{10})(?=\d)/g,"$1,")}
                  value={selectedPartnerCodes?.textarea}
                  onChange={(e)=>handleTextAreaInputChange(e)}
                  placeholder='Enter Partner Codes'
                  isDisabled={false}
                />
                </div>
              <i>Comma Seperated values</i>
              <div className='mt-5 d-flex justify-content-between'>
                <div>
                <Button
                onClick={()=>{
                  handlers.handleGroupPartner()
                }}
                variant='primary'
                key={1}
                name="add-partners"
                disabled={state.selectedValues?.length>1}
                >
                <span className='px-2'>Add Partners</span>
                  { isOnboardPartnerGrouping && 
                  <Spinner animation="border" /> 
                  }
                </Button>
                </div>
              </div>
            </div>
    </>
  )
}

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

export default OnboardPartnerSearch;
