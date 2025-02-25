import React, { useState,useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import { useBoardingContext } from '../../../context/customerOnboardingContext/onBoardingContext';
import CustomModal from '../../Common/Modal/CustomModal';
import CustomModalTitle from '../../Common/Modal/CustomModalTitle';
import CustomModalBody from '../../Common/Modal/CustomModalBody';
import { Form,Row,Col,Button,Table,Spinner } from 'react-bootstrap';
import { PartnerFormField } from '../../Common/FormFields';
import { REDIRECTDOMAIN } from '../../../context/globalContext/redirectContext';
import FormInputField from '../../Common/FormFields/FormInputField';
import TableHead from '../../Common/Tables/TableHead';
import {
  IconSquareRoundedPlusFilled,
  IconInfoCircle,
  IconSquareRoundedMinusFilled,
} from "@tabler/icons-react";
import CustomDropdown from '../../Common/Dropdown/CustomDropdown';
import usePagination from '../../../CustomHooks/usePagination';
import Pagination from '../../Common/Tables/Pagination';
import CustomDateInputCustOnboard from '../../Common/FormFields/CustomDateInputCustOnboard';
import CustomCountrySelect from '../../Common/FormFields/CustomCountrySelect';
import CustomTextAreaField from '../../Common/FormFields/CustomTextAreaField';
import { getUserId } from '../../Common/utils/localStorage';
import styled from 'styled-components';
import { toast } from 'react-toastify';
import { formatDateForInput } from '../../../utils/formatedDates';
const currentDomain = REDIRECTDOMAIN;
const EditOnboardingForm = ({onClose}) => {
    const navigate = useNavigate();
    const {id} = useParams();
  const {
    cockpitPartnerDetailsLoading,
    getOnboardingPartnersFilterList,
    onboardingPartnerFilterSuggestionsList,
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
    viewOnboardingData,
    onboardingProductsList,
    updateNewOnboardingRequest,
    isUpdateOnboardingRequestLoading,
    getOnboardingRequestProductId,
    getOnboardingInformationById,
    alertMsg,
    setColor,

    cockpitClientDetailsPRD,
    cockpitClientDetailsUAT,
  } = useBoardingContext();
const {contacts,dates,ecommerceRo,partnerInformation,requestInformation,cockpitClientDetails} = viewOnboardingData;
  const parseContacts = (contactsString) => {
  if (!contactsString) return [];

  return contactsString.split("\n").map((contact) => {
    const match = contact.match(/(.*?) - (.*?) \((.*?)\)/);
    if (match) {
      const [, contactName, contactEmail, contactType] = match;
      return {
        contactName: contactName.trim(),
        contactEmail: contactEmail.trim(),
        contactType: contactType.trim(),
      };
    }
    return null;
  }).filter(Boolean); // Remove null values
};


    const [stepCount, setStepCount] = useState(0);
    const [formData, setFormData] = useState({
        sourceId: requestInformation?.sourceId,
        requestDate: formatDateForInput(dates?.requestedDate),
        validatedDate: formatDateForInput(dates?.validatedDate),
        ecommerceRo: ecommerceRo?.region,
        roContact: ecommerceRo?.roContactEmail,
        customerName: requestInformation?.customerName,
        country: requestInformation?.country,
        comments: "",
          cockpitClientIdProd: cockpitClientDetails?.ProdClientId,
          cockpitClientIdUat:  cockpitClientDetails?.uatClientId,
          applicativePartnerCodeProd: "",
          applicativePartnerCodeUat: "",
        customerQuota: 500, // Assuming customer quota as a numeric field
        userId: getUserId(), // Assuming userId can also be nullable
        // contacts:contacts ? parseContacts(contacts) : [],
        contacts: contacts ? parseContacts(contacts): [{contactType:"Technical",
          contactName:"",contactEmail:""
        }],
        packages: [],
    })
    const [tempPackage,setTempPackage] = useState([

    ]);



  const [partnerModal, setPartnerModal] = useState(false);
  const [activeTab, setActiveTab] = useState("1");
  const [currentPage, setCurrentPage] = useState(1);

  // const [onboardingProductsList, setOnboardingProductsList] = useState([]); // onboardingProductsList, onboardingPackageList
  const existingProductList = onboardingProductsList;
  const getPackageList = onboardingPackageList;

  const [validated, setValidated] = useState({
      sourceId: requestInformation?.sourceId,
      requestDate: dates?.requestedDate,
      validatedDate: dates?.validatedDate,
      ecommerceRo: ecommerceRo?.region,
      roContact: ecommerceRo?.roContactEmail,
    customerName: requestInformation?.customerName,
      country: requestInformation?.country,
  comments: "",
    cockpitClientIdProd: cockpitClientDetails?.ProdClientId,
    cockpitClientIdUat: cockpitClientDetails?.uatClientId,
  applicativePartnerCodeProd:"",
  applicativePartnerCodeUat: "",
  customerQuota: false, 
      userId: getUserId(), 
  // contacts: [
  //   {
  //     contactType: "",
  //     contactName: "",
  //     contactEmail: ""
  //   }
  // ],
  contacts: true,
  packages: false
 
}
);

  const [rows, setRows] = useState(formData.contacts || []);
  const partnerFilterOptions = onboardingPartnerFilterSuggestionsList.map(
    (id) => {
      return {
        value: id.name,
        label: id.name,
        partnerCode: id.partnerCode,
        partnerId: id.id,
      };
    }
  );
  const countryOptions = countryFilterSuggestionsList?.map((id) => {
    return { value: id?.countryCode, label: id?.countryName };
  });
  const defaultCountry = countryOptions?.find(
  (country) => country.value === requestInformation?.country
);

const [countryValue, setCountryValue] = useState(defaultCountry);
const eComROOptions = eComROFilterSuggestionsList?.map((id) => {
    return { value: id?.ro, label: id?.ro, email: id.roApiContactEmail };
  });
  const contactTypeSuggestions = [
    { label: "Technical", value: "Technical" },
    { label: "Commerical", value: "Commerical" },
    { label: "Others", value: "Others" },
  ];

  const [partnerNameValue, setPartnerNameValue] = useState({value: partnerInformation?.partner,label: partnerInformation?.partner});
  const [cockpitProdName, setCockpitProdName] = useState(cockpitClientDetailsPRD?.clientDetails?.name || "");
  const [cockpitUatName, setCockpitUatName] = useState(cockpitClientDetailsUAT?.clientDetails?.name || "");
  const [eCommerceRO, seteCommerceRO] = useState({value: ecommerceRo?.region, label: ecommerceRo?.label });
  // const [countryValue, setCountryValue] = useState({value: requestInformation?.country,label: requestInformation?.country});
  const [statusValue, setStatusValue] = useState({});
  const [categoryValue, setCategoryDropdownValue] = useState({});
  const [expanded, setExpanded] = useState(false);
  const [isSelectAll, setIsSelectAll] = useState({});

  const [selectedProducts, setSelectedProducts] = useState([]);

  const handleViewProductsClick = (index, selectAll, product) => {
    // if (selectAll && expanded?.[index] !== true) {
    if (selectAll && !expanded[index]) {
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
          // value: packageName,
          value: "",
          label: "",
          id: packageId,
          offers: offers,
        },
        { action: "clear", name: "packageName" }
      );
    }
  };

  const mapOfferIds = (onboardingProductsList, onboardingPackageList) => {
  return onboardingProductsList.reduce((acc, product) => {
    const matchedPackage = onboardingPackageList.find(pkg => pkg.packageName === product.packageName);
    if (matchedPackage) {
      const matchedOffer = matchedPackage.offers.find(offer => offer.offerName === product.offerName);
      if (matchedOffer) {
        acc[matchedPackage.packageId] = matchedOffer; // Set packageId with offer object
      }
    }
    return acc;
  }, {});
};
  const initialOfferState = mapOfferIds(onboardingProductsList, onboardingPackageList);
  const [selectedOffer, setSelectedOffer] = useState(initialOfferState || {});

