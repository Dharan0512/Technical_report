import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  Modal,
  Row,
  Col,
  Button,
  Form,
  Table,
  Pagination,
  Spinner,
} from "react-bootstrap";
import { useEnrichmentContext } from "../../context/enrichmentContext/enrichmentContext";
import {
  IconCircleXFilled,
  IconAlertOctagonFilled,
  IconAlertTriangleFilled,
  IconInfoCircleFilled,
  IconCircleCheckFilled,
  IconClipboard,
} from "@tabler/icons-react";
import Select from "react-select";
import AsyncSelect from "react-select/async";

import {
  getCurrentDate,
} from "../../utils/formatedDates";
import {
  DropdownIndicatorCustoms,
} from "../../utils/reactSelectCustoms";
import { toast } from "react-toastify";
import SkeletonLoading from "../Common/SkeletonLoading";
import { getUserId } from "../Common/utils/localStorage";

const NewEnrichmentForm = ({ onClose }) => {
  const {
    handleColumnChange,
    viewEnrichmentColumn,
    ProjectSearchFilter,
    ProjectSearchFilterBpCode,
    projectFilterPartner,
    projectFilterPartnerCode,
    isProjectFilterLoading,
    handleChangeNewFormInput,
    setter,
    loaScopeFilterOption,
    getPlatformDetails,
    getPlatformProductDetailsByBPCode,
    // check
    getPlatformDetailsWithName,
    platformDetailsFill,
    showAlert,
    alertMsg,
    platformDetailsCount,
    displayPlatformDetailsById,
    clearPlatformDetailsById,
    platformInformationById,
    isPlatformListLoading,
    platformDetailsList,
    isProductDetailLoading,
    isPlatformProductsLoading,
    createNewEnrichmentRequest,
    handleShowAlert,
    getPlatformDetailsClear,
    newEnrichmentRequestId,
    isEnrichmentRequestLoading,
  } = useEnrichmentContext();

  const navigate = useNavigate();
  const [stepCount, setStepCount] = useState(0);
  const [isExistingFormModal, setExisitingFormModal] = useState(false);
  const [noProducts, setNoProducts] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [suggestionsBp, setSuggestionsBp] = useState([]);
  const [suggestionsBPCode, setSuggestionsBPCode] = useState([]);
  const [nameLabel, setNameLabel] = useState({});
  // manual state to handle bp code for formData
  const [platformBPCode,setPlatformBPCode] = useState("")
  const [platformName, setPlatformNameLabel] = useState([]);
  const [platformEmail, setPlatformEmailLabel] = useState([]);
  const [platformCode, setPlatformCodeLabel] = useState([]);
  const [loaScopeLabel, setScopeLabel] = useState([]);
  const [filterType, setFilterType] = useState(null);
  const [inputBpValue, setInputBpValue] = useState("");
  const [inputValue, setInputValue] = useState("");
  const [inputBPCodeValue, setInputBPCodeValue] = useState("");
  const inputRef = useRef(null);
  const [viewPlatformProductsState, setViewPlatformProductsState] =
    useState(false);
  const [closePlatformProducts, setClosePlatformProducts] = useState(false)
  // authorized api list
  const authorizedList = platformInformationById?.authorizedApis
  
  const [authorizedApi,setAuthorizedApi] = useState(platformInformationById?.authorizedApis);
  const [throwAlert, setThrowAlert] = useState(false);

  const [loaSignedDate, setLoaSignedDate] = useState("");
  const [loaCreationDate, setLoaCreationDate] = useState("");

  // handle radio
  const [selectedPlatform, setSelectedPlatform] = useState(null);
  const [expandedRow, setExpandedRow] = useState(null);

  // step 2

  const partnerSelectionOptionList = [
    { value: "name", label: "Name" },
    { value: "bpcode", label: "BP Code" },
  ];
  const [selectedPlatformOption, setSelectedPlatformOption] = useState(
    partnerSelectionOptionList[0]
  );

  // handle errors
  const [validated, setValidated] = useState({
    name: false,
    representativeName: false,
    representativeEmail: false,
    loaDetailsScope: false,
    loaDetailsSignedDate: false,
    // loaDetailsCreationDate: false,
    platformName: false,
    platformApcode: false,
    platformCockpitId: false,
  });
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
  const normalNotify = (message) => {
    toast(message);
  };
  const AUTOCLOSE = 3000
  const successNotify = (message) => {
    toast.success(message, { theme: "colored",autoClose: AUTOCLOSE });
  };

  const errorNotify = (message) => {
    toast.error(message, { theme: "colored",autoClose: AUTOCLOSE });
  };

  const updateValidation = (stateName, value) => {
    setValidated((prevState) => ({ ...prevState, [stateName]: value }));
  };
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
      bpCode: "",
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
      // creationDate: "", //date: 13-09-2022,
      signedDate: "", //date
    },
    projectTeamDetails: {
      leads: "",
      teams: "", //"1001,1002"
    },
    userId: getUserId(),
    // userId: 1001
  });

  const handlePreviousPage = (e) => {
    if (stepCount > 0) {
      setStepCount((prev) => {
        return prev - 1;
      });
    }
  };

  const checkMandatoryFieldsStepOne = () => {
    console.log("name ----------", formData.customerDetails.name);
    if (!formData.customerDetails.name) {
      // set state for view validation
      updateValidation("name", true);
    } else {
      updateValidation("name", false);
    }
    if (!formData.representativeDetails.name) {
      updateValidation("representativeName", true);
    } else {
      updateValidation("representativeName", false);
    }
    if (!formData.representativeDetails.email) {
      updateValidation("representativeEmail", true);
    } else {
      updateValidation("representativeEmail", false);
    }
    if (!formData.loaDetails.scope) {
      updateValidation("loaDetailsScope", true);
    } else {
      updateValidation("loaDetailsScope", false);
    }
    if (!formData.loaDetails.signedDate) {
      updateValidation("loaDetailsSignedDate", true);
    } else {
      updateValidation("loaDetailsSignedDate", false);
    }
    if (!formData.loaDetails.creationDate) {
      updateValidation("loaDetailsCreationDate", true);
    } else {
      updateValidation("loaDetailsCreationDate", false);
    }
    return (
      formData.customerDetails.name &&
      formData.representativeDetails.name &&
      formData.representativeDetails.email &&
      formData.loaDetails.scope &&
      formData.loaDetails.signedDate 
      // formData.loaDetails.creationDate
    );
  };

  const checkMandatoryFieldsStepTwo = () => {
    const validationCheck = formData.platform;
    if (!validationCheck.name) {
      updateValidation("platformName", true);
    } else {
      updateValidation("platformName", false);
    }
    if (!validationCheck.clientCockpitId) {
      updateValidation("platformCockpitId", true);
    } else {
      updateValidation("platformCockpitId", false);
    }
    console.log("formData", formData.platform);
    return (
      formData.platform.name &&
      // formData.platform.apCode &&
      formData.platform.clientCockpitId
    );
  };

  const checkMandatoryFields = () => {
    return true;
  };

  const handleCheckPlatformDetails = (findContacts) => {
    const isTechnical = findContacts.find((d, contactIndex) => {
      if (d.role === "Technical") {
        return { d };
      }
    });
    return isTechnical ? <td>{isTechnical.email}</td> : "-";
  };

  const handleEditorSubmit = async (e) => {
    // e.preventDefault();
    if (stepCount <= 1) {
      const mandatoryFieldsFilled = checkMandatoryFieldsStepOne();
      const mandatoryFieldsFilled2 = checkMandatoryFieldsStepTwo();
      if (mandatoryFieldsFilled && stepCount == 0) {
        setStepCount((prev) => {
          return prev + 1;
        });
      } else if (mandatoryFieldsFilled2 && stepCount == 1) {
        setStepCount((prev) => {
          return prev + 1;
        });
      } else {
        console.log("throw message");
        errorNotify("Mandatory fields are not filled");
        // setThrowAlert(true);
      }
    } else if (stepCount === 2) {
      // submit
      const newId = await createNewEnrichmentRequest(formData);
      console.log("newId", newId);
      // async code
      // notify("Enrichment request created successfully");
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
   const loadOptions = (inputValue, callback) => {
    console.log("inputValue load", inputValue);
    // Load options based on input value
    if (inputValue.length >= 3) {
      // Call your async function here
      handleApiType(inputValue, 'meta', 'Partner');
    }
    // callback(suggestions);
  };

  const handleApiTypeBp = (input, meta, type) => {
    setFilterType(type);
    setInputBpValue(input);
    console.log("handleAPIType", input, meta, type,"inputValue:",input.length); 
    //get the additional details with get platform details list
    if (input.length > 2) {
      ProjectSearchFilter(input, filterType);
    }
  };

  const handleApiTypeBpCode = (input, meta, type) => {
    console.log("handleApiTypeBpCode", input, meta, type);
    setFilterType(type);
    setInputValue(input);
    //get the additional details with get platform details list
    if (input.length > 10) {
      ProjectSearchFilterBpCode(inputValue, filterType);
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

  // const handlePlaformDetailsListBPCode = (query) => {
  //   getPlatformProductDetailsByBPCode(query);
  // };

  const handleObjChange = (obj, newValue, type) => {
    console.log("handle Obj change name:", obj, newValue, type);

    const containSpecialChar = (inputValue) => {
      return /[ `!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/.test(inputValue);
    };

    const updateFormData = (update) => {
      setFormData((prevFormData) => ({ ...prevFormData, ...update }));
    };

    const updateCustomerDetails = (update) => {
      updateFormData({
        customerDetails: { ...formData.customerDetails, ...update },
      });
    };

    const updateRepresentativeDetails = (update) => {
      updateFormData({
        representativeDetails: { ...formData.representativeDetails, ...update },
      });
    };

    const updateLoaDetails = (update) => {
      updateFormData({ loaDetails: { ...formData.loaDetails, ...update } });
    };

    const updatePlatform = (update) => {
      updateFormData({ platform: { ...formData.platform, ...update } });
    };

    const handlePlaformDetailsListBPCode = (input) => {
      if (input.value !== "" && input.value.length === 9) {
        handlePlaformDetailsList(input);
      } else {
        setNoProducts(false);
        setExisitingFormModal(false);
        normalNotify("Enter BP Code for search products");
      }
    };

    if (newValue !== null && typeof newValue !== "undefined") {
      switch (obj) {
        case "name":
          updateCustomerDetails({
            name: newValue.label,
            bpCode: newValue.value,
          });
          setNameLabel(newValue);
          break;
        case "officeRegNumber":
          updateCustomerDetails({ officeRegNumber: newValue });
          break;
        case "representativeName":
          containSpecialChar(newValue);
          updateRepresentativeDetails({ name: newValue });
          break;
        case "representativeEmail":
          updateRepresentativeDetails({ email: newValue });
          break;
        case "loaScope":
          updateLoaDetails({
            scope: newValue.value > 0 ? parseInt(newValue.value) : parseInt(0),
          });
          setScopeLabel(newValue);
          break;
        case "loaSignedDate":
          updateLoaDetails({ signedDate: newValue });
          setLoaSignedDate(newValue);
          break;
        case "loaCreationDate":
          updateLoaDetails({ creationDate: newValue });
          setLoaCreationDate(newValue);
          break;
        case "platformName":
          console.log("platformName...:",newValue)
          handlePlaformDetailsList(newValue);
          updatePlatform({ name: newValue.label });
            
          setPlatformBPCode(newValue.value);
          // setPlatformNameLabel(newValue);
          setPlatformNameLabel({label:newValue.label.match(/^(.+?)\s\(\d+\)$/)[1],value:newValue.value});
          if (platformDetailsList.length === 0) {
            setNoProducts(true);
          } else if (
            platformDetailsList.length > 0 &&
            platformDetailsCount > 0
          ) {
            setExisitingFormModal(true);
            setNoProducts(false);
            // setFormData({
            //   platform: {
            //     name: newValue.label.split("(")[0],
            //   }
            // })
          }
          // console.log("check platform Name",newValue,formData)
          break;
        case "platformBPCode":
          console.log("platformBPCode...", newValue);
          handlePlaformDetailsList(newValue);
          updatePlatform({ name: newValue.value });
          setPlatformCodeLabel(newValue);
          setPlatformNameLabel({label:newValue.label.match(/\((.*?)\)/)[1],value:newValue.value});
          setPlatformBPCode(newValue.value);
          if (platformDetailsList.length === 0) {
            setNoProducts(true);
          } else if (
            platformDetailsList.length > 0 &&
            platformDetailsCount > 0
          ) {
            setExisitingFormModal(true);
            setNoProducts(false);
          }
          break;
        case "platformDetails":
          console.log("platformDetails...", newValue, type);
          break;
          // BUG:
        case "platformProductDetails": {
          const getProjectLead = newValue.authorizedApis.map(
            (item) => item.projectLead
          );
          const projectLeadValues = getProjectLead.join(",");
          console.log("platformName label check",platformBPCode,
            // platformName.label.match(/^.+?(?=\s\()/)[0],
          )
          updateFormData({
            platform: {
              // name: newValue.name,
              // name: platformName.label.match(/^.+?(?=\s\()/)[0],
              name: platformName.label,
              products: authorizedApi,
              apCode: newValue.applicativePartnerCode,
              // bpCode: newValue.businessPartnerCode, 
              bpCode: platformBPCode,
              email:
                newValue.contacts.length > 0 ? newValue.contacts[0].email : "",
              clientCockpitId: newValue.id,
            },
            projectTeamDetails: {
              leads: projectLeadValues,
              teams: "1001,1002",
            },
          });
          console.log("check platform Name",newValue,formData,newValue.contacts.length > 0 ? newValue.contacts[0].email: "")
          break;
        }
        default:
          return 1;
      }
    } else {
      // Handle null or undefined case
      switch (obj) {
        case "name":
          updateCustomerDetails({ bpCode: "" });
          setNameLabel("");
          setFormData({
            ...formData,
            customerDetails: {
              ...formData.customerDetails,
              name: "",
              bpCode: "",
            },
          });
          updateValidation("name", false);
          break;
        case "officeRegNumber":
          updateCustomerDetails({ officeRegNumber: "" });
          break;
        case "representativeName":
          updateRepresentativeDetails({ name: "" });
          break;
        case "representativeEmail":
          updateRepresentativeDetails({ email: "" });
          break;
        case "platformName":
          updatePlatform({ name: "" });
          getPlatformDetailsClear();
          setPlatformNameLabel("");
          setExisitingFormModal(false);
          setFormData({
            ...formData,
            platform: {
              ...formData.platform,
              name: "",
              products: [],
              apCode: "",
              bpCode:"",
              email: "",
              clientCockpitId: "",
            },
          });
          setNoProducts(false);
          // set as null if name is clear: 
          setSelectedPlatform(null)
          // BUG
          clearPlatformDetailsById();
          setViewPlatformProductsState(false);
          setExpandedRow(null);
          break;
        case "platformBPCode":
          getPlatformDetailsClear();
          setPlatformNameLabel("");
          setPlatformBPCode("");
          setFormData({
            ...formData,
            platform: {
              ...formData.platform,
              name: "",
              products: [],
              apCode: "",
              email: "",
              clientCockpitId: "",
            },
          });
          setNoProducts(false);
          setPlatformCodeLabel("");
          setExisitingFormModal(false);
          setViewPlatformProductsState(false);
          // set as null if name is clear: 
          setSelectedPlatform(null)
          // BUG
          clearPlatformDetailsById();
          setExpandedRow(null);
          break;
        case "loaScope":
          setScopeLabel("");
          setFormData({
            ...formData,
            loaDetails: {
              ...formData.loaDetails,
              scope: "",
            },
          });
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
  const ProjectPartnerSuggestionsWithBpCode = projectFilterPartner.map((id) => {
    return { value: id.partner.code, label: id.nameWithBpCode };
  });
  const ProjectPartnerSuggestionsBPCode = projectFilterPartnerCode.map((id) => {
    console.log("find the value number partnerSuggestionsBpCode",id)
    return { value: id.partner.code, label: id.nameWithBpCode};
  });

  const loaScopeOptionList = [
    ...loaScopeFilterOption.map((id) => {
      return {
        value: id.id,
        label: id.name,
      };
    }),
  ];

  const handleAuthorizedApiRemove = (index)=>{
    console.log("handleAuthorizedApiRemove",index,authorizedApi,platformInformationById?.authorizedApis)
    const updatedList = authorizedApi.filter(item=>item.id !== index);
    setAuthorizedApi(updatedList)
    setFormData((prevFormData) => ({ ...prevFormData, platform: { ...prevFormData.platform, products: updatedList } }));
  }

  const handleRadioAndEnrichmentSelect = (e, index, id) => {
    
    if(expandedRow === index){
      setSelectedPlatform(id);
      setTimeout(() => {
        handleObjChange("platformProductDetails", platformInformationById);
      }, 100);
    }
  };

  const throwRequired = (str) => {
    return <i style={{ color: "red" }}>{str} is a required</i>;
  };
  const handleCloseRedirectNav = ()=>{
    setExisitingFormModal(()=>{return false})
    setViewPlatformProductsState(false)
    onClose()
    // clear platformProducts state
    getPlatformDetailsClear()
    // setNoProducts(false);
    // setSelectedPlatform(null)
    // clearPlatformDetailsById();
    // setViewPlatformProductsState(false);
    // setExpandedRow(null); 
    // setFormData({
    //         ...formData,
    //         platform: {
    //           ...formData.platform,
    //           name: "",
    //           products: [],
    //           apCode: "",
    //           bpCode:"",
    //           email: "",
    //           clientCockpitId: "",
    //         },
    //       });
    navigate("/v2/enrichment")
  }

  useEffect(() => {
    if (inputValue.length >= 3) {
      setSuggestions(ProjectPartnerSuggestions);
    }
    if (inputValue.length >= 10) {
      setSuggestionsBPCode(ProjectPartnerSuggestionsBPCode);
    }
    if (inputValue.length < 3) {
      // Bug
      setSuggestions([]);
    }
    if (inputValue.length < 9) {
      setSuggestionsBPCode([]);
    }
  }, [inputValue, isProjectFilterLoading]);

  useEffect(() => {
    if (inputBpValue.length >= 3) {
      setSuggestionsBp(ProjectPartnerSuggestionsWithBpCode);
    }
    if (inputBpValue.length < 3) {
      setSuggestionsBp([]);
      setInputBpValue("");
    }
  }, [inputBpValue, isProjectFilterLoading]);

  useEffect(() => {
    console.log("call back check");
    if (isPlatformListLoading === false && platformDetailsCount > 0) {
      setExisitingFormModal(true);
      setNoProducts(false);
    }
    if (isProductDetailLoading === false) {
      setViewPlatformProductsState(true);
    }

    console.log(
      "is the platform Details account check",
      platformDetailsCount,
      isPlatformListLoading,
      isProductDetailLoading
    );
    if (platformDetailsCount === 0 && isPlatformListLoading === false) {
      setNoProducts(true);
      setExisitingFormModal(false);
    }
    console.log("formData", formData);
  }, [platformDetailsCount, isPlatformListLoading, isProductDetailLoading]);

  useEffect(() => {
    if (newEnrichmentRequestId) {
      successNotify("New Enrichment Request Created");
      onClose();
      getPlatformDetailsClear();
      navigate(`/v2/enrichment/show/${newEnrichmentRequestId}`);
    }
  }, [newEnrichmentRequestId]);
  useEffect(()=>{
    setAuthorizedApi(authorizedList)    
    console.log("authorizedApi:",authorizedApi,authorizedList)
  },[authorizedList])
  return (
    <>
      <Modal
        show
        onHide={onClose}
        style={{ height: "92%", width: "94vw" }}
        // size=""
        fullscreen
        className="modal-fullscreen new-form"
        backdrop="static"
      >
        <div className="d-flex mt-4 justify-content-between modal-head">
          <div></div>
          <div className="justify-content-center mt-4">
            <h2>NEW ENRICHMENT</h2>
          </div>
          <div className="ml-3 mt-4">
            <IconCircleXFilled
              onClick={() => handleCloseRedirectNav()}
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
                      Partner Name<span style={{ color: "red" }}>&nbsp;*</span>
                    </label>
                  </Col>
                  <Col>
                    <label htmlFor="bpcode" className="new-form">
                      Partner BP Code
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
                                <Button variant="primary" size="sm" href="https://niya-uat.cma-cgm.com/v2/partners/show/new" target="_blank">
                                  Create Partner 
                                </Button>
                              </span>
                            )
                          );
                        }}
                      />

                      {/* <AsyncSelect
                        onChange={(newValue, type) =>
                          handleObjChange("name", newValue, type)
                        }
                        onInputChange={(inputValue, { action }) => {
                          if (action === "input-change") {
                            loadOptions(inputValue, setSuggestions)
                          }
                        }}
                        options={suggestions}
                        value={nameLabel}
                        name="customerName"
                        placeholder="Search..."
                        isSearchable
                        isClearable
                        required
                      /> */}
                    </Form.Group>
                    {validated.name &&
                      formData.customerDetails.name.length < 1 &&
                      throwRequired("Partner Name")}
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
                  <Col>
                    <label htmlFor="representativeName" className="new-form">
                      Representative Name
                      <span style={{ color: "red" }}>&nbsp;*</span>
                    </label>
                  </Col>
                  <Col>
                    <label htmlFor="representativeEmail" className="new-form">
                      Representative Email
                      <span style={{ color: "red" }}>&nbsp;*</span>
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
                    {validated.representativeName &&
                      formData.representativeDetails.name.length < 1 &&
                      // <i>Rep name field is required</i>
                      throwRequired("Representative Name")}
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
                    {validated.representativeEmail &&
                      formData.representativeDetails.email.length < 1 &&
                      // <i>Rep email field is required</i>
                      throwRequired("Representative Email")}
                  </Col>
                </Row>
                <Row className="mt-5">
                  {/*first row*/}
                  <Col>
                    <label htmlFor="loaScope" className="new-form">
                      LOA Scope
                      <span style={{ color: "red" }}>&nbsp;*</span>
                    </label>
                  </Col>
                  {/* <Col>
                    <label htmlFor="loaCreationDate" className="new-form">
                      LOA Creation Date
                      <span style={{ color: "red" }}>&nbsp;*</span>
                    </label>
                  </Col> */}
                  <Col>
                    <label htmlFor="loaSignedDate" className="new-form">
                      LOA Signed Date
                      <span style={{ color: "red" }}>&nbsp;*</span>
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
                    {validated.loaDetailsScope &&
                      !formData.loaDetails.scope &&
                      // <i>loa scope field is required</i>
                      throwRequired("LOA Scope")}
                  </Col>
                  {/* <Col>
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
                      max={getCurrentDate()}
                    />
                    {validated.loaDetailsCreationDate &&
                      !formData.loaDetails.creationDate &&
                      // <i>Loa creation date is required</i>
                      throwRequired("LOA Creation Date")}
                  </Col> */}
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
                      max={getCurrentDate()}
                    />
                    {validated.loaDetailsSignedDate &&
                      !formData.loaDetails.signedDate &&
                      // <i>loa signed date is required</i>
                      throwRequired("LOA Signed Date")}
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
                      Option <span style={{ color: "red" }}>&nbsp;</span>
                    </label>
                  </Col>
                  {selectedPlatformOption?.value === "name" && (
                    <Col>
                      <label htmlFor="platformName" className="new-form">
                        Name<span style={{ color: "red" }}>&nbsp;</span>
                      </label>
                    </Col>
                  )}
                  {selectedPlatformOption?.value === "bpcode" && (
                    <Col>
                      <label htmlFor="platformName" className="new-form">
                        BP Code<span style={{ color: "red" }}>&nbsp;</span>
                      </label>
                    </Col>
                  )}
                </Row>
                <Row>
                  <Col>
                    {/* platform selection */}
                    <Select
                      options={partnerSelectionOptionList}
                      // value={selectedPlatform}
                      defaultValue={partnerSelectionOptionList[0]}
                      onChange={setSelectedPlatformOption}
                      styles={customStyles}
                      isSearchable={false}
                    />
                  </Col>
                  {selectedPlatformOption?.value === "name" && (
                    <Col>
                      <Form.Group>
                        <Select
                          onChange={(newValue, type) =>
                            handleObjChange("platformName", newValue, type)
                          }
                          onInputChange={(newValue, type) =>
                            handleApiTypeBp(newValue, type, "Platform")
                          }
                          options={suggestionsBp}
                          value={platformName}
                          placeholder={"Search..."}
                          name="platformName"
                          isSearchable
                          isClearable
                          styles={customStyles}
                          components={{
                            DropdownIndicator: DropdownIndicatorCustoms,
                          }}
                          // noOptionsMessage={(props) => {
                          //   const { children, inputValue } = props;
                          //   const noOptions = suggestions.length === 0;

                          //   return (
                          //     noOptions && (
                          //       <span className="d-flex justify-content-between">
                          //         <i>No options found</i>{" "}
                          //         <Button
                          //           variant="primary"
                          //           size="sm"
                          //           href="https://niya.cma-cgm.com/login"
                          //           target="_blank"
                          //         >
                          //           Create New Platform
                          //         </Button>
                          //       </span>
                          //     )
                          //   );
                          // }}
                          noOptionsMessage={(props) => {
                          const noOptions = suggestions.length === 0;
                          return (
                            noOptions && (
                              <span className="d-flex justify-content-between">
                                <i>No options found</i>{" "}
                                <Button variant="primary" size="sm" href="https://niya-uat.cma-cgm.com/v2/partners/show/new" target="_blank">
                                  Create Partner 
                                </Button>
                              </span>
                            )
                          );
                        }}
                        />
                      </Form.Group>
                    </Col>
                  )}
                  {selectedPlatformOption?.value === "bpcode" && (
                    <Col>
                      {/* <InputGroup className="mb-3"> */}
                      {/* <Form.Control
                        as={"input"}
                        className="form-inputbox"
                        id="bpcode"
                        placeholder="Type or Paste here"
                        name="platformBpcode"
                        type="string"
                        value={inputBPCodeValue}
                        onChange={(e)=>handlePlatformBPInputChange(e)}
                        ref={inputRef}
                      /> */}
                      {/* <div className="input-group-append">
                        <span
                        className="input-group-text"
                        onClick={searchPlatformBPCode}
                        >
                        <IconSearch/>
                        </span>
                      </div>
                      <div className="input-group-append">
                        <span
                        className="input-group-text"
                        onClick={handlePaste}
                        >
                        <IconClipboard />
                        </span>
                      </div> */}
                      {/* </InputGroup> */}
                      <Select
                        onChange={(newValue, type) =>
                          handleObjChange("platformBPCode", newValue, type)
                        }
                        onInputChange={(newValue, type) =>
                          handleApiTypeBpCode(newValue, type, "Platform")
                        }
                        options={suggestionsBPCode}
                        value={platformCode}
                        placeholder={"Search..."}
                        name="platformBPCode"
                        isSearchable
                        isClearable
                        styles={customStyles}
                        components={{
                          DropdownIndicator: DropdownIndicatorCustoms,
                        }}
                        // ref={inputRef}
                      />
                    
                    </Col>
                  )}
                </Row>
                <Row className="mt-5">
                  {/* <label htmlFor="platformName" className="new-form">
                      Contacts
                    </label> */}
                </Row>
                <Row>
                  {/* table for select contact details */}
                  {isPlatformListLoading && (
                    <div className="d-flex justify-content-center">
                      <div className="loader"></div>
                    </div>
                  )}
                  {noProducts && isPlatformListLoading === false && (
                    <div>
                      <div className="d-flex justify-content-center mt-3">
                        No Platform Found in Cockpit.
                      </div>
                      {/* <div className="d-flex justify-content-center mt-3">
                        <Button>Create Platform</Button>
                      </div> */}
                    </div>
                  )}
                  {isExistingFormModal && noProducts === false && (
                    <div>
                      <Table className="table-vcenter mt-3">
                        <thead>
                          <tr>
                            <th></th>
                            <th>NAME</th>
                            <th>AP Code</th>
                            <th>Email</th>
                            <th>Status</th>
                            <th></th>
                          </tr>
                        </thead>
                        <tbody>
                          {currentItems.map((platform, index) => (
                            <React.Fragment key={`platform-${index}`}>
                              <tr
                                key={`platform-${index}`}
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
                                  <td>
                                    {handleCheckPlatformDetails(
                                      platform.contacts
                                    )}
                                  </td>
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
                                    View Products
                                  </Button>
                                </td>
                              </tr>
                              {viewPlatformProductsState &&
                                isProductDetailLoading &&
                                expandedRow === index && (
                                  // <div className="d-flex">
                                  <tr key={`expanded_platform-${index}`}>
                                    <td colSpan="6">
                                      <SkeletonLoading
                                        count={1}
                                        height={15.5}
                                        style={{ marginTop: "0rem" }}
                                        baseColor={"#f0f0f0"}
                                        highlightColor={"#e0e0e0"}
                                        width={"30%"}
                                      />
                                    </td>
                                  </tr>
                                  // </div>
                                )}

                              {viewPlatformProductsState &&
                                !isProductDetailLoading &&
                                expandedRow === index && (
                                  <tr
                                    key={`expanded_platform-${index}`}
                                    style={{ backgroundColor: "#e0e0e0" }}
                                  >
                                    <td colSpan="6">
                                      <div className={`badges-list`}>
                                        {platformInformationById?.authorizedApis
                                          .length > 0 && authorizedApi ? (
                                          // platformInformationById?.authorizedApis.map(
                                          //   (platform, platformIndex) => (
                                          //     <span
                                          //       key={`expanded_platform-${index}_${platformIndex}`}
                                          //       className="badge bg-blue text-blue-fg"
                                          //     >
                                          //       {platform.name}&nbsp;&nbsp;
                                          //       <Button
                                          //         variant="outline"
                                          //         size="sm"
                                          //         className="close-button"
                                          //         // onClick={() => handleBadgeRemove(platformIndex)}
                                          //           >
                                          //         &times;
                                          //         </Button>
                                          //     </span>
                                          //   )
                                          // )
                                          authorizedApi.map(
                                            (platform,platformIndex)=>(
                                            <span className="badge bg-blue text-blue-fg" key={`expanded_platform-${index}_${platformIndex}`} id={platformIndex}>
                                              {platform.name}&nbsp;&nbsp;
                                               <Button
                                                  variant="outline"
                                                  size="sm"
                                                  className="close-button"
                                                  onClick={() => handleAuthorizedApiRemove(platform.id)}
                                                    >
                                                  &times;
                                                  </Button>
                                            </span> 
                                          ))
                                        ) : (
                                          <span className="badge text-red-fg">
                                            No Products Found...
                                          </span>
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
                            <div>
                              <Pagination>
                                {[
                                  ...Array(
                                    Math.ceil(
                                      platformDetailsList.length /
                                        ITEMS_PER_PAGE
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
                    <Form.Control
                      as={"input"}
                      name="customerName"
                      value={formData.customerDetails.name}
                      disabled={formData.customerDetails.name || true}
                      required
                    ></Form.Control>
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
                  {/* <Col>
                    <label htmlFor="loaCreationDate" className="new-form">
                      LOA Creation Date
                    </label>
                  </Col> */}
                  <Col>
                    <label htmlFor="loaSignedDate" className="new-form">
                      LOA Signed Date
                    </label>
                  </Col>
                </Row>
                <Row>
                  {/*second row*/}
                  <Col>
                    {/* <Select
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
                    /> */}
                    <Form.Control
                      as={"input"}
                      name="customerName"
                      value={loaScopeLabel?.label}
                      disabled={true}
                    ></Form.Control>
                  </Col>
                  {/* <Col>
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
                  </Col> */}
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
                </Row>
                <Row className="mt-5">
                  {/*thrid row*/}
                  <Col>
                    <label htmlFor="loaScope" className="new-form">
                      Platform Name
                    </label>
                  </Col>
                  <Col>
                    <label htmlFor="loaSignedDate" className="new-form">
                      Platform Email
                    </label>
                  </Col>
                  <Col>
                    <label htmlFor="loaCreationDate" className="new-form">
                      Platform AP Code
                    </label>
                  </Col>
                  <Col>
                    <label htmlFor="platformBpCode" className="new-form">
                      Platform BP Codes 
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
                      value={formData.platform.name.split("(")[0]}
                      disabled={formData.platform.name || true}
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
                      value={formData.platform.email}
                      disabled={formData.platform.email || true}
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
                   <Col>
                    <Form.Control
                      as={"input"}
                      className="form-inputbox"
                      id="thirdPartyBpCode"
                      name="thirdPartyBpCode"
                      onChange={(e) => {
                        handleObjChange("thirdPartyBpCode", e.target.value);
                      }}
                      value={formData.platform.bpCode}
                      disabled={true}
                      required
                    />
                  </Col>
                </Row>
                <Row className="mt-5">
                  {/*fifth row*/}
                  
                  <Col>
                    <label htmlFor="platformproducts" className="new-form">
                      Platform products
                    </label>
                  </Col>
                </Row>
                <Row>
                  <Col>
                    {/* multiselectinput */}
                    {/* BUG */}

                    <div className={`badges-list`}>
                      {selectedPlatform &&
                        authorizedApi?.map(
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
          <Button type="btn" variant="primary" onClick={() => handleEditorSubmit()}>
            <span className="px-2">
              {stepCount >= 2 ? "Create" : "Next"}
            </span>
            {stepCount >=2 && isEnrichmentRequestLoading ? <Spinner animation="border" size="sm"/>: null}
          </Button>
        </Modal.Footer>
      </Modal>
      {/* {isExistingFormModal && <ExistingPartnerModal onClose={handleCloseModal} data={plaformDetailsFill}/>} */}
    </>
  );
};

export default NewEnrichmentForm;
