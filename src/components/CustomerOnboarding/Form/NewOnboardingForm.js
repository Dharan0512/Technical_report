import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import CustomModal from "../../Common/Modal/CustomModal";
import CustomModalTitle from "../../Common/Modal/CustomModalTitle";
import CustomModalBody from "../../Common/Modal/CustomModalBody";
import { Form, Row, Col, Button, Table, Spinner } from "react-bootstrap";
import PartnerFormField from "../../Common/FormFields/PartnerFormField";
import { REDIRECTDOMAIN } from "../../../context/globalContext/redirectContext";
import FormInputField from "../../Common/FormFields/FormInputField";
import { useBoardingContext } from "../../../context/customerOnboardingContext/onBoardingContext";
import TableHead from "../../Common/Tables/TableHead";
import {
  IconSquareRoundedPlusFilled,
  IconInfoCircle,
  IconSquareRoundedMinusFilled,
} from "@tabler/icons-react";
// import CustomDropdown from '../../Common/Dropdown/CustomDropdown';
import CustomDropdown from "../../Common/Dropdown/CustomDropdown";
import usePagination from "../../../CustomHooks/usePagination";
import Pagination from "../../Common/Tables/Pagination";
import CustomDateInputCustOnboard from "../../Common/FormFields/CustomDateInputCustOnboard";
import CustomCountrySelect from "../../Common/FormFields/CustomCountrySelect";
import CustomTextAreaField from "../../Common/FormFields/CustomTextAreaField";
import { getUserId } from "../../Common/utils/localStorage";
import styled from "styled-components";
import { toast } from "react-toastify";
import { CustomSelectButton } from "../../Common/FormFields";
import _ from "lodash";
const currentDomain = REDIRECTDOMAIN;

