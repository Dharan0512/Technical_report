import React, { useState, useEffect, useRef } from "react";
import {
  Modal,
  Row,
  Col,
  Button,
  Form,
  Table,
  Pagination,
  InputGroup,
  Dropdown,
} from "react-bootstrap";
import { useEnrichmentContext } from "../../context/enrichmentContext/enrichmentContext";
import {
  IconCircleXFilled,
  IconAlertOctagonFilled,
  IconAlertTriangleFilled,
  IconInfoCircleFilled,
  IconCircleCheckFilled,
  IconClipboard,
  IconSearch,
} from "@tabler/icons-react";
import Select, { components } from "react-select";
import { Alert, CustomAlert } from "../Common/Alert";
import ExistingPartnerModal from "./ExistingPartnerModal";
import {
  formatDateForNewEnrichmentLOA,
  getCurrentDate,
} from "../../utils/formatedDates";
import {
  DropdownIndicatorCustoms,
  noOptionsMessageCustoms,
} from "../../utils/reactSelectCustoms";
import { toast } from "react-toastify";
import SkeletonLoading from "../Common/SkeletonLoading";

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
  } = useEnrichmentContext();

  const [stepCount, setStepCount] = useState(0);
  const [isExistingFormModal, setExisitingFormModal] = useState(false);
  const [noProducts, setNoProducts] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [suggestionsBPCode, setSuggestionsBPCode] = useState([]);
  const [nameLabel, setNameLabel] = useState({});
  const [platformName, setPlatformNameLabel] = useState([]);
  const [platformCode, setPlatformCodeLabel] = useState([]);
  const [loaScopeLabel, setScopeLabel] = useState([]);
  const [filterType, setFilterType] = useState(null);
  const [inputValue, setInputValue] = useState("");
  const [inputBPCodeValue, setInputBPCodeValue] = useState("");
  const inputRef = useRef(null);
  const [viewPlatformProductsState, setViewPlatformProductsState] =
    useState(false);

  const [throwAlert, setThrowAlert] = useState(false);

  const [loaSignedDate, setLoaSignedDate] = useState("");
  const [loaCreationDate, setLoaCreationDate] = useState("");

  // handle radio
  const [selectedPlatform, setSelectedPlatform] = useState(null);
  const [expandedRow, setExpandedRow] = useState(null);

  // errors
  const [validated, setValidated] = useState({
    name: false,
    representativeName: false,
    representativeEmail: false,
    loaDetailsScope: false,
    loaDetailsSignedDate: false,
    loaDetailsCreationDate: false,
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
  const notify = (message) => {
    toast(message);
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
      formData.loaDetails.signedDate &&
      formData.loaDetails.creationDate
    );
  };

  const checkMandatoryFields2 = () => {
    const validationCheck = formData.platform;
    if (!validationCheck.name) {
      updateValidation("platformName", true);
    } else {
      updateValidation("platformName", false);
    }
    if (!validationCheck.apCode) {
      updateValidation("platformApcode", true);
    } else {
      updateValidation("platformApcode", false);
    }
    if (!validationCheck.clientCockpitId) {
      updateValidation("platformCockpitId", true);
    } else {
      updateValidation("platformCockpitId", false);
    }

    return (
      formData.platform.name &&
      formData.platform.apCode &&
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
    console.log("isTechnical details", isTechnical);
    console.log("isTechnical ", findContacts);
    return isTechnical ? <td>{isTechnical.email}</td> : "-";
  };

  const handleEditorSubmit = async (e) => {
    // e.preventDefault();
    if (stepCount <= 1) {
      const mandatoryFieldsFilled = checkMandatoryFields();
      const mandatoryFieldsFilled2 = checkMandatoryFields();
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
        notify("Mandatory fields are not filled");
        // setThrowAlert(true);
      }
    } else if (stepCount === 2) {
      // submit
      const newId = await createNewEnrichmentRequest(formData);
      console.log("newId", newId);
      // async code
      notify("Enrichment request created successfully");
      await onClose();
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

  const handleApiTypeBpCode = (input, meta, type) => {
    console.log("handleApiTypeBpCode", input, meta, type);
    setFilterType(type);
    setInputValue(input);
    //get the additional details with get platform details list
    if (input.length > 10) {
      ProjectSearchFilterBpCode(inputValue, filterType);
    }
  };
  // 0007221585

  const handleChanges = (newValue, type) => {
    console.log("handleChanges", newValue, type);

    handleChangeNewFormInput({
      value: type.action === "clear" ? "" : newValue.value,
      type: type.action === "clear" ? "name" : newValue.label,
    });
  };

  const partnerSelectionOptionList = [{
    value:"red",
    label:"blue"
  },{value:"blue",label:"red"}]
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

  const handlePlaformDetailsListBPCode = (query) => {
    getPlatformProductDetailsByBPCode(query);
  };

  // const handleObjChange = (obj, newValue, type) => {
  //   console.log("name:", obj, newValue, type);
  //   // -------------
  //   const containSpecialChar = (inputValue) => {
  //     /[ `!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/.test(inputValue);
  //   };
  //   if (newValue !== null && typeof newValue !== "undefined") {
  //     switch (obj) {
  //       case "name":
  //         console.log("setData", newValue.label, newValue.value);
  //         setFormData({
  //           ...formData,
  //           customerDetails: {
  //             ...formData.customerDetails,
  //             name: newValue.label,
  //             bpCode: newValue.value,
  //           },
  //         });
  //         setNameLabel(newValue);
  //         break;
  //       case "officeRegNumber":
  //         setFormData({
  //           ...formData,
  //           customerDetails: {
  //             ...formData.customerDetails,
  //             officeRegNumber: newValue,
  //           },
  //         });
  //         break;
  //       case "representativeName":
  //         containSpecialChar(newValue);
  //         setFormData({
  //           ...formData,
  //           representativeDetails: {
  //             ...formData.representativeDetails,
  //             name: newValue,
  //           },
  //         });
  //         break;
  //       case "representativeEmail":
  //         setFormData({
  //           ...formData,
  //           representativeDetails: {
  //             ...formData.representativeDetails,
  //             email: newValue,
  //           },
  //         });
  //         break;
  //       case "loaScope":
  //         setFormData({
  //           ...formData,
  //           loaDetails: {
  //             ...formData.loaDetails,
  //             scope:
  //               newValue.value > 0 ? parseInt(newValue.value) : parseInt(0),
  //           },
  //         });
  //         setScopeLabel(newValue);
  //         break;
  //       case "loaSignedDate":
  //         console.log("loaSigned Date working");
  //         setFormData({
  //           ...formData,
  //           loaDetails: {
  //             ...formData.loaDetails,
  //             signedDate: newValue,
  //           },
  //         });
  //         setLoaSignedDate(newValue);
  //         break;
  //       case "loaCreationDate":
  //         console.log("loaCreation Date working");
  //         setFormData({
  //           ...formData,
  //           loaDetails: {
  //             ...formData.loaDetails,
  //             creationDate: newValue,
  //           },
  //         });
  //         setLoaCreationDate(newValue);
  //         break;
  //       // page 2
  //       case "platformName":
  //         console.log("set platformName Data", newValue.label, newValue.value);
  //         handlePlaformDetailsList(newValue);
  //         setFormData({
  //           ...formData,
  //           platform: {
  //             ...formData.platform.name,
  //             name: newValue.label,
  //           },
  //         });
  //         setPlatformNameLabel(newValue);
  //         console.log("is it running...", platformDetailsCount);

  //         // setTimeout(() => {
  //         if (platformDetailsList.length === 0) {
  //           console.log("no data found", platformDetailsList);
  //           setNoProducts(true);
  //         } else if (
  //           platformDetailsList.length > 0 &&
  //           platformDetailsCount > 0
  //         ) {
  //           console.log("yes it is", platformDetailsCount, platformDetailsList);
  //           setExisitingFormModal(true);
  //           setNoProducts(false);
  //         }
  //         // }, 2000);

  //         break;
  //       case "platformBPCode":
  //         // Enter BP Code for search products
  //         console.log("platformBPCode...", newValue);
  //         if(newValue !== "" && newValue.length === 9){
  //           console.log("platformBPCode if", newValue);
  //           handlePlaformDetailsListBPCode({value:newValue,label:""})
  //         }else{
  //           console.log('call notify')
  //           setNoProducts(false);
  //           setExisitingFormModal(false);
  //           notify("Enter BP Code for search products")
  //         }

  //         if (
  //           platformDetailsList.length > 0 &&
  //           platformDetailsCount > 0
  //         ) {
  //           setExisitingFormModal(false);
  //           setNoProducts(false);
  //         }

  //         // handlePlaformDetailsListBPCode({value:newValue,label:""})
  //         break;

  //       case "platformDetails":
  //         console.log("platformDetails...", newValue, type);
  //         break;
  //       case "platformProductDetails":
  //         // authenticationapi
  //         const getProjectLead = newValue.authorizedApis.map(
  //           (item) => item.projectLead
  //         );
  //         const projectLeadValues = getProjectLead.join(",");
  //         setFormData({
  //           ...formData,
  //           platform: {
  //             ...formData.platform,
  //             name: newValue.name,
  //             products: newValue.authorizedApis,
  //             apCode: newValue.applicativePartnerCode,
  //             email:
  //               newValue.contacts.length > 1 ? newValue.contacts[0].email : "",
  //             clientCockpitId: newValue.id,
  //           },
  //           projectTeamDetails: {
  //             leads: projectLeadValues,
  //             teams: "1001,1002",
  //           },
  //         });
  //         break;

  //       default:
  //         return 1;
  //     }
  //   } else {
  //     // Handle null or undefined case
  //     switch (obj) {
  //       case "name":
  //         setFormData({
  //           ...formData,
  //           customerDetails: {
  //             ...formData.customerDetails,
  //             bpCode: "",
  //           },
  //         });
  //         setNameLabel("");
  //         break;
  //       case "officeRegNumber":
  //         setFormData({
  //           ...formData,
  //           customerDetails: {
  //             ...formData.customerDetails,
  //             officeRegNumber: "",
  //           },
  //         });
  //         break;
  //       case "representativeName":
  //         setFormData({
  //           ...formData,
  //           representativeDetails: {
  //             ...formData.representativeDetails,
  //             name: "",
  //           },
  //         });
  //         break;
  //       case "representativeEmail":
  //         setFormData({
  //           ...formData,
  //           representativeDetails: {
  //             ...formData.representativeDetails,
  //             email: "",
  //           },
  //         });
  //         break;
  //       case "platformName":
  //         setFormData({
  //           ...formData,
  //           platform: {
  //             ...formData.platform,
  //             name: "",
  //           },
  //         });
  //         getPlatformDetailsClear();
  //         setPlatformNameLabel("");
  //         setExisitingFormModal(false);
  //         setNoProducts(false);
  //         // BUG here view products also set to empty
  //         break;
  //       case "platformBPCode":
  //         getPlatformDetailsClear();
  //         setNoProducts(false);
  //         setExisitingFormModal(false);
  //         break;
  //       case "loaScope":
  //         setScopeLabel("");
  //         break;
  //       default:
  //         return 1;
  //     }
  //   }
  //   // -------------
  // };
  const handleObjChange = (obj, newValue, type) => {
    console.log("name:", obj, newValue, type);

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
        notify("Enter BP Code for search products");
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
          handlePlaformDetailsList(newValue);
          updatePlatform({ name: newValue.label });
          setPlatformNameLabel(newValue);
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
        case "platformBPCode":
          console.log("platformBPCode...", newValue);
          handlePlaformDetailsList(newValue);
          updatePlatform({ name: newValue.value });
          setPlatformCodeLabel(newValue);
          if (platformDetailsList.length === 0) {
            setNoProducts(true);
          } else if (
            platformDetailsList.length > 0 &&
            platformDetailsCount > 0
          ) {
            setExisitingFormModal(true);
            setNoProducts(false);
          }
          // if (newValue !== "" && newValue.length === 9) {
          //   handlePlaformDetailsListBPCode({ value: newValue, label: "" });
          // } else {
          //   console.log("call notify");
          //   setNoProducts(false);
          //   setExisitingFormModal(false);
          //   notify("Enter BP Code for search products");
          // }
          // if (platformDetailsList.length > 0 && platformDetailsCount > 0) {
          //   setExisitingFormModal(false);
          //   setNoProducts(false);
          // }

          break;
        case "platformDetails":
          console.log("platformDetails...", newValue, type);
          break;
        case "platformProductDetails":
          const getProjectLead = newValue.authorizedApis.map(
            (item) => item.projectLead
          );
          const projectLeadValues = getProjectLead.join(",");
          updateFormData({
            platform: {
              name: newValue.name,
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
              email: "",
              clientCockpitId: "",
            },
          });
          setNoProducts(false);

          // BUG
          clearPlatformDetailsById();
          setViewPlatformProductsState(false);
          setExpandedRow(null)
          break;
        case "platformBPCode":
          getPlatformDetailsClear();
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
          // BUG
          clearPlatformDetailsById();
          setExpandedRow(null)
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
    return { value: id.partner.code, label: id.nameWithBpCode };
  });

  const ProjectPartnerSuggestionsBPCode = projectFilterPartnerCode.map((id) => {
    return { value: id.name, label: id.partner.code };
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

    // handleViewEnrichmentPartners(e, index);
    setTimeout(() => {
      handleObjChange("platformProductDetails", platformInformationById);
    }, 2000);
  };

  const handlePlatformBPInputChange = (e) => {
    setInputBPCodeValue(e.target.value);
  };

  const searchPlatformBPCode = () => {
    handleObjChange("platformBPCode", inputBPCodeValue);
  };

  const handlePaste = () => {
    navigator.clipboard.readText().then((text) => {
      setInputBPCodeValue(text);
      // handleApiTypeBpCode(newValue, type, "Platform")
    });
  };

  useEffect(() => {
    if (inputValue.length >= 3) {
      setSuggestions(ProjectPartnerSuggestions);
    }
    if (inputValue.length >= 10) {
      setSuggestionsBPCode(ProjectPartnerSuggestionsBPCode);
    }
    if (inputValue.length < 3) {
      setSuggestions([]);
    }
    if (inputValue.length < 9) {
      setSuggestionsBPCode([]);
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
    // NOTE
    // if (isPlatformListLoading === true) {
    if (isPlatformListLoading === false && platformDetailsCount > 0) {
      setExisitingFormModal(true);
      setNoProducts(false);
    }
    if (isProductDetailLoading === false) {
      setViewPlatformProductsState(true);
    }
    // if (isPlatformProductsLoading === true) {
    //   setViewPlatformProductsState(true);
    // }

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
                      <span style={{ color: "red" }}>&nbsp;*</span>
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
                                  Create Customer
                                </Button>
                              </span>
                            )
                          );
                        }}
                      />
                    </Form.Group>
                    {validated.name &&
                      formData.customerDetails.name.length < 1 && (
                        <i>Customer Name is required</i>
                      )}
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
                      <span style={{ color: "red" }}>&nbsp;*</span>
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
                    {validated.representativeName &&
                      formData.representativeDetails.name.length < 1 && (
                        <i>Rep name field is required</i>
                      )}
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
                      formData.representativeDetails.email.length < 1 && (
                        <i>Rep email field is required</i>
                      )}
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
                  <Col>
                    <label htmlFor="loaCreationDate" className="new-form">
                      LOA Creation Date
                    </label>
                  </Col>
                  <Col>
                    <label htmlFor="loaSignedDate" className="new-form">
                      LOA Signed Date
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
                      !formData.loaDetails.scope && (
                        <i>loa scope field is required</i>
                      )}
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
                      max={getCurrentDate()}
                    />
                    {validated.loaDetailsCreationDate &&
                      !formData.loaDetails.creationDate && (
                        <i>Loa creation date is required</i>
                      )}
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
                      max={getCurrentDate()}
                    />
                    {validated.loaDetailsSignedDate &&
                      !formData.loaDetails.signedDate && (
                        <i>loa signed date is required</i>
                      )}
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
                      Option 
                      <span style={{ color: "red" }}>&nbsp;</span>
                    </label>
                  </Col>
                  <Col>
                    <label htmlFor="platformName" className="new-form">
                      Name
                      <span style={{ color: "red" }}>&nbsp;</span>
                    </label>
                  </Col>
                  <Col>
                    <label htmlFor="platformName" className="new-form">
                      BP Code
                      <span style={{ color: "red" }}>&nbsp;</span>
                    </label>
                  </Col>
                </Row>
                <Row>
                  <Col>
                  {/* Build */}
                    <Select
                      options={partnerSelectionOptionList} 
                      value={selectedPlatform}
                      styles={customStyles}
                    />
                  </Col>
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
                      />
                    </Form.Group>
                  </Col>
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
                    {/* <div className="input-group-append">
                        <span
                        className="input-group-text"
                        onClick={handlePaste}
                        >
                        <IconClipboard />
                        </span>
                      </div>  */}
                  </Col>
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
                    <div className="d-flex justify-content-center mt-3">
                      No Platform Found in Cockpit.
                    </div>
                  )}
                  {isExistingFormModal && noProducts === false && (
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
                                  <td>
                                    {handleCheckPlatformDetails(
                                      platform.contacts
                                    )}
                                  </td>
                                ) : (
                                  //   platform.contacts.find((d, contactIndex) => {
                                  //   <td key={contactIndex}>
                                  //       {d.role === "Technical" ? d.email : "-"}
                                  //     </td>
                                  // })

                                  // platform.contacts.filter((d,contactIndex)=>{
                                  //   if(d.role === "Technical"){
                                  //     return (<td key={contactIndex}>{d.role}</td>)
                                  //   }
                                  //   return "-"
                                  // })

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
                              {/* BUG: */}
                              {viewPlatformProductsState &&
                                isProductDetailLoading &&
                                expandedRow === index && (
                                  // <div className="d-flex">
                                  <tr key={`expanded_${index}`}>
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
                                  <tr key={`expanded_${index}`}>
                                    <td colSpan="6">
                                      <div className={`badges-list`}>
                                        {platformInformationById?.authorizedApis
                                          .length > 0 ? (
                                          platformInformationById?.authorizedApis.map(
                                            (platform, platformIndex) => (
                                              <span
                                                key={`expanded_${index}_${platformIndex}`}
                                                className="badge bg-blue text-blue-fg"
                                              >
                                                {platform.name}
                                              </span>
                                            )
                                          )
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
                  <Col>
                    <label htmlFor="loaCreationDate" className="new-form">
                      LOA Creation Date
                    </label>
                  </Col>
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
                      value={formData.platform.name}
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
                      {selectedPlatform &&
                        platformInformationById.authorizedApis.map(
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
