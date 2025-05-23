import React, { useEffect,useState } from "react";
import { Table, Button, Row, Col } from "react-bootstrap";
import TableHead from "../Common/Tables/TableHead";
import { usePartnerContext } from "../../context/partnerContext/partnerContext";
import DataRow from "../Common/Tables/DataRow";
import { IconEdit, IconEye, IconPlaylistAdd, IconTrash } from "@tabler/icons-react";
import { Link,useLocation } from "react-router-dom";
import usePagination from "../../CustomHooks/usePagination";
import styled from 'styled-components'
import NewPartnerForm from "./NewPartnerForm";
import { REDIRECTDOMAIN } from "../../context/globalContext/redirectContext";
const currentDomain = REDIRECTDOMAIN;
const PartnersListTable = () => {
   const location = useLocation();
  const { isPartnerListLoading, partnerDetailsList,partnerDetailsListCount,displayAllParntersList,projectsFilterQuery } = usePartnerContext();
  // handling modal
  const [isNewFormModal, setNewFormModal] = useState(false);
  // pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [range, setRange] = useState("0-24");
  const totalCount = partnerDetailsListCount; 
  const pageSize = 25;
  const paginationRange = usePagination({totalCount,pageSize,currentPage})
  const partnersHeaderConstant = [
    "NAME",
    "PARTNER TYPE",
    "CATEGORY",
    "PARTNER CODE",
    "UO CODE",
    "LOF",
    "SEGMENT",
    "GA",
    "SA",
    "ACTIVE",
    " ",
  ];

  const handleNewFormModel = () => {
    setNewFormModal(true);
  };
  const handleCloseModal = () => {
    // setIsModal(false);
    setNewFormModal(false);
  };

  const fetchDataFromApi = async ({ rangeValue }) => {
    // Replace this with your API endpoint for fetching Gantt chart data
    displayAllParntersList(projectsFilterQuery, rangeValue); //{} - should be partnersListQuery
  };
  // pagination control click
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

    function truncateText(text, maxLength) {
    if (text.length > maxLength) {
      return text.substring(0, maxLength) + "..."; // Truncate and add ellipsis
    }
    return text;
  }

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

  
  useEffect(()=>{
    const newFormPath = location.pathname === "/v2/partners/show/new"
    if(newFormPath){
      handleNewFormModel()
    }
  },[location])

  //goto first page once filter applied
  useEffect(() => {
    displayAllParntersList(projectsFilterQuery, "0-24");
    setCurrentPage(1)
  }, [projectsFilterQuery]);
  return (
    <>
    {isNewFormModal && <NewPartnerForm onClose={handleCloseModal}/>}
    <div className="d-flex flex-row filtertable justify-content-start">
      <div className="d-flex me-auto">
        <div className="filter-btn mt-1">
          <Button variant="danger" onClick={handleNewFormModel}>
            <IconPlaylistAdd size={22}/>&nbsp; New Partner Creation
          </Button>{" "}
        </div>
      </div>
    </div>
      <Table
        id="enrichTable"
        role="grid"
        aria-describedby="ProjectsTable_info"
        cellPadding={0}
        cellSpacing={0}
        className="table card-table table-vcenter table-hover table-responsive"
        border={0}
      >
        <TableHead props={partnersHeaderConstant} tableType={"PARTNERS"}/>
        {isPartnerListLoading && (
          <thead>
            <tr>
              {partnersHeaderConstant.map((item, index) => {
                return (
                  <td key={index} className="px-2" style={{ zIndex: 1,backgroundColor:"white" }}>
                    {index ===
                      Math.floor(4) && (
                      <div className="loader" style={{margin:"auto"}}></div>
                    )}
                  </td>
                );
              })}
            </tr>
          </thead>
        )}
        {partnerDetailsList.length === 0 && !isPartnerListLoading ? (
          <tbody>
            <tr>
               {partnersHeaderConstant?.map((item, index) => {
                return (
                  <td key={index} className="px-5" style={{ zIndex: 1 }}>
                    {index ===
                      Math.floor(partnersHeaderConstant.length / 2) && (
                      <div>No Data Found</div>
                    )}
                  </td>
                );
              })}
            </tr>
          </tbody>
        ) : (
          <tbody id="renderTable">
            {partnerDetailsList.map((item, index)=>{
               return(
                 <tr key={index}>
                  <td className="border-end text-center" 
                  >
                  {item.name}
                  </td>
                  <td className="text-center border-end">
                  {item.partnerType}
                  </td>
                  <td className="text-center border-end">
                  {item.category}
                  </td>
                  <td className="text-center border-end">
                  {!item.partnerCode ? "NA" : item.partnerCode}
                  </td>
                  <td className="text-center border-end">
                  {!item.uoCode ? "NA" : item.uoCode }
                  </td>
                  <td className="text-center border-end">
                  {!item?.levelofInfluence ? "NA" : item?.levelofInfluence}
                  </td>
                  <td className="text-center border-end">
                   {item.segment}
                  </td>
                  <td className="text-center border-end">
                  <span className={`status ${item.gaFlag === 'Y' ? 'status-green': 'status-red'}`}>
                    {item.gaFlag? item.gaFlag: "-"}  
                  </span>
                  </td>
                  <td className="text-center border-end">
                  <span className={`status ${item.strategic_account === 'Y' ? 'status-green': 'status-red'}`}>
                    {item.strategic_account ? item.strategic_account : "-"}  
                  </span>
                  </td>
                  <td className="text-center border-end">
                     <span className={`status ${item.active === 'Y' ? 'status-green': 'status-red'}`}>
                      {item.active}
                     </span>
                  </td>
                  <td className="text-center">
                    <Row>
                    <Col className="mx-1">
                      <IconEdit color="darkblue"/>
                    </Col>
                    <Col className="mx-1">
                      <IconTrash color="red"/>
                    </Col>
                    {/* <Col className="mx-1">
                    <Link
                      to={`https://${currentDomain}/projects/partners/show/${item.id}`}
                      target="_top"
                      >
                       <IconEye color="darkblue" className="icon-eye"/>
                      </Link>
                    </Col> */}
                    </Row>
                  </td>
                </tr>              
              )
            })}
          </tbody>
        )}
      </Table>
      <div className="d-flex  justify-content-between pagination-ui">
            {/* pagination */}
            <div className="mb-3" style={{ alignSelf: "flex-end" }}>{`Showing ${
              currentPage === 1
                ? partnerDetailsList.length === 0
                  ? 0
                  : currentPage
                : (currentPage - 1) * 25 + 1
            } to ${
              currentPage * 25 - 1 >= totalCount ? totalCount : currentPage * 25
            } of ${totalCount} Entries`}</div>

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

export default PartnersListTable;