const handlePackageSelection = (packageData, isSelected) => {
      console.log("handlePackageSelection",packageData,"checked",isSelected);
    if (isSelected) {
      setFormData(prev => ({
        ...prev,
        packages: [
          ...prev.packages,
          {
            id: packageData.packageId,
            packageName: packageData.packageName,
            offer: '',
            offerComments: '',
            products: []
          }
        ]
      }));
      
      setExpanded(prev => ({
        ...prev,
        [packageData.packageId]: true
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        packages: prev.packages.filter(pkg => pkg.id !== packageData.packageId)
      }));
      console.log("is product remove",formData.packages);
      
      setExpanded(prev => ({
        ...prev,
        [packageData.packageId]: false
      }));
      setSelectedOffer(prev => {
        const newState = { ...prev };
        delete newState[packageData.packageId];
        return newState || [];
      });
      setSelectedProducts(prev => {
      if (!Array.isArray(prev)) prev = []; 
      return prev.filter(productId => 
        !packageData.products.some(p => p.id === productId)
      ); 
    });
    }
  };
const handleOfferSelectionOld = (pack, offer,packageProducts) => {
    console.log("handleOfferSelection","pkgId",pack,"offer",offer,"pkgProduct",packageProducts,formData.packages);
    if (!offer || offer.id === 0) {
      // setFormData(prev => ({
      //   ...prev,
      //   packages: prev.packages.map(pkg => 
      //     pkg.id === pack.packageId 
      //       ? { ...pkg, offer: '', offerComments: '', products: [] }
      //       : pkg
      //   )
      // }));
       setFormData(prev => ({
        ...prev,
        packages: prev.packages.filter(pkg => pkg.id !== pack.packageId)
      }));

       setSelectedOffer(prev => {
        const newState = { ...prev };
        delete newState[pack.packageId];
        return newState || [];
      });

      
      setExpanded(prev => ({
        ...prev,
        [pack.packageId]: false
      }));
  
      return;
    }

    // setFormData(prev => ({
    //   ...prev,
    //   packages: prev.packages.map(pkg => 
    //     pkg.id === pack.packageId 
    //       ? {
    //           ...pkg,
    //           id: pack.packageId,
    //           packageName: pack.packageName,
    //           offer: offer.offerName,
    //           offerComments: offer.rateLimit || `Consumption limit ${offer.consumptionLimit}`,
    //           products: []
    //         }
    //       : pkg
    //   )
    // }));
    setFormData(prev => {
    // Ensure we keep existing packages and only modify the relevant one
    const updatedPackages = prev.packages.map(pkg => 
      pkg.id === pack.packageId 
        ? {
            ...pkg,
            id: pack.packageId,  
            packageName: pack.packageName, 
            offer: offer.offerName,
            offerComments: offer.rateLimit || `Consumption limit ${offer.consumptionLimit}`,
            products: []
          }
        : pkg
    );
    const isPackagePresent = prev.packages.some(pkg => pkg.id === pack.packageId);
    if (!isPackagePresent) {
      updatedPackages.push({
        id: pack.packageId,
        packageName: pack.packageName,
        offer: offer.offerName,
        offerComments: offer.rateLimit || `Consumption limit ${offer.consumptionLimit}`,
        products:  []
      });
    }

    return {
      ...prev,
      packages: updatedPackages
    };
   });

    
    // setSelectedOffer(prev => ({
    //   ...prev,
    //   [packageId]: offer || { id: 0 }
    // }));
       setSelectedOffer(prev => {
  const newState = { ...prev };
  newState[pack.packageId] = offer || { id: 0 };
  return { ...newState };
}); 
    setExpanded(prev => ({
      ...prev,
      [pack.packageId]: true
    }));
  };
