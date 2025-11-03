import React, { useState, useMemo, useEffect } from "react";
import { Button, Col, Row, Spinner, Table } from "react-bootstrap";
import styled from "styled-components";

import TableHeadSort from "../../Common/Tables/TableHeadSort";
import { motion } from "framer-motion";
import CustomInputAsyncSelect from "../../Common/Filters/CustomInputAsyncSelect";
import CustomAsyncSelect from "../../Common/Filters/CustomAsyncSelect";
import { useBoardingContext } from "../../../context/customerOnboardingContext/onBoardingContext";
import { Link } from "react-router-dom";
import { IconEdit, IconEditCircle, IconEye, IconPlaylistAdd, IconTrash } from "@tabler/icons-react";
import { onboardingProductSetupAPI } from "../../../api/onboarding/onboarding";
import { getUserId } from "../../Common/utils/localStorage";
import usePagination from "../../../CustomHooks/usePagination";
import BrokenShipLoader from "../../../assets/css/Loader/BrokenShipLoader";
import ShipLoader from "../../../assets/css/Loader/ShipLoader";
import TableHead from "../../Common/Tables/TableHead";
import NewOnboardingProductSetup from "../Form/NewOnboardingProductSetup";
import CustomModal from "../../Common/Modal/CustomModal";
import CustomModalTitle from "../../Common/Modal/CustomModalTitle";
import CustomModalBody from "../../Common/Modal/CustomModalBody";
import CustomModalFooter from "../../Common/Modal/CustomModalFooter";
import { handleActiveNotActive,handleLeads } from "../../Enrichment/utils/tableUI";