const NewOnboardingForm = ({ onClose, isEditForm = false }) => {
  const navigate = useNavigate();

  const stepOneRef = useRef(false);
  const stepTwoRef = useRef(false);
  const stepThreeRef = useRef(false);
  const {
    cockpitPartnerDetailsLoading,
    getOnboardingPartnersFilterList,
    onboardingPartnerFilterSuggestionsList,
    isOnboardingPartnerLoading,
    getPartnerDetailsFromCockpit,
    cockpitPartnerDetailsPRODList,
    cockpitPartnerDetailsUATList,
    getCountryFilterList,
    countryFilterSuggestionsList,
    getEcomROFilterList,
    eComROFilterSuggestionsList,
    getOnboardingPackageList,
    isOnboardingProductsPackageListLoading,
    onboardingPackageList,
    createNewOnboardingRequest,
    isNewOnboardingRequestLoading,
    newOnboardingRequestId,
    setColor,
    getOnboardingPartnersFormFilterList,
  } = useBoardingContext();
  const [stepCount, setStepCount] = useState(0);
  const [formData, setFormData] = useState({
    userId: getUserId(),
    customerQuota: "500",
    ecommerceRo: false,
    contacts: [{ contactType: "Technical", contactName: "", contactEmail: "" }],
    packages: [],
  });
  // check validation
  const [validated, setValidated] = useState({
    partnerId: false,
    sourceId: null,
    requestDate: null,
    validatedDate: null,
    ecommerceRo: false,
    roContact: false,
    customerName: "",
    country: false,
    comments: "",
    cockpitClientIdProd: "",
    cockpitClientIdUat: "",
    applicativePartnerCodeProd: "",
    applicativePartnerCodeUat: "",
    customerQuota: false, // Assuming customer quota as a numeric field
    userId: getUserId(), // Assuming userId can also be nullable
    // contacts: [
    //   {
    //     contactType: "",
    //     contactName: "",
    //     contactEmail: "",
    //   },
    // ],
    contacts: false,
    packages: false,
  });

  const [selectedCheckboxProd, setSelectedCheckBoxProd] = useState(null);
  const [selectedCheckboxUat, setSelectedCheckBoxUat] = useState(null);

  const [partnerModal, setPartnerModal] = useState(false);
  const [activeTab, setActiveTab] = useState("1");
  const [currentPage, setCurrentPage] = useState(1);
  const [rows, setRows] = useState([
    {
      contactType: { value: "Technical", label: "Technical" },
      contactName: "",
      contactEmail: "",
    },
  ]);

  // debouce api list:
  const debouncedGetOnboardingPartnersFilterList = _.debounce(getOnboardingPartnersFormFilterList, 400);
  let partnerFilterOptions = onboardingPartnerFilterSuggestionsList.map(
    (id) => {
      return {
        value: id.name,
        label: id.name,
        partnerCode: id?.partner?.code,
        partnerId: id.id,
      };
    }
  );
  const countryOptions = countryFilterSuggestionsList?.map((id) => {
    return { value: id?.countryCode, label: id?.countryName };
  });
  const eComROOptions = eComROFilterSuggestionsList?.map((id) => {
    return { value: id?.ro, label: id?.ro, email: id.roApiContactEmail };
  });
  const contactTypeSuggestions = [
    { label: "Technical", value: "Technical" },
    { label: "Commerical", value: "Commerical" },
    { label: "Others", value: "Others" },
  ];

  const [partnerNameValue, setPartnerNameValue] = useState({});
  const [cockpitProdName, setCockpitProdName] = useState("");
  const [cockpitUatName, setCockpitUatName] = useState("");
  const [eCommerceRO, seteCommerceRO] = useState({});
  const [countryValue, setCountryValue] = useState({});
  const [statusValue, setStatusValue] = useState({});
  const [categoryValue, setCategoryDropdownValue] = useState({});
  const [expanded, setExpanded] = useState(false);
  const [isSelectAll, setIsSelectAll] = useState(true);
  const [selectedOffer, setSelectedOffer] = useState({});
  const [selectedProducts, setSelectedProducts] = useState([]);

  const handleViewProductsClick = (index, selectAll, product) => {
    // console.log("index check", index, selectAll, product, expanded);
    if (selectAll && expanded?.[index] !== true) {
      setExpanded((prev) => ({ ...prev, [index]: true }));
      // make the select all de-select
      setIsSelectAll((prev) => ({ ...prev, [index]: true }));
      const { packageId, packageName, offers, products } = product;
      handleValueChange(
        "packageName",
        {
          value: packageName,
          label: "packageName",
          id: packageId,
          offers: offers,
        },
        { action: "select-option", name: "packageName" }
      );
      // handleSelectAll(true, product)
    } else {
      // Handle the "Deselect All" logic
      // setIsSelectAll(true)
      setExpanded((prev) => ({
        ...prev,
        [index]: false, // Set this index to false
      }));
      const { packageId, packageName, offers, products } = product;
      handleValueChange(
        "packageName",
        {
          value: packageName,
          label: "packageName",
          id: packageId,
          offers: offers,
        },
        { action: "clear", name: "packageName" }
      );
    }
  };

  const handlePackageSelection = (packageData, isSelected) => {
    if (isSelected) {
      setFormData((prev) => ({
        ...prev,
        packages: [
          ...prev.packages,
          {
            id: packageData.packageId,
            packageName: packageData.packageName,
            offer: "",
            offerComments: "",
            products: [],
          },
        ],
      }));

      setExpanded((prev) => ({
        ...prev,
        [packageData.packageId]: true,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        packages: prev.packages.filter(
          (pkg) => pkg.id !== packageData.packageId
        ),
      }));

      setExpanded((prev) => ({
        ...prev,
        [packageData.packageId]: false,
      }));
      setSelectedOffer((prev) => {
        const newState = { ...prev };
        delete newState[packageData.packageId];
        return newState || [];
      });
      setSelectedProducts((prev) => {
        if (!Array.isArray(prev)) prev = [];
        return prev.filter(
          (productId) => !packageData.products.some((p) => p.id === productId)
        );
      });
    }
  };

  const handleOfferSelection = (pack, offer) => {
    // If no offer is selected (or deselected), remove the package from state
    if (!offer || offer.id === 0) {
      setFormData((prev) => ({
        ...prev,
        packages: prev.packages.filter((pkg) => pkg.id !== pack.packageId), // Remove package
      }));

      setSelectedOffer((prev) => {
        const newState = { ...prev };
        delete newState[pack.packageId]; // Remove selected offer
        return newState;
      });

      setExpanded((prev) => ({
        ...prev,
        [pack.packageId]: false, // Collapse package
      }));

      return;
    }

    // Ensure we keep existing packages and update only the relevant one
    setFormData((prev) => {
      const updatedPackages = prev.packages.map((pkg) =>
        pkg.id === pack.packageId
          ? {
              ...pkg,
              offer: offer.offerName,
              offerComments:
                offer.rateLimit ||
                `Consumption limit ${offer.consumptionLimit}`,
              // products: []
            }
          : pkg
      );

      // If package is not present, add it
      if (!prev.packages.some((pkg) => pkg.id === pack.packageId)) {
        updatedPackages.push({
          id: pack.packageId,
          packageName: pack.packageName,
          offer: offer.offerName,
          offerComments:
            offer.rateLimit || `Consumption limit ${offer.consumptionLimit}`,
          products: [],
        });
      }

      return {
        ...prev,
        packages: updatedPackages,
      };
    });

    // Properly update `selectedOffer` state
    setSelectedOffer((prev) => ({
      ...prev,
      [pack.packageId]: { id: offer.id },
    }));

    // Expand the package section
    setExpanded((prev) => ({
      ...prev,
      [pack.packageId]: true,
    }));
  };

  const handleSelectDeSelectPackage = (packageId, product) => {
    setIsSelectAll((prev) => ({
      ...prev,
      [packageId]: !prev[packageId], // Set this index to false
    }));
    handleSelectAll(!isSelectAll[packageId], product);
  };

  // Handle Select All / Deselect All
  const handleSelectAll = (selectAll, product) => {
    // console.log("selectAll",product,selectAll)
    if (selectAll) {
      // Select all product IDs
      // get all the isProductAcitve Ids
      const allProductIds = product?.products.filter((product)=> product.isProductActive === "N").map((product) => product.id);
      // filter from the product list
      const filteredProducts = product?.products.filter(product => 
        allProductIds.includes(product.id)
      );
      // used to highlight the selected products
      setSelectedProducts((prev) => [...prev, ...allProductIds]);
      // console.log("select...",allProductIds);

      handleValueChange(
        "products",
        {
          value: "",
          label: "products",
          package: product,
          product: filteredProducts, //filtered products
        },
        { action: "select-option", name: "products" }
      );
    } else {
      const deselectedProductIds = product?.products.map(
        (product) => product.id
      );
      setSelectedProducts((prev) =>
        prev.filter((id) => !deselectedProductIds.includes(id))
      );
      handleValueChange(
        "products",
        {
          value: "",
          label: "products",
          package: product,
          product: product.products,
        },
        { action: "clear", name: "products" }
      );
      // console.log("deselect...",deselectedProductIds);
    }
  };

  let totalCountPROD = cockpitPartnerDetailsPRODList.clientDetails?.length || 1;
  let totalCountUAT = cockpitPartnerDetailsUATList.clientDetails?.length || 1;

  const pageSize = 5;
  const paginationRangePROD = usePagination({
    totalCount: totalCountPROD,
    pageSize,
    currentPage,
  });
  const paginationRangeUAT = usePagination({
    totalCount: totalCountUAT,
    pageSize,
    currentPage,
  });

  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentDataPROD = cockpitPartnerDetailsPRODList.clientDetails?.slice(
    startIndex,
    endIndex
  );
  const currentDataUAT = cockpitPartnerDetailsUATList.clientDetails?.slice(
    startIndex,
    endIndex
  );

  //find equivalents table header
  const headerConstant = [
    "",
    "PARTNER",
    "AP CODE",
    "BP CODE",
    "CATEGORY",
    "STATUS",
  ];

  const fetchDataFromApi = ({ rangeValue }) => {
    getPartnerDetailsFromCockpit({}, rangeValue);
  };
  const handlePageClick = (e) => {
    // console.log("handlePageClick", e);
    const pageValue = parseInt(e);
    if (!isNaN(pageValue)) {
      let lowerBound;
      let upperBound;
      if (pageValue) {
        lowerBound = (pageValue - 1) * 8;
        upperBound = pageValue * 8 - 1;
      }

      let rangeStr = `${lowerBound}-${upperBound}`;
      // setRange(rangeStr);

      setCurrentPage(pageValue);
      fetchDataFromApi({ rangeValue: rangeStr });
    }
  };

  const normalNotify = (message) => {
    toast(message);
  };
  const AUTOCLOSE = 3000;
  const successNotify = (message) => {
    toast.success(message, { theme: "colored", autoClose: AUTOCLOSE });
  };

  const errorNotify = (message) => {
    toast.error(message, { theme: "colored", autoClose: AUTOCLOSE });
  };

  const handleGoToFirstPage = () => {
    setCurrentPage(1);
  };

  const handleGoToLastPage = () => {
    // setCurrentPage(Math.ceil(totalCount / itemsPerPage));
  };
  // -------------------
  const handlePrev = () => {
    if (stepCount > 0) {
      setStepCount((prev) => {
        return prev - 1;
      });
    }
  };
  const handleNext = async (e) => {
    if (stepCount === 0) {
      // handleSubmit()
      const checkRequetedDate =
        new Date(formData?.requestDate) <= new Date(formData?.validatedDate);
      const checkValidatedDate =
        new Date(formData?.validatedDate) >= new Date(formData?.requestDate);
      const mandatoryFieldsFilled = checkMandatoryFieldsStepOne();
      if (mandatoryFieldsFilled && checkRequetedDate && checkValidatedDate) {
        setStepCount((prev) => prev + 1);
        return;
      } else {
        if (!checkRequetedDate) {
          errorNotify(
            "Requested Date should not be later than the Validated Date."
          );
          return;
        } else if (!checkValidatedDate) {
          errorNotify(
            "Validated Date should not be earlier than the Requested Date."
          );
          return;
        } else {
          errorNotify("Mandatory fields are not filled in for Step 1");
          return;
        }
      }
    }

    if (stepCount === 1) {
      const mandatoryFieldsFilled2 = checkMandatoryFieldsStepTwo();
      if (mandatoryFieldsFilled2) {
        setStepCount((prev) => prev + 1);
        return;
      } else {
        errorNotify("Mandatory fields are not filled in for Step 2");
        return;
      }
    }

    if (stepCount === 2) {
      // console.log("handleNext for Step 3",stepCount);
      const mandatoryFieldsFilled3 = checkMandatoryFieldStepThree();
      if (mandatoryFieldsFilled3) {
        await handleSubmit(e); // Call submit only if all fields are valid
      } else {
        const allPackagesHaveOffer = formData.packages.every(
          (pkg) => pkg.offer && pkg.offer.trim() !== ""
        );
        if (formData.packages.length < 1) {
          errorNotify("A Package need to selected");
        } else if (!allPackagesHaveOffer) {
          errorNotify("A Offer need to selected");
        } else {
          errorNotify("A Product need to selected");
        }
        return;
      }
    }
  };
  const handleCloseRedirectNav = () => {
    onClose();
    navigate("/v2/b2b-onboarding");
  };

  const handleClosePartnerModal = () => {
    setCurrentPage(1);
    setPartnerModal(false);
  };

  const handleTabSelect = (str) => {
    setActiveTab(str.target.id);
  };
  const ensureContactRowExists = (contacts, index) => {
    if (contacts.length > index) return contacts;
    const newRows = Array.from({ length: index - contacts.length + 1 }, () => ({
      contactType: "",
      contactName: "",
      contactEmail: "",
    }));
    return [...contacts, ...newRows];
  };
  const ensurePackageRowExists = (contacts, id) => {
    const index = contacts.findIndex((contact) => contact.id === id);

    if (index !== -1) return contacts; // Row exists, return as is

    // If the row doesn't exist, add a new row at the end with an empty package structure
    const newRows = [
      {
        id: id,
        packageName: "",
        offer: "",
        offerComments: "",
      },
    ];

    return [...contacts, ...newRows];
  };

  const addProductsToPackage = (
    formData,
    packageName,
    newProducts,
    setFormData
  ) => {
    const packageIndex = formData.packages.findIndex(
      (pkg) => pkg.packageName === packageName
    );

    if (packageIndex !== -1) {
      // Get the current products in the package
      const currentProducts = formData.packages[packageIndex].products || [];

      // Filter out new products that already exist based on their id
      const filteredNewProducts = Array.isArray(newProducts)
        ? newProducts.filter(
            (newProduct) =>
              !currentProducts.some((product) => product.id === newProduct.id)
          )
        : currentProducts.some((product) => product.id === newProducts.id)
        ? [] // If the product already exists, don't add
        : [newProducts];

      // Create a new version of formData with updated packages
      const updatedPackages = formData.packages.map((pkg, index) =>
        index === packageIndex
          ? {
              ...pkg,
              products: [...currentProducts, ...filteredNewProducts], // Add only the filtered products
            }
          : pkg
      );

      // console.log("updatedPackages:", updatedPackages);

      // Set the updated formData
      setFormData({
        ...formData,
        packages: updatedPackages,
      });
    } else {
      console.warn(`Package with name "${packageName}" not found.`);
    }
  };

  const removeProductsFromPackage = (
    formData,
    packageName,
    newProducts,
    setFormData
  ) => {
    // console.log("--- lookup removeproducts fun ----");
    // console.log("packageName:", packageName, "newProducts:", newProducts);

    const packageIndex = formData.packages.findIndex(
      (pkg) => pkg.packageName === packageName
    );

    // console.log("packageIndex:", packageIndex);

    if (packageIndex !== -1) {
      // Get the current products in the package
      const currentProducts = formData.packages[packageIndex].products || [];

      // Filter out the products that need to be removed
      const filteredProducts = Array.isArray(newProducts)
        ? currentProducts.filter(
            (product) =>
              !newProducts.some((newProduct) => newProduct.id === product.id)
          )
        : currentProducts.filter((product) => product.id !== newProducts.id);

      // Create a new version of formData with updated packages
      const updatedPackages = formData.packages.map((pkg, index) =>
        index === packageIndex
          ? {
              ...pkg,
              products: filteredProducts, // Only keep products that are not in newProducts
            }
          : pkg
      );

      // console.log("updatedPackages:", updatedPackages);

      // Set the updated formData
      setFormData({
        ...formData,
        packages: updatedPackages,
      });
    } else {
      console.warn(`Package with name "${packageName}" not found.`);
    }
  };

  const updateValidation = (stateName, value) => {
    setValidated((prevState) => ({ ...prevState, [stateName]: value }));
  };
  const checkMandatoryFieldsStepOne = () => {
    if (!formData?.partnerId) {
      updateValidation("partnerId", true);
    } else {
      updateValidation("partnerId", false);
    }

    if (
      !formData.requestDate ||
      (formData.validatedDate &&
        new Date(formData.requestDate) > new Date(formData.validatedDate))
    ) {
      updateValidation("requestDate", true);
    } else {
      updateValidation("requestDate", false);
    }

    if (
      !formData.validatedDate ||
      (formData.requestDate &&
        new Date(formData.validatedDate) < new Date(formData.requestDate))
    ) {
      updateValidation("validatedDate", true);
    } else {
      updateValidation("validatedDate", false);
    }

    if (!formData.customerName) {
      updateValidation("customerName", true);
    } else {
      updateValidation("customerName", false);
    }
    if (!formData.country) {
      updateValidation("country", true);
    } else {
      updateValidation("country", false);
    }
    if (!formData.sourceId) {
      updateValidation("sourceId", true);
    } else {
      updateValidation("sourceId", false);
    }
    // if(!formData.customerQuota) {
    //     updateValidation("customerQuota", true);
    // } else {
    //     updateValidation("customerQuota", false);
    // }

    return (
      formData.userId &&
      formData.partnerId &&
      formData.requestDate &&
      formData.validatedDate &&
      formData.customerName &&
      formData.sourceId
    );
  };
  const checkMandatoryFieldsStepTwoOld = () => {
    const validateContacts = () => {
      const isValid =
        formData.contacts.every(
          (contact) =>
            contact.contactType.trim() !== "" &&
            contact.contactName.trim() !== "" &&
            contact.contactEmail.trim() !== ""
        ) && formData.contacts.length === rows.length;
      return formData.contacts?.length > 0 ? isValid : false;
    };

    if (!formData?.roContact) {
      updateValidation("roContact", true);
    } else {
      updateValidation("roContact", false);
    }
    if (!formData?.ecommerceRo) {
      updateValidation("ecommerceRo", true);
    } else {
      updateValidation("ecommerceRo", false);
    }
    if (validateContacts() && formData.contacts.length === rows.length) {
      updateValidation("contacts", false);
    } else {
      updateValidation("contacts", true);
    }
    if (!formData?.customerQuota) {
      updateValidation("customerQuota", true);
    } else {
      updateValidation("customerQuota", false);
    }
    return (
      formData?.roContact &&
      formData?.ecommerceRo &&
      formData?.customerQuota &&
      validateContacts()
    );
  };

  const checkMandatoryFieldsStepTwo = () => {
    if (stepCount !== 1) return false; // Prevent execution in Step 0

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const validateContacts = () => {
      return (
        formData.contacts.length > 0 &&
        formData.contacts.every(
          (contact) =>
            contact.contactType.trim() !== "" &&
            contact.contactName.trim() !== "" &&
            contact.contactEmail.trim() !== "" &&
            emailRegex.test(contact.contactEmail)
        ) &&
        formData.contacts.length === rows.length
      );
    };

    // ✅ Update validation state **only when user is already in Step 2**
    if (stepCount === 1) {
      setValidated((prev) => ({
        ...prev,
        roContact: !formData?.roContact,
        ecommerceRo: !formData?.ecommerceRo,
        customerQuota: !formData?.customerQuota,
        contacts: !validateContacts(),
      }));
    }

    return (
      formData?.roContact &&
      formData?.ecommerceRo &&
      formData?.customerQuota &&
      validateContacts()
    );
  };

  const checkMandatoryFieldStepThreeOld = () => {
    const validatePackages = () => {
      const isValid = formData.packages?.every(
        (pack) =>
          pack?.packageName?.trim() !== "" &&
          pack?.offer?.trim() !== "" &&
          pack?.offerComments?.trim() !== "" &&
          pack?.products?.length > 0
      );
      return isValid;
    };
    if (!formData?.packages.length > 0) {
      if (validatePackages()) {
        updateValidation("packages", true);
      } else {
        updateValidation("packages", true);
      }
    }
    return formData?.packages.length > 0 && validatePackages();
  };

  const checkMandatoryFieldStepThree = () => {
  const validatePackages = () => {
    return formData?.packages?.every(
      (pack) =>
        pack?.packageName?.trim() !== "" &&
        pack?.offer?.trim() !== "" &&
        pack?.offerComments?.trim() !== "" &&
        Array.isArray(pack?.products) &&
        pack.products.length > 0
    );
  };

  const hasPackages = Array.isArray(formData?.packages) && formData.packages.length > 0;
  const isValid = hasPackages && validatePackages();

  updateValidation("packages", isValid);

  return isValid;
};


  const handleValueChange = (name, newValue, type) => {
    if (type.action === "select-option") {
      // console.log("name", name, "newValue", newValue, "type", type);
      switch (name) {
        case "partnerId":
          setPartnerModal(true);
          setPartnerNameValue(newValue);
          // added partner code and customer Name here
          setFormData({ ...formData, partnerId: newValue.partnerId, customerName: newValue?.value });
          if (newValue.partnerCode) {
            getPartnerDetailsFromCockpit(
              {
                BusinessPartnerCode: newValue.partnerCode,
                NameContains: newValue.value,
              },
              "0-7"
            );
          } else {
            getPartnerDetailsFromCockpit(
              { NameContains: newValue.value },
              "0-7"
            );
          }
          getOnboardingPackageList({
            ProdClientId: "",
            UserId: getUserId(),
          });
          partnerFilterOptions=[]
          break;
        case "sourceId":
          setFormData({ ...formData, sourceId: newValue.value });
          break;
        case "customerName":
          setFormData({ ...formData, customerName: newValue.value });
          break;
        case "country":
          setCountryValue(newValue);
          setFormData({ ...formData, country: newValue.value });
          break;
        case "customerQuota":
          setFormData({ ...formData, customerQuota: newValue.value });
          break;
        case "requestDate":
          if (
            formData?.validatedDate &&
            new Date(newValue.value) > new Date(formData?.validatedDate)
          ) {
            updateValidation("requestDate", true); // Mark as invalid
            errorNotify(
              "Requested Date should not be later than the Validated Date."
            );
          } else {
            updateValidation("requestDate", false); // Mark as valid
          }
          setFormData({ ...formData, requestDate: newValue.value });
          break;

        case "validatedDate":
          if (
            formData?.requestDate &&
            new Date(newValue.value) < new Date(formData?.requestDate)
          ) {
            updateValidation("validatedDate", true); // Mark as invalid
            errorNotify(
              "Validated Date should not be earlier than the Requested Date."
            );
          } else {
            updateValidation("validatedDate", false); // Mark as valid
          }
          setFormData({ ...formData, validatedDate: newValue.value });
          break;
        case "cockpitClientIdProd":
          setFormData({
            ...formData,
            cockpitClientIdProd: newValue?.id,
            applicativePartnerCodeProd: newValue.applicativePartnerCode,
          });
          getOnboardingPackageList({
            ProdClientId: newValue?.id,
            UserId: getUserId(),
          });
          setCockpitProdName(newValue?.name);
          break;
        case "cockpitClientIdUat":
          setFormData({
            ...formData,
            cockpitClientIdUat: newValue.id,
            applicativePartnerCodeUat: newValue.applicativePartnerCode,
          });
          setCockpitUatName(newValue?.name);
          break;
        case "ecommerceRo":
          seteCommerceRO(newValue);
          setFormData({
            ...formData,
            ecommerceRo: newValue?.value,
            roContact: newValue.email,
            customerQuota: 500,
          });
          break;
        case "roContact":
          setFormData({ ...formData, roContact: newValue.value });
          break;
        case name.match(/^contactType-\d+$/)?.input:
          const contactTypeIndex = Number(name.split("-")[1]);
          setFormData({
            ...formData,
            contacts: ensureContactRowExists(
              formData.contacts,
              contactTypeIndex
            ).map((contact, i) =>
              i === contactTypeIndex
                ? { ...contact, contactType: newValue.value } // Update the specific field in the row
                : contact
            ),
          });
          break;
        case name.match(/^contactName-\d+$/)?.input:
          const contactNameIndex = Number(name.split("-")[1]);
          setFormData({
            ...formData,
            contacts: ensureContactRowExists(
              formData.contacts,
              contactNameIndex
            ).map((contact, i) =>
              i === contactNameIndex
                ? { ...contact, contactName: newValue.value } // Update the specific field in the row
                : contact
            ),
          });
          // console.log("handle value change", name, newValue, type,formData);
          // console.log("formData value", formData, "newValue", newValue.value);
          break;
        case name.match(/^contactEmail-\d+$/)?.input:
          // Update contactEmail for the specific row
          const contactEmailIndex = Number(name.split("-")[1]);

          setFormData({
            ...formData,
            contacts: ensureContactRowExists(
              formData.contacts,
              contactEmailIndex
            ).map((contact, i) =>
              i === contactEmailIndex
                ? { ...contact, contactEmail: newValue.value } // Update the specific field in the row
                : contact
            ),
          });
          break;
        case "packageName":
          setFormData({
            ...formData,
            packages: ensurePackageRowExists(
              formData.packages,
              newValue.id
            ).map((packageItem) =>
              packageItem.id === newValue.id
                ? { ...packageItem, packageName: newValue.value }
                : packageItem
            ),
          });
          // console.log("handle value change:", formData);
          break;
        case "offer":
          setFormData({
            ...formData,
            packages: ensurePackageRowExists(
              formData.packages,
              newValue.id
            ).map((packageItem) =>
              packageItem.id === newValue.id
                ? {
                    ...packageItem,
                    offer: newValue.value?.offerName,
                    offerComments: newValue.label,
                  }
                : packageItem
            ),
          });
          // console.log("formData", formData);
          break;
        case "products":
          // console.log("formData value", formData, "newValue", newValue,"type",type);
          addProductsToPackage(
            formData,
            newValue.package.packageName,
            newValue.product,
            setFormData
          );
          break;
        case "comments":
          setFormData({
            ...formData,
            comments: newValue?.value,
          });
          // console.log("comments",formData)
          break;
        default:
          return;
      }
    } else if (type.action === "clear") {
      // console.log("clear running...", name, formData);
      switch (name) {
        case "partnerId":
          setPartnerModal(false);
          setFormData({
            ...formData,
            name: "",
            partnerId: "",
            cockpitClientIdProd: "",
            applicativePartnerCodeProd: "",
            cockpitClientIdUat: "",
            applicativePartnerCodeUat: "",
          });
          setPartnerNameValue(null);
          setCockpitProdName("");
          setCockpitUatName("");
          updateValidation("partnerId", false);
          setFormData((prevFormData) => {
            const updatedFormData = Object.fromEntries(
              Object.entries(prevFormData).filter(
                ([key]) =>
                  ![
                    "name",
                    "cockpitClientIdProd",
                    "applicativePartnerCodeProd",
                    "cockpitClientIdUat",
                    "applicativePartnerCodeUat",
                  ].includes(key)
              )
            );
            return updatedFormData;
          });
          setSelectedCheckBoxProd(null);
          setSelectedCheckBoxUat(null);
          break;
        case "cockpitClientIdProd":
          setCockpitProdName("");
          setFormData({
            ...formData,
            name: "",
            cockpitClientIdProd: "",
            applicativePartnerCodeProd: "",
          });
          setFormData((prevFormData) => {
            const updatedFormData = Object.fromEntries(
              Object.entries(prevFormData).filter(
                ([key]) =>
                  ![
                    "name",
                    "cockpitClientIdProd",
                    "applicativePartnerCodeProd",
                  ].includes(key)
              )
            );
            return updatedFormData;
          });
          setSelectedCheckBoxProd(null);
          break;
        case "cockpitClientIdUat":
          setCockpitUatName("");
          setFormData({
            ...formData,
            name: "",
            cockpitClientIdUat: "",
            applicativePartnerCodeUat: "",
          });
          setFormData((prevFormData) => {
            const updatedFormData = Object.fromEntries(
              Object.entries(prevFormData).filter(
                ([key]) =>
                  ![
                    "name",
                    "cockpitClientIdUat",
                    "applicativePartnerCodeUat",
                  ].includes(key)
              )
            );
            return updatedFormData;
          });
          setSelectedCheckBoxUat(null);
          break;
        case "country":
          setCountryValue("");
          setFormData({ ...formData, country: "" });
          break;
        case "requestDate":
          setFormData({ ...formData, requestDate: "" });
          break;
        case "validatedDate":
          setFormData({ ...formData, validatedDate: "" });
          break;
        case "ecommerceRo":
          seteCommerceRO("");
          setFormData({ ...formData, ecommerceRo: "" });
          setFormData({ ...formData, roContact: "" });
          updateValidation("ecommerceRo", false);
          break;
        case "roContact":
          setFormData({ ...formData, roContact: "" });
          break;
        case "contacts":
          const indexToDelete = newValue.value;

          setFormData({
            ...formData,
            contacts: formData.contacts.filter((_, i) => i !== indexToDelete),
          });
        case "packageName":
          setFormData((prevFormData) => ({
            ...prevFormData,
            packages: prevFormData.packages.filter(
              (packageItem) => packageItem.id !== newValue.id
            ),
          }));
          // console.log("delete handle change", formData);
          break;
        case "products":
          // console.log("products name clear...")
          removeProductsFromPackage(
            formData,
            newValue.package.packageName,
            newValue.product,
            setFormData
          );
          // console.log("formData value", formData, "newValue", newValue,"type",type);
          break;
        default:
          return;
      }
    }
  };

  const handleCockpitEquivalentPartnerSelect = (e, nameValue, item) => {
    if (e.target.checked) {
      if (nameValue === "cockpitClientIdProd") {
        setSelectedCheckBoxProd(item.id);
      } else {
        setSelectedCheckBoxUat(item.id);
      }
      handleValueChange(
        nameValue,
        {
          businessPartnerCode: item.businessPartnerCode,
          applicativePartnerCode: item.applicativePartnerCode,
          id: item.id,
          name: item.name,
        },
        {
          action: "select-option",
          name: nameValue,
        }
      );
    } else if (!e.target.checked) {
      if (nameValue === "cockpitClientIdProd") {
        setSelectedCheckBoxProd(null);
        setCockpitProdName("");
      } else {
        setSelectedCheckBoxUat(null);
        setCockpitUatName("");
      }
      handleValueChange(
        nameValue,
        {
          businessPartnerCode: item.businessPartnerCode,
          applicativePartnerCode: item.applicativePartnerCode,
          id: item.id,
          name: item.name,
        },
        {
          action: "clear",
          name: nameValue,
        }
      );
    }
  };

  const handleApiType = (input, meta, type) => {
    if (input.length >= 3) {
      // getOnboardingPartnersFormFilterList({ input });
      debouncedGetOnboardingPartnersFilterList({input});
    }
  };
  const handleSubmit = async (event) => {
    // console.log("handleSubmit",event,stepCount)
    if (stepCount === 2) {
      const mandatoryFieldsFilled3 = checkMandatoryFieldStepThree();
      if (mandatoryFieldsFilled3) {
        event.preventDefault();
        await createNewOnboardingRequest(formData);
        // await createNewOnboardingRequest(data)
      } else {
        errorNotify("Mandatory fields are not filled 3");
      }
    } else {
      return false;
    }
  };

  const throwRequired = (str) => {
    return <i style={{ color: "red" }}>{str} is a required</i>;
  };
  const customStyles = {
    control: (provided, state) => ({
      ...provided,
      // borderRadius: "none"
      height: "20px",
      color: "#d2d2d2",
      // backgroundColor: "red",
      borderColor: state.isFocused && "#90b5e2",
      outline: state.isFocused && "0",
      boxShadow:
        state.isFocused &&
        "0 0 transparent, 0 0 0 0.25rem rgba(32, 107, 196, 0.25)",
    }),
    indicatorSeparator: (provided) => ({
      ...provided,
      display: "none",
    }),
    singleValue: (provided) => ({
      ...provided,
      height: "20px", // Adjust the height of the selected value
      color: "rgb(4, 36, 106)",
      // color: "inherit"
    }),
    menu: (provided) => ({
      ...provided,
      maxHeight: "400px", // Set max height for the dropdown
      overflowY: "hidden",
    }),
  };

  const categoryOption = [
    { label: "B2B Client", value: "b2b" },
    { label: "Community", value: "Community" },
  ];

  const statusOption = [
    { label: "Active", value: "Active" },
    { label: "Deactivated", value: "Deactivated" },
  ];

  const getDropdownValue = (e) => {
    // console.log("getDropdownValue", e);
    setStatusValue((prev) => ({ ...prev, ...e }));
  };

  const getCategoryDropdownValue = (e) => {
    setCategoryDropdownValue(e);
  };

  const addCustomerRow = () => {
    setValidated((prevState) => ({ ...prevState, contacts: false }));
    setRows([
      ...rows,
      {
        contactType: { value: "Commercial", label: "Commerical" },
        contactName: "",
        contactEmail: "",
      },
    ]);
  };

  const removeCustomerRow = (index) => {
    const updatedRows = rows.filter((_, i) => i !== index);
    setRows(updatedRows);
    handleValueChange(
      "contacts",
      { value: index, label: "" },
      { action: "clear", name: "contacts" }
    );
  };

  const handleVariant = (isSelect) => {
    return isSelect ? "success" : "outline";
  };

  const findProductById = (productList, productId) => {
    return productList.find((item) => item.id === productId);
  };

  const handleProductsClick = (e, productId, packageItem) => {
    const itemId = productId;
    setSelectedProducts((prev) => {
      if (prev.includes(itemId)) {
        // If already selected, remove from the selected list
        return prev.filter((id) => id !== itemId);
      } else {
        // If not selected, add to the selected list
        return [...prev, itemId];
      }
    });
    const foundProduct = findProductById(packageItem.products, productId);
    // console.log("selectedProducts",selectedProducts.includes(itemId))
    if (selectedProducts.includes(itemId)) {
      handleValueChange(
        "products",
        {
          value: productId,
          label: "products",
          package: packageItem,
          product: foundProduct,
        },
        { action: "clear", name: "products" }
      );
    } else {
      handleValueChange(
        "products",
        {
          value: productId,
          label: "products",
          package: packageItem,
          product: foundProduct,
        },
        { action: "select-option", name: "products" }
      );
    }
  };

  useEffect(() => {
    if (newOnboardingRequestId) {
      successNotify("New Onboarding Request Created");
      onClose();
      // getPlatformDetailsClear();
      navigate(`/v2/b2b-onboarding/show/${newOnboardingRequestId}`);
    }
  }, [newOnboardingRequestId]);

  useEffect(() => {
    getCountryFilterList();
    getEcomROFilterList();
    getOnboardingPackageList({ UserId: getUserId() });
  }, []);

  useEffect(()=>{
    return()=>{
      debouncedGetOnboardingPartnersFilterList.cancel();
    }
  },[])
  return (
    <>
      {partnerModal && (
        <CustomModal
          show
          onHide={handleClosePartnerModal}
          style={{ margin: "auto 0" }}
          centered
          className="modal-lg"
        >
          <CustomModalTitle
            title={"API COCKPIT EQUIVALENTS"}
            redirectFun={handleClosePartnerModal}
          />
          <CustomModalBody>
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
                    variant={activeTab === "1" ? "primary" : "secondary"}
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
                    variant={activeTab === "2" ? "primary" : "secondary"}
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
              <div className="tab-content mt-5">
                <div
                  className={`tab-pane ${activeTab === "1" ? "active" : ""}`}
                  key={"1"}
                >
                  <label className="m-0 new-form d-flex align-item-center">
                    <IconInfoCircle className="mx-1" />
                    <span className="mt-1">
                      Please choose cockpit client for new onboarding
                    </span>
                  </label>
                  {/* PROD Table */}
                  <div style={{ overflow: "hidden" }}>
                    <Table
                      className={`mt-1 table-vhover card-table table-center table-responsive  ${
                        cockpitPartnerDetailsLoading ? "" : "table-bordered table-hover"
                      }`}
                      role="grid"
                      aria-describedby="ProjectsTable_info"
                      cellPadding={0}
                      cellSpacing={0}
                      border={0}
                      style={{
                        position: "relative",
                        borderCollapse: "collapse",
                        borderSpacing: 0,
                      }}
                    >
                      <TableHead
                        props={headerConstant}
                        tableType={"COCKPIT_EQUIVALENTS"}
                      />
                      <tbody>
                        {cockpitPartnerDetailsLoading? (
                          <tr>
                            {headerConstant.map((item, index) => {
                              return (
                                <td
                                  key={index}
                                  className="text-center mt-1"
                                  style={{ zIndex: 1 }}
                                >
                                  {index ===
                                    Math.floor(headerConstant.length / 3) && (
                                    <div
                                      className="loader-container mx-1"
                                      style={{ marginTop: "11%" }}
                                    >
                                      <div className="loader"></div>
                                    </div>
                                  )}
                                </td>
                              );
                            })}
                          </tr>
                        ) : cockpitPartnerDetailsPRODList.clientDetails
                            ?.length === 0 ? (
                          <tr>
                            <td colSpan={6} className="text-center">
                              No data found
                            </td>
                          </tr>
                        ) : (
                          //  cockpitPartnerDetailsPRODList.clientDetails?.map((item,index)=>(
                          currentDataPROD?.map((item, index) => (
                            <tr key={index} id={item.id}>
                              <td>
                                <input
                                  type="checkbox"
                                  onChange={(e) =>
                                    handleCockpitEquivalentPartnerSelect(
                                      e,
                                      "cockpitClientIdProd",
                                      item
                                    )
                                  }
                                  // onChange={(e) =>
                                  //   handleValueChange(
                                  //     "cockpitClientIdProd",
                                  //     {
                                  //       businessPartnerCode:
                                  //         item.businessPartnerCode,
                                  //       applicativePartnerCode:
                                  //         item.applicativePartnerCode,
                                  //       id: item.id,
                                  //       name: item.name,
                                  //     },
                                  //     {
                                  //       action: "select-option",
                                  //       name: "cockpitClientIdProd",
                                  //     }
                                  //   )
                                  // }
                                  className="form-check-input"
                                  value={{
                                    businessPartnerCode:
                                      item.businessPartnerCode,
                                    applicativePartnerCode:
                                      item.applicativePartnerCode,
                                  }}
                                  checked={selectedCheckboxProd === item.id}
                                  id={item.id}
                                  name="prod-input"
                                />
                              </td>
                              <td>{item.name}</td>
                              <td>{item?.applicativePartnerCode || ""}</td>
                              <td>{item?.businessPartnerCode || ""}</td>
                              <td name="Category">
                                <div className="d-flex justify-content-center">
                                  {item?.typologies?.map((typoItem, index) => (
                                    <span className="mx-1" key={index}>
                                      {typoItem === "b2b" && (
                                        <CustomDropdown
                                          buttonLabel={"B2B Client"}
                                          data={"B2B Client"}
                                          defaultValue={typoItem}
                                          variant={"warning"}
                                          dropDownOptions={categoryOption}
                                          isDisabled={
                                            // statusValue.label !== "Active"
                                            true
                                          }
                                          id={index}
                                          handleValueChange={
                                            getCategoryDropdownValue
                                          }
                                        />
                                      )}
                                      {/* {typoItem=== "community" && (
                                <CustomDropdown buttonLabel={"B2B Client"} data={"B2B Client"} defaultValue={typoItem} 
                                    variant={"warning"} dropDownOptions={categoryOption} isDisabled={item.status!=="Active"}
                                />
                              )} */}
                                    </span>
                                  ))}
                                </div>
                              </td>
                              <td name="Option">
                                <CustomDropdown
                                  data={item.status}
                                  defaultValue={item.status}
                                  variant={item.status}
                                  dropDownOptions={statusOption}
                                  id={index}
                                  handleValueChange={getDropdownValue}
                                  isDisabled={true}
                                />
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </Table>
                    <div className="mt-1">
                      <Pagination
                        currentPage={currentPage}
                        totalCount={totalCountPROD}
                        itemsPerPage={pageSize}
                        paginationRange={paginationRangePROD}
                        onPageChange={handlePageClick}
                        onGoToFirstPage={handleGoToFirstPage}
                        onGoToLastPage={handleGoToLastPage}
                      />
                    </div>
                    <div className="d-flex justify-content-end mt-3">
                      <Button
                        className="mx-1"
                        onClick={handleClosePartnerModal}
                      >
                        CLOSE
                      </Button>
                    </div>
                  </div>
                </div>
                {/* UAT TABLE */}
                <div
                  className={`tab-pane ${activeTab === "2" ? "active" : ""}`}
                  key={"2"}
                >
                  <label className="m-0 new-form d-flex align-item-center">
                    <IconInfoCircle className="mx-1" />
                    <span className="mt-1">
                      Please choose cockpit client for new onboarding
                    </span>
                  </label>
                  <div style={{ overflow: "hidden" }}>
                    <Table
                      className={`mt-1 table-vhover card-table table-center table-responsive  ${
                        cockpitPartnerDetailsLoading ? "" : "table-bordered table-hover"
                      }`}
                      role="grid"
                      aria-describedby="ProjectsTable_info"
                      cellPadding={0}
                      cellSpacing={0}
                      border={0}
                      style={{
                        position: "relative",
                        borderCollapse: "collapse",
                        borderSpacing: 0,
                      }}
                    >
                      <TableHead
                        props={headerConstant}
                        tableType={"COCKPIT_EQUIVALENTS"}
                      />
                      <tbody>
                        {cockpitPartnerDetailsLoading ? (
                          <tr>
                            {headerConstant.map((item, index) => {
                              return (
                                <td
                                  key={index}
                                  className="text-center"
                                  style={{ zIndex: 1 }}
                                >
                                  {index ===
                                    Math.floor(headerConstant.length / 3) && (
                                    <div
                                      className="loader-container mx-1"
                                      style={{ marginTop: "11%" }}
                                    >
                                      <div className="loader"></div>
                                    </div>
                                  )}
                                </td>
                              );
                            })}
                          </tr>
                        ) : cockpitPartnerDetailsUATList.clientDetails
                            ?.length === 0 ? (
                          <tr>
                            <td colSpan={6} className="text-center">
                              No data found
                            </td>
                          </tr>
                        ) : (
                          // cockpitPartnerDetailsUATList.clientDetails?.map((item,index)=>(
                          currentDataUAT?.map((item, index) => (
                            <tr key={index} id={item.id}>
                              <td>
                                <input
                                  type="checkbox"
                                  // onChange={(e) =>
                                  //   handleValueChange(
                                  //     "cockpitClientIdUat",
                                  //     {
                                  //       businessPartnerCode:
                                  //         item.businessPartnerCode,
                                  //       applicativePartnerCode:
                                  //         item.applicativePartnerCode,
                                  //       id: item.id,
                                  //       name: item.name,
                                  //     },
                                  //     {
                                  //       action: "select-option",
                                  //       name: "cockpitClientIdUat",
                                  //     }
                                  //   )
                                  // }
                                  onChange={(e) =>
                                    handleCockpitEquivalentPartnerSelect(
                                      e,
                                      "cockpitClientIdUat",
                                      item
                                    )
                                  }
                                  className="form-check-input"
                                  value={{
                                    businessPartnerCode:
                                      item.businessPartnerCode,
                                    applicativePartnerCode:
                                      item.applicativePartnerCode,
                                  }}
                                  id={item.id}
                                  checked={selectedCheckboxUat === item.id}
                                  name="uat-input"
                                />
                              </td>
                              <td>{item.name}</td>
                              <td>{item?.applicativePartnerCode || ""}</td>
                              <td>{item?.businessPartnerCode || ""}</td>
                              <td name="Category">
                                <div className="d-flex justify-content-center">
                                  {item?.typologies?.map((item, index) => (
                                    <span className="mx-1" key={index}>
                                      {item === "b2b" && (
                                        <CustomDropdown
                                          buttonLabel={"B2B Client"}
                                          data={"B2B Client"}
                                          defaultValue={item}
                                          variant={"warning"}
                                          dropDownOptions={categoryOption}
                                          isDisabled={true}
                                        />
                                      )}
                                    </span>
                                  ))}
                                </div>
                              </td>
                              <td name="Option">
                                <CustomDropdown
                                  data={item.status}
                                  defaultValue={item.status}
                                  variant={"danger"}
                                  dropDownOptions={statusOption}
                                  isDisabled={true}
                                />
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </Table>
                    <div className="mt-1">
                      <Pagination
                        currentPage={currentPage}
                        totalCount={totalCountUAT}
                        itemsPerPage={pageSize}
                        paginationRange={paginationRangeUAT}
                        onPageChange={handlePageClick}
                        onGoToFirstPage={handleGoToFirstPage}
                        onGoToLastPage={handleGoToLastPage}
                      />
                    </div>
                  </div>
                  <div className="d-flex justify-content-end mt-3">
                    {/* <Button disabled className='mx-1'>NO MATCH FOUND</Button> */}
                    {/* <Button disabled className='mx-1'>SKIP SELECTION</Button> */}
                    {/* <Button disabled className='mx-1'>UAT CLIENTS</Button> */}
                    {/* <Button disabled className="mx-1"> */}
                    <Button className="mx-1" onClick={handleClosePartnerModal}>
                      CLOSE
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </CustomModalBody>
        </CustomModal>
      )}
      <CustomModal
        show
        onHide={onClose}
        style={{
          height: "92%",
          width: "94vw",
          marginTop: "2% auto",
        }}
        fullscreen
        className="modal-fullscreen new-form"
        backdrop="static"
      >
        <CustomModalTitle
          title={"NEW ONBOARDING"}
          redirectFun={handleCloseRedirectNav}
        />
        <CustomModalBody>
          <Form onSubmit={(e) => e.preventDefault()}>
            {/* <Form> */}
            <Row className="mb-5">
              <div className="steps steps-counter steps-lime">
                <span
                  href="#"
                  className={`step-item ${stepCount === 0 ? "active" : ""}`}
                >
                  <label className="new-form">Onboarding Details</label>
                </span>
                <span
                  href="#"
                  className={`step-item ${stepCount === 1 ? "active" : ""}`}
                >
                  <label className="new-form">Contact Information</label>
                </span>
                <span
                  href="#"
                  className={`step-item ${stepCount === 2 ? "active" : ""}`}
                >
                  <label className="new-form">Package & Offer</label>
                </span>
              </div>
            </Row>
            {stepCount === 0 && (
              <div className="first-step">
                <Row>
                  <Col>
                    <label htmlFor="customerName" className="new-form">
                      Partner Name
                      <span style={{ color: "red" }}>&nbsp;*</span>
                    </label>
                  </Col>
                  <Col>
                    <label htmlFor="customerName" className="new-form">
                      Cockpit Client PROD
                      {/* <span style={{ color: "red" }}>&nbsp;*</span> */}
                    </label>
                  </Col>
                  <Col>
                    <label htmlFor="cockpitClient" className="new-form">
                      Cockpit Client UAT
                      {/* <span style={{ color: "red" }}>&nbsp;*</span> */}
                    </label>
                  </Col>
                </Row>
                <Row>
                  <Col>
                    <Form.Group>
                      {/* select field */}
                      <PartnerFormField
                        handleObjChange={handleValueChange}
                        handleApiType={handleApiType}
                        // value={{value: formData?.name,label: formData?.name}}
                        value={partnerNameValue}
                        placeholder={"Select"}
                        suggestions={partnerFilterOptions}
                        name={"Partner Name"}
                        id={"partnerId"}
                        isSearchable={true}
                        isClearable={true}
                        customStyles={customStyles}
                        required={true}
                        // redirectUrl={`https://${currentDomain}/partner/create`}
                        redirectUrl={`https://${currentDomain}/v2/partners/show/new`}
                        isLoading={isOnboardingPartnerLoading}
                      />
                    </Form.Group>
                    {validated.partnerId &&
                      !formData.partnerId &&
                      throwRequired("Partner Name")}
                  </Col>
                  <Col>
                    {/* auto complete input field should be default as disable*/}
                    <Form.Group>
                      <FormInputField
                        name={"cockpit pit client prod"}
                        id={"cockpitClientIdProd"}
                        placeholder={null}
                        value={cockpitProdName}
                        disabled={true}
                        required={false}
                        handleObjChange={handleValueChange}
                      />
                    </Form.Group>
                  </Col>
                  {/* customer quota form */}
                  <Col>
                    <Form.Group>
                      <FormInputField
                        name={"cockpit client uat"}
                        id={"cockpitClientIdUat"}
                        placeholder={null}
                        value={cockpitUatName}
                        disabled={true}
                        required={false}
                        handleObjChange={handleValueChange}
                      />
                    </Form.Group>
                  </Col>
                </Row>
                <Row className="mt-3">
                  <Col>
                    <label htmlFor="companyName" className="new-form">
                      Company Name
                      <span style={{ color: "red" }}>&nbsp;*</span>
                    </label>
                  </Col>
                  <Col>
                    <label htmlFor="country" className="new-form">
                      Country
                      <span style={{ color: "red" }}>&nbsp;*</span>
                    </label>
                  </Col>
                </Row>
                <Row>
                  <Col>
                    <Form.Group>
                      <FormInputField
                        name={"Company Name"}
                        id={"customerName"}
                        placeholder={null}
                        value={formData?.customerName}
                        disabled={false}
                        required={true}
                        handleObjChange={handleValueChange}
                      />
                    </Form.Group>
                    {validated.customerName &&
                      !formData.customerName &&
                      throwRequired("Customer Name")}
                  </Col>
                  <Col>
                    <Form.Group>
                      <CustomCountrySelect
                        name={"country"}
                        id={"country"}
                        suggestions={countryOptions}
                        value={countryValue}
                        handleObjChange={handleValueChange}
                        isClearable={true}
                        customStyles={customStyles}
                        placeholder={""}
                      />
                    </Form.Group>
                    {validated.country &&
                      !formData.country &&
                      throwRequired("Country")}
                  </Col>
                </Row>
                <Row className="mt-3">
                  <Col>
                    <label htmlFor="requested-on" className="new-form">
                      Requested On
                      <span style={{ color: "red" }}>&nbsp;*</span>
                    </label>
                  </Col>
                  <Col>
                    <label htmlFor="bpcode" className="new-form">
                      Contract No.
                      <span style={{ color: "red" }}>&nbsp;*</span>
                    </label>
                  </Col>
                </Row>
                <Row>
                  <Col>
                    <Form.Group>
                      <CustomDateInputCustOnboard
                        id={"requestDate"}
                        name={"Requested Date"}
                        handleObjChange={handleValueChange}
                        isDisable={false}
                        value={formData?.requestDate}
                      />
                    </Form.Group>
                    {validated.requestDate &&
                      !formData.requestDate &&
                      throwRequired("Requested Date")}
                  </Col>
                  <Col>
                    {/* auto complete input field should e default as disable*/}
                    <Form.Group>
                      <FormInputField
                        name={"Contract No"}
                        id={"sourceId"}
                        placeholder={null}
                        value={formData?.sourceId}
                        disabled={false}
                        required={true}
                        handleObjChange={handleValueChange}
                      />
                    </Form.Group>
                    {validated.sourceId &&
                      !formData.sourceId &&
                      throwRequired("Contract No")}
                  </Col>
                </Row>
                <Row className="mt-3">
                  <Col>
                    <label htmlFor="validated-on" className="new-form">
                      Validated On
                      <span style={{ color: "red" }}>&nbsp;*</span>
                    </label>
                  </Col>
                  <Col>
                    <label htmlFor="remarks" className="new-form">
                      Remarks
                    </label>
                  </Col>
                </Row>
                <Row>
                  <Col>
                    <Form.Group>
                      <CustomDateInputCustOnboard
                        id={"validatedDate"}
                        name={"Validated Date"}
                        handleObjChange={handleValueChange}
                        isDisable={false}
                        value={formData?.validatedDate}
                      />
                    </Form.Group>
                    {validated.validatedDate &&
                      !formData.validatedDate &&
                      throwRequired("Validated Date")}
                  </Col>
                  <Col>
                    <Form.Group>
                      <CustomTextAreaField
                        name={"remarks"}
                        id={"comments"}
                        handleObjChange={handleValueChange}
                        value={formData?.comments}
                        required={false}
                        height="26px"
                      />
                    </Form.Group>
                  </Col>
                </Row>
                {/* Additional form fields for step 1 */}
              </div>
            )}
            {stepCount === 1 && (
              <div className="second-step">
                <Row>
                  <Col>
                    <label htmlFor="platformName" className="new-form">
                      eCommerce RO
                      <span style={{ color: "red" }}>&nbsp;*</span>
                    </label>
                  </Col>
                  <Col>
                    <label htmlFor="platformName" className="new-form">
                      RO Contact Email
                      <span style={{ color: "red" }}>&nbsp;*</span>
                    </label>
                  </Col>
                  <Col>
                    <label htmlFor="platformName" className="new-form">
                      Customer Quota
                      <span style={{ color: "red" }}>&nbsp;*</span>
                    </label>
                  </Col>
                  {/* Additional form fields for step 2 */}
                </Row>
                <Row>
                  <Col>
                    {/* eComROOptions */}
                    <Form.Group>
                      <PartnerFormField
                        handleObjChange={handleValueChange}
                        // handleApiType={handleApiType}
                        //  value={{value: formData?.ecommerceRo,label: formData?.ecommerceRo}}
                        value={eCommerceRO}
                        placeholder={"Select"}
                        suggestions={eComROOptions}
                        name={"Ecommerce RO"}
                        id={"ecommerceRo"}
                        isSearchable={true}
                        isClearable={true}
                        customStyles={customStyles}
                        required={true}
                        redirectUrl={`https://${currentDomain}/partner/create`}
                      />
                    </Form.Group>
                    {stepCount === 1 &&
                      validated.ecommerceRo &&
                      throwRequired("Ecommerce Ro")}
                  </Col>
                  <Col>
                    <Form.Group>
                      <FormInputField
                        name={"roContact"}
                        id={"roContact"}
                        placeholder={null}
                        value={formData?.roContact}
                        disabled={false}
                        required={true}
                        handleObjChange={handleValueChange}
                      />
                    </Form.Group>
                    {validated.roContact &&
                      // formData.roContact?.length < 1 &&
                      throwRequired("roContact")}
                  </Col>
                  <Col>
                    <Form.Group>
                      <FormInputField
                        name={"customerQuota"}
                        id={"customerQuota"}
                        defaultValue={500}
                        placeholder={null}
                        value={formData?.customerQuota}
                        disabled={false}
                        required={true}
                        handleObjChange={handleValueChange}
                      />
                    </Form.Group>
                    {validated.customerQuota &&
                      // !formData.customerQuota.length < 1 &&
                      throwRequired("Customer Quota")}
                  </Col>
                </Row>

                {rows.map((row, index) => {
                  let suggestions;
                  if (index === 0) {
                    // First row only allows "Technical"
                    suggestions = [contactTypeSuggestions[0]];
                  } else {
                    // Other rows allow "Commercial" and "Others"
                    suggestions = [
                      contactTypeSuggestions[1], // "Commercial"
                      contactTypeSuggestions[2], // "Others"
                    ];
                  }
                  return (
                    <>
                      <Row className="mt-3" key={index}>
                        <Col>
                          <label
                            htmlFor="customerContactType"
                            className="new-form"
                          >
                            Contact Type
                            <span style={{ color: "red" }}>&nbsp;*</span>
                          </label>
                        </Col>
                        <Col>
                          <label htmlFor="email" className="new-form">
                            Contact Name
                            <span style={{ color: "red" }}>&nbsp;*</span>
                          </label>
                        </Col>
                        <Col>
                          <label
                            htmlFor="customerContactEmail"
                            className="new-form"
                          >
                            Contact Email
                            <span style={{ color: "red" }}>&nbsp;*</span>
                          </label>
                        </Col>
                        {/* Additional form fields for step 2 */}
                      </Row>
                      <Row key={index} className="mb-3">
                        <Col>
                          <Form.Group>
                            <PartnerFormField
                              handleObjChange={handleValueChange}
                              handleApiType={null}
                              // defaultValue={row?.contactType}
                              name={`contactType-${index}`}
                              id={`contactType-${index}`}
                              suggestions={suggestions}
                              value={{
                                label: formData.contacts[index]?.contactType,
                                value: formData.contacts[index]?.contactType,
                              }}
                              isSearchable={true}
                              isClearable={false}
                              customStyles={customStyles}
                              required={true}
                              placeholder={"Select"}
                            />
                          </Form.Group>
                          {validated.contacts &&
                            (!formData.contacts[index]?.contactType ||
                              formData.contacts[index]?.contactType.trim() ===
                                "") &&
                            throwRequired("Contact Type")}
                          <div className="mt-2">
                            {index === 0 ? (
                              // Add Customer Button for the First Row
                              <span
                                onClick={addCustomerRow}
                                style={{ cursor: "pointer" }}
                              >
                                <IconSquareRoundedPlusFilled />
                                &nbsp; Add Contacts
                              </span>
                            ) : (
                              // Remove Customer Button for Other Rows
                              <span
                                onClick={() => removeCustomerRow(index)}
                                style={{ cursor: "pointer", color: "red" }}
                              >
                                <IconSquareRoundedMinusFilled />
                                &nbsp; Remove Contacts
                              </span>
                            )}
                          </div>
                        </Col>
                        <Col>
                          <Form.Group>
                            <FormInputField
                              id={`contactName-${index}`}
                              name={`contactName-${index}`}
                              // value={row.contactName[index]}
                              value={formData?.contacts[index]?.contactName}
                              disabled={false}
                              required={true}
                              handleObjChange={handleValueChange}
                            />
                          </Form.Group>
                          {validated.contacts &&
                            (!formData.contacts[index]?.contactName ||
                              formData.contacts[index]?.contactName.trim() ===
                                "") &&
                            throwRequired("Contact Name")}
                        </Col>
                        <Col>
                          <Form.Group>
                            <FormInputField
                              id={`contactEmail-${index}`}
                              name={`contactEmail-${index}`}
                              placeholder={null}
                              // value={row.contactEmail[index]}
                              value={
                                formData?.contacts[index]?.contactEmail ||
                                row.contactEmail[index]
                              }
                              disabled={false}
                              required={true}
                              handleObjChange={handleValueChange}
                            />
                          </Form.Group>
                          {validated.contacts &&
                            (!formData.contacts[index]?.contactEmail ||
                              formData.contacts[index]?.contactEmail.trim() ===
                                "") &&
                            throwRequired("Contact Email")}
                          {!validated.contacts &&
                            formData.contacts[index]?.contactEmail &&
                            !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(
                              formData.contacts[index].contactEmail
                            ) &&
                            throwRequired("Enter valid email address")}
                        </Col>
                      </Row>
                    </>
                  );
                })}
              </div>
            )}
            {stepCount === 2 && (
              <div className="third-step">
                <Row>
                  <Table className="table-vcenter mt-3">
                    <tbody>
                      {!isOnboardingProductsPackageListLoading &&
                      onboardingPackageList?.length > 0 ? (
                        onboardingPackageList.map((product, index) => {
                          const handleOfferChange = (event, products) => {
                            const optionId = event.target.value;
                            if (optionId !== "0") {
                              const {
                                packageId,
                                packageName,
                                offers,
                                product,
                              } = products;
                              const offerId = parseInt(event.target.value, 10); // Get the selected offer ID from the value
                              const selected = offers.find(
                                (offer) => offer.id === offerId
                              ); // Find the selected offer
                              // console.log("Selected Offer:",selectedOffer);
                              handleValueChange(
                                "offer",
                                {
                                  value: selected,
                                  label: selected.rateLimit
                                    ? selected.rateLimit
                                    : `consumpationLimit ${selected?.consumptionLimit}`,
                                  id: packageId,
                                },
                                { action: "select-option", name: "offer" }
                              );
                              setSelectedOffer(selected);
                            } else {
                              handleValueChange(
                                "offer",
                                {
                                  value: "--select-option--",
                                  label: "",
                                  id: products.packageId,
                                },
                                { action: "select-option", name: "offer" }
                              );
                            }
                          };
                          return (
                            <React.Fragment key={product?.packageId || index}>
                              <CustomRow>
                                <tr
                                  className="d-flex custom-row mt-4"
                                  style={{
                                    backgroundColor: "#C5D6FF",
                                    borderRadius: "10px",
                                    height: "65px",
                                    border: "none",
                                    borderBottomLeftRadius: "0",
                                    borderBottomRightRadius: "0",
                                  }}
                                >
                                  <td className="custom-cell">
                                    <input
                                      type="checkbox"
                                      className="form-input custom-checkbox"
                                      name={`product-${product?.packageId}`}
                                      id={product?.packageId}
                                      style={{
                                        accentColor
                                          : "#00008b",
                                      }}
                                      value={product?.packageId}
                                      // Uncomment and implement as needed
                                      // onChange={(e) =>
                                      // handlePackageSelection(product,e.target.checked)
                                      // handleViewProductsClick(
                                      //   index,
                                      //   isSelectAll,
                                      //   product
                                      // )
                                      // }
                                      onChange={(e) =>
                                        handlePackageSelection(
                                          product,
                                          e.target.checked
                                        )
                                      }
                                      size={"lg"}
                                      checked={
                                        expanded[product?.packageId] ||
                                        formData.packages.some(
                                          (p) => p.id === product?.pacakgeId
                                        )
                                      }
                                      // disabled={selectedPackage(product)}
                                    />
                                  </td>
                                  <td className="custom-cell">
                                    {product?.packageName}
                                  </td>
                                  <td>
                                    {/* offer dropdwon */}
                                    {product?.offers?.length > 0 ? (
                                      <select
                                        // value={selectedOffer?.id || 0}
                                        // value={formData.packages[index].offer || ""}
                                        value={
                                          selectedOffer[product?.packageId]
                                            ? selectedOffer[product?.packageId]
                                                .id
                                            : 0
                                        }
                                        // formData.packages[index]?.offer
                                        // ? product.offers.find(
                                        // (offer) =>
                                        // offer.offerName ===
                                        // formData.packages[index].offer
                                        // )?.id || ""
                                        // : ""
                                        // }
                                        id={selectedOffer?.id}
                                        onChange={(e) => {
                                          const offer = product.offers.find(
                                            (o) =>
                                              o.id === Number(e.target.value)
                                          );
                                          handleOfferSelection(
                                            product,
                                            offer || { id: 0 });
                                          // handleOfferChange(e, product)
                                        }}
                                        className="form-select"
                                        defaultValue={"--select-option--"}
                                      >
                                        <option value={0}>--select--</option>
                                        {product.offers.map((offer) => (
                                          <option
                                            key={offer?.id}
                                            value={offer?.id}
                                            selected
                                          >
                                            {offer.offerName}
                                            {/* {formData.offerName} */}
                                          </option>
                                        ))}
                                      </select>
                                    ) : (
                                      <span>No Offers Available</span>
                                    )}
                                  </td>
                                  <td className="d-flex justify-content-end custom-cell">
                                    {/* {isSelectAll && expanded[product?.packageId] ? ( */}
                                    {expanded[product?.packageId] ? (
                                      <Button
                                        id={`view-btn-${product?.id}`}
                                        className="btn btn-primary btn-lg"
                                        onClick={() =>
                                          handleSelectDeSelectPackage(
                                            product?.packageId,
                                            // isSelectAll,
                                            product
                                          )
                                        }
                                        disabled={
                                          isSelectAll === false ||
                                          isOnboardingProductsPackageListLoading
                                        }
                                      >
                                        {isSelectAll[product?.packageId] ===
                                        true
                                          ? "Deselect All"
                                          : "Select All"}
                                      </Button>
                                    ) : (
                                      ""
                                    )}
                                  </td>
                                </tr>
                                {/* Expanded content row (conditionally rendered based on 'expanded' state) */}
                                {expanded[product?.packageId] === true && (
                                  <Row
                                    id={product?.packageId}
                                    style={{
                                      backgroundColor: "#e0e0e0",
                                      borderBottomLeftRadius: "10px",
                                      borderBottomRightRadius: "10px",
                                      height: "100px",
                                      width: "100%",
                                      marginLeft: "0%",
                                      marginRight: "1%",
                                      paddingBottom: "1%",
                                    }}
                                  >
                                    <tr key={`expanded_platform-${index}`}>
                                      <td colSpan="6">
                                        <div className={`badges-list`}>
                                          {product?.products.length > 0 ? (
                                            product?.products.map(
                                              (item, itemIndex) => (
                                                <Button
                                                  size="lg"
                                                  variant={handleVariant(
                                                    selectedProducts.includes(
                                                      item.id
                                                    )
                                                  )}
                                                  style={{
                                                    display: "flex",
                                                    width: "inline",
                                                    justifyContent:
                                                      "space-between",
                                                    alignItems: "center",
                                                  }}
                                                  type="checkbox"
                                                  onClick={(e) =>
                                                    handleProductsClick(
                                                      e,
                                                      item.id,
                                                      product
                                                    )
                                                  }
                                                  disabled={
                                                    item?.isProductActive ===
                                                    "Y"
                                                  }
                                                  id={item?.id}
                                                  name={item?.productId}
                                                >
                                                  <small>
                                                    <span>
                                                      {/* {truncateText( */}
                                                      {item?.productName}
                                                      {/* 15 */}
                                                      {/* )} */}
                                                    </span>
                                                  </small>
                                                  <span>
                                                    {/* {!clicked ? (
                                                      <IconChecks size={14} />
                                                    ) : (
                                                      <IconX size={14} />
                                                    )} */}
                                                  </span>
                                                </Button>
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
                                  </Row>
                                )}
                              </CustomRow>
                              <Row
                                id={product?.id}
                                style={{ backgroundColor: "grey" }}
                              ></Row>
                            </React.Fragment>
                          );
                        })
                      ) : isOnboardingProductsPackageListLoading ? (
                        <div className="d-flex justify-content-center mt-5">
                          <Spinner animation="border" size="sm" />
                        </div>
                      ) : (
                        <div className="d-flex justify-content-center mt-5">
                          <p>No products available.</p>
                        </div>
                      )}
                    </tbody>
                  </Table>
                </Row>
                {/* Additional form fields for step 3 */}
              </div>
            )}

            <div
              className={`mt-5 d-flex justify-content-center ${
                stepCount > 0 ? "row" : "div"
              }`}
            >
              <div className={`${stepCount > 0 ? "col text-end" : "div"}`}>
                {stepCount > 0 && (
                  <Button variant="primary" onClick={handlePrev} size="lg">
                    Go Back
                  </Button>
                )}
              </div>
              <div className={`text-right ${stepCount > 0 ? "col" : "div"}`}>
                <>
                  <Button
                    type={"button"}
                    variant="primary"
                    onClick={handleNext}
                    size="lg"
                    disabled={isNewOnboardingRequestLoading}
                  >
                    {stepCount < 2 ? "Next" : "Submit"}
                    {stepCount >= 2 && isNewOnboardingRequestLoading ? (
                      <div className="px-2">
                        <Spinner animation="border" size="sm" />
                      </div>
                    ) : null}
                  </Button>
                  {/* // TODO: set a loader */}
                </>
                {/* )} */}
              </div>
            </div>
          </Form>
        </CustomModalBody>
      </CustomModal>
    </>
  );
};

const CustomRow = styled.div`
  .custom-row td {
    display: flex;
    align-items: center;
  }

  .custom-cell {
    padding: 10px;
  }
  .custom-cell:last-child {
    margin-left: auto;
  }

  .custom-checkbox {
    width: 12px; /* Adjust width */
    height: 12px; /* Adjust height */
    transform: scale(1.5); /* Scales the checkbox */
    margin: 5px; /* Optional: Adjust spacing */
  }
`;

export default NewOnboardingForm;
