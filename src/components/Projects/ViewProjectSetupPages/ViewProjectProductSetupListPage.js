import React, { useState, useMemo, useEffect } from "react";
import { Button, Col, Container, Row, Spinner, Table } from "react-bootstrap";
import styled from "styled-components";

import TableHeadSort from "../../Common/Tables/TableHeadSort";
import { motion } from "framer-motion";
import CustomInputAsyncSelect from "../../Common/Filters/CustomInputAsyncSelect";
import CustomAsyncSelect from "../../Common/Filters/CustomAsyncSelect";
import { useBoardingContext } from "../../../context/customerOnboardingContext/onBoardingContext";
import { IconEdit,  IconPlaylistAdd, IconTrash } from "@tabler/icons-react";
import { onboardingProductSetupAPI } from "../../../api/onboarding/onboarding";
import { getTeamListFromLocalStorage, getUserId } from "../../Common/utils/localStorage";
import usePagination from "../../../CustomHooks/usePagination";
import BrokenShipLoader from "../../../assets/css/Loader/BrokenShipLoader";
import ShipLoader from "../../../assets/css/Loader/ShipLoader";
import TableHead from "../../Common/Tables/TableHead";
import NewOnboardingProductSetup from "../../CustomerOnboarding/Form/NewOnboardingProductSetup";
import CustomModal from "../../Common/Modal/CustomModal";
import CustomModalTitle from "../../Common/Modal/CustomModalTitle";
import CustomModalBody from "../../Common/Modal/CustomModalBody";
import CustomModalFooter from "../../Common/Modal/CustomModalFooter";
import { handleActiveNotActive} from "../../Enrichment/utils/tableUI";
import { useProjectContext } from "../../../context/projectContext/projectContext";
import { projectSetupAPI } from "../../../api/project/projects";
import NewProjectTags from "../Form/NewProjectTagsForm";
import NewProjectTagsForm from "../Form/NewProjectTagsForm";
import NewProjectProductFormSetup from "../Form/NewProjectProductSetupForm";
import { getSingleSelectValue } from "../../../helpers/selectHelpers/formSelectHelpers";