const ViewProductSetupListPage = () => {
  const [currentSortColumn, setCurrentSortColumn] = useState(null);
  const [currentSortDirection, setCurrentSortDirection] = useState(null);
  const {
      isOnboardingProductSetupListLoading,
      isInitalOnboardingProductSetupListLoading,
      onboardingProductSetupListData,
      onboardingProductSetupListDataCount,
      handleDynamicOnboardingListQueryChange,
      APIIDOption,isAPIIDLoading,
      NAMEOption,isNAMELoading,
      PRODUCTIDOption, isPRODUCTIDLoading,
      PACKAGEOption,isPACKAGELoading,
      LEADOption,isLEADLoading,
      onboardingProductListQuery,
      displayDynamicOnboardingRequest,
      deleteOnboardingProductsSetup,
      isDeleteOnboardingProductSetupLoading,
  } = useBoardingContext();
  const listLoader = false;
  const listFilterLoader = false;

  const defaultColumnOption = [{value: "Y", label: "Yes"}, {value: "N", label: "No"}];
  const handleColumnSort = (column, direction) => {
    if (column === "VIEW") {
      setCurrentSortColumn(null);
      setCurrentSortDirection(null);
      // getProjectListDetailsWithQuery({sort:null, sortBy:null,...projectListColumnQuery});
      return;
    }
    if (currentSortColumn === column) {
      // Toggle direction
      setCurrentSortDirection((prevDirection) =>
        prevDirection === "asc" ? "desc" : "asc"
      );
    } else {
      // New column, default to ascending
      setCurrentSortColumn(column);
      setCurrentSortDirection("asc");
    }
    // getProjectListDetailsWithQuery({sort:column, sortBy:currentSortDirection === "asc"?"desc":"asc",...projectListColumnQuery});
  };

  

  // handle edit form
  const [isEditProjectModal, setIsEditProjectModal] = useState(false);
  // handle new form
  const [isNewProjectModal, setIsNewProjectModal] = useState(false);
  const [isDeleteProductSetupModal, setIsDeleteProductSetupModal] = useState(false);
  const [selectedProductSetup, setSelectedProductSetup] = useState(null);
  // pagination
const [currentPage, setCurrentPage] = useState(1);
const [range, setRange] = useState("0-24");
const totalCount = onboardingProductSetupListDataCount;
const pageSize = 25;

const paginationRange = usePagination({totalCount, pageSize, currentPage});

  const handleSearchableInput = (inputValue, filterKey) => {
    if (inputValue?.length === 1 && filterKey === "projectLead") {
      //    debouceProjectListSearchFilterOption({
      //       inputValue,
      //       filterKey:"lead"
      //     })
      return;
    }
    if (inputValue?.length >= 3) {
      // if(filterKey === "platform" || filterKey === "partner"){
      //   // debouceProjectSearchFilter({inputValue,filterKey})
      //   const modifiedKey = filterKey.replace(/Id$/, "");
      //   const finalKey = modifiedKey.charAt(0).toUpperCase() + modifiedKey.slice(1);
      //   // debouceProjectSearchFilter(inputValue,finalKey)
      //   // debouceProjectSearchFilter(inputValue,"PartnerWithOutCode")
      //   // debouceProjectListSearchFilterOption({inputValue,filterKey})
      // }else{
      //   // debouceProjectListSearchFilterOption({
      //   //   inputValue,
      //   //   filterKey: filterKey==="itRequestReference"?"Track":filterKey.toUpperCase()
      //   // })
      // }
    }
  };

  const toggleMenu = (key, isOpen) => {
    //   setOpenMenus((prev) => ({ ...prev, [key]: isOpen }));
  };




const versionDropdownOptions = ()=>{
  const getVersion =
  Array.from({ length: 9 }, (_, i) => {
    const value = i + 1; // Convert 0-based index to 1-based value (1 to 9)
    return {
      value: value,
      label: value 
    };
  });
  return getVersion;
}
const getVersionDropDownOptions =versionDropdownOptions();

  const columnFiltersConfig = useMemo(
    () => [
      {
        key: "id",
        filterKey: "productId",
        label: "Id",
        options: [],
        isSearchable: true,
        isMulti: false,
        inputSearch: true,
        handleUI: (e) => e,
        isLoading: false,
        value: null,
      },
      {
        key: "apiId",
        filterKey: "apiId",
        label: "Id",
        options: APIIDOption,
        isSearchable: true,
        isMulti: false,
        inputSearch: true,
        handleUI: (e) => e,
        isLoading: isAPIIDLoading,
        value: null,
      },
      {
        key: "name",
        filterKey: "name",
        label: "Name",
        options: NAMEOption,
        isSearchable: true,
        isMulti: false,
        inputSearch: true,
        handleUI: (e) => e,
        isLoading: isNAMELoading,
        value: null,
      },

      {
        key: "productId",
        filterKey: "productId",
        label: "Type",
        options: PRODUCTIDOption,
        isSearchable: true,
        isMulti: false,
        inputSearch: true,
        handleUI: (e) => e,
        value: false,
        isLoading: isPRODUCTIDLoading,
      },

      {
        key: "setupRequired",
        filterKey: "setupRequired",
        label: "Priority",
        options: defaultColumnOption,
        isSearchable: true,
        isMulti: false,
        inputSearch: true,
        handleUI: (e) => handleActiveNotActive(e),
        value: false,
        isLoading: false,
      },
      {
        key: "scopeRequired",
        filterKey: "scopeRequired",
        label: "Scope Required",
        options: defaultColumnOption,
        isSearchable: false,
        isMulti: false,
        inputSearch: true,
        isLoading: false,
        handleUI: (e) => handleActiveNotActive(e),
        value: false,
      },
      {
        key: "projectRequired",
        filterKey: "projectRequired",
        label: "Project Required",
        options: defaultColumnOption,
        isSearchable: false,
        isMulti: false,
        inputSearch: true,
        handleUI: (e) => handleActiveNotActive(e),
        value: false,
        isLoading: false,
      },
      {
        key: "uatRequired",
        filterKey: "uatRequired",
        label: "UAT Required",
        options: defaultColumnOption,
        isSearchable: false,
        isMulti: false,
        inputSearch: true,
        handleUI: (e) => handleActiveNotActive(e),
        value: false,
        isLoading: false,
      },
      {
        key: "projectLead",
        filterKey: "lead",
        label: "lead",
        options: LEADOption,
        isSearchable: true,
        isMulti: false,
        inputSearch: false,
        // handleUI: (e) => handleLeads(e?.split(",")),
        handleUI: (e) => e,
        value: false,
        isLoading: isLEADLoading,
      },

      {
        key: "version",
        filterKey: "version",
        label: "Version",
        options: getVersionDropDownOptions,
        isSearchable: true,
        isMulti: false,
        inputSearch: true,
        handleUI: (e) => e,
        value: false,
        isLoading: false,
      },

      {
        key: "package",
        filterKey: "package",
        label: "Package",
        options: PACKAGEOption,
        isSearchable: true,
        isMulti: false,
        inputSearch: true,
        handleUI: (e) => e,
        value: false,
        isLoading: isPACKAGELoading,
      },
        {key: "view",filterKey:"view",label:"view",options:[],isSearchable:false,isMulti:false,inputSearch:false, handleUI:  (e)=> e,value:null},
    ],
    [
      APIIDOption,NAMEOption,PACKAGEOption,LEADOption,isAPIIDLoading,isNAMELoading
    ]
  );

  const productColumnList = [
    "id",
    "api Id",
    "name",
    "product Id",
    "setup",
    "scope",
    "project",
    "uat",
    "project Lead",
    "version",
    "package",
    " "
  ];

  const handleNewOnboardingModalClose = () => {
    setIsNewProjectModal(false);
  }

  const fetchDataFromApi = async ({ rangeValue }) => {
    
      displayDynamicOnboardingRequest({
        query: { ...onboardingProductListQuery, userId: getUserId() },
        loadingKey: "isOnboardingProductSetupListLoading",
        dataKey: "onboardingProductSetupListData",
        apiFn: onboardingProductSetupAPI.getOnboardingProductDetailsAPI,
    },rangeValue)
  };

  const handleOnChange = (value, action, filterKey) => {
    // console.log("value",value,action);
    if(action?.removedValues?.length === 0){
      return;
    }
    handleDynamicOnboardingListQueryChange("onboardingProductListQuery",action,value)

    // Close the menu after selection
    if (filterKey !== "updatedAt") {
      toggleMenu(filterKey, false);
    }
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
      lowerBound = (newPage - 1) * 25;
      upperBound = newPage * 25 - 1;
    }

    let rangeStr = `${lowerBound}-${upperBound}`;
    setRange(rangeStr);

    setCurrentPage(newPage);
    fetchDataFromApi({ rangeValue: rangeStr });
  };
  const handlePageClick = (e) => {
    const pageValue = parseInt(e.target.value);
    if (!isNaN(pageValue)) {
      let lowerBound;
      let upperBound;
      if (pageValue) {
        lowerBound = (pageValue - 1) * 25;
        upperBound = pageValue * 25 - 1;
      }

      let rangeStr = `${lowerBound}-${upperBound}`;
      setRange(rangeStr);

      setCurrentPage(pageValue);
      fetchDataFromApi({ rangeValue: rangeStr });
    }
  };
  const handleGoToFirstPage = ()=>{
    setCurrentPage(1)
    setRange("0-24")
    fetchDataFromApi({ rangeValue: "0-24" });
  }

  const handleGoToLastPage = ()=>{
    let newPage = Math.ceil(totalCount/pageSize); 
    let lastCountValue = ((newPage * 25) - 1) >= totalCount? totalCount :  ((newPage * 25) - 1);

    let lowerBound;
    let upperBound;
    if (newPage) {
      lowerBound = (newPage - 1) * 25 ;
      upperBound = lastCountValue;
    }

    let rangeStr = `${lowerBound}-${upperBound}`;
    setRange(rangeStr);

    setCurrentPage(newPage);
    fetchDataFromApi({ rangeValue: rangeStr });
  }

  const ShipLoaderComponent = ()=>{
  return(
    <>
    <tbody>
    <tr>
      <td colSpan={columnFiltersConfig?.length} className="p-0">
        <div className="d-flex justify-content-center align-items-center w-100"  style={{
            height: "80vh",           // Adjust height as needed
            backgroundColor: "#f8f9fa", // Light gray background (Bootstrap's bg-light)
            pointerEvents: "none",     // Disable hover interactions
          }}>
          <ShipLoader />
        </div>
      </td>
    </tr>
  </tbody>
    </>
  )
}

  const BrokenShipLoaderComponent = (length)=>{
  return(
    <>
    <tr>
      <td colSpan={columnFiltersConfig?.length} className="p-0">
        <div className="d-flex justify-content-center align-items-center w-100"  style={{
            height: "80vh",           // Adjust height as needed
            backgroundColor: "#f8f9fa", // Light gray background (Bootstrap's bg-light)
            pointerEvents: "none",     // Disable hover interactions
          }}>
          <BrokenShipLoader />
        </div>
      </td>
    </tr>
    </>
  )
}

