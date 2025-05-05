import React, { useState, useEffect } from "react";
import { Row, Col, Button, Form, Spinner } from "react-bootstrap";
import Select from "react-select";
import { saveAs } from "file-saver";
import axios from "axios";
import TitleHeader from "../../Common/Title/TitleHeader";
import { CustomSelectButton } from "../../Common/FormFields";
import SkeletonLoading from "../../Common/SkeletonLoading";
import CustomCard, {
  CustomCardBody,
  CustomCardTitle,
} from "../../Common/BootStrap/Card";
import CustomCol from "../../Common/BootStrap/Col";
import { useProjectContext } from "../../../context/projectContext/projectContext";
import useProjectFilter from "../../../CustomHooks/FilterHooks/useProjectFilter";
import { errorNotify } from "../../../helpers/notifyMessage";
import { IconChecks, IconFile, IconFileText, IconX } from "@tabler/icons-react";
import { useEnrichmentContext } from "../../../context/enrichmentContext/enrichmentContext";
import CustomRow from "../../Common/BootStrap/Row";

// Dropdown indicator custom component
const DropdownIndicatorCustoms = (props) => {
  return (
    <div {...props.innerProps}>
      <i className="bi bi-caret-down-fill" style={{ marginRight: "10px" }}></i>
    </div>
  );
};

// Custom styles for react-select
const customStyles = {
  control: (provided) => ({
    ...provided,
    minHeight: "38px",
    borderRadius: "4px",
    border: "1px solid #ced4da",
    boxShadow: "none",
  }),
  indicatorSeparator: () => ({
    display: "none",
  }),
  dropdownIndicator: (provided) => ({
    ...provided,
    padding: "0",
  }),
};

