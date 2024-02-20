import React, { useState } from 'react';
import { useEnrichmentContext } from '../context/enrichmentContext/enrichmentContext';
import { toast } from "react-toastify";

const useHandleObjChange = () => {
  const [formData, setFormData] = useState({
    customerDetails: {},
    representativeDetails: {},
    loaDetails: {},
    platform: {},
  });

  const [nameLabel, setNameLabel] = useState('');
  const [scopeLabel, setScopeLabel] = useState('');
  const [loaSignedDate, setLoaSignedDate] = useState('');
  const [loaCreationDate, setLoaCreationDate] = useState('');
  const [platformNameLabel, setPlatformNameLabel] = useState('');
  const [platformCodeLabel, setPlatformCodeLabel] = useState('');
  const [noProducts, setNoProducts] = useState(false);
  const [exisitingFormModal, setExisitingFormModal] = useState(false);
  const [platformDetailsList, setPlatformDetailsList] = useState([]);
  const [platformDetailsCount, setPlatformDetailsCount] = useState(0);
  const [expandedRow, setExpandedRow] = useState(null);
  const [viewPlatformProductsState, setViewPlatformProductsState] = useState(false);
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
  const {handlePlaformDetailsList,clearPlatformDetailsById,getPlatformDetailsClear}=useEnrichmentContext()
    const updateValidation = (stateName, value) => {
    setValidated((prevState) => ({ ...prevState, [stateName]: value }));
  };
  const normalNotify = (message) => {
    toast(message);
  };
  const handleObjChange = (obj, newValue, type) => {
    console.log("name cma:", obj, newValue, type);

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
          break;
        case "platformDetails":
          console.log("platformDetails...", newValue, type);
          break

;
        case "platformProductDetails": {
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
              email: "",
              clientCockpitId: "",
            },
          });
          setNoProducts(false);

          // BUG
          clearPlatformDetailsById();
          setViewPlatformProductsState(false);
          setExpandedRow(null);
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

  return {
    handleObjChange,
    validated,
    nameLabel,
    scopeLabel,
    loaSignedDate,
    loaCreationDate,
    platformNameLabel,
    platformCodeLabel,
    noProducts,
    exisitingFormModal,
    platformDetailsList,
    platformDetailsCount,
    expandedRow,
    viewPlatformProductsState,
  };
};

export default useHandleObjChange;