const ViewProjectProductSetupListPage = () => {
     const [currentSortColumn, setCurrentSortColumn] = useState(null);
  const [currentSortDirection, setCurrentSortDirection] = useState(null);
  const {
    projectsProductSetupListQuery,displayDynamicProjectSetupsListRequest,
    isProjectsSetupsListLoading,
    projectSetupsListData,
    projectSetupsListDataCount,
    deleteProjectsSetupRequest,
    isProjectsSetupsDeleteLoading,
    projectFilterTags,
    handleDynamicProjectsListQueryChange,
    projectSetupsByIdData,

    IDListOption,
PARENTIDListOption,
NAMEListOption,
HONAMEListOption,
SHORTNAMEListOption,
APIMESSAGEListOption,
ORDERLISTOPTION,
LEADListOption,

IDLoading,
PARENTIDLoading,
NAMELoading,
HONAMELoading,
SHORTNAMELoading,
APIMESSAGELoading,
LEADLoading,
  } = useProjectContext();
  const teamListOptionsList = getTeamListFromLocalStorage();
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
const totalCount = projectSetupsListDataCount;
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

  const columnFiltersConfig = useMemo(
    () => [
      {
        key: "id",
        filterKey: "ID",
        label: "Id",
        options: IDListOption,
        isSearchable: true,
        isMulti: false,
        inputSearch: true,
        handleUI: (e) => e,
        isLoading: IDLoading,
        value: projectsProductSetupListQuery?.ID ? getSingleSelectValue(IDListOption, projectsProductSetupListQuery?.ID) : null,
      },
      {
        key: "parentId",
        filterKey: "PARENTID",
        label: "parentId",
        options: PARENTIDListOption,
        isSearchable: true,
        isMulti: false,
        inputSearch: true,
        handleUI: (e) => e,
        isLoading: PARENTIDLoading,
        value: projectsProductSetupListQuery?.PARENTID ? getSingleSelectValue(PARENTIDListOption, projectsProductSetupListQuery?.PARENTID) : null,
      },
      {
        key: "name",
        filterKey: "NAME",
        label: "Name",
        options: NAMEListOption,
        isSearchable: true,
        isMulti: false,
        inputSearch: false,
        handleUI: (e) => e,
        isLoading: NAMELoading,
        value: projectsProductSetupListQuery?.NAME ? getSingleSelectValue(NAMEListOption, projectsProductSetupListQuery?.NAME) : null,
      },
            {
        key: "hoName",
        filterKey: "HONAME",
        label: "Name",
        options: HONAMEListOption,
        isSearchable: true,
        isMulti: false,
        inputSearch: false,
        handleUI: (e) => e,
        isLoading: HONAMELoading,
        value: projectsProductSetupListQuery?.HONAME ? getSingleSelectValue(HONAMEListOption, projectsProductSetupListQuery?.HONAME) : null,
      },
                  {
        key: "shortName",
        filterKey: "SHORTNAME",
        label: "Name",
        options: SHORTNAMEListOption,
        isSearchable: true,
        isMulti: false,
        inputSearch: false,
        handleUI: (e) => e,
        isLoading: SHORTNAMELoading,
        value: projectsProductSetupListQuery?.SHORTNAME ? getSingleSelectValue(SHORTNAMEListOption, projectsProductSetupListQuery?.SHORTNAME) : null,
      },
      {
        key: "order",
        filterKey: "ORDER",
        label: "Order",
        options: defaultColumnOption,
        isSearchable: true,
        isMulti: false,
        inputSearch: false,
        handleUI: (e) => (e),
        value: projectsProductSetupListQuery?.ORDER ? getSingleSelectValue(ORDERLISTOPTION, projectsProductSetupListQuery?.ORDER) : null,
        isLoading: false
      },
       {
        key: "edi",
        filterKey: "isEdi",
        label: "EDI",
        options: defaultColumnOption,
        isSearchable: true,
        isMulti: false,
        inputSearch: false,
        handleUI: (e) => handleActiveNotActive(e),
        value: projectsProductSetupListQuery?.isEdi ? getSingleSelectValue(defaultColumnOption, projectsProductSetupListQuery?.isEdi) : null,
        isLoading: false,
      },
       {
        key: "api",
        filterKey: "isApi",
        label: "API",
        options: defaultColumnOption,
        isSearchable: true,
        isMulti: false,
        inputSearch: false,
        handleUI: (e) => handleActiveNotActive(e),
        value: projectsProductSetupListQuery?.isApi ? getSingleSelectValue(defaultColumnOption, projectsProductSetupListQuery?.isApi) : null,
        isLoading: false,
      },
         {
        key: "apiMessage",
        filterKey: "APIMESSAGE",
        label: "APIMessage",
        options: APIMESSAGEListOption,
        isSearchable: true,
        isMulti: false,
        inputSearch: false,
        handleUI: (e) => (e),
        value: projectsProductSetupListQuery?.APIMESSAGE ? getSingleSelectValue(APIMESSAGEListOption, projectsProductSetupListQuery?.APIMESSAGE) : null,
        isLoading: APIMESSAGELoading,
      },
       {
        key: "ediTeam",
        filterKey: "ediTeam",
        label: "EDI Team",
        options: teamListOptionsList,
        isSearchable: true,
        isMulti: false,
        inputSearch: false,
        handleUI: (e) => (e),
        value: projectsProductSetupListQuery?.ediTeam ? getSingleSelectValue(teamListOptionsList, projectsProductSetupListQuery?.ediTeam) : null,
        isLoading: false,
      },
        {key: "view",filterKey:"view",label:"view",options:[],isSearchable:false,isMulti:false,inputSearch:false, handleUI:  (e)=> e,value:null},
    ],
    [
         IDListOption,
PARENTIDListOption,
NAMEListOption,
HONAMEListOption,
SHORTNAMEListOption,
APIMESSAGEListOption,
    ]
  );

    const productColumnList = [
    "Id",
    "Parent ID",
    "Name",
    "HO Name",
    "Short Name",
    "Order",
    "EDI",
    "API",
    "API_Message",
    "EDI_Team",
    ""
  ];

  const handleNewOnboardingModalClose = () => {
    setIsNewProjectModal(false);
  }

  const fetchDataFromApi = async ({ rangeValue }) => {
     displayDynamicProjectSetupsListRequest({
        query: { ...projectsProductSetupListQuery, userId: getUserId() },
        loadingKey: "isProjectsSetupsListLoading",
        dataKey: "projectSetupsListData",
        apiFn: projectSetupAPI.projectProductList(),
    },rangeValue)
  };

  const handleOnChange = (value, action, filterKey) => {
    // console.log("value",value,action);
    if(action?.removedValues?.length === 0){
      return;
    }
    handleDynamicProjectsListQueryChange("projectsProductSetupListQuery",action,value)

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
  deleteProjectsSetupRequest("products",{id: selectedProductSetup?.id},projectSetupAPI?.projectProductListById,handleDeleteProductSetupClose)
}

const handleEditProductSetup = (e,productId)=>{

  e.preventDefault();
  displayDynamicProjectSetupsListRequest({
        query: { userId: getUserId() },
        loadingKey: "isProjectsSetupsByIdLoading",
        dataKey: "projectSetupsByIdData",
        apiFn: projectSetupAPI.projectProductListById(productId?.id),
    })
  setSelectedProductSetup(productId)
  setIsEditProjectModal(true);
}

const handleEditProductSetupClose = ()=>{
  setSelectedProductSetup(null)
  setIsEditProjectModal(false);
}

  useEffect(() => {
    if(projectsProductSetupListQuery !== null){
    displayDynamicProjectSetupsListRequest({
        query: { ...projectsProductSetupListQuery, userId: getUserId() },
        loadingKey: "isProjectsSetupsListLoading",
        dataKey: "projectSetupsListData",
        apiFn: projectSetupAPI.projectProductList(),
    })
  }
  }, [projectsProductSetupListQuery]);

//   useEffect(()=>{

//     console.log("Projects milestone Setup Filter Options:", {
//       IDListOption,
// PARENTIDListOption,
// NAMEListOption,
// HONAMEListOption,
// SHORTNAMEListOption,
// APIMESSAGEListOption,
//     })
//   },[  
//      IDListOption,
// PARENTIDListOption,
// NAMEListOption,
// HONAMEListOption,
// SHORTNAMEListOption,
// APIMESSAGEListOption,
// ])
  return (
        <>
    {isNewProjectModal && (
      <NewProjectProductFormSetup
      handleClose={handleNewOnboardingModalClose}
      showModal={isNewProjectModal}
      isEditForm={false}
      title="Create Product Setup"
      productData={[]}
      />
    )}
    {
      isEditProjectModal && (
        <NewProjectProductFormSetup
          showModal={isEditProjectModal}
          handleClose={handleEditProductSetupClose}
          isEditForm={true}
          productData={projectSetupsByIdData}
          title="Edit Product Setup"
          metaData={{query:projectsProductSetupListQuery}}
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
        <CustomModalTitle redirectFun={handleDeleteProductSetupClose} title={"Delete PRODUCTS Setup"}>
        </CustomModalTitle>
        <CustomModalBody>
           <Container >
          <div>
            <div>
              Do you want to delete this Products Setup?
            </div>
          </div>
            <div className='mt-3'>
          <span>
           Products Setup for : {selectedProductSetup?.name}
          </span>
          </div>
            </Container>
        </CustomModalBody>
        <CustomModalFooter>
          <Button variant="danger" type="submit" onClick={handleDeleteSubmit}>
          Confirm 
          {isProjectsSetupsDeleteLoading && (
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

{/* <Container> */}
      <div className=" filtertable mt-2"
      id='table-header-wrapper'
      >
  {/* Left - New Project Request */}
  <div className="filter-btn mt-1">
    <Button variant="danger" 
    onClick={()=>setIsNewProjectModal(true)} 
    disabled={isProjectsSetupsListLoading}>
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

  {false ? (
    <>
          <ShipLoaderComponent />
    </>
  ) : (
    <>
      <TableHead
        props={productColumnList}
        tableType="Projects Product Setup List Page"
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
                {data?.key === "view" ?(
                  <>
                  <div></div>
                  </>
                ):data.inputSearch ? (
                  <CustomInputAsyncSelect
                    filterList={data?.options}
                    handleSearchInput={handleSearchableInput}
                    meta={data}
                    handleOnChange={handleOnChange}
                    defaultValue={data?.defaultValue}
                    enableTextFilter={data?.key === "id"}
                  />
                ) : (
                  <CustomAsyncSelect
                    filterList={data?.options}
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
   {isProjectsSetupsListLoading ? (
  <ShipLoaderComponent />
) : (
  <tbody>
    {projectSetupsListData?.length === 0 ? (
      <BrokenShipLoaderComponent/>
    ) : (
      projectSetupsListData?.map((item, idx) => (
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
                ? projectSetupsListData?.length === 0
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
{/* </Container> */}
    </>
  )
}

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

export default ViewProjectProductSetupListPage