const handleOfferSelection = (pack, offer) => {
  // If no offer is selected (or deselected), remove the package from state
  if (!offer || offer.id === 0) {
    setFormData(prev => ({
      ...prev,
      packages: prev.packages.filter(pkg => pkg.id !== pack.packageId) // Remove package
    }));

    setSelectedOffer(prev => {
      const newState = { ...prev };
      delete newState[pack.packageId]; // Remove selected offer
      return newState;
    });

    setExpanded(prev => ({
      ...prev,
      [pack.packageId]: false // Collapse package
    }));

    return;
  }

  // Ensure we keep existing packages and update only the relevant one
  setFormData(prev => {
    const updatedPackages = prev.packages.map(pkg =>
      pkg.id === pack.packageId
        ? {
            ...pkg,
            offer: offer.offerName,
            offerComments: offer.rateLimit || `Consumption limit ${offer.consumptionLimit}`,
            // products: []
          }
        : pkg
    );

    // If package is not present, add it
    if (!prev.packages.some(pkg => pkg.id === pack.packageId)) {
      updatedPackages.push({
        id: pack.packageId,
        packageName: pack.packageName,
        offer: offer.offerName,
        offerComments: offer.rateLimit || `Consumption limit ${offer.consumptionLimit}`,
        products: []
      });
    }

    return {
      ...prev,
      packages: updatedPackages
    };
  });

  // Properly update `selectedOffer` state
  setSelectedOffer(prev => ({
    ...prev,
    [pack.packageId]: { id: offer.id }
  }));

  // Expand the package section
  setExpanded(prev => ({
    ...prev,
    [pack.packageId]: true
  }));
};

  const getSelectedOfferId = (product) => {
  const selectedPackage = onboardingProductsList?.find(
    (item) => item.packageName === product.packageName
  );

  if (selectedPackage) {
    const selectedOffer = product.offers?.find(
      (offer) => offer.offerName === selectedPackage.offerName
    );

    console.log("Product:", product,"selectedPackage",selectedOffer);

    // Update state correctly, ensuring it's done inside a useEffect or event handler
    setSelectedOffer((prev) => ({
      ...prev,
      [product.packageId]: selectedOffer ? { id: selectedOffer.id } : 0,
    }));


    return selectedOffer ? selectedOffer.id : 0;
  }

  return 0;
};

  const handleSelectDeSelectPackage = (packageId, product,isALreadyExistedPackage) => {
    // console.log("handle select deselect", index, selectAll, product);
    // if (selectAll[index]) {
      // setIsSelectAll((prev) => ({ ...prev, [index]: false }));
      // handleSelectAll(true, product);
    // } else {
      setIsSelectAll((prev) => ({
        ...prev,
        [packageId]: !prev[packageId], // Set this index to false
      }));
      handleSelectAll(!isSelectAll[packageId], product,isALreadyExistedPackage);
    // }
  };


  // Handle Select All / Deselect All
  const handleSelectAllOld = (selectAll, product,isALreadyExistedPackage) => {

    if (selectAll) {
      
      // Select all product IDs
      const allProductIds = product?.products.map((product) => product.id);
 
      setSelectedProducts((prev) => [...prev, ...allProductIds]);
      // console.log("select...",allProductIds);

      handleValueChange(
      "allproducts",
      {
        value: "",
        label: "products",
        package: product,
        product: product?.products 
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
      console.log("deSelectedProductIds",deselectedProductIds,product);
      handleValueChange(
        "products",
        {value:"",label:"products",package:product,product:product.products},
        {action:"clear",name:"products"}
      ) 
      // console.log("deselect...",deselectedProductIds);
    }
  };
  const handleSelectAll = (selectAll, product, isAlreadyExistedPackage) => {
  const allProductIds = product?.products.map((item) => item.id);
  if (selectAll) {
    // Add all product IDs to selected products
    setSelectedProducts((prev) => [...new Set([...prev, ...allProductIds])]);
    const filteredProducts = product?.products.filter(
  (product) => !onboardingProductsList.some((onboard) => onboard.productId === product.id)
);
    handleValueChange(
      "allProducts",
      {
        value: allProductIds, // Send all selected product IDs
        label: "products",
        package: product,
        product: filteredProducts,
        isAlreadyExistedPackage: isAlreadyExistedPackage,
      },
      { action: "select-option", name: "products" }
    );
  } else {
    // Remove all selected products related to this package
    setSelectedProducts((prev) => prev.filter((id) => !allProductIds.includes(id)));


    setFormData((prevFormData) => ({
    ...prevFormData,
    packages: prevFormData.packages.filter(pkg => pkg.id !== product.packageId)
}));
  }
};


  let totalCountPROD = cockpitPartnerDetailsPRODList?.clientDetails?.length || 1;
  let totalCountUAT = cockpitPartnerDetailsUATList?.clientDetails?.length || 1;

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
  const currentDataPROD = cockpitPartnerDetailsPRODList?.clientDetails?.slice(
    startIndex,
    endIndex
  );
  const currentDataUAT = cockpitPartnerDetailsUATList?.clientDetails?.slice(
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

  const AUTOCLOSE = 3000
  const successNotify = (message) => {
    toast.success(message, { theme: "colored",autoClose: AUTOCLOSE });
  };

  const errorNotify = (message) => {
    toast.error(message, { theme: "colored",autoClose: AUTOCLOSE });
  };

  const handleGoToFirstPage = () => {
    setCurrentPage(1);
  };

  const handleGoToLastPage = () => {
    // setCurrentPage(Math.ceil(totalCount / itemsPerPage));
  };
  // -------------------
  const handlePrev = () => {
    if(stepCount > 0){
      setStepCount((prev) =>{return prev - 1});
    }
  };
  const handleNext = async(e) => {
      const mandatoryFieldsFilled = checkMandatoryFieldsStepOne()
      const mandatoryFieldsFilled2 = checkMandatoryFieldsStepTwo()
    if (stepCount === 0) {
            // handleSubmit()
    const mandatoryFieldsFilled = checkMandatoryFieldsStepOne();
    if (mandatoryFieldsFilled) {
      setStepCount((prev) => prev + 1);
      return;
    } else {
      errorNotify("Mandatory fields are not filled for Step 1");
      return;
    }
  }

  if (stepCount === 1) {
    const mandatoryFieldsFilled2 = checkMandatoryFieldsStepTwo();
    if (mandatoryFieldsFilled2) {
      setStepCount((prev) => prev + 1);
      return;
    } else {
      errorNotify("Mandatory fields are not filled for Step 2");
      return;
    }
  }

  if (stepCount === 2) {
    // console.log("handleNext for Step 3",stepCount);
    const mandatoryFieldsFilled3 = checkMandatoryFieldStepThree();
    if (mandatoryFieldsFilled3) {
      await handleSubmit(e); // Call submit only if all fields are valid
    } else {
      if(false){
        errorNotify("A Package need to selected");
      }else if(!formData?.packages[0]?.offer && formData.packages.length > 0){
        errorNotify("A Offer need to selected");
      }else if(formData?.packages.length > 0 && formData?.packages[0]?.products.length === 0){
        errorNotify("A Product need to selected");
      }else{
        await handleSubmit(e);
      }
      return;
    }
  }
  };
  const handleCloseRedirectNav = () => {
    onClose();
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
    const index = contacts?.findIndex((contact) => contact.id === id);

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

  const ensurePackageRowExists1 = (packages, id, packageName = "", offer = "") => {
  const index = packages?.findIndex((item) => item.id === id);

  if (index !== -1) return packages; // If package exists, return as is

  // Add a new package row with default values
  const newRow = {
    id,
    packageName,
    offer,
    offerComments: "",
  };

  return [...packages, newRow];
};

const addProductsToPackage = (formData, packageName, newProducts,setFormData,isAlreadyExistedPackage) => {
  console.log("isALreadyExistedPackage",isAlreadyExistedPackage)
  console.log("isALreadyExisting","packageName",packageName,"newProducts", newProducts,"setFormData",setFormData,"isAlready",isAlreadyExistedPackage)

  if(isAlreadyExistedPackage === false){
  const packageIndex = formData?.packages?.findIndex(
    (pkg) => pkg.packageName === packageName
  );
  if (packageIndex !== -1) {
    // Get the current products in the package
    const currentProducts = formData?.packages[packageIndex].products || [];

    // Filter out new products that already exist based on their id
    const filteredNewProducts = Array.isArray(newProducts)
      ? newProducts.filter(
          (newProduct) => !currentProducts.some((product) => product.id === newProduct.id)
        )
      : currentProducts.some((product) => product.id === newProducts.id)
      ? [] // If the product already exists, don't add
      : [newProducts];

    // Create a new version of formData with updated packages
    const updatedPackages = formData?.packages?.map((pkg, index) =>
      index === packageIndex
        ? {
            ...pkg,
            id: pkg.id,
            packageName : pkg.packageName,
            products: [...currentProducts, ...filteredNewProducts], // Add only the filtered products
          }
        : pkg
    );

    console.log("updatedPackages:", updatedPackages);

    // Set the updated formData
    setFormData({
      ...formData,
      packages: updatedPackages,
    });
  } else {
    console.warn(`Package with name "${packageName}" not found.`);
  }
  }else if(isAlreadyExistedPackage){

  const packageFormIndex = formData?.packages?.findIndex(
      (pkg) => pkg.packageName === packageName
  );
  console.log("pacakgeFormIndex",packageFormIndex);
  if(packageFormIndex !== -1){
     return addProductsToPackage(formData, packageName, newProducts,setFormData,false); 
  }
   const packageIndex = tempPackage?.findIndex(
    (pkg) => pkg.packageName === packageName
  );


    if (packageIndex === -1) {
      console.warn(`Package with name "${packageName}" not found in tempPackage.`);
      return;
    }

 

    const selectedPackage = tempPackage[packageIndex];

     const { id, packageName: name, offer, offerComments } = selectedPackage;

    const newPackage = {
      id,
      packageName: name,
      offer,
      offerComments,
      products: Array.isArray(newProducts) ? newProducts : [newProducts],
    };

    setFormData((prev) => ({
      ...prev,
      packages: [...(prev?.packages || []), newPackage],
    }));

  console.log("packageIndex:", packageIndex,tempPackage);
  }
};

const addAllProductsToPackage = (formData, packageName, newProducts, setFormData, isAlreadyExistedPackage) => {
  console.log("Adding products to package:", packageName, newProducts);

  if (!isAlreadyExistedPackage) {
    const packageIndex = formData?.packages?.findIndex((pkg) => pkg.packageName === packageName);

    if (packageIndex !== -1) {
      const currentProducts = formData?.packages[packageIndex]?.products || [];
      const newUniqueProducts = Array.isArray(newProducts)
        ? newProducts.filter((newProduct) => !currentProducts.some((product) => product.id === newProduct.id))
        : currentProducts.some((product) => product.id === newProducts.id)
        ? []
        : [newProducts];

      const updatedPackages = formData?.packages?.map((pkg, index) =>
        index === packageIndex
          ? {
              ...pkg,
              products: [...currentProducts, ...newUniqueProducts],
            }
          : pkg
      );

      setFormData({ ...formData, packages: updatedPackages });
    } else {
      console.warn(`Package ${packageName} not found.`);
    }
  } else {
    const packageFormIndex = formData?.packages?.findIndex((pkg) => pkg.packageName === packageName);
    
    if (packageFormIndex !== -1) {
      return addProductsToPackage(formData, packageName, newProducts, setFormData, false);
    }

    const tempIndex = tempPackage?.findIndex((pkg) => pkg.packageName === packageName);
    if (tempIndex === -1) {
      console.warn(`Package ${packageName} not found in tempPackage.`);
      return;
    }

    const selectedPackage = tempPackage[tempIndex];
    const { id, packageName: name, offer, offerComments } = selectedPackage;

    const newPackage = {
      id,
      packageName: name,
      offer,
      offerComments,
      products: Array.isArray(newProducts) ? newProducts : [newProducts],
    };

    setFormData((prev) => ({
      ...prev,
      packages: [...(prev?.packages || []), newPackage],
    }));
  }
};



const removeProductsFromPackage = (formData,packageName,newProducts,setFormData)=>{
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
          (product) => !newProducts.some((newProduct) => newProduct.id === product.id)
        )
      : currentProducts.filter(
          (product) => product.id !== newProducts.id
        );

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
}

const updateValidation = (stateName, value) => {
    setValidated((prevState) => ({ ...prevState, [stateName]: value }));
};
const checkMandatoryFieldsStepOne = ()=>{
  // if(!formData?.partnerId){
    // updateValidation("partnerId",true);
  // }else{
    updateValidation("partnerId",true);
  // } 
  if (!formData.requestDate || new Date(formData?.requestDate) > new Date(formData?.validatedDate)) {
      updateValidation("requestDate", true);
  } else {
      updateValidation("requestDate", false);
  }
  if(!formData.validatedDate || new Date(formData?.validatedDate) < new Date(formData?.requestDate)) {
      updateValidation("validatedDate", true);
  } else {
      updateValidation("validatedDate", false);
  }
  if(!formData.customerName) {
      updateValidation("customerName", true);
  } else {
      updateValidation("customerName", false);
  }
  if(!formData.country) {
      updateValidation("country", true);
  } else {
      updateValidation("country", false);
  }
  if(!formData.sourceId) {
      updateValidation("sourceId", true);
  } else {
      updateValidation("sourceId", false);
  }

  return(
    formData.userId &&
    formData.requestDate &&
    formData.validatedDate &&
    formData.country &&
    formData.customerName 
    && formData.sourceId 
  )
  
}
const checkMandatoryFieldsStepTwoOld = ()=>{
  if (stepCount !== 1) return false; // Prevent execution in Step 0
 const validateContacts = () => {
    const isValid = formData.contacts.every(contact => 
      contact.contactType.trim() !== "" &&
      contact.contactName.trim() !== "" &&
      contact.contactEmail.trim() !== ""
    )  && formData.contacts.length === rows.length;
    // const isValid = true;
    return formData.contacts?.length > 0 ? isValid : false;
  };
  // console.log("formData in mandatory step 2",formData,validateContacts(), validateContacts() && formData.roContact && formData.ecommerceRo)
  if(!formData?.roContact){
    updateValidation("roContact",true);
  }else{
    updateValidation("roContact",false);
  }
  if(!formData?.ecommerceRo){
    updateValidation("ecommerceRo",true);
  }else{
    updateValidation("ecommerceRo",false);
  }
  if(validateContacts() && formData.contacts?.length > 0 &&  formData.contacts.length === rows.length){
    updateValidation("contacts",false);
  }else{
    console.log("contacts", validateContacts(),formData.contacts)
    updateValidation("contacts",true);
  }
  if(!formData?.customerQuota){
    updateValidation("contacts",true);
  }else{
    updateValidation("contacts",false);
  }
  return(
     formData.roContact && formData.ecommerceRo && formData.customerQuota && validateContacts()
 
  )
}


const checkMandatoryFieldsStepTwo = () => {
  if (stepCount !== 1) return false; // Prevent execution in Step 0

  const validateContacts = () => {
    return formData.contacts.length > 0 &&
      formData.contacts.every(
        (contact) =>
          contact.contactType.trim() !== "" &&
          contact.contactName.trim() !== "" &&
          contact.contactEmail.trim() !== ""
      ) &&
      formData.contacts.length === rows.length;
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

   console.log("check two stepCount",stepCount)
 console.log("check two validatedContacts",validateContacts())
 console.log("check two formData",formData)

  return formData?.roContact && formData?.ecommerceRo && formData?.customerQuota && validateContacts();
};

const checkMandatoryFieldStepThree = ()=>{
   const validatePackages = () => {
    const isValid = formData.packages.length === 0 ? true : formData.packages?.every(pack => 
      pack?.packageName?.trim() !== "" &&
      pack?.offer?.trim() !== "" &&
      pack?.offerComments?.trim() !== "" &&
      pack?.products?.length > 0
    );
    return isValid;
  };
  if(!formData?.packages.length>0){
    if(validatePackages()){
      updateValidation("packages",true)
    }else{
      updateValidation("packages",true)
    }
  }
  return (validatePackages())
}

const handleValueChange = (name, newValue, type) => {
    if (type.action === "select-option") {
      // console.log("name", name, "newValue", newValue, "type", type);
      switch (name) {
        case "partnerId":
          // console.log("is anything there", newValue, type);
          setPartnerModal(true);
          setPartnerNameValue(newValue);
          setFormData({ ...formData, partnerId: newValue.partnerId });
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
            if (new Date(newValue.value) > new Date(formData?.validatedDate)) {
              errorNotify("Request Date should not be later than the Validated Date.");
            return; // Prevent state update
           }
          setFormData({ ...formData, requestDate: newValue.value });
          break;
        case "validatedDate":
          if (new Date(newValue.value) < new Date(formData?.requestDate)) {
              errorNotify("Validated Date should not be earlier than the Request Date.");
            return; // Prevent state update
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
            ProdClientId: formData?.cockpitClientIdProd,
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
            packages: ensurePackageRowExists1(
              formData.packages,
              newValue.id,
              newValue.value
            ).map((packageItem) =>
              packageItem.id === newValue.id
                ? { ...packageItem, packageName: newValue.value }
                : packageItem
            ),
          });
          break;
        case "offer":
          setFormData({
            ...formData,
            packages: ensurePackageRowExists1(
              formData?.packages,
              newValue?.id,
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
          console.log("products name...",newValue);
          addProductsToPackage(formData,newValue.package.packageName,newValue.product,setFormData,newValue.isAlreadyExistedPackage)
          break;
        case "allProducts":
            addAllProductsToPackage(
    formData,
    newValue.package.packageName,
    newValue.product,
    setFormData,
    newValue.isAlreadyExistedPackage
  );
          break; 
        case "comments":
          setFormData({
            ...formData,
            comments : newValue?.value,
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
            cockpitClientIdProd: "",
            applicativePartnerCodeProd: "",
            cockpitClientIdUat: "",
            applicativePartnerCodeUat: "",
          });
          setPartnerNameValue(null);
          setCockpitProdName("");
          setCockpitUatName("");
          updateValidation("partnerId",false);
          // setFormData({...formData,"cockpitClientIdProd":"","applicativePartnerCodeProd":""});
          // setFormData({...formData,"cockpitClientIdUat":"","applicativePartnerCodeUat":""});
          break;
        case "country":
          setCountryValue(null);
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
          updateValidation("ecommerceRo",false);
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
          removeProductsFromPackage(formData,newValue.package.packageName,newValue.product,setFormData)
          // console.log("formData value", formData, "newValue", newValue,"type",type);
          break;
        case "offer":
          setFormData({
            ...formData,
            packages: ensurePackageRowExists1(
              formData?.packages,
              newValue?.id,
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
        default:
          return;
      }
    }
  };

const handleContactValueChange = (name, newValue) => {
  const index = Number(name.split("-")[1]);

  setFormData((prevState) => {
    const updatedContacts = [...prevState.contacts];

    if (!updatedContacts[index]) {
      updatedContacts[index] = { contactType: "", contactName: "", contactEmail: "" };
    }

    if (name.startsWith("contactType")) {
      updatedContacts[index].contactType = newValue.value || "";
    } else if (name.startsWith("contactName")) {
      updatedContacts[index].contactName = newValue || "";
    } else if (name.startsWith("contactEmail")) {
      updatedContacts[index].contactEmail = newValue || "";
    }

    return { ...prevState, contacts: updatedContacts };
  });
};
  


  const handleApiType = (input, meta, type) => {
    // console.log("handleAPI Type", input, meta, type);
    if (input.length > 2) {
      getOnboardingPartnersFilterList({ input });
    }
  };
  const handleSubmit = async (event) => {
    // event.preventDefault();
    // console.log("handleSubmit",event,stepCount)
    if(stepCount === 2){
    const mandatoryFieldsFilled3 = checkMandatoryFieldStepThree()
    if( mandatoryFieldsFilled3 ){
    // if( true ){
//       const dummyData = {
//     "userId": 1129,
//     "contacts": [
//         {
//             "contactType": "Technical",
//             "contactName": "sal",
//             "contactEmail": "sal@gmail.com"
//         }
//     ],
//     "packages": [
//         {
//             "id": 1,
//             "packageName": "ESSENTIAL",
//             "offer": "Essential Power",
//             "offerComments": "Rate limit 500 calls per hour",
//             "products": [
//                 {
//                     "id": 1,
//                     "productName": "Value Added Services",
//                     "apiIdVersion": "commercial.product.v2",
//                     "apiId": "commercial.product",
//                     "isSetupRequired": "N",
//                     "productId": "VAS",
//                     "isScopeRequired": "Y",
//                     "isProjectRequired": "Y",
//                     "isUatRequired": "Y",
//                     "isProductActive": "N",
//                     "allowDirectSignOff": "N",
//                     "projectTeam": "1004",
//                     "version": "2",
//                     "projectLead": "1021"
//                 },
//                 {
//                     "id": 2,
//                     "productName": "Track & Trace",
//                     "apiIdVersion": "operation.trackandtrace.v1",
//                     "apiId": "operation.trackandtrace",
//                     "isSetupRequired": "Y",
//                     "productId": "TRK",
//                     "isScopeRequired": "Y",
//                     "isProjectRequired": "Y",
//                     "isUatRequired": "N",
//                     "isProductActive": "N",
//                     "allowDirectSignOff": "Y",
//                     "projectTeam": "1004",
//                     "version": "1",
//                     "projectLead": "1098"
//                 },
//                 {
//                     "id": 3,
//                     "productName": "Shipment",
//                     "apiIdVersion": "shipping.shipment.v3",
//                     "apiId": "shipping.shipment",
//                     "isSetupRequired": "Y",
//                     "productId": "TRK",
//                     "isScopeRequired": "Y",
//                     "isProjectRequired": "Y",
//                     "isUatRequired": "Y",
//                     "isProductActive": "N",
//                     "allowDirectSignOff": "Y",
//                     "projectTeam": "1004",
//                     "version": "3",
//                     "projectLead": "1021"
//                 },
//                 {
//                     "id": 4,
//                     "productName": "Lines & Services",
//                     "apiIdVersion": "vesseloperation.proforma.v2",
//                     "apiId": "vesseloperation.proforma",
//                     "isSetupRequired": "N",
//                     "productId": "SCC",
//                     "isScopeRequired": "Y",
//                     "isProjectRequired": "Y",
//                     "isUatRequired": "Y",
//                     "isProductActive": "N",
//                     "allowDirectSignOff": "Y",
//                     "projectTeam": "1004",
//                     "version": "2",
//                     "projectLead": "1032"
//                 },
//                 {
//                     "id": 5,
//                     "productName": "Routing Finder",
//                     "apiIdVersion": "vesseloperation.route.v2",
//                     "apiId": "vesseloperation.route",
//                     "isSetupRequired": "N",
//                     "productId": "SCC",
//                     "isScopeRequired": "Y",
//                     "isProjectRequired": "Y",
//                     "isUatRequired": "Y",
//                     "isProductActive": "N",
//                     "allowDirectSignOff": "Y",
//                     "projectTeam": "1004",
//                     "version": "2",
//                     "projectLead": "1098"
//                 },
//                 {
//                     "id": 6,
//                     "productName": "Voyages",
//                     "apiIdVersion": "vesseloperation.voyage.v2",
//                     "apiId": "vesseloperation.voyage",
//                     "isSetupRequired": "N",
//                     "productId": "SCC",
//                     "isScopeRequired": "Y",
//                     "isProjectRequired": "Y",
//                     "isUatRequired": "Y",
//                     "isProductActive": "N",
//                     "allowDirectSignOff": "Y",
//                     "projectTeam": "1004",
//                     "version": "2",
//                     "projectLead": "1088"
//                 },
//                 {
//                     "id": 7,
//                     "productName": "BL Copy PDF",
//                     "apiIdVersion": "shipping.shippingdocument.blcopy.v1",
//                     "apiId": "shipping.shippingdocument.blcopy",
//                     "isSetupRequired": "Y",
//                     "productId": "CBL",
//                     "isScopeRequired": "Y",
//                     "isProjectRequired": "Y",
//                     "isUatRequired": "Y",
//                     "isProductActive": "N",
//                     "allowDirectSignOff": "N",
//                     "projectTeam": "1005",
//                     "version": "1",
//                     "projectLead": "1101"
//                 },
//                 {
//                     "id": 8,
//                     "productName": "Pricing Contract",
//                     "apiIdVersion": "pricing.commercial.quotation.v2",
//                     "apiId": "pricing.commercial.quotation",
//                     "isSetupRequired": "Y",
//                     "productId": "PRQ",
//                     "isScopeRequired": "Y",
//                     "isProjectRequired": "Y",
//                     "isUatRequired": "N",
//                     "isProductActive": "N",
//                     "allowDirectSignOff": "N",
//                     "projectTeam": "1005",
//                     "version": "2",
//                     "projectLead": "1103"
//                 },
//                 {
//                     "id": 9,
//                     "productName": "Pricing DDSM",
//                     "apiIdVersion": "pricing.commercial.ddsm.v1",
//                     "apiId": "pricing.commercial.ddsm",
//                     "isSetupRequired": "Y",
//                     "productId": "PRQ",
//                     "isScopeRequired": "Y",
//                     "isProjectRequired": "Y",
//                     "isUatRequired": "Y",
//                     "isProductActive": "N",
//                     "allowDirectSignOff": "N",
//                     "projectTeam": "1005",
//                     "version": "1",
//                     "projectLead": "1103"
//                 },
//                 {
//                     "id": 20,
//                     "productName": "Invoice Copy PDF",
//                     "apiIdVersion": "shipping.invoicing.customer.v1",
//                     "apiId": "shipping.invoicing.customer",
//                     "isSetupRequired": "Y",
//                     "productId": "INV",
//                     "isScopeRequired": "Y",
//                     "isProjectRequired": "Y",
//                     "isUatRequired": "Y",
//                     "isProductActive": "N",
//                     "allowDirectSignOff": "N",
//                     "projectTeam": "1005",
//                     "version": "1",
//                     "projectLead": "1101"
//                 },
//                 {
//                     "id": 22,
//                     "productName": "RTVA-Allocation",
//                     "apiIdVersion": "commercial.allocation.route.v2",
//                     "apiId": "commercial.allocation.route",
//                     "isSetupRequired": "Y",
//                     "productId": "ALC",
//                     "isScopeRequired": "Y",
//                     "isProjectRequired": "Y",
//                     "isUatRequired": "N",
//                     "isProductActive": "N",
//                     "allowDirectSignOff": "N",
//                     "projectTeam": "1005",
//                     "version": "2",
//                     "projectLead": "1101"
//                 },
//                 {
//                     "id": 23,
//                     "productName": "Pricing Intermodal",
//                     "apiIdVersion": "pricing.intermodal.v1",
//                     "apiId": "pricing.intermodal",
//                     "isSetupRequired": "Y",
//                     "productId": "PIT",
//                     "isScopeRequired": "Y",
//                     "isProjectRequired": "Y",
//                     "isUatRequired": "N",
//                     "isProductActive": "N",
//                     "allowDirectSignOff": "N",
//                     "projectTeam": "1005",
//                     "version": "1",
//                     "projectLead": "1101"
//                 },
//                 {
//                     "id": 24,
//                     "productName": "Booking Confirmation PDF",
//                     "apiIdVersion": "commercial.shippingdocument.v1",
//                     "apiId": "commercial.shippingdocument",
//                     "isSetupRequired": "Y",
//                     "productId": "BKC",
//                     "isScopeRequired": "Y",
//                     "isProjectRequired": "Y",
//                     "isUatRequired": "N",
//                     "isProductActive": "N",
//                     "allowDirectSignOff": "N",
//                     "projectTeam": "1004",
//                     "version": "1",
//                     "projectLead": "1088"
//                 },
//                 {
//                     "id": 25,
//                     "productName": "Invoice Data",
//                     "apiIdVersion": "shipping.invoicing.customer.data.v2",
//                     "apiId": "shipping.invoicing.customer.data",
//                     "isSetupRequired": "Y",
//                     "productId": "IND",
//                     "isScopeRequired": "Y",
//                     "isProjectRequired": "Y",
//                     "isUatRequired": "N",
//                     "isProductActive": "N",
//                     "allowDirectSignOff": "N",
//                     "projectTeam": "1005",
//                     "version": "2",
//                     "projectLead": "1094"
//                 }
//             ]
//         },
//         {
//             "id": 2,
//             "packageName": "VISIBLITY",
//             "offer": "Visibility Starter",
//             "offerComments": "consumpationLimit 100",
//             "products": [
//                 {
//                     "id": 10,
//                     "productName": "Tracking Events (Transport + Equipment)",
//                     "apiIdVersion": "event.notification.v1",
//                     "apiId": "event.notification",
//                     "isSetupRequired": "Y",
//                     "productId": "TRK",
//                     "isScopeRequired": "N",
//                     "isProjectRequired": "Y",
//                     "isUatRequired": "N",
//                     "isProductActive": "N",
//                     "allowDirectSignOff": "Y",
//                     "projectTeam": "1004",
//                     "version": "1",
//                     "projectLead": "1098"
//                 }
//             ]
//         },
//         {
//             "id": 3,
//             "packageName": "BL SUITE",
//             "offer": "BL Suite Starter",
//             "offerComments": "consumpationLimit 100",
//             "products": [
//                 {
//                     "id": 11,
//                     "productName": "OBL Remote Printing",
//                     "apiIdVersion": "shipping.shipment.obl.v1",
//                     "apiId": "shipping.shipment.obl",
//                     "isSetupRequired": "Y",
//                     "productId": "OBL",
//                     "isScopeRequired": "Y",
//                     "isProjectRequired": "Y",
//                     "isUatRequired": "Y",
//                     "isProductActive": "N",
//                     "allowDirectSignOff": "N",
//                     "projectTeam": "1005",
//                     "version": "1",
//                     "projectLead": "1101"
//                 },
//                 {
//                     "id": 12,
//                     "productName": "BL Data",
//                     "apiIdVersion": "shipping.shipment.billoflading.v2",
//                     "apiId": "shipping.shipment.billoflading",
//                     "isSetupRequired": "Y",
//                     "productId": "CBL",
//                     "isScopeRequired": "Y",
//                     "isProjectRequired": "Y",
//                     "isUatRequired": "Y",
//                     "isProductActive": "N",
//                     "allowDirectSignOff": "N",
//                     "projectTeam": "1005",
//                     "version": "2",
//                     "projectLead": "1101"
//                 },
//                 {
//                     "id": 21,
//                     "productName": "BL Events",
//                     "apiIdVersion": "event.notification.bl.v1",
//                     "apiId": "event.notification.bl",
//                     "isSetupRequired": "Y",
//                     "productId": "CBL",
//                     "isScopeRequired": "N",
//                     "isProjectRequired": "Y",
//                     "isUatRequired": "N",
//                     "isProductActive": "N",
//                     "allowDirectSignOff": "N",
//                     "projectTeam": "1005",
//                     "version": "1",
//                     "projectLead": "1101"
//                 }
//             ]
//         },
//         {
//             "id": 4,
//             "packageName": "TRANSPORT EXECUTION",
//             "offer": "Transport Execution Starter",
//             "offerComments": "consumpationLimit 100",
//             "products": [
//                 {
//                     "id": 14,
//                     "productName": "Shipping Instruction",
//                     "apiIdVersion": "shipping.shipment.shippinginstruction.v2",
//                     "apiId": "shipping.shipment.shippinginstruction",
//                     "isSetupRequired": "Y",
//                     "productId": "SIR",
//                     "isScopeRequired": "Y",
//                     "isProjectRequired": "Y",
//                     "isUatRequired": "Y",
//                     "isProductActive": "N",
//                     "allowDirectSignOff": "N",
//                     "projectTeam": "1004",
//                     "version": "2",
//                     "projectLead": "1088"
//                 },
//                 {
//                     "id": 15,
//                     "productName": "Booking Request",
//                     "apiIdVersion": "shipping.bookingrequest.v1",
//                     "apiId": "shipping.bookingrequest",
//                     "isSetupRequired": "Y",
//                     "productId": "BKR",
//                     "isScopeRequired": "Y",
//                     "isProjectRequired": "Y",
//                     "isUatRequired": "Y",
//                     "isProductActive": "N",
//                     "allowDirectSignOff": "N",
//                     "projectTeam": "1004",
//                     "version": "1",
//                     "projectLead": "1088"
//                 },
//                 {
//                     "id": 16,
//                     "productName": "Shipment Event",
//                     "apiIdVersion": "event.notification.shipment.v1",
//                     "apiId": "event.notification.shipment",
//                     "isSetupRequired": "Y",
//                     "productId": "TRK",
//                     "isScopeRequired": "N",
//                     "isProjectRequired": "Y",
//                     "isUatRequired": "N",
//                     "isProductActive": "N",
//                     "allowDirectSignOff": "Y",
//                     "projectTeam": "1004",
//                     "version": "1",
//                     "projectLead": "1088"
//                 }
//             ]
//         }
//     ],
//     "partnerId": 200779,
//     "customerName": "max",
//     "country": "IN",
//     "requestDate": "2025-01-11",
//     "sourceId": "12313",
//     "validatedDate": "2025-01-11",
//     "ecommerceRo": "NEA",
//     "roContact": "shg.salxu@cma-cgm.com",
//     "customerQuota": 500
// }
// console.log("update form",id,formData);
      await updateNewOnboardingRequest(id,formData);
    }else{
      errorNotify("Mandatory fields are not filled 3");
    }
    }else{
      return false;
    }

  };

  const throwRequired = (str)=>{
    return <i style={{ color: "red" }}>{str} is a required</i>;
  }
  const customStyles = {
    control: (provided, state) => ({
      ...provided,
      height: "20px",
      color: "#d2d2d2",
      borderColor: state.isFocused && "#90b5e2",
      outline: state.isFocused && "0",
      boxShadow:
        state.isFocused &&
        "0 0 transparent, 0 0 0 0.25rem rgba(32, 107, 196, 0.25)",
      backgroundColor: state.isDisabled && "#f6F8FB",
    }),
    indicatorSeparator: (provided) => ({
      ...provided,
      display: "none",
    }),
    singleValue: (provided,state) => ({
      ...provided,
      height: "20px", // Adjust the height of the selected value
      color:  state.isDisabled ? "#838E9B" : "rgb(4, 36, 106)"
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
  setValidated((prevState) => ({ ...prevState, contacts: false}));
  setRows((prevRows) => {
    const newRow = {
      contactType: "Commercial", // Fix spelling
      contactName: "",
      contactEmail: "",
    };

    const updatedRows = [...prevRows, newRow];

    // Update formData.contacts as well
    setFormData((prevState) => ({
      ...prevState,
      contacts: [...prevState.contacts, newRow],
    }));

    return updatedRows;
  });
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

  const handleVariant = (isSelected,alreadyExistingProduct)=>{
    // return isSelect && !alreadyExistingProduct ? "success" : alreadyExistingProduct ? "warning"  : "outline"
      if (isSelected && !alreadyExistingProduct) return "success";
  if (alreadyExistingProduct) return "warning";
  return "outline";
  }

  const findProductById = (productList, productId) => {
    console.log("productsList",productList,productId)
  return productList.find((item) => item.id === productId);
};

  const handleProductsClick = (e,productId,packageItem,isAlreadyExistedPackage)=>{
    console.log("productId",productId,packageItem,isAlreadyExistedPackage)
    const itemId = productId
  setSelectedProducts((prev) => {
    if (prev.includes(itemId)) {
      return prev.filter((id) => id !== itemId);
    } else {
      return [...prev, itemId];
    }
    });

  const foundProduct = findProductById(packageItem.products,productId)
  console.log("handle products productsClicks productId",productId,"pkgItem",packageItem,"selectedProducts",selectedProducts,"isAlready existed",isAlreadyExistedPackage);

  if(selectedProducts.includes(itemId)){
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

  }else{
    handleValueChange(
      "products",
      {
        value: productId,
        label: "products",
        package: packageItem,
        product: foundProduct,
        isAlreadyExistedPackage: isAlreadyExistedPackage
      },
      { action: "select-option", name: "products" }
    );
  }

  }

useEffect(() => {
    if (!isUpdateOnboardingRequestLoading && setColor === "green" && alertMsg[0]=== "Onboarding Request Updated Successfully" ) {
      successNotify(alertMsg[0]);
      getOnboardingRequestProductId(id, "PRD");
      getOnboardingInformationById(id);
      // loading information
      onClose();
      // reload products to onboard page & comments
    }
}, [isUpdateOnboardingRequestLoading]);

useEffect(() => {
    getCountryFilterList();
    getEcomROFilterList();
    getOnboardingPackageList({ UserId: getUserId() });
  }, []);

useEffect(() => {
  setRows(formData.contacts);
    console.log("formData packages",formData.packages, "already existed productsList:onboardingProductsList",onboardingProductsList,"all packageList product:onboardingPackageList:",onboardingPackageList,"selected Products",selectedProducts,"offer",selectedOffer);
}, [formData?.contacts,formData?.packages]);



useEffect(() => {
  if (onboardingProductsList.length > 0) {
    // Step 1: Match products with their corresponding packages
    const updatedState = onboardingProductsList.map(product => {
      const matchedPackage = onboardingPackageList.find(pkg => pkg.packageName === product.packageName);
      return matchedPackage ? { ...product, packageId: matchedPackage.packageId } : product;
    });

    // Step 2: Group products under their respective packages
    const groupedPackages = updatedState.reduce((acc, product) => {
      const packageId = product.packageId;
      const packageName = product.packageName;

      if (!acc[packageId]) {
        acc[packageId] = {
          id: packageId,
          packageName: packageName,
          offer: product.offerName || '',
          offerComments: product.offerDescription || '',
          products: []
        };
      }

      acc[packageId].products.push({
        id: product.productId,
        productName: product.productName,
        apiIdVersion: product.apiIdVersion || '',
        apiId: product.apiId || '',
        isSetupRequired: product.isSetupRequired || 'N',
        productId: product.productId,
        isScopeRequired: product.isScopeRequired || 'N',
        isProjectRequired: product.isProjectRequired || 'N',
        isUatRequired: product.isUatRequired || 'N',
        isProductActive: product.isProductActive || 'N',
        allowDirectSignOff: product.allowDirectSignOff || 'N',
        projectTeam: product.projectTeam || '',
        version: product.version || '',
        projectLead: product.projectLead || '',
        productApiId: product.productApiId || ''
      });

      return acc;
    }, {});

    // Step 3: Convert grouped data into an array
    const finalPackagesArray = Object.values(groupedPackages);

    // Step 4: Update formData state
    // setFormData(prev => ({
    //   ...prev,
    //   packages: finalPackagesArray
    // }));
    setTempPackage(finalPackagesArray);

    // Step 5: Update selectedOffer state
    const updatedSelectedOffers = {};
    updatedState.forEach(item => {
      if (item.packageId) {
        console.log("item",item)
        updatedSelectedOffers[item.packageId] = { id: item.offerName || 0 };
        setExpanded(prev => ({
          ...prev,
          [item.packageId]: true
        }));
      }
    });

    console.log("selectedOffer",selectedOffer);
    setSelectedOffer(initialOfferState || {});
  }
}, [onboardingProductsList, onboardingPackageList]);


// useEffect(() => {
//  if(onboardingProductsList.length > 0 && onboardingPackageList.length > 0){
//   onboardingPackageList.forEach((product) => {
//     getSelectedOfferId(product);
//   });
// }
// }, [onboardingProductsList]);

useEffect(() => {
  if (contacts) {
    setFormData((prev) => ({
      ...prev,
      contacts: parseContacts(contacts), // ✅ Updates state only after contacts is fetched
    }));
  }
  console.log("parased",formData)
}, [contacts])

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
                      Please choose existing partner for new onboarding
                    </span>
                  </label>
                  {/* PROD Table */}
                  <div style={{ overflow: "hidden" }}>
                    <Table className="mt-1 table-vhover table-center w-100 table-responsive">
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
                              <td className="border-end">
                                <input
                                  type="radio"
                                  onChange={(e) =>
                                    handleValueChange(
                                      "cockpitClientIdProd",
                                      {
                                        businessPartnerCode:
                                          item.businessPartnerCode,
                                        applicativePartnerCode:
                                          item.applicativePartnerCode,
                                        id: item.id,
                                        name: item.name,
                                      },
                                      {
                                        action: "select-option",
                                        name: "cockpitClientIdProd",
                                      }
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
                                  name="prod-input"
                                />
                              </td>
                              <td className="border-end">{item.name}</td>
                              <td className="border-end">
                                {item?.applicativePartnerCode || ""}
                              </td>
                              <td className="border-end">
                                {item?.businessPartnerCode || ""}
                              </td>
                              <td className="border-end" name="Category">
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
                              <td className="border-end" name="Option">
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
                    <div className="mt-2">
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
                      {/* <Button disabled className='mx-1'>NO MATCH FOUND</Button> */}
                      {/* <Button disabled className='mx-1'>SKIP SELECTION</Button> */}
                      {/* <Button disabled className='mx-1'>UAT CLIENTS</Button> */}
                      <Button className="mx-1" onClick={handleClosePartnerModal}>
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
                      Please choose existing partner for new onboarding
                    </span>
                  </label>
                  <div style={{ overflow: "hidden" }}>
                    <Table className="mt-1 table-vhover table-center w-100 table-responsive">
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
                              <td className="border-end">
                                <input
                                  type="radio"
                                  onChange={(e) =>
                                    handleValueChange(
                                      "cockpitClientIdUat",
                                      {
                                        businessPartnerCode:
                                          item.businessPartnerCode,
                                        applicativePartnerCode:
                                          item.applicativePartnerCode,
                                        id: item.id,
                                        name: item.name,
                                      },
                                      {
                                        action: "select-option",
                                        name: "cockpitClientIdUat",
                                      }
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
                                  name="uat-input"
                                />
                              </td>
                              <td className="border-end">{item.name}</td>
                              <td className="border-end">
                                {item?.applicativePartnerCode || ""}
                              </td>
                              <td className="border-end">
                                {item?.businessPartnerCode || ""}
                              </td>
                              <td className="border-end" name="Category">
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
                              <td className="border-end" name="Option">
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
          title={"EDIT ONBOARDING"}
          redirectFun={handleCloseRedirectNav}
        />
        <CustomModalBody>
          <Form onSubmit={(e)=> e.preventDefault()}>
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
                      Partner Name/Partner Code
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
                        isDisabled={true} 
                        id={"partnerId"}
                        isSearchable={true}
                        isClearable={true}
                        customStyles={customStyles}
                        // required={true}
                        redirectUrl={`https://${currentDomain}/partner/create`}
                      />
                    </Form.Group>
                  </Col>
                  <Col>
                    {/* auto complete input field should be default as disable*/}
                    <Form.Group>
                      <FormInputField
                        name={"cockpit pit client prod"}
                        id={"cockpitClientIdProd"}
                        placeholder={null}
                        // value={cockpitProdName}
                        value={cockpitClientDetailsPRD?.clientDetails?.name || ""}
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
                        // value={cockpitUatName}
                        value={cockpitClientDetailsUAT?.clientDetails?.name || ""}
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
                        disabled={true}
                        handleObjChange={handleValueChange}
                      />
                    </Form.Group>
                    {
                      validated.customerName &&
                      !formData.customerName &&
                      throwRequired("Customer Name")
                    }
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
                        defaultValue={formData?.requestDate}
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
                        defaultValue={formData?.validatedDate}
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
                       value={{value: formData?.ecommerceRo,label: formData?.ecommerceRo}}
                      // value={eCommerceRO}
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
                    {
                      validated.ecommerceRo &&
                      formData.ecommerceRo?.length < 1 &&
                      throwRequired("Ecommerce Ro")
                    }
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
                      formData.roContact?.length < 1 &&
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
                      !formData.customerQuota.length > 1 &&
                      throwRequired("Customer Quota")}
                  </Col>
                </Row>

                {formData?.contacts.map((row, index) => {
                  let suggestions = index === 0 ? [contactTypeSuggestions[0]] : [contactTypeSuggestions[1], contactTypeSuggestions[2]];;
                  // if (index === 0) {
                  //   // First row only allows "Technical"
                  //   suggestions = [contactTypeSuggestions[0]];
                  // } else {
                  //   // Other rows allow "Commercial" and "Others"
                  //   suggestions = [
                  //     contactTypeSuggestions[1], // "Commercial"
                  //     contactTypeSuggestions[2], // "Others"
                  //   ];
                  // }
                  return (
                    <React.Fragment key={index}>
                      <Row className="mt-3">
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
                                // value={
                                // formData.contacts[index]?.contactType
                                //   ? {
                                //   label: formData.contacts[index]?.contactType,
                                //   value: formData.contacts[index]?.contactType,
                                // }
                                // }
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
              {validated?.contacts &&
              (!formData?.contacts[index]?.contactType || formData?.contacts[index]?.contactType.trim() === "") &&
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
                              // value={formData?.contacts[index]?.contactName}
                              value={formData?.contacts[index]?.contactName || ""}
                              disabled={false}
                              required={true}
                              handleObjChange={handleValueChange}
                            />
                          </Form.Group>
                        {/* {!validated.contacts[index]?.contactName && !row.contactName?.trim() && throwRequired("Contact Name")} */}
                        {/* {!validated.contacts[index]?.contactName && formData?.contacts[index]?.contactName?.length < 1 && throwRequired("Contact Name")} */}
                          {validated.contacts &&
                            (!formData.contacts[index]?.contactName ||
                              formData.contacts[index]?.contactName.trim() ===
                                "") &&
                            throwRequired("Contact Name")
                            }
                        </Col>
                        <Col>
                          <Form.Group>
                            <FormInputField
                              id={`contactEmail-${index}`}
                              name={`contactEmail-${index}`}
                              placeholder={null}
                              // value={row.contactEmail[index]}
                              value={formData?.contacts[index]?.contactEmail || ""}
                              disabled={false}
                              required={true}
                              handleObjChange={handleValueChange}
                            />
                          </Form.Group>
                        {/* {!validated.contacts[index]?.contactEmail && !row.contactEmail?.trim() && throwRequired("Contact Email")} */}
                        {validated.contacts &&
                            (!formData.contacts[index]?.contactEmail ||
                              formData.contacts[index]?.contactEmail.trim() ===
                                "") &&
                            throwRequired("Contact Email")}
                        </Col>
                      </Row>
                    </React.Fragment>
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
          // Check if package products exist in onboardingProductsList
          const isSelectedProduct = (productId) => 
            onboardingProductsList.some((item) => item.productId === productId);
          const selectedPackage = (product) => {
            const getUniqueProductsList = Array.from(
            new Set(onboardingProductsList.map((item) => item.packageName))
            );
          return getUniqueProductsList.includes(product.packageName);
      };


      const isAllProductsSelected = (packageId) => {
            const packageData = onboardingPackageList.find(pkg => pkg.packageId === packageId);

          if (!packageData || !packageData.products) return false;

          return packageData.products.every(
            (item) => isSelectedProduct(item.id) || item.isProductActive === "Y"
          );
      };

          return (
            <React.Fragment key={product?.packageId || index}>
              <CustomRow>

                {/* Package Row */}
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
                  {/* Package Checkbox */}
                  <td className="custom-cell">
                    <input
                      type="checkbox"
                      className="form-input custom-checkbox"
                      name={`product-${product?.packageId}`}
                      id={product?.packageId}
                      style={{
                        // accentColor: expanded[product?.packageId] ? "#00008b" : "#007bff",
                        accentColor: expanded[product?.packageId] ? "#00008b" : "#00008b",
                      }}
                      value={product?.packageId}
                      checked={selectedPackage(product) ? true : formData.packages.some((p)=>p.id === product.packageId)}
                      onChange={(e)=>handlePackageSelection(product,e.target.checked)}
                      disabled={selectedPackage(product)}
                    />
                  </td>
                  {/* Package Name */}
                  <td className="custom-cell">{product?.packageName}</td>

                  {/* Offers Dropdown */}
                  <td>
                    {product?.offers?.length > 0 ? (
                      <select
                        // id={selectedOffer?.id}
                        className="form-select custom-select"
                        value={selectedOffer[product.packageId] ? selectedOffer[product.packageId].id : 0}
                        onChange={(e) => {
                            const offer = product.offers.find(o => o.id === Number(e.target.value));
                            console.log("Dropdown Changed:", e.target.value, "Found Offer:", offer);
                        handleOfferSelection(product, offer || { id: 0 }, product.products);
                        }}
                        disabled={isOnboardingProductsPackageListLoading || !!initialOfferState[product.packageId]} 
                      >
                        <option value={0} key={0}>--select--</option>
                        {product.offers.map((offer) => (
                          <option key={offer?.id} value={offer?.id}>
                            {offer.offerName}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <span>No Offers Available</span>
                    )}
                  </td>

                  {/* Select/Deselect Button */}
                  <td className="d-flex justify-content-end custom-cell">
            { expanded[product?.packageId] ? (
              <Button
                id={`view-btn-${product?.id}`}
                className="btn btn-primary btn-lg"
                onClick={() => handleSelectDeSelectPackage(product?.packageId, product,selectedPackage(product))}
                disabled={isOnboardingProductsPackageListLoading ||isAllProductsSelected(product?.packageId)}
              >
              {isSelectAll[product?.packageId] ? "Deselect All" : "Select All"}
              </Button>
              ) : null}

                  </td>
                </tr>

                {/* Expanded Products Section */}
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
                        <div className="badges-list">
                          {product?.products.length > 0 ? (
                            product?.products.map((item) => (
                              <Button
                                key={item.id}
                                size="lg"
                                  variant={handleVariant(
                                selectedProducts.includes(item.id),
                                isSelectedProduct(item.id)
                                  )}

                                style={{
                                  display: "flex",
                                  width: "inline",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                }}
                                type="checkbox"
                                onClick={(e) => handleProductsClick(e, item.id, product, selectedPackage(product))}
                                disabled={item?.isProductActive === "Y" || isSelectedProduct(item.id)}
                                id={item?.id}
                                name={item?.productId}
                              >
                                <small>{item?.productName}</small>
                              </Button>
                            ))
                          ) : (
                            <span className="badge text-red-fg">No Products Found...</span>
                          )}
                        </div>
                      </td>
                    </tr>
                  </Row>
                )}
              </CustomRow>
            </React.Fragment>
          );
        })
      ) : (
        isOnboardingProductsPackageListLoading? 
        <div className='d-flex justify-content-center mt-5'>
          <Spinner animation="border" size="sm"/>
        </div>
        : (
          <div className='d-flex justify-content-center mt-5'>
          <p>No products available.</p>
        </div>
        )
      )
      }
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
                  <Button type={"button"} variant="primary" onClick={handleNext} size="lg" disabled={isUpdateOnboardingRequestLoading}>
                    {stepCount < 2 ? "Next" : "Submit"}
                  {stepCount >=2 
                    && isUpdateOnboardingRequestLoading
                     ? 
                     <div className="px-2">
                      <Spinner animation="border" size="sm"/>
                     </div>
                     : null}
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
  .custom-checkbox:checked {
    accent-color: royalblue;
  }

   .custom-select:disabled {
    background-color: #e0e0e0; /* Light grey background */
    color: #6c757d;            /* Grey text color */
    cursor: not-allowed;       /* Disabled cursor */
  }
`;



export default EditOnboardingForm;