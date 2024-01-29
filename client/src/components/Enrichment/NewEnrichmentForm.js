import React, { useState, useEffect, useCallback } from "react";
import {
  Modal,
  Row,
  Col,
  Button,
  Form,
  Table,
  Pagination,
} from "react-bootstrap";
import { useEnrichmentContext } from "../../context/enrichmentContext/enrichmentContext";
import { IconCircleXFilled,  IconAlertOctagonFilled,
  IconAlertTriangleFilled,
  IconInfoCircleFilled,
  IconCircleCheckFilled } from "@tabler/icons-react";
import Select, { components } from "react-select";
import { Alert, CustomAlert } from "../Common/Alert";
import ExistingPartnerModal from "./ExistingPartnerModal";
import { formatDateForNewEnrichmentLOA } from "../../utils/formatedDates";
import {
  DropdownIndicatorCustoms,
  noOptionsMessageCustoms,
} from "../../utils/reactSelectCustoms";
import { toast } from "react-toastify";
const NewEnrichmentForm = ({ onClose }) => {
  const {
    handleColumnChange,
    viewEnrichmentColumn,
    ProjectSearchFilter,
    projectFilterPartner,
    isProjectFilterLoading,
    handleChangeNewFormInput,
    setter,
    loaScopeFilterOption,
    getPlatformDetails,
    // check
    getPlatformDetailsWithName,
    platformDetailsFill,
    showAlert,
    alertMsg,
    platformDetailsCount,
    displayPlatformDetailsById,
    platformInformationById,
    isPlatformListLoading,
    platformDetailsList,
    isProductDetailLoading,
    createNewEnrichmentRequest,
    handleShowAlert,
    getPlatformDetailsClear
  } = useEnrichmentContext();

  const [stepCount, setStepCount] = useState(0);
  const [isExistingFormModal, setExisitingFormModal] = useState(false);
  const [noProducts, setNoProducts] = useState(false)
  const [suggestions, setSuggestions] = useState([]);
  const [nameLabel, setNameLabel] = useState({});
  const [platformName, setPlatformNameLabel] = useState([]);
  const [loaScopeLabel, setScopeLabel] = useState([]);
  const [filterType, setFilterType] = useState(null);
  const [inputValue, setInputValue] = useState("");
  const [viewPlatformProductsState, setViewPlatformProductsState] = useState(false);

  const [throwAlert, setThrowAlert] = useState(false);

  const [loaSignedDate, setLoaSignedDate] = useState("");
  const [loaCreationDate, setLoaCreationDate] = useState("");

  // handle radio
  const [selectedPlatform, setSelectedPlatform] = useState(null);
  const [expandedRow, setExpandedRow] = useState(null);

  // errors
   const [validated, setValidated] = useState(false);
   const [information, setInformation] = useState({
    blue: ["blue", <IconInfoCircleFilled />, "info message", "null"],
    red: ["red", <IconAlertOctagonFilled />, "error message", "is-invalid"],
    yellow: [
      "orange",
      <IconAlertTriangleFilled />,
      "warning message",
      "is-warning",
    ],
    green: ["green", <IconCircleCheckFilled />, "valid message", "null"],
  });

   
  // alert
  const notify = (message) => {
    toast(message)
  }

  const handleRowClick = (index) => {
    setExpandedRow(expandedRow === index ? null : index);
  };

  const handleCloseModal = () => {
    setExisitingFormModal(false);
  };

  const handleViewEnrichmentPartners = (e, index) => {
    displayPlatformDetailsById(e.target.id);
    handleRowClick(index);
  };

  const ITEMS_PER_PAGE = 5;
  const [currentPage, setCurrentPage] = useState(1);

  const indexOfLastItem = currentPage * ITEMS_PER_PAGE;
  const indexOfFirstItem = indexOfLastItem - ITEMS_PER_PAGE;
  const currentItems = platformDetailsList?.slice(
    indexOfFirstItem,
    indexOfLastItem
  );

  const [formData, setFormData] = useState({
    customerDetails: {
      name: "",
      bpCode: "",
      officeRegNumber: "",
    },
    platform: {
      name: "",
      email: "",
      apCode: "",
      products: [
        //arr of objects
      ],
      clientCockpitId: "",
    },
    representativeDetails: {
      name: "",
      email: "",
    },
    loaDetails: {
      scope: null,
      creationDate: "", //date: 13-09-2022,
      signedDate: "", //date
    },
    projectTeamDetails: {
      leads: "",
      teams: "", //"1001,1002"
    },
    userId: 1001,
  });


  const handlePreviousPage = (e) => {
    if (stepCount > 0) {
      setStepCount((prev) => {
        return prev - 1;
      });
    }
  };

  
  const checkMandatoryFields1 = () => {
    return (
      formData.customerDetails.name &&
      formData.representativeDetails.name &&
      formData.representativeDetails.email &&
      formData.loaDetails.scope &&
      formData.loaDetails.signedDate &&
      formData.loaDetails.creationDate
    );
  };

  const checkMandatoryFields2 = () => {
    return (
      formData.platform.name &&
      formData.platform.apCode &&
      formData.platform.clientCockpitId
    );
  };

  const checkMandatoryFields = () => {
    return true;
  };

  const handleEditorSubmit = (e) => {
    // e.preventDefault();
    if (stepCount <= 1) {
      const mandatoryFieldsFilled = checkMandatoryFields1();
      const mandatoryFieldsFilled2 = checkMandatoryFields2();
      if (mandatoryFieldsFilled && stepCount == 0) {
        setStepCount((prev) => {
          return prev + 1;
        });
      }else if(mandatoryFieldsFilled2 && stepCount == 1){
        setStepCount((prev) => {
          return prev + 1;
        });
      }else {
        console.log("throw message");
        notify("Mandatory fields are not filled")
        // setThrowAlert(true);
      }
    } else if (stepCount === 2) {
      // submit
      createNewEnrichmentRequest(formData);
      // async code
      notify("Enrichment request created successfully")
      onClose();
    }
  };

  const handleApiType = (input, meta, type) => {
    setFilterType(type);
    setInputValue(input);
    //get the additional details with get platform details list
    if (input.length >= 3) {
      ProjectSearchFilter(inputValue, filterType);
    }
  };

  const handleChanges = (newValue, type) => {
    console.log("handleChanges", newValue, type);
   
    handleChangeNewFormInput({
      value: type.action === "clear" ? "" : newValue.value,
      type: type.action === "clear" ? "name" : newValue.label,
    });
  };

  const customStyles = {
    control: (provided, state) => ({
      ...provided,
      // borderRadius: "none"
      height: "20px",
    }),
    indicatorSeparator: (provided) => ({
      ...provided,
      display: "none",
    }),
    singleValue: (provided) => ({
      ...provided,
      height: "20px", // Adjust the height of the selected value
    }),
    //  clearIndicator: (provided) => ({
    //   ...provided,
    //   height: '70px', // Adjust the height of the clear button
    //   padding: '12px', // Adjust the padding for the clear button
    // })
  };

  const handlePlaformDetailsList = (query) => {
    console.log("handlePlaformDetailsList", query);
    getPlatformDetails(query);
    // getPlatformDetailsWithName(query)
  };

  const handleObjChange = (obj, newValue, type) => {
    console.log("name:", obj, newValue, type);
    // -------------
    const containSpecialChar = (inputValue)=>{
      /[ `!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/.test(
      inputValue
    );
    }
    if (newValue !== null && typeof newValue !== "undefined") {
      switch (obj) {
        case "name":
          console.log("setData", newValue.label, newValue.value);
          setFormData({
            ...formData,
            customerDetails: {
              ...formData.customerDetails,
              name: newValue.label,
              bpCode:  newValue.value,
            },
          });
          setNameLabel(newValue);
          break;
        case "officeRegNumber":
          setFormData({
            ...formData,
            customerDetails: {
              ...formData.customerDetails,
              officeRegNumber: newValue,
            },
          });
          break;
        case "representativeName":
          containSpecialChar(newValue)
          setFormData({
            ...formData,
            representativeDetails: {
              ...formData.representativeDetails,
              name: newValue,
            },
          });
          break;
        case "representativeEmail":
          setFormData({
            ...formData,
            representativeDetails: {
              ...formData.representativeDetails,
              email: newValue,
            },
          });
          break;
        case "loaScope":
          setFormData({
            ...formData,
            loaDetails: {
              ...formData.loaDetails,
              scope:
                newValue.value > 0 ? parseInt(newValue.value) : parseInt(0),
            },
          });
          setScopeLabel(newValue);
          break;
        case "loaSignedDate":
          console.log("loaSigned Date working");
          setFormData({
            ...formData,
            loaDetails: {
              ...formData.loaDetails,
              signedDate: newValue,
            },
          });
          setLoaSignedDate(newValue);
          break;
        case "loaCreationDate":
          console.log("loaCreation Date working");
          setFormData({
            ...formData,
            loaDetails: {
              ...formData.loaDetails,
              creationDate: newValue,
            },
          });
          setLoaCreationDate(newValue);
          break;
        // page 2
        case "platformName":
          console.log("setData", newValue.label, newValue.value);
          handlePlaformDetailsList(newValue);
          setFormData({
            ...formData,
            platform: {
              ...formData.platform.name,
              name: newValue.label,
            },
          });
          setPlatformNameLabel(newValue);
          console.log("is it running...", platformDetailsCount);
          
            // setTimeout(() => {
              if(platformDetailsList.length === 0 ){
                console.log("no data found",platformDetailsList)
                setNoProducts(true)
              }else if (platformDetailsList.length > 0 && platformDetailsCount > 0) {
                console.log("yes it is",platformDetailsCount,platformDetailsList);
                setExisitingFormModal(true);
                setNoProducts(false)
              }
            // }, 2000);
          
          break;
        case "platformDetails":
          console.log("platformDetails...", newValue, type);
          break;
        case "platformProductDetails":
          // authenticationapi
          const getProjectLead = newValue.authorizedApis.map(item => item.projectLead)
          const projectLeadValues = getProjectLead.join(",")
          setFormData({
            ...formData,
            platform: {
              ...formData.platform,
              products: newValue.authorizedApis,
              apCode: newValue.applicativePartnerCode,
              email:
                newValue.contacts.length > 1 ? newValue.contacts[0].email : "",
              clientCockpitId: newValue.id,
            },
            projectTeamDetails: {
              leads: projectLeadValues,
              teams: "1001,1002",
            },
          });
          break;

        default:
          return 1;
      }
    } else {
      // Handle null or undefined case
      switch (obj) {
        case "name":
          setFormData({
            ...formData,
            customerDetails: {
              ...formData.customerDetails,
              bpCode: "",
            },
          });
          setNameLabel("");
          break;
        case "officeRegNumber":
          setFormData({
            ...formData,
            customerDetails: {
              ...formData.customerDetails,
              officeRegNumber: "",
            },
          });
          break;
        case "representativeName":
          setFormData({
            ...formData,
            representativeDetails: {
              ...formData.representativeDetails,
              name: "",
            },
          });
          break;
        case "representativeEmail":
          setFormData({
            ...formData,
            representativeDetails: {
              ...formData.representativeDetails,
              email: "",
            },
          });
          break;
        case "platformName":
          setFormData({
            ...formData,
            platform: {
              ...formData.platform,
              name: "",
            },
          });
          getPlatformDetailsClear();
          setPlatformNameLabel("");
          setExisitingFormModal(false);
          setNoProducts(false);
          break;
        case "loaScope":
          setScopeLabel("");
          break;
        default:
          return 1;
      }
    }
    // -------------
  };

  const ProjectPartnerSuggestions = projectFilterPartner.map((id) => {
    return { value: id.partner.code, label: id.name };
  });

  const loaScopeOptionList = [
    ...loaScopeFilterOption.map((id) => {
      return {
        value: id.id,
        label: id.name,
      };
    }),
  ];

  const handleRadioAndEnrichmentSelect = (e, index, id) => {
    // console.log("handle", e, index, id);
    setSelectedPlatform(id);
    handleViewEnrichmentPartners(e, index);
    setTimeout(() => {
      handleObjChange("platformProductDetails", platformInformationById);
    }, 2000);
  };

  useEffect(() => {
    if (inputValue.length >= 3) {
      setSuggestions(ProjectPartnerSuggestions);
    }
    if (inputValue.length < 3) {
      setSuggestions([]);
    }
  }, [inputValue, isProjectFilterLoading]);

  // useEffect(() => {
  //   console.log(
  //     "useEffect",
  //     platformDetailsList,
  //     platformDetailsCount,
  //     "platformInformationById",
  //     platformInformationById,
  //     "formData",
  //     formData
  //   );
  // }, [
  //   formData,
  //   platformDetailsCount,
  //   isPlatformListLoading,
  //   platformInformationById,
  // ]);

  // useEffect(() => {
  //   // if (showAlert) {
  //   //   Alert("info", "Message", alertMsg, 2000);
  //   // }
  //   setTimeout(() => {
  //     handleShowAlert(false);
  //   }, 1000);
  // }, [showAlert]);
  // useCallback(()=>{
  //   console.log("callBack test",showAlert)
  // },[showAlert])
  useEffect(() => {
    console.log("call back check");
    if (isPlatformListLoading === true) {
      setExisitingFormModal(true);
      setNoProducts(false)
    }
    if (isProductDetailLoading === true) {
      setViewPlatformProductsState(true);
    }
    console.log("formData", formData);
  }, [platformDetailsCount, isPlatformListLoading, isProductDetailLoading]);

  return (
    <>
      {/* <customAlert("danger", "Error","Mandatory fields are not filled", 2000)/> */}
      {showAlert && (
        <CustomAlert
          alertType={"info"}
          alertMessage={"Invalid Message"}
          alertText={alertMsg}
          alertDuration={2000}
        />
      )}
      {throwAlert && (
        <CustomAlert
          alertType={"danger"}
          alertMessage={"Error"}
          alertText={"Mandatory fields are not filled"}
          alertDuration={2000}
        />
      )}
      <Modal
        show
        onHide={onClose}
        style={{ height: "92%", width: "94vw" }}
        // size=""
        fullscreen
        className="modal-fullscreen new-form"
      >
        <div className="d-flex mt-4 justify-content-between modal-head">
          <div></div>
          <div className="justify-content-center mt-4">
            <h2>NEW ENRICHMENT</h2>
          </div>
          <div className="ml-3 mt-4">
            <IconCircleXFilled
              onClick={() => onClose()}
              size={30}
              id="close-btn"
            />
          </div>
        </div>
        <Modal.Body className="px-6">
          <Form>
            <Row className="mb-5">
              <div className="steps steps-counter steps-lime">
                <span
                  href="#"
                  className={`step-item ${stepCount === 0 ? "active" : ""}`}
                >
                  <label className="new-form">ENRICHMENT DETAILS</label>
                </span>
                <span
                  href="#"
                  className={`step-item ${stepCount === 1 ? "active" : ""}`}
                >
                  <label className="new-form">PLATFORM DETAILS</label>
                </span>
                <span
                  href="#"
                  className={`step-item ${stepCount === 2 ? "active" : ""}`}
                >
                  <label className="new-form">SUMMARY</label>
                </span>
              </div>
            </Row>
            {stepCount === 0 && (
              <div className="first-step">
                <Row>
                  <Col>
                    <label htmlFor="customerName" className="new-form">
                      Customer Name
                      <span style={{ color: 'red' }}>&nbsp;*</span>
                    </label>
                  </Col>
                  <Col>
                    <label htmlFor="bpcode" className="new-form">
                      Customer BP Code
                    </label>
                  </Col>
                  {/* <Col>
                    <label htmlFor="officeRegNumber" className="new-form">
                      OfficeRegNumber
                    </label>
                  </Col> */}
                </Row>
                <Row>
                  <Col>
                    <Form.Group>
                      <Select
                        // onChange={(newValue, type) => handleChanges(newValue, type)}
                        onChange={(newValue, type) =>
                          handleObjChange("name", newValue, type)
                        }
                        onInputChange={(newValue, meta) =>
                          handleApiType(newValue, meta, "Partner")
                        }
                        options={suggestions}
                        value={nameLabel}
                        placeholder={"Search.."}
                        name="customerName"
                        isSearchable
                        isClearable
                        required={true}
                        // noOptionsMessage={()=><div>Create</div>}
                        styles={customStyles}
                        components={{
                          DropdownIndicator: DropdownIndicatorCustoms,
                        }}
                        noOptionsMessage={(props) => {
                          const noOptions = suggestions.length === 0;
                          return (
                            noOptions && (
                              <span className="d-flex justify-content-between">
                                <i>No options found</i>{" "}
                                <Button variant="primary" size="sm">
                                  Create options
                                </Button>
                              </span>
                            )
                          );
                        }}
                      />
                    </Form.Group>
                    {validated  && <i>this field is required</i>}
                  </Col>
                  <Col>
                    <Form.Control
                      // className="form-control"
                      as={"input"}
                      id="bpcode"
                      name="partnersbpcode"
                      value={formData.customerDetails.bpCode}
                      disabled={formData.customerDetails.bpCode || true}
                      // onChange={(e) => {
                      //   handleChange("bpcode", e.target);
                      // }}
                      required
                    />
                  </Col>
                  {/* <Col>
                    <Form.Control
                      as={"input"}
                      className="form-inputbox"
                      id="officeRegNumber"
                      name="officeRegNumber"
                      onChange={(e) => {
                        handleObjChange("officeRegNumber", e.target.value);
                      }}
                      value={formData.customerDetails.officeRegNumber}
                      required
                    />
                  </Col> */}
                </Row>
                <Row className="mt-5">
                  {/*first row*/}
                  <Col>
                    <label htmlFor="representativeName" className="new-form">
                      Representative Name
                      <span style={{ color: 'red' }}>&nbsp;*</span>
                    </label>
                  </Col>
                  <Col>
                    <label htmlFor="representativeEmail" className="new-form">
                      Representative Email
                    </label>
                  </Col>
                </Row>
                <Row>
                  {/*second row*/}
                  <Col>
                    <Form.Control
                      as={"input"}
                      className="form-inputbox"
                      id="representativeName"
                      name="representativeName"
                      onChange={(e) => {
                        handleObjChange("representativeName", e.target.value);
                      }}
                      value={formData.representativeDetails.name}
                      required
                    />
                  </Col>
                  <Col>
                    <Form.Control
                      as={"input"}
                      className="form-inputbox"
                      id="representativeEmail"
                      name="representativeEmail"
                      onChange={(e) => {
                        handleObjChange("representativeEmail", e.target.value);
                      }}
                      value={formData.representativeDetails.email}
                      required
                    />
                  </Col>
                </Row>
                <Row className="mt-5">
                  {/*first row*/}
                  <Col>
                    <label htmlFor="loaScope" className="new-form">
                      LOA Scope
                      <span style={{ color: 'red' }}>&nbsp;*</span>
                    </label>
                  </Col>
                  <Col>
                    <label htmlFor="loaSignedDate" className="new-form">
                      LOA Signed Date
                    </label>
                  </Col>
                  <Col>
                    <label htmlFor="loaCreationDate" className="new-form">
                      LOA Creation Date
                    </label>
                  </Col>
                </Row>
                <Row>
                  {/*second row*/}
                  <Col>
                    <Select
                      onChange={(newValue, type) =>
                        handleObjChange("loaScope", newValue, type)
                      }
                      options={loaScopeOptionList}
                      value={loaScopeLabel}
                      placeholder={"Select."}
                      name="LoaScope"
                      isClearable
                      isSearchable={false}
                      required
                      menuPlacement="top"
                      styles={customStyles}
                      components={{
                        DropdownIndicator: DropdownIndicatorCustoms,
                      }}
                    />
                  </Col>
                  <Col>
                    <Form.Control
                      as={"input"}
                      className="form-inputbox"
                      id="loaSignedDate"
                      type="date"
                      name="loaSignedDate"
                      onChange={(e) => {
                        handleObjChange("loaSignedDate", e.target.value);
                      }}
                      // value={formData.loaDetails.signedDate}
                      value={loaSignedDate}
                      required
                    />
                  </Col>
                  <Col>
                    <Form.Control
                      as={"input"}
                      className="form-inputbox"
                      id="loaCreationDate"
                      type="date"
                      name="loaCreationDate"
                      onChange={(e) => {
                        handleObjChange("loaCreationDate", e.target.value);
                      }}
                      // value={formData.loaDetails.creationDate}
                      value={loaCreationDate}
                      required
                    />
                  </Col>
                </Row>
              </div>
            )}
            {/* second step */}
            {stepCount === 1 && (
              <div className="second-step">
                <Row>
                  <Col>
                    <label htmlFor="platformName" className="new-form">
                      Name
                      <span style={{ color: 'red' }}>&nbsp;*</span>
                    </label>
                  </Col>
                  <Col>
                    <label htmlFor="platformName" className="new-form">
                      BP Code 
                      <span style={{ color: 'red' }}>&nbsp;*</span>
                    </label>
                  </Col>
                </Row>
                <Row>
                  <Col>
                    <Form.Group>
                      <Select
                        onChange={(newValue, type) =>
                          handleObjChange("platformName", newValue, type)
                        }
                        onInputChange={(newValue, type) =>
                          handleApiType(newValue, type, "Platform")
                        }
                        options={suggestions}
                        value={platformName}
                        placeholder={"Search..."}
                        name="platformName"
                        isSearchable
                        isClearable
                        required
                        styles={customStyles}
                        components={{
                          DropdownIndicator: DropdownIndicatorCustoms,
                        }}
                        noOptionsMessage={(props) => {
                          const { children, inputValue } = props;
                          const noOptions = suggestions.length === 0;

                          return (
                            noOptions && (
                              <span className="d-flex justify-content-between">
                                <i>No options found</i>{" "}
                                <Button
                                  variant="primary"
                                  size="sm"
                                  href="https://niya.cma-cgm.com/login"
                                  target="_blank"
                                >
                                  Create New Platform
                                </Button>
                              </span>
                            )
                          );
                        }}
                      />
                    </Form.Group>
                  </Col>
                  <Col>
                  <Form.Group>
                    {/* NOTE: 
                      what type of field is it? - text
                      what should it be? - input
                      how to handle it? 
                        
                    */}
                    <Form.Control
                      as={"input"}
                      className="form-inputbox"
                      id="bpcode"
                      required
                      placeholder="need to be complete"

                    />
                  </Form.Group>
                  </Col>
                </Row>
                <Row className="mt-5">
                  {/* <label htmlFor="platformName" className="new-form">
                      Contacts
                    </label> */}
                </Row>
                <Row>
                  {/* table for select contact details */}
                  {noProducts && (
                    <div className="d-flex justify-content-center">
                        No Data Found...
                    </div>
                  )}
                  {(isExistingFormModal && noProducts === false) && (

                    <div>

                    <Table className="table-vcenter mt-3">
                      <thead>
                        <tr>
                          <th></th>
                          <th>NAME</th>
                          <th>Platform Code</th>
                          <th>Email</th>
                          <th>Status</th>
                          <th></th>
                        </tr>
                      </thead>
                      <tbody>
                        {currentItems.map((platform, index) => (
                          <React.Fragment key={index}>
                            <tr
                              key={index}
                              onChange={() =>
                                handleObjChange(
                                  "platformDetails",
                                  platform,
                                  index
                                )
                              }
                            >
                              <td>
                                <input
                                  type="radio"
                                  name={platform.name}
                                  id={platform.id}
                                  value={platform.id}
                                  checked={selectedPlatform === platform.id}
                                  onChange={
                                    (e) =>
                                      handleRadioAndEnrichmentSelect(
                                        e,
                                        index,
                                        platform.id
                                      )
                                    // setSelectedPlatform(platform.id)
                                  }
                                />
                              </td>
                              <td>{platform.name}</td>
                              <td>
                                {platform.applicativePartnerCode
                                  ? platform.applicativePartnerCode
                                  : "-"}
                              </td>
                              {platform.contacts.length > 0 ? (
                                platform.contacts.map((d, contactIndex) => (
                                  <td key={contactIndex}>
                                    {d.role === "Technical" ? d.email : "-"}
                                  </td>
                                ))
                              ) : (
                                <td>-</td>
                              )}
                              <td>{platform.status}</td>
                              <td>
                                <Button
                                  id={platform.id}
                                  className="btn btn-primary btn-sm"
                                  onClick={(e) =>
                                    handleViewEnrichmentPartners(e, index)
                                  }
                                >
                                  Products
                                </Button>
                              </td>
                            </tr>
                            {viewPlatformProductsState &&
                              expandedRow === index && (
                                <tr key={`expanded_${index}`}>
                                  <td colSpan="6">
                                    <div className={`badges-list`}>
                                      {platformInformationById.authorizedApis.map(
                                        (platform, platformIndex) => (
                                          <span
                                            key={`expanded_${index}_${platformIndex}`}
                                            className="badge bg-blue text-blue-fg"
                                          >
                                            {platform.name}
                                          </span>
                                        )
                                      )}
                                    </div>
                                  </td>
                                </tr>
                              )}
                          </React.Fragment>
                        ))}
                      </tbody>
                        </Table>
                      <div className="d-flex flex-end justify-content-end mx-2">
                        {/* small pagination */}
                        <div>
                        {platformDetailsList.length > 5 && (
                        // <tr>
                        //   <td></td>
                        //   <td></td>
                        //   <td></td>
                        //   <td></td>
                        //   <td></td>
                          <div>
                            <Pagination>
                              {[
                                ...Array(
                                  Math.ceil(
                                    platformDetailsList.length / ITEMS_PER_PAGE
                                  )
                                ),
                              ].map((_, index) => (
                                <Pagination.Item
                                  key={index + 1}
                                  active={index + 1 === currentPage}
                                  onClick={() => setCurrentPage(index + 1)}
                                >
                                  {index + 1}
                                </Pagination.Item>
                              ))}
                            </Pagination>
                          </div>
                        // </tr>
                        )}
                        </div>
                      </div>
                    </div>
                  )}
                </Row>
              </div>
            )}
            {/* at last page */}
            {stepCount === 2 && (
              <div className="first-step">
                <Row>
                  <Col>
                    <label htmlFor="customerName" className="new-form">
                      Customer Name
                    </label>
                  </Col>
                  <Col>
                    <label htmlFor="bpcode" className="new-form">
                      Customer BP Code
                    </label>
                  </Col>
                </Row>
                <Row>
                  <Col>
                    <Form.Group>
                      <Select
                        // onChange={(newValue, type) => handleChanges(newValue, type)}
                        onChange={(newValue, type) =>
                          handleObjChange("name", newValue, type)
                        }
                        onInputChange={(newValue, meta) =>
                          handleApiType(newValue, meta, "Partner")
                        }
                        options={suggestions}
                        value={nameLabel}
                        placeholder={"Search.."}
                        name="customerName"
                        isSearchable
                        isClearable
                        required
                        isDisabled
                        styles={customStyles}
                        // value={setter.customerDetails.name}
                        // components={{NoOptionsMessage}}
                      />
                    </Form.Group>
                  </Col>
                  <Col>
                    <Form.Control
                      // className="form-control"
                      as={"input"}
                      id="bpcode"
                      name="partnersbpcode"
                      value={formData.customerDetails.bpCode}
                      disabled={formData.customerDetails.bpCode || true}
                      // onChange={(e) => {
                      //   handleChange("bpcode", e.target);
                      // }}
                      required
                    />
                  </Col>
                </Row>
                <Row className="mt-5">
                  {/*first row*/}
                  {/* <Col>
                    <label htmlFor="officeRegNumber" className="new-form">
                      OfficeRegNumber
                    </label>
                  </Col> */}
                  <Col>
                    <label htmlFor="representativeName" className="new-form">
                      Representative Name
                    </label>
                  </Col>
                  <Col>
                    <label htmlFor="representativeEmail" className="new-form">
                      Representative Email
                    </label>
                  </Col>
                </Row>
                <Row>
                  {/*second row*/}
                  {/* <Col>
                    <Form.Control
                      as={"input"}
                      className="form-inputbox"
                      id="officeRegNumber"
                      name="officeRegNumber"
                      onChange={(e) => {
                        handleObjChange("officeRegNumber", e.target.value);
                      }}
                      value={formData.customerDetails.officeRegNumber}
                      required
                      disabled={
                        formData.customerDetails.officeRegNumber || true
                      }
                    />
                  </Col> */}
                  <Col>
                    <Form.Control
                      as={"input"}
                      className="form-inputbox"
                      id="representativeName"
                      name="representativeName"
                      onChange={(e) => {
                        handleObjChange("representativeName", e.target.value);
                      }}
                      value={formData.representativeDetails.name}
                      disabled={formData.representativeDetails.name || true}
                      required
                    />
                  </Col>
                  <Col>
                    <Form.Control
                      as={"input"}
                      className="form-inputbox"
                      id="representativeEmail"
                      name="representativeEmail"
                      onChange={(e) => {
                        handleObjChange("representativeEmail", e.target.value);
                      }}
                      value={formData.representativeDetails.email}
                      disabled={formData.representativeDetails.email || true}
                      required
                    />
                  </Col>
                </Row>
                <Row className="mt-5">
                  {/*thrid row*/}
                  <Col>
                    <label htmlFor="loaScope" className="new-form">
                      LOA Scope
                    </label>
                  </Col>
                  <Col>
                    <label htmlFor="loaSignedDate" className="new-form">
                      LOA Signed Date
                    </label>
                  </Col>
                  <Col>
                    <label htmlFor="loaCreationDate" className="new-form">
                      LOA Creation Date
                    </label>
                  </Col>
                </Row>
                <Row>
                  {/*second row*/}
                  <Col>
                    <Select
                      onChange={(newValue, type) =>
                        handleObjChange("loaScope", newValue, type)
                      }
                      options={loaScopeOptionList}
                      placeholder={"Select."}
                      name="LoaScope"
                      isClearable
                      value={loaScopeLabel}
                      isSearchable={false}
                      required
                      isDisabled
                      styles={customStyles}
                    />
                  </Col>
                  <Col>
                    <Form.Control
                      as={"input"}
                      className="form-inputbox"
                      id="loaSignedDate"
                      type="date"
                      name="loaSignedDate"
                      onChange={(e) => {
                        handleObjChange("loaSignedDate", e.target.value);
                      }}
                      value={formData.loaDetails.signedDate}
                      required
                      disabled={formData.loaDetails.signedDate || true}
                    />
                  </Col>
                  <Col>
                    <Form.Control
                      as={"input"}
                      className="form-inputbox"
                      id="loaCreationDate"
                      type="date"
                      name="loaCreationDate"
                      onChange={(e) => {
                        handleObjChange("loaCreationDate", e.target.value);
                      }}
                      value={formData.loaDetails.creationDate}
                      disabled={formData.loaDetails.creationDate || true}
                      required
                    />
                  </Col>
                </Row>
                <Row className="mt-5">
                  {/*thrid row*/}
                  <Col>
                    <label htmlFor="loaScope" className="new-form">
                      Third Party Name
                    </label>
                  </Col>
                  <Col>
                    <label htmlFor="loaSignedDate" className="new-form">
                      Third Party Email
                    </label>
                  </Col>
                  <Col>
                    <label htmlFor="loaCreationDate" className="new-form">
                      Third Party AP Code
                    </label>
                  </Col>
                </Row>
                <Row>
                  <Col>
                    <Form.Control
                      as={"input"}
                      className="form-inputbox"
                      id="thirdPartyName"
                      name="thirdPartyName"
                      onChange={(e) => {
                        handleObjChange("thirdPartyName", e.target.value);
                      }}
                      value={formData.representativeDetails.name}
                      disabled={formData.representativeDetails.name || true}
                      required
                    />
                  </Col>
                  <Col>
                    <Form.Control
                      as={"input"}
                      className="form-inputbox"
                      id="thirdPartyEmail"
                      name="thirdPartyEmail"
                      onChange={(e) => {
                        handleObjChange("thirdPartyEmail", e.target.value);
                      }}
                      value={formData.representativeDetails.email}
                      disabled={formData.representativeDetails.email || true}
                      required
                    />
                  </Col>
                  <Col>
                    <Form.Control
                      as={"input"}
                      className="form-inputbox"
                      id="thirdPartyApCode"
                      name="thirdPartyApCode"
                      onChange={(e) => {
                        handleObjChange("thirdPartyApCode", e.target.value);
                      }}
                      value={formData.platform.apCode}
                      disabled={true}
                      required
                    />
                  </Col>
                </Row>
                <Row className="mt-5">
                  {/*fifth row*/}
                  <Col>
                    <label htmlFor="loaScope" className="new-form">
                      Third Party products
                    </label>
                  </Col>
                </Row>
                <Row>
                  <Col>
                    {/* multiselectinput */}
                    {/* BUG */}
                    <div className={`badges-list`}>
                      {platformInformationById.authorizedApis.map(
                        (platform, platformIndex) => (
                          // platform.name === "Routing Finder" ? (
                          //   <span
                          //   key={`${platformIndex}`}
                          //   className="badge bg-blue text-blue-fg"
                          //   >
                          //       {platform.name}
                          //     </span>
                          //   ) :  platform.name === "Voyages" ?(

                          //   <span key={`${platformIndex}`} className="badge bg-green text-blue-fg">
                          //     {platform.name}
                          //   </span>
                          //   ):
                          <h3>
                            <span
                              key={`${platformIndex}`}
                              className="badge bg-blue text-blue-fg"
                            >
                              {platform.name}
                            </span>
                          </h3>
                        )
                      )}
                    </div>
                  </Col>
                </Row>
              </div>
            )}
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => handlePreviousPage()}
            hidden={stepCount === 0}
          >
            Go Back
          </Button>
          <Button variant="primary" onClick={() => handleEditorSubmit()}>
            {stepCount >= 2 ? "Create" : "Next"}
          </Button>
        </Modal.Footer>
      </Modal>
      {/* {isExistingFormModal && <ExistingPartnerModal onClose={handleCloseModal} data={plaformDetailsFill}/>} */}
    </>
  );
};

export default NewEnrichmentForm;