const ViewProjectReports = () => {
  // States
  const [isLoading, setIsLoading] = useState(false);
  //   selected products hover
  const [isHover, setIsHover] = useState(false);
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedFilterType, setSelectedFilterType] = useState("EDI");
  const [selectedProducts, setSelectedProducts] = useState([]);

  const [teamsList, setTeamsList] = useState([]);
  const [isDisabledTeams, setIsDisabledTeams] = useState(true);
  const [isSelectAllTeams, setIsSelectAllTeams] = useState(false);
  const [teamsIdList, setTeamsIdList] = useState([]);
  //   common project search filter
  const { ProjectSearchFilter, projectFilterPartner } = useEnrichmentContext();
  const {
    projectProductsNestedFilterList,
    projectTeamOptions,
    geoScopeListOptions,
    segmentListOptions,
    teamListOptions,
    loaders,
  } = useProjectFilter();
  const partnerListOptions = projectFilterPartner?.map((id) => {
    return { value: id.partner.code, label: id.name };
  });
  const geoScopeOption = geoScopeListOptions?.map((item) => {
    return { value: item.id, label: item.name };
  });
  const segmentOption = segmentListOptions?.map((item) => {
    return { value: item.id, label: item.name };
  });
  const reportTypeOption = [
    { label: "Snapshot Report", value: "S" },
    { label: "Detailed Report", value: "D" },
    { label: "B2B HO Report", value: "B" },
    { label: "KPI Report", value: "K" },
  ];
  const reportScopeOption = [
    { label: "Active Projects", value: "Active" },
    { label: "Backlogs", value: "Backlogs" },
    { label: "All Projects", value: "All" },
  ];

  const [formData, setFormData] = useState({
    Products: null,
    Team: null,
    CustomerName: null,
    Segment: null,
    GeoScope: null,
    FromDate: null,
    ToDate: null,
    ActivityType: null,
    ActivityID: null,
    ReportType: null,
    ReportStatus: null,
  });

  // Fetch products and teams on component mount
  //   useEffect(() => {
  //     fetchProducts();
  //     fetchTeams();
  //   }, []);

  // Filter products when selected filter type changes
  useEffect(() => {
    if (products.length > 0) {
      filterProductsByType(selectedFilterType);
    }
  }, [selectedFilterType, products]);

  // Get current date in YYYY-MM-DD format
  const getCurrentDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    let month = today.getMonth() + 1;
    let day = today.getDate();

    month = month < 10 ? `0${month}` : month;
    day = day < 10 ? `0${day}` : day;

    return `${year}-${month}-${day}`;
  };

  // Get formatted date for file name
  const formattedDate = new Date().toISOString().slice(0, 10).replace(/-/g, "");

  // Fetch products from API
  const fetchProducts = async () => {
    setIsLoading(true);
    try {
      // For demo, using the provided JSON data

      const productsDatasOld = [
        {
          mainProductId: "SCH",
          mainProductName: "Schedules",
          mainproductShortName: "SCH",
          edi: "Y",
          api: "N",
          subProducts: [
            {
              id: "SCC",
              name: "Customer Schedules",
              shortName: "SCH CST",
              edi: "Y",
              api: "N",
            },
            {
              id: "SCV",
              name: "Vessel Schedules",
              shortName: "SCH VSL",
              edi: "Y",
              api: "N",
            },
          ],
        },
        {
          mainProductId: "PRI",
          mainProductName: "Pricing",
          mainproductShortName: "PRI",
          edi: "Y",
          api: "N",
          subProducts: [
            {
              id: "CFP",
              name: "Charge Finder",
              shortName: "CFP",
              edi: "N",
              api: "Y",
            },
            {
              id: "DDSM",
              name: "Pricing - DDSM",
              shortName: "Pricing - ",
              edi: "N",
              api: "Y",
            },
            {
              id: "PIT",
              name: "Pricing - Intermodal",
              shortName: "PRI INT",
              edi: "N",
              api: "Y",
            },
            {
              id: "PRC",
              name: "Pricing Contrcat",
              shortName: "Pricing Co",
              edi: "N",
              api: "Y",
            },
            {
              id: "PRF",
              name: "Pricing - Contracts - USC",
              shortName: "PRI USC",
              edi: "Y",
              api: "N",
            },
            {
              id: "PRN",
              name: "Pricing - Contracts - Quotations",
              shortName: "PRI QUO",
              edi: "Y",
              api: "N",
            },
            {
              id: "PRQ",
              name: "Pricing - Instant Quote & Contracts",
              shortName: "PRI IQ",
              edi: "N",
              api: "N",
            },
          ],
        },
        {
          mainProductId: "BKG",
          mainProductName: "Booking",
          mainproductShortName: "BKG",
          edi: "Y",
          api: "N",
          subProducts: [
            {
              id: "BKC",
              name: "Booking Confirmation",
              shortName: "BKG CONF",
              edi: "Y",
              api: "N",
            },
            {
              id: "BKR",
              name: "Booking Request",
              shortName: "BKG REQ",
              edi: "Y",
              api: "Y",
            },
            {
              id: "BKS",
              name: "Booking - Shipping Order",
              shortName: "BKG SO",
              edi: "Y",
              api: "N",
            },
          ],
        },
        {
          mainProductId: "SHIP",
          mainProductName: "Shipment",
          mainproductShortName: "Shipment",
          edi: "N",
          api: "Y",
          subProducts: [
            {
              id: "SHEV",
              name: "Shipment Events",
              shortName: "Shipment E",
              edi: "N",
              api: "Y",
            },
          ],
        },
        {
          mainProductId: "SI",
          mainProductName: "Shipping Instructions",
          mainproductShortName: "SI",
          edi: "Y",
          api: "N",
          subProducts: [
            {
              id: "SIC",
              name: "Shipping Instructions - Confirmation",
              shortName: "SI CONF",
              edi: "Y",
              api: "N",
            },
            {
              id: "SIR",
              name: "Shipping Instructions - Request",
              shortName: "SI REQ",
              edi: "Y",
              api: "Y",
            },
          ],
        },
        {
          mainProductId: "ALC",
          mainProductName: "Allocation",
          mainproductShortName: "ALC",
          edi: "N",
          api: "Y",
          subProducts: [],
        },
        {
          mainProductId: "BL",
          mainProductName: "Bills of Lading",
          mainproductShortName: "BL",
          edi: "Y",
          api: "N",
          subProducts: [
            {
              id: "BLD",
              name: "Bills of Lading - Data",
              shortName: "BL DATA",
              edi: "N",
              api: "Y",
            },
            {
              id: "BLE",
              name: "Bills of Lading - Events",
              shortName: "BL EVENT",
              edi: "N",
              api: "Y",
            },
            {
              id: "CBL",
              name: "Bills of Lading - BLPDF - Copy",
              shortName: "BLPDF",
              edi: "Y",
              api: "Y",
            },
            {
              id: "OBL",
              name: "Bills of Lading - Original",
              shortName: "OBL",
              edi: "N",
              api: "Y",
            },
          ],
        },
        {
          mainProductId: "TRK",
          mainProductName: "Tracking",
          mainproductShortName: "TRK",
          edi: "Y",
          api: "Y",
          subProducts: [
            {
              id: "TRKEV",
              name: "Tracking Events",
              shortName: "Tracking E",
              edi: "N",
              api: "Y",
            },
          ],
        },
        {
          mainProductId: "INV",
          mainProductName: "Invoices",
          mainproductShortName: "INV",
          edi: "Y",
          api: "N",
          subProducts: [
            {
              id: "INC",
              name: "Invoice Copy PDF",
              shortName: "Invoice Co",
              edi: "N",
              api: "Y",
            },
            {
              id: "IND",
              name: "Invoice Data",
              shortName: "Invoice Da",
              edi: "N",
              api: "Y",
            },
          ],
        },
        {
          mainProductId: "NOA",
          mainProductName: "Arrival Notice",
          mainproductShortName: "NOA",
          edi: "Y",
          api: "N",
          subProducts: [],
        },
        {
          mainProductId: "VGM",
          mainProductName: "VGM",
          mainproductShortName: "VGM",
          edi: "Y",
          api: "Y",
          subProducts: [],
        },
        {
          mainProductId: "VAS",
          mainProductName: "Value Added Services",
          mainproductShortName: "VAS",
          edi: "N",
          api: "Y",
          subProducts: [],
        },
      ];
      const productsDatas = [
        {
          mainProductId: "SCH",
          mainProductName: "Schedules",
          mainproductShortName: "SCH",
          edi: "Y",
          api: "N",
          subProducts: [
            {
              id: "SCC",
              name: "Customer Schedules",
              shortName: "SCH CST",
              edi: "Y",
              api: "N",
            },
            {
              id: "SCV",
              name: "Vessel Schedules",
              shortName: "SCH VSL",
              edi: "Y",
              api: "N",
            },
          ],
        },
        {
          mainProductId: "PRI",
          mainProductName: "Pricing",
          mainproductShortName: "PRI",
          edi: "Y",
          api: "N",
          subProducts: [
            {
              id: "CFP",
              name: "Charge Finder",
              shortName: "CFP",
              edi: "N",
              api: "Y",
            },
            {
              id: "DDSM",
              name: "Pricing - DDSM",
              shortName: "Pricing - ",
              edi: "N",
              api: "Y",
            },
            {
              id: "PIT",
              name: "Pricing - Intermodal",
              shortName: "PRI INT",
              edi: "N",
              api: "Y",
            },
            {
              id: "PRC",
              name: "Pricing Contrcat",
              shortName: "Pricing Co",
              edi: "N",
              api: "Y",
            },
            {
              id: "PRF",
              name: "Pricing - Contracts - USC",
              shortName: "PRI USC",
              edi: "Y",
              api: "N",
            },
            {
              id: "PRN",
              name: "Pricing - Contracts - Quotations",
              shortName: "PRI QUO",
              edi: "Y",
              api: "N",
            },
            {
              id: "PRQ",
              name: "Pricing - Instant Quote & Contracts",
              shortName: "PRI IQ",
              edi: "N",
              api: "N",
            },
          ],
        },
        {
          mainProductId: "BKG",
          mainProductName: "Booking",
          mainproductShortName: "BKG",
          edi: "Y",
          api: "N",
          subProducts: [
            {
              id: "BKC",
              name: "Booking Confirmation",
              shortName: "BKG CONF",
              edi: "Y",
              api: "N",
            },
            {
              id: "BKR",
              name: "Booking Request",
              shortName: "BKG REQ",
              edi: "Y",
              api: "Y",
            },
            {
              id: "BKS",
              name: "Booking - Shipping Order",
              shortName: "BKG SO",
              edi: "Y",
              api: "N",
            },
          ],
        },
        {
          mainProductId: "SHIP",
          mainProductName: "Shipment",
          mainproductShortName: "Shipment",
          edi: "N",
          api: "Y",
          subProducts: [
            {
              id: "SHEV",
              name: "Shipment Events",
              shortName: "Shipment E",
              edi: "N",
              api: "Y",
            },
          ],
        },
        {
          mainProductId: "SI",
          mainProductName: "Shipping Instructions",
          mainproductShortName: "SI",
          edi: "Y",
          api: "N",
          subProducts: [
            {
              id: "SIC",
              name: "Shipping Instructions - Confirmation",
              shortName: "SI CONF",
              edi: "Y",
              api: "N",
            },
            {
              id: "SIR",
              name: "Shipping Instructions - Request",
              shortName: "SI REQ",
              edi: "Y",
              api: "Y",
            },
          ],
        },
        {
          mainProductId: "ALC",
          mainProductName: "Allocation",
          mainproductShortName: "ALC",
          edi: "N",
          api: "Y",
          subProducts: [],
        },
        {
          mainProductId: "BL",
          mainProductName: "Bills of Lading",
          mainproductShortName: "BL",
          edi: "Y",
          api: "N",
          subProducts: [
            {
              id: "BLD",
              name: "Bills of Lading - Data",
              shortName: "BL DATA",
              edi: "N",
              api: "Y",
            },
            {
              id: "BLE",
              name: "Bills of Lading - Events",
              shortName: "BL EVENT",
              edi: "N",
              api: "Y",
            },
            {
              id: "CBL",
              name: "Bills of Lading - BLPDF - Copy",
              shortName: "BLPDF",
              edi: "Y",
              api: "Y",
            },
            {
              id: "OBL",
              name: "Bills of Lading - Original",
              shortName: "OBL",
              edi: "N",
              api: "Y",
            },
          ],
        },
        {
          mainProductId: "TRK",
          mainProductName: "Tracking",
          mainproductShortName: "TRK",
          edi: "Y",
          api: "Y",
          subProducts: [
            {
              id: "TRKEV",
              name: "Tracking Events",
              shortName: "Tracking E",
              edi: "N",
              api: "Y",
            },
          ],
        },
        {
          mainProductId: "INV",
          mainProductName: "Invoices",
          mainproductShortName: "INV",
          edi: "Y",
          api: "N",
          subProducts: [
            {
              id: "INC",
              name: "Invoice Copy PDF",
              shortName: "Invoice Co",
              edi: "N",
              api: "Y",
            },
            {
              id: "IND",
              name: "Invoice Data",
              shortName: "Invoice Da",
              edi: "N",
              api: "Y",
            },
          ],
        },
        {
          mainProductId: "NOA",
          mainProductName: "Arrival Notice",
          mainproductShortName: "NOA",
          edi: "Y",
          api: "N",
          subProducts: [],
        },
        {
          mainProductId: "VGM",
          mainProductName: "VGM",
          mainproductShortName: "VGM",
          edi: "Y",
          api: "Y",
          subProducts: [],
        },
        {
          mainProductId: "VAS",
          mainProductName: "Value Added Services",
          mainproductShortName: "VAS",
          edi: "N",
          api: "Y",
          subProducts: [],
        },
      ];

      //   setProducts(productsData);
      filterProductsByType("EDI");
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch teams from API
  const fetchTeams = async () => {
    setIsLoading(true);
    try {
      // Mock data for teams
      const teamsData = [
        {
          id: 1001,
          name: "ECOM_HO",
          value: "1001",
          createdAt: "2020-08-02T09:38:26",
          updatedAt: "2020-08-02T09:38:27",
        },
        {
          id: 1002,
          name: "ECOM_HO_B2B",
          parentId: 1001,
          value: "1002",
          createdAt: "2020-08-02T09:39:42",
          updatedAt: "2020-08-02T09:39:43",
        },
        {
          id: 1003,
          name: "ECOM_HO_WEB",
          parentId: 1001,
          value: "1003",
          createdAt: "2020-08-02T09:39:42",
          updatedAt: "2020-08-02T09:39:43",
        },
        {
          id: 1004,
          name: "ECOM_HKG_B2B",
          parentId: 1002,
          value: "1004",
          createdAt: "2020-08-02T09:39:42",
          updatedAt: "2020-08-02T09:39:43",
        },
        {
          id: 1005,
          name: "ECOM_MDR_B2B",
          parentId: 1003,
          value: "1005",
          createdAt: "2020-08-02T09:39:42",
          updatedAt: "2020-08-02T09:39:43",
        },
        {
          id: 1006,
          name: "ECOM_US_B2B",
          parentId: 1002,
          value: "1006",
          createdAt: "2020-08-02T09:39:42",
          updatedAt: "2020-08-02T09:39:42",
        },
      ];

      //   setTeamsList(teamsData);
      //   setTeamsIdList(teamsData.map((team) => team.id));
    } catch (error) {
      console.error("Error fetching teams:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Filter products by EDI or API
  const filterProductsByType = (type) => {
    if (!products || products.length === 0) return;

    const filtered = products.filter((product) =>
      type === "EDI" ? product.edi === "Y" : product.api === "Y"
    );

    setFilteredProducts(filtered);
  };

  // Handle filter type change (EDI/API)
  const handleFilterTypeChange = (type) => {
    setSelectedFilterType(type);
    setSelectedProducts([]);
    handleObjChange("Channel", type);
    setFormData((prev) => ({ ...prev, Products: null }));
  };

  // Handle product selection
  const handleProductsChangeOld = (product, isSelected) => {
    console.log("prodcut ", product);
    let updatedSelected = [...selectedProducts];

    const isParent = !!product.mainProductId || !!product.subProducts;
    const mainProductId = product.mainProductId || product.id;

    if (isSelected) {
      // ADDING products
      if (isParent) {
        const parent = filteredProducts.find(
          (p) => p.mainProductId === mainProductId
        );
        if (parent) {
          // Add parent
          if (
            !updatedSelected.some(
              (p) => p.mainProductId === parent.mainProductId
            )
          ) {
            updatedSelected.push({
              mainProductId: parent.mainProductId,
              mainProductName: parent.mainProductName,
            });
          }
          // Add children
          parent.subProducts.forEach((sub) => {
            if (!updatedSelected.some((p) => p.id === sub.id)) {
              updatedSelected.push({
                ...sub,
                mainProductId: parent.mainProductId,
              });
            }
          });
        }
      } else {
        // It's a child product
        if (!updatedSelected.some((p) => p.id === product.id)) {
          updatedSelected.push(product);
        }
      }
    } else {
      // REMOVING products
      if (isParent) {
        // Remove parent + all its subProducts
        updatedSelected = updatedSelected.filter(
          (p) =>
            p.mainProductId !== mainProductId &&
            !(
              p.id &&
              filteredProducts
                .find((d) => d.mainProductId === mainProductId)
                ?.subProducts.some((sp) => sp.id === p.id)
            )
        );
      } else {
        // Remove only this child
        updatedSelected = updatedSelected.filter((p) => p.id !== product.id);
      }
    }

    setSelectedProducts(updatedSelected);

    const productIds = updatedSelected.map((p) => p.id || p.mainProductId);
    setFormData((prev) => ({ ...prev, Products: productIds }));
  };
  const handleProductsChange = (product, isSelected) => {
    console.log("product change", product);
    let updatedSelected = [...selectedProducts];

    const isParent = !!product.subProducts;
    const mainProductId = product.mainProductId || product.id;

    if (isSelected) {
      // ADDING products
      if (isParent) {
        const parent = filteredProducts.find(
          (p) => p.mainProductId === mainProductId || p.id === mainProductId
        );
        if (parent) {
          if (
            !updatedSelected.some(
              (p) => p.mainProductId === parent.mainProductId
            )
          ) {
            updatedSelected.push({
              mainProductId: parent.mainProductId,
              mainProductName: parent.mainProductName,
            });
          }
          parent.subProducts.forEach((sub) => {
            if (!updatedSelected.some((p) => p.id === sub.id)) {
              updatedSelected.push({
                ...sub,
                mainProductId: parent.mainProductId,
              });
            }
          });
        }
      } else {
        if (!updatedSelected.some((p) => p.id === product.id)) {
          updatedSelected.push(product);
        }
      }
    } else {
      // REMOVING products
      if (!product.id) {
        // It's a parent (hovering and clicking main product)
        updatedSelected = updatedSelected.filter(
          (p) =>
            p.mainProductId !== mainProductId &&
            (!p.id ||
              !filteredProducts
                .find((d) => d.mainProductId === mainProductId)
                ?.subProducts.some((sp) => sp.id === p.id))
        );
      } else {
        // It's a child
        updatedSelected = updatedSelected.filter((p) => p.id !== product.id);
      }
    }

    setSelectedProducts(updatedSelected);

    const productIds = updatedSelected.map((p) => p.id || p.mainProductId);
    setFormData((prev) => ({ ...prev, Products: productIds }));
  };

  const handleTeamProductsChange = (type, value, isDelete) => {
    setFormData((prevFormData) => {
      const newFormData = { ...prevFormData };
      if (!isDelete && !isDisabledTeams) {
        newFormData[type] = newFormData[type]
          ?.split(",")
          .filter((item) => item !== value.toString())
          .join(",");
      } else {
        newFormData[type] = newFormData[type]
          ? `${newFormData[type]},${value}`
          : value;
      }
      return newFormData;
    });
  };

  // Handle object change for dropdowns
  const handleObjChange = (field, value, action) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value?.value || value || null,
    }));
  };

  // Handle input change for search fields
  const handleInputChange = (value, meta, type) => {
    // Implement search logic if needed
    if (value.length > 3) {
      ProjectSearchFilter(value, type);
    }
  };

  // Handle Select All for teams
  const handleAllSelect = (type, value, flag) => {
    if (flag === 2) {
      setIsDisabledTeams(false);
      setIsSelectAllTeams(true);
    }

    setFormData((prev) => ({
      ...prev,
      [type]: value?.join(","),
    }));
  };

  // Handle De-Select for teams
  const handleDeSelect = (type, value, flag) => {
    if (flag === 2) {
      setIsDisabledTeams(true);
      setIsSelectAllTeams(false);
    }

    setFormData((prev) => ({
      ...prev,
      [type]: null,
    }));
  };

  // Generate report
  const handleGenerateReport = async () => {
    if (formData.Products !== null && formData.ReportType !== null) {
      if (Array.isArray(formData?.Products)) {
        if (formData.Products.length > 1) {
          formData.Products = formData.Products.join(",");
        } else {
          formData.Products = formData.Products[0];
        }
      }

      try {
        setIsLoading(true);
        const response = await axios.get(
          `${process.env.REACT_APP_API_URL}/api/projects/reports`,
          {
            responseType: "blob",
            params: formData,
            crossdomain: true,
            headers: {
              range: "0-999",
            },
          }
        );

        const blob = new Blob([response.data], {
          type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        });

        saveAs(blob, `project_reports_${formattedDate}.xlsx`);

        setIsLoading(false);
      } catch (error) {
        console.error("Error downloading Excel file:", error);

        // Check for timeout status (usually 408 or custom backend timeout like 504)
        const timeoutStatusCodes = [408, 504];

        if (
          error.code === "ECONNABORTED" ||
          timeoutStatusCodes.includes(error.response?.status)
        ) {
          errorNotify("Please select date. The process timed out.");
        } else if (error.response && error.response.data) {
          const reader = new FileReader();
          reader.onload = function () {
            const text = reader.result;
            try {
              const jsonError = JSON.parse(text);
              console.error(jsonError.errors?.[0] || "Unknown error");
              alert(
                jsonError.errors?.[0] ||
                  "An error occurred while processing the file."
              );
            } catch (e) {
              console.error("Error parsing error response:", e);
              alert("An unexpected error occurred.");
            }
          };
          reader.readAsText(error.response.data);
        } else {
          alert("An unknown network error occurred.");
        }

        setIsLoading(false);
      }
    } else {
      // Notify user to select at least one product
      if (!formData.Products) {
        errorNotify("Please select at least one Product");
      } else if (!formData.ReportType) {
        errorNotify("Please select Report Type");
      } else {
        errorNotify("Something went wrong, please contact admin");
      }
    }
  };

  const handleSearch = (e) => {
    const searchValue = e.target.value.toLowerCase();
    console.log("e");

    const filtered = products
      .map((product) => {
        const filteredSubProducts = product.subProducts.filter((sub) =>
          sub.name.toLowerCase().includes(searchValue)
        );

        const matchesMainProduct = product.mainProductName
          .toLowerCase()
          .includes(searchValue);

        if (matchesMainProduct || filteredSubProducts.length > 0) {
          return {
            ...product,
            subProducts:
              filteredSubProducts.length > 0 || !matchesMainProduct
                ? filteredSubProducts
                : product.subProducts,
          };
        }

        return null;
      })
      .filter(Boolean); // removes null entries
    console.log("filtered", products, filteredProducts, filtered);

    if (searchValue?.length > 0) {
      setFilteredProducts(filtered);
    } else {
      filterProductsByType(selectedFilterType);
    }
  };

  useEffect(() => {
    const hasProducts =
      projectProductsNestedFilterList &&
      projectProductsNestedFilterList.length > 0;
    const hasTeams = teamListOptions && teamListOptions.length > 0;

    if (hasProducts) {
      setProducts(projectProductsNestedFilterList);
    }

    if (hasTeams) {
      setTeamsList(teamListOptions);
      setTeamsIdList(teamListOptions.map((team) => team.id)); // Use raw list, not mapped one
    }
  }, [projectProductsNestedFilterList, teamListOptions]);

  return (
    <CustomRow className="d-flex flex-row">
      {/* Left Sidebar */}
      <CustomCol xl={3} lg={4} md={12} sm={12}>
        <CustomCard className={"h-70"}>
          <CustomCardBody className={"h-90"}>
            {/* Product Selection */}
            <Row className="justify-content-between">
              <Col>
                <TitleHeader title={"PRODUCT"} />
              </Col>
              <Col className="mt-4">
                <Form.Check
                  inline
                  type="radio"
                  label="EDI"
                  name="productFilter"
                  id="edi-filter"
                  checked={selectedFilterType === "EDI"}
                  onChange={() => handleFilterTypeChange("EDI")}
                />
                <Form.Check
                  inline
                  type="radio"
                  label="API"
                  name="productFilter"
                  id="api-filter"
                  checked={selectedFilterType === "API"}
                  onChange={() => handleFilterTypeChange("API")}
                />
              </Col>
            </Row>

            <Row className="mt-2">
              <Col md={12}>
                <Form.Control
                  type="text"
                  placeholder="Search"
                  className="mb-3"
                  onChange={handleSearch}
                />

                {false ? (
                  <SkeletonLoading count={5} height={500} />
                ) : (
                  <div
                    className="product-list"
                    style={{
                      height: "100vh",
                      borderRight: "1px solid #dee2e6",
                      borderRadius: "4px",
                    }}
                  >
                    {filteredProducts.map((product) => (
                      <div key={product.mainProductId} className="product-item">
                        <Form.Check
                          type="checkbox"
                          id={`product-${product.mainProductId}`}
                          label={product.mainProductName}
                          onChange={(e) =>
                            handleProductsChange(product, e.target.checked)
                          }
                          checked={selectedProducts.some(
                            (p) => p.mainProductId === product.mainProductId
                          )}
                        />

                        {product.subProducts &&
                          product.subProducts.length > 0 && (
                            <div className="sub-products ml-4">
                              {product.subProducts.map((subProduct) => (
                                <Form.Check
                                  key={subProduct.id}
                                  type="checkbox"
                                  id={`subproduct-${subProduct.id}`}
                                  label={subProduct.name}
                                  className="ml-3"
                                  style={{ marginLeft: "20px" }}
                                  onChange={(e) =>
                                    handleProductsChange(
                                      subProduct,
                                      e.target.checked
                                    )
                                  }
                                  checked={selectedProducts.some(
                                    (p) => p.id === subProduct.id
                                  )}
                                />
                              ))}
                            </div>
                          )}
                      </div>
                    ))}
                  </div>
                )}
              </Col>
            </Row>
          </CustomCardBody>
        </CustomCard>
      </CustomCol>

      {/* Right Side */}
      <CustomCol xl={9} lg={8} md={12} sm={12} className={"d-flex flex-column"}>
        {/* Selected Products Card */}
        <CustomCard className={"w-100 h-10"}>
          <Row>
            <Col>
              <TitleHeader title={"SELECTED PRODUCTS"} />
            </Col>
          </Row>
          <Row md={8}>
            <div
              className="selected-products-container"
              style={{ padding: "15px", minHeight: "100px", width: "100%" }}
            >
              {selectedProducts?.length === 0 ? (
                <div className="d-flex justify-content-center">
                  <i className="text-secondary fs-1">Please select product</i>
                </div>
              ) : (
                <div className="selected-products-list d-flex flex-wrap">
                  {selectedProducts.map((product) => {
                    const isMainProduct = !!product.mainProductName;
                    const isSubProduct =
                      !!product.id && !!product.mainProductId;
                    const productKey = product.id || product.mainProductId;
                    const isHoveringMain = isHover === product.mainProductId;
                    const shouldShowIcon = isMainProduct
                      ? isHover === product.mainProductId
                      : isHover === product.id ||
                        isHover === product.mainProductId;

                    const handleRemoveClick = () => {
                      if (isMainProduct && isHoveringMain) {
                        handleProductsChange(
                          { mainProductId: product.mainProductId },
                          false
                        );
                      } else {
                        handleProductsChange(product, false);
                      }
                    };

                    const hoverKey = isMainProduct
                      ? product.mainProductId
                      : product.id;

                    return (
                      <Button
                        variant="primary"
                        key={productKey}
                        className="selected-product-item m-1 p-2"
                        style={{ display: "flex", alignItems: "center" }}
                        onMouseEnter={() => setIsHover(hoverKey)}
                        onMouseLeave={() => setIsHover(null)}
                        onClick={handleRemoveClick}
                      >
                        <span>{product.name || product.mainProductName}</span>
                        <span>
                          {shouldShowIcon ? (
                            <IconX
                              color="red"
                              className="icon-highlight cursor-pointer mx-2"
                            />
                          ) : (
                            <IconChecks className="icon-highlight mx-2 cursor-pointer" />
                          )}
                        </span>
                      </Button>
                    );
                  })}
                </div>
              )}
            </div>
          </Row>
        </CustomCard>

        {/* Team Selection */}
        <CustomCard className={"mb-4 mt-0"}>
          <Row>
            <Col>
              <TitleHeader title={"TEAM"} />
            </Col>
            <Col className="text-end mt-3 mx-3">
              {isDisabledTeams ? (
                <Button
                  variant="primary"
                  onClick={() => handleAllSelect("Team", teamsIdList, 2)}
                  style={{ height: "2rem" }}
                >
                  Select-All
                </Button>
              ) : (
                <Button
                  variant="danger"
                  onClick={() => handleDeSelect("Team", null, 2)}
                  style={{ height: "2rem" }}
                >
                  De-Select
                </Button>
              )}
            </Col>
          </Row>
          <CustomCardBody className={"d-flex flex-wrap gap-2"}>
            {loaders.isProjectFilterLoading ? (
              <SkeletonLoading
                count={1}
                height={50}
                style={{ marginLeft: "10px", width: "64vw" }}
                baseColor={"#f0f0f0"}
                highlightColor={"#e0e0e0"}
              />
            ) : (
              teamsList?.map((item, index) => (
                <Col key={index}>
                  <CustomSelectButton
                    item={item}
                    name="Teams"
                    handleChange={handleTeamProductsChange}
                    isDeselect={isDisabledTeams}
                    isSelectAll={isSelectAllTeams}
                  />
                </Col>
              ))
            )}
          </CustomCardBody>
        </CustomCard>

        {/* Partner Details */}
        <CustomCard>
          <Row>
            <Col>
              <TitleHeader title={"PARTNER DETAILS"} />
            </Col>
          </Row>

          <Row>
            {false ? (
              <SkeletonLoading
                count={1}
                height={50}
                style={{ marginTop: "0.6rem", marginLeft: "14px" }}
                baseColor={"#f0f0f0"}
                highlightColor={"#e0e0e0"}
              />
            ) : (
              <CustomCardBody>
                <Row
                  style={{
                    gap: "20px",
                    width: "50vw",
                    marginLeft: "10px",
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <Col>
                    <label htmlFor="Customer">Customer</label>
                  </Col>
                  <Col>
                    <label htmlFor="Platform">Platform</label>
                  </Col>
                  <Col>
                    <label htmlFor="Segment">Segment</label>
                  </Col>
                  <Col>
                    <label htmlFor="GeoGraphical Scope">
                      Geographical Scope
                    </label>
                  </Col>
                </Row>
                <Row
                  style={{
                    gap: "20px",
                    width: "50vw",
                    marginLeft: "10px",
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  {["CustomerName", "Platform", "Segment", "GeoScope"].map(
                    (fieldName) => (
                      <Col key={fieldName}>
                        <Select
                          options={fieldName === "Segment" ? segmentOption : fieldName === "GeoScope"?geoScopeOption:partnerListOptions}
                          components={{
                            DropdownIndicator: DropdownIndicatorCustoms,
                          }}
                          placeholder={`Select ${fieldName}`}
                          name={fieldName}
                          isClearable={true}
                          isSearchable={true}
                          styles={customStyles}
                          onChange={(newValue, { action }) =>
                            handleObjChange(fieldName, newValue, action)
                          }
                          onInputChange={(newValue, meta) =>
                            handleInputChange(newValue, meta, fieldName==="CustomerName"?"Partner":"Platform")
                          }
                        />
                      </Col>
                    )
                  )}
                </Row>
              </CustomCardBody>
            )}
          </Row>
        </CustomCard>
        {/* Activity Date range */}
        <CustomCard>
          <TitleHeader title={"CREATED DATE RANGE"} />
          <CustomCardBody>
            <Row style={{ gap: "20px", width: "30vw", marginLeft: "10px" }}>
              <Col>
                <label htmlFor="fromDate">FromDate</label>
              </Col>
              <Col>
                <label htmlFor="toDate">ToDate</label>
              </Col>
            </Row>
            <Row style={{ gap: "20px", width: "30vw", marginLeft: "10px" }}>
              {/* customer details */}
              <Col>
                <Form.Control
                  as="input"
                  className="form-inputbox"
                  type="date"
                  name={"FromDate"}
                  onClick={(e) => e.target.showPicker && e.target.showPicker()}
                  // value={formData[field.name]}
                  // defaultValue={
                  //   getCurrentDate()
                  // }
                  onChange={(e) => handleObjChange("FromDate", e.target.value)}
                  required
                  max={getCurrentDate()}
                />
              </Col>
              {/* partner details */}
              <Col>
                <Form.Control
                  as="input"
                  className="form-inputbox"
                  // id={field.id}
                  type="date"
                  name={"ToDate"}
                  // value={formData[field.name]}
                  // defaultValue={
                  //   getCurrentDate()
                  // }
                  onClick={(e) => e.target.showPicker && e.target.showPicker()}
                  onChange={(e) => handleObjChange("ToDate", e.target.value)}
                  required
                  max={getCurrentDate()}
                />
              </Col>
            </Row>
          </CustomCardBody>
        </CustomCard>
        {/* Others */}
        <CustomCard>
          <TitleHeader title={"Others"} />
          <CustomCardBody>
            <Row style={{ gap: "20px", width: "30vw", marginLeft: "10px" }}>
              <Col>
                <label htmlFor="reportType">
                  Report Type
                  <span style={{ color: "red" }}>&nbsp;*</span>
                </label>
              </Col>
              <Col>
                <label htmlFor="reportScope">
                  Report Scope
                  <span style={{ color: "red" }}></span>
                </label>
              </Col>
            </Row>
            <Row style={{ gap: "20px", width: "30vw", marginLeft: "10px" }}>
              <Col>
                <Select
                  options={reportTypeOption}
                  components={{ DropdownIndicator: DropdownIndicatorCustoms }}
                  placeholder="Select Type"
                  name="reportType"
                  isSearchable={true}
                  isClearable={true}
                  styles={customStyles}
                  onChange={(newValue, { action }) =>
                    handleObjChange("ReportType", newValue, action)
                  }
                  menuPlacement="top"
                />
              </Col>
              <Col>
                <Select
                  options={reportScopeOption}
                  components={{ DropdownIndicator: DropdownIndicatorCustoms }}
                  placeholder="Select Scope"
                  name="reportScope"
                  isSearchable={true}
                  styles={customStyles}
                  isClearable
                  onChange={(newValue, { action }) =>
                    handleObjChange("ReportScope", newValue, action)
                  }
                  menuPlacement="top"
                />
              </Col>
            </Row>
          </CustomCardBody>
        </CustomCard>
        {/* Generate reports */}
        <CustomCol>
          {isLoading ? (
            <div className="text-end">
              <Button variant="danger" onClick={handleGenerateReport}>
                <IconFileText />
                Generate Report
                <span className="px-2">
                  <Spinner size="sm" animation="border" />
                </span>
              </Button>
            </div>
          ) : (
            <div className="text-end">
              <Button variant="danger" onClick={handleGenerateReport}>
                <IconFileText />
                Generate Report
              </Button>
            </div>
          )}
        </CustomCol>
      </CustomCol>
    </CustomRow>
  );

  return (
    <CustomRow className="d-flex flex-row gap-2">
      {/* left side bar */}

      <CustomCol xs={12} xl={3}>
        <CustomCard className={"h-70"}>
          <CustomCardBody className={"h-90"}>
            {/* Product Selection */}
            <Row className="justify-content-between">
              <Col>
                <TitleHeader title={"PRODUCT"} />
              </Col>
              <Col className="mt-4">
                <Form.Check
                  inline
                  type="radio"
                  label="EDI"
                  name="productFilter"
                  id="edi-filter"
                  checked={selectedFilterType === "EDI"}
                  onChange={() => handleFilterTypeChange("EDI")}
                />
                <Form.Check
                  inline
                  type="radio"
                  label="API"
                  name="productFilter"
                  id="api-filter"
                  checked={selectedFilterType === "API"}
                  onChange={() => handleFilterTypeChange("API")}
                />
              </Col>
            </Row>

            <Row className="mt-2">
              <Col md={12}>
                <Form.Control
                  type="text"
                  placeholder="Search"
                  className="mb-3"
                  onChange={handleSearch}
                />

                {false ? (
                  <SkeletonLoading count={5} height={500} />
                ) : (
                  <div
                    className="product-list"
                    style={{
                      height: "100vh",
                      borderRight: "1px solid #dee2e6",
                      //   overflowY:"scroll",
                      borderRadius: "4px",
                    }}
                  >
                    {filteredProducts.map((product) => (
                      <div key={product.mainProductId} className="product-item">
                        <Form.Check
                          type="checkbox"
                          id={`product-${product.mainProductId}`}
                          label={product.mainProductName}
                          onChange={(e) =>
                            handleProductsChange(product, e.target.checked)
                          }
                          checked={selectedProducts.some(
                            (p) => p.mainProductId === product.mainProductId
                          )}
                        />

                        {product.subProducts &&
                          product.subProducts.length > 0 && (
                            <div className="sub-products ml-4">
                              {product.subProducts.map((subProduct) => (
                                <Form.Check
                                  key={subProduct.id}
                                  type="checkbox"
                                  id={`subproduct-${subProduct.id}`}
                                  label={subProduct.name}
                                  className="ml-3"
                                  style={{ marginLeft: "20px" }}
                                  onChange={(e) =>
                                    handleProductsChange(
                                      subProduct,
                                      e.target.checked
                                    )
                                  }
                                  checked={selectedProducts.some(
                                    (p) => p.id === subProduct.id
                                  )}
                                />
                              ))}
                            </div>
                          )}
                      </div>
                    ))}
                  </div>
                )}
              </Col>
            </Row>
          </CustomCardBody>
        </CustomCard>
      </CustomCol>
      {/* right side components */}
      <CustomCol
        xs={12}
        xl={9}
        className={"d-flex flex-column"}
        // style={{ maxWidth: "78dvw", maxHeight: "90dvh" }}
      >
        {/* <CustomCard width={"78dvw"}> */}
        <CustomCard className={"w-100 h-100"}>
          <Row>
            <Col>
              <TitleHeader title={"SELECTED PRODUCTS"} />
            </Col>
          </Row>
          <Row md={8}>
            <div
              className="selected-products-container"
              style={{ padding: "15px", minHeight: "210px", width: "100%" }}
            >
              {selectedProducts?.length === 0 ? (
                <div className="d-flex justify-content-center">
                  <i className="text-secondary fs-1">Please select product</i>
                </div>
              ) : (
                <div className="selected-products-list d-flex flex-wrap">
                  {selectedProducts.map((product) => {
                    console.log("products selected", product);
                    const isMainProduct = !!product.mainProductName;
                    const isSubProduct =
                      !!product.id && !!product.mainProductId;
                    const productKey = product.id || product.mainProductId;

                    // For hover state
                    const isHoveringMain = isHover === product.mainProductId;
                    // const isHoveringThis = isHover === productKey;

                    // Show IconX when:
                    // - Hovering a mainProduct: show for all items with same mainProductId
                    // - Hovering a subProduct: show only for that product
                    const shouldShowIcon = isMainProduct
                      ? isHover === product.mainProductId
                      : isHover === product.id ||
                        isHover === product.mainProductId;

                    const handleRemoveClick = () => {
                      if (isMainProduct && isHoveringMain) {
                        handleProductsChange(
                          { mainProductId: product.mainProductId },
                          false
                        );
                        // } else if (isSubProduct && isHoveringThis) {
                      } else {
                        handleProductsChange(product, false);
                      }
                    };

                    // Determine the hover key to apply on hover
                    const hoverKey = isMainProduct
                      ? product.mainProductId
                      : product.id;

                    return (
                      <Button
                        variant="primary"
                        key={productKey}
                        className="selected-product-item m-1 p-2"
                        style={{ display: "flex", alignItems: "center" }}
                        onMouseEnter={() => setIsHover(hoverKey)}
                        onMouseLeave={() => setIsHover(null)}
                        onClick={handleRemoveClick}
                      >
                        <span>{product.name || product.mainProductName}</span>

                        <span>
                          {shouldShowIcon ? (
                            <IconX
                              color="red"
                              className="icon-highlight cursor-pointer mx-2"
                            />
                          ) : (
                            <IconChecks className="icon-highlight mx-2 cursor-pointer" />
                          )}
                        </span>
                      </Button>
                    );
                  })}
                </div>
              )}
            </div>
          </Row>
        </CustomCard>
        {/* Team Selection */}
        <CustomCard className={"mb-4 mt-0"}>
          <Row>
            <Col>
              <TitleHeader title={"TEAM"} />
            </Col>
            <Col className="text-end mt-3 mx-3">
              {isDisabledTeams ? (
                <Button
                  variant="primary"
                  onClick={() => handleAllSelect("Team", teamsIdList, 2)}
                  style={{ height: "2rem" }}
                >
                  Select-All
                </Button>
              ) : (
                <Button
                  variant="danger"
                  onClick={() => handleDeSelect("Team", null, 2)}
                  style={{ height: "2rem" }}
                >
                  De-Select
                </Button>
              )}
            </Col>
          </Row>
          <CustomCardBody className={"d-flex flex-wrap gap-2"}>
            {loaders.isProjectFilterLoading ? (
              <SkeletonLoading
                count={1}
                height={50}
                style={{ marginLeft: "10px", width: "64vw" }}
                baseColor={"#f0f0f0"}
                highlightColor={"#e0e0e0"}
              />
            ) : (
              teamsList?.map((item, index) => (
                <Col key={index}>
                  <CustomSelectButton
                    item={item}
                    name="Teams"
                    handleChange={handleTeamProductsChange}
                    isDeselect={isDisabledTeams}
                    isSelectAll={isSelectAllTeams}
                  />
                </Col>
              ))
            )}
          </CustomCardBody>
        </CustomCard>

        {/* Partner Details */}
        <CustomCard>
          <Row>
            <Col>
              <TitleHeader title={"PARTNER DETAILS"} />
            </Col>
          </Row>

          <Row>
            {false ? (
              <SkeletonLoading
                count={1}
                height={50}
                style={{ marginTop: "0.6rem", marginLeft: "14px" }}
                baseColor={"#f0f0f0"}
                highlightColor={"#e0e0e0"}
              />
            ) : (
              <CustomCardBody>
                <Row
                  style={{
                    gap: "20px",
                    width: "50vw",
                    marginLeft: "10px",
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <Col>
                    <label htmlFor="Customer">Customer</label>
                  </Col>
                  <Col>
                    <label htmlFor="Customer">Platform</label>
                  </Col>
                  <Col>
                    <label htmlFor="Segment">Segment</label>
                  </Col>
                  <Col>
                    <label htmlFor="GeoGraphical Scope">
                      Geographical Scope
                    </label>
                  </Col>
                </Row>
                <Row
                  style={{
                    gap: "20px",
                    width: "50vw",
                    marginLeft: "10px",
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <Col>
                    <Select
                      options={partnerListOptions}
                      components={{
                        DropdownIndicator: DropdownIndicatorCustoms,
                      }}
                      placeholder="Select Customer"
                      name="CustomerName"
                      isClearable={true}
                      isSearchable={true}
                      styles={customStyles}
                      onChange={(newValue, { action }) =>
                        handleObjChange("CustomerName", newValue, action)
                      }
                      onInputChange={(newValue, meta) =>
                        handleInputChange(newValue, meta, "Partner")
                      }
                    />
                  </Col>
                  <Col>
                    <Select
                      options={partnerListOptions}
                      components={{
                        DropdownIndicator: DropdownIndicatorCustoms,
                      }}
                      placeholder="Select Platform"
                      name="Platform"
                      isClearable={true}
                      isSearchable={true}
                      styles={customStyles}
                      onChange={(newValue, { action }) =>
                        handleObjChange("Platform", newValue, action)
                      }
                      onInputChange={(newValue, meta) =>
                        handleInputChange(newValue, meta, "Platform")
                      }
                    />
                  </Col>
                  <Col>
                    <Select
                      options={segmentOption}
                      components={{
                        DropdownIndicator: DropdownIndicatorCustoms,
                      }}
                      placeholder="Select Platform"
                      name="PlatformName"
                      isSearchable={true}
                      isClearable={true}
                      styles={customStyles}
                      onChange={(newValue, { action }) =>
                        // handleObjChange("PlatformName",newValue, action)
                        handleObjChange("Segment", newValue, action)
                      }
                      onInputChange={(newValue, meta) =>
                        handleInputChange(newValue, meta, "Platform")
                      }
                    />
                  </Col>
                  <Col>
                    <Select
                      options={geoScopeOption}
                      components={{
                        DropdownIndicator: DropdownIndicatorCustoms,
                      }}
                      placeholder="Select Scope"
                      name="GeographicalScope"
                      isSearchable={true}
                      styles={customStyles}
                      isClearable
                      onChange={(newValue, { action }) =>
                        handleObjChange("GeoScope", newValue, action)
                      }
                    />
                  </Col>
                </Row>
              </CustomCardBody>
            )}
          </Row>
        </CustomCard>

        {/* Activity Date range */}
        <CustomCard>
          <TitleHeader title={"CREATED DATE RANGE"} />
          <CustomCardBody>
            <Row style={{ gap: "20px", width: "30vw", marginLeft: "10px" }}>
              <Col>
                <label htmlFor="fromDate">FromDate</label>
              </Col>
              <Col>
                <label htmlFor="toDate">ToDate</label>
              </Col>
            </Row>
            <Row style={{ gap: "20px", width: "30vw", marginLeft: "10px" }}>
              {/* customer details */}
              <Col>
                <Form.Control
                  as="input"
                  className="form-inputbox"
                  type="date"
                  name={"FromDate"}
                  onClick={(e) => e.target.showPicker && e.target.showPicker()}
                  // value={formData[field.name]}
                  // defaultValue={
                  //   getCurrentDate()
                  // }
                  onChange={(e) => handleObjChange("FromDate", e.target.value)}
                  required
                  max={getCurrentDate()}
                />
              </Col>
              {/* partner details */}
              <Col>
                <Form.Control
                  as="input"
                  className="form-inputbox"
                  // id={field.id}
                  type="date"
                  name={"ToDate"}
                  // value={formData[field.name]}
                  // defaultValue={
                  //   getCurrentDate()
                  // }
                  onClick={(e) => e.target.showPicker && e.target.showPicker()}
                  onChange={(e) => handleObjChange("ToDate", e.target.value)}
                  required
                  max={getCurrentDate()}
                />
              </Col>
            </Row>
          </CustomCardBody>
        </CustomCard>
        {/* Others */}
        <CustomCard>
          <TitleHeader title={"Others"} />
          <CustomCardBody>
            <Row style={{ gap: "20px", width: "30vw", marginLeft: "10px" }}>
              <Col>
                <label htmlFor="reportType">
                  Report Type
                  <span style={{ color: "red" }}>&nbsp;*</span>
                </label>
              </Col>
              <Col>
                <label htmlFor="reportScope">
                  Report Scope
                  <span style={{ color: "red" }}></span>
                </label>
              </Col>
            </Row>
            <Row style={{ gap: "20px", width: "30vw", marginLeft: "10px" }}>
              <Col>
                <Select
                  options={reportTypeOption}
                  components={{ DropdownIndicator: DropdownIndicatorCustoms }}
                  placeholder="Select Type"
                  name="reportType"
                  isSearchable={true}
                  isClearable={true}
                  styles={customStyles}
                  onChange={(newValue, { action }) =>
                    handleObjChange("ReportType", newValue, action)
                  }
                  menuPlacement="top"
                />
              </Col>
              <Col>
                <Select
                  options={reportScopeOption}
                  components={{ DropdownIndicator: DropdownIndicatorCustoms }}
                  placeholder="Select Scope"
                  name="reportScope"
                  isSearchable={true}
                  styles={customStyles}
                  isClearable
                  onChange={(newValue, { action }) =>
                    handleObjChange("ReportScope", newValue, action)
                  }
                  menuPlacement="top"
                />
              </Col>
            </Row>
          </CustomCardBody>
        </CustomCard>
        {/* Generate reports */}
        <CustomCol>
          {isLoading ? (
            <div className="text-end">
              <Button variant="danger" onClick={handleGenerateReport}>
                <IconFileText />
                Generate Report
                <span className="px-2">
                  <Spinner size="sm" animation="border" />
                </span>
              </Button>
            </div>
          ) : (
            <div className="text-end">
              <Button variant="danger" onClick={handleGenerateReport}>
                <IconFileText />
                Generate Report
              </Button>
            </div>
          )}
        </CustomCol>
      </CustomCol>
    </CustomRow>
  );
};

export default ViewProjectReports;