const handleDeleteProductSetup = (e,productId)=>{
  setIsDeleteProductSetupModal(true);
  e.preventDefault();
  setSelectedProductSetup(productId)
  // console.log("Delete Product Setup",productId);
}

const handleDeleteProductSetupClose = ()=>{
  setIsDeleteProductSetupModal(false);
  setSelectedProductSetup(null)
}



const handleDeleteSubmit = ()=>{
  deleteOnboardingProductsSetup({id: selectedProductSetup?.id},handleDeleteProductSetupClose)
}

const handleEditProductSetup = (e,productId)=>{
  e.preventDefault();
  setSelectedProductSetup(productId)
  setIsEditProjectModal(true);
}

const handleEditProductSetupClose = ()=>{
  setSelectedProductSetup(null)
  setIsEditProjectModal(false);
}

  useEffect(() => {
    // console.log("columnFilters", columnFiltersConfig);
      displayDynamicOnboardingRequest({
        query: { ...onboardingProductListQuery, userId: getUserId() },
        loadingKey: "isOnboardingProductSetupListLoading",
        dataKey: "onboardingProductSetupListData",
        apiFn: onboardingProductSetupAPI.getOnboardingProductDetailsAPI,
    })
    // console.log("IDOption",APIIDOption,isAPIIDLoading);
  }, [onboardingProductListQuery]);

  useEffect(()=>{

  },[isAPIIDLoading, isNAMELoading,selectedProductSetup,onboardingProductSetupListData,isOnboardingProductSetupListLoading])

  return (
    <>
    {isNewProjectModal && (
      <NewOnboardingProductSetup
      handleClose={handleNewOnboardingModalClose}
      show={isNewProjectModal}
      isEditForm={false}
      title="New Product Setup"
      productData={[]}
      />
    )}
    {
      isEditProjectModal && (
        <NewOnboardingProductSetup
          show={isEditProjectModal}
          handleClose={handleEditProductSetupClose}
          isEditForm={true}
          productData={selectedProductSetup}
          title="Edit Product Setup"
        />
      )
    }
    {isDeleteProductSetupModal && (
      <>
      <CustomModal 
        show
        onHide={handleDeleteProductSetupClose}
        centered
        backdrop="static"
         className="modal-sm"
        >
        <CustomModalTitle redirectFun={handleDeleteProductSetupClose} title={"Delete Product Setup"}>
          Delete Onboarding Product Setup
        </CustomModalTitle>
        <CustomModalBody>
          <div>
            <div>
              Do you want to delete this Product Setup?
            </div>
          </div>
            <div className='mt-3'>
          <span>
            Product Setup for : {selectedProductSetup?.name}
          </span>
          </div>
        </CustomModalBody>
        <CustomModalFooter>
          <Button variant="danger" type="submit" onClick={handleDeleteSubmit}>
          Confirm 
          {isDeleteOnboardingProductSetupLoading && (
            <Spinner
              animation="border"
              size="sm"
              role="status"
              className="ms-2"
              as="span"
            />
          )}
          </Button>
        </CustomModalFooter>
      </CustomModal>
      </>
    )}

      <div className=" filtertable mt-2"
      id='table-header-wrapper'
      >
  {/* Left - New Project Request */}
  <div className="filter-btn mt-1">
    <Button variant="danger" 
    onClick={()=>setIsNewProjectModal(true)} 
    disabled={isOnboardingProductSetupListLoading}>
      <IconPlaylistAdd size={22} /> &nbsp; New Product Setup
    </Button>
  </div>
</div>
    <TableContainer>
      <ResponsiveTable
  id="enrichTable"
  role="grid"
  aria-describedby="ProjectsTable_info"
  cellPadding={0}
  cellSpacing={0}
  className="table card-table table-vcenter table-hover"
  border={0}
>

  {isInitalOnboardingProductSetupListLoading ? (
    <>
          <ShipLoaderComponent />
    </>
  ) : (
    <>
      <TableHead
        props={productColumnList}
        tableType="Onboarding Product Setup List Page"
        sortColumn={currentSortColumn}
        sortDirection={currentSortDirection}
        handleSortClick={handleColumnSort}
        >
        {!listLoader && !listFilterLoader && (
          <motion.tr
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            {columnFiltersConfig?.map((data, idx) => (
              <th key={idx} className="pt-0">
                {data?.key === "view" || data?.key === "id" ?(
                  <>
                  <div></div>
                  </>
                ):data.inputSearch ? (
                  <CustomInputAsyncSelect
                    filterList={data?.options || []}
                    handleSearchInput={handleSearchableInput}
                    meta={data}
                    handleOnChange={handleOnChange}
                    defaultValue={data?.defaultValue}
                    enableTextFilter={data?.key === "id"}
                  />
                ) : (
                  <CustomAsyncSelect
                    filterList={data?.options || []}
                    handleOnChange={handleOnChange}
                    meta={data}
                  />
                )}
              </th>
            ))}
          </motion.tr>
        )}
      </TableHead>

      {/* {isOnboardingProductSetupListLoading || columnFiltersConfig?.length < 1 ? ( */}
   {isOnboardingProductSetupListLoading ? (
  <ShipLoaderComponent />
) : (
  <tbody>
    {onboardingProductSetupListData?.length === 0 ? (
      <BrokenShipLoaderComponent/>
    ) : (
      onboardingProductSetupListData?.map((item, idx) => (
        <motion.tr
          key={idx}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {columnFiltersConfig?.map((column, colIdx) => (
            <td key={colIdx} className="text-center border-end">
              {column.key === "view" ? (
                  <div className="d-flex">
                     <Row>
                    <Col
                     className="mx-1">
                       <IconEdit
                      className="icon-eye mx-1"
                      onClick={(e)=>handleEditProductSetup(e,item)} 
                      style={{
                        zIndex: 0,
                        position: "relative",
                        margin: 0,
                        padding: 0,
                        // top: "13px",
                      }}
                    />
                    </Col>
                    <Col className="mx-1">
                       <IconTrash
                      className="icon-eye mx-1"
                      style={{
                        zIndex: 0,
                        position: "relative",
                        margin: 0,
                        padding: 0,
                        // top: "13px",
                        color: "red",
                      }}
                      onClick={(e)=>handleDeleteProductSetup(e,item)}
                    />
                    </Col>
                     </Row></div>
              ) : (
                (typeof column.handleUI === "function" &&
                  column.handleUI?.(item[column.key], item?.productColor)) ||
                "-"
              )}
            </td>
          ))}
        </motion.tr>
      ))
    )}
  </tbody>
)}

    </>
  )}
</ResponsiveTable>

    </TableContainer>
       <div className="d-flex  justify-content-between pagination-ui">
            <div className="mt-3" style={{ alignSelf: "flex-end" }}>{`Showing ${
              currentPage === 1
                ? onboardingProductSetupListData?.length === 0
                  ? 0
                  : currentPage
                : (currentPage - 1) * 25 + 1
            } to ${
              currentPage * 25 - 1 >= totalCount ? totalCount : currentPage * 25
            } of ${totalCount ? totalCount : "loading..."} Entries`}</div>

            <div className="pagination-container">
              <div className="pagination-controls">
                <button
                  className="pagination-button switchPage previousPage"
                  onClick={handleGoToFirstPage}
                  disabled={currentPage === 1}
                  title="Go to the first page"
                >
                  {"|<<"}
                </button>
              </div>
              <div className="pagination-controls">
                <button
                  className="pagination-button switchPage previousPage"
                  onClick={handlePageControlClick}
                  disabled={currentPage === 1}
                >
                  {"<<"}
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
              <div>

              <button
                className="pagination-button switchPage nextPage"
                onClick={handlePageControlClick}
                // disabled={paginationRange.lastIndexOf(currentPage) === 4}
                disabled={paginationRange[paginationRange.length - 1] === currentPage}
              >
                {">>"}
              </button>
            </div>
              <div className="pagination-controls">
                <button
                  className="pagination-button switchPage nextPage"
                  onClick={handleGoToLastPage}
                  disabled={paginationRange[paginationRange.length - 1] === currentPage}
                  title="Go to the last page"
                >
                  {">>|"}
                </button>
              </div>
              </div>
       </div>
    </>
  );
};

const TableContainer = styled.div`
  width: 100%;
  position: relative;
`;

const ResponsiveTable = styled(Table)`
  width: 100%;
  /* min-width: 800px; // Set a minimum width for the table */
  table-layout: auto; // This helps with consistent column widths
  /* overflow-x: auto; */
`;

export default ViewProductSetupListPage;
