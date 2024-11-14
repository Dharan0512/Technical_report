import React, {memo, useEffect, useState} from "react";
import { Table,Button,Row,Col, Image } from "react-bootstrap";
import TableHead from "../Common/Tables/TableHead";
import { IconEdit, IconEye } from "@tabler/icons-react";
import { Link } from "react-router-dom";
import usePagination from "../../CustomHooks/usePagination";
import styled from "styled-components";
import { useDashboardContext } from "../../context/dashboardContext/dashboardContext";
import { handleLeads } from "../Enrichment/utils";
import { handleCarrierIcon, handleCountryIcon, handlePriorityIcon, handleProductSquare, handleStatus, handleTypeIcon } from "../Enrichment/utils/tableUI";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { REDIRECTDOMAIN } from "../../context/globalContext/redirectContext";

const currentDomain = REDIRECTDOMAIN;
const DashboardListTable = ({projectListURL})=>{
    const {getDashboardListData,getDashboardListDataCount,isDashboardListLoading,dashboardListFilterQuery} = useDashboardContext();
    const [currentPage, setCurrentPage] = useState(1);
    const [range, setRange] = useState("0-24");
    const pageSize = 25;
    const totalCount = getDashboardListDataCount
    const paginationRange = usePagination({totalCount,pageSize,currentPage})
    const [expandedRows, setExpandedRows] = useState([]);

  // Function to handle row click
  const handleRowClick = (title) => {
    if (expandedRows.includes(title)) {
      // If already expanded, collapse it
      setExpandedRows(expandedRows.filter(row => row !== title));
    } else {
      // Otherwise, expand the row
      setExpandedRows([...expandedRows, title]);
    }
  };

  // Check if the current row is expanded
    const dashboardHeaderConstant = [
        "LEAD",
        "TYPE",
        "PRTY",
        "PRODUCT",
        "CHANNEL",
        "FORMAT",
        "PLATFORM",
        "CARRIER",
        "PARTNER",
        "TITLE",
        "TAGS",
        "REGION",
        "STATUS",
        "MILESTONE",
        "UPDATED",
        "VIEW",
  ];
  const fetchDataFromApi = async ({ rangeValue }) => {
    // Replace this with your API endpoint for fetching Gantt chart data
    projectListURL(dashboardListFilterQuery, rangeValue); //{} - should be partnersListQuery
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
    if(Object.keys(dashboardListFilterQuery).length > 0){
      projectListURL(dashboardListFilterQuery,"0-24")
      setCurrentPage(1)
    }
  },[dashboardListFilterQuery])
  
  return(
    <div>
    <div className="d-flex flex-row filtertable justify-content-start">
      <div className="d-flex me-auto">
        <div className="filter-btn mt-4">
        </div>
      </div>
    </div>
        <ContentStyled>
        <Table
        id="enrichTable"
        role="grid"
        aria-describedby="ProjectsTable_info"
        cellPadding={0}
        cellSpacing={0}
        className="table card-table table-vcenter table-hover table-responsive"
        border={0} 
        >
            <TableHead props={dashboardHeaderConstant} tableType={"DASHBOARD"}/>
            {isDashboardListLoading && (
                <thead>
                    <tr style={{backgroundColor:"white"}}>
                        {dashboardHeaderConstant.map((item,index)=>{
                            return(
                                <td key={index} style={{zIndex:1}}>
                                    {index === Math.floor(16 /2) && (
                                        <div className="loader" style={{margin:"auto"}}></div>
                                    )}
                                </td>
                            )
                        })}
                    </tr>
                </thead>
            )}

        {getDashboardListDataCount === 0 && !isDashboardListLoading? (
          <tbody style={{backgroundColor:"white"}}>
            <tr>
               {dashboardHeaderConstant.map((item, index) => {
                return (
                  <td key={index} className="px-2" style={{ zIndex: 1 }}>
                    {index ===
                      Math.floor(16 / 2) && (
                      <span>No Data Found</span>
                    )}
                  </td>
                );
              })}
            </tr>
          </tbody> ) :(
            <tbody id="renderTable">
                {getDashboardListData && getDashboardListData.map((item,index)=>{
                    const isExpanded = item && expandedRows.includes(item.title);
                    return(
                        <tr key={index}  onClick={() => handleRowClick(item.title)}>
                        <td
                            className="border-end" 
                            data-bs-toggle="tooltip"
                            data-bs-placement="top"
                            title={`${item.lead}`
                          } 
                            >
                          <small>{handleLeads([item.lead])}</small>
                        </td>
                        <td className="text-center border-end"
                            data-bs-toggle="tooltip"
                            data-bs-placement="top"
                            title={`${item.channelType}`} 
                        >
                          <small>{handleTypeIcon(item.channelType)}</small>
                        </td>
                        <td className="text-center border-end"
                           data-bs-toggle="tooltip"
                            data-bs-placement="top"
                            title={`${item.priority}`} 
                        >
                          <span className="icon-circle">
                            <small>{handlePriorityIcon(item.priority)}</small>
                          </span>
                        </td>
                        <td className="border-end">
                         <small>
                            {handleProductSquare(item.productColor)}&nbsp;
                            {item.product}
                          </small>
                        </td>
                        <td className="text-center border-end">
                          <small>{item.channel}</small>
                        </td>
                        <td className="text-center border-end">
                          <small>{item.format}</small>
                        </td>
                        <td className="text-center border-end">
                          <small>{!item.platform?"-":item.platform}</small>
                        </td>
                        <td className="text-center border-end">
                          <small>{handleCarrierIcon(item)}</small>
                        </td>
                        <td className="text-center border-end" >
                          <small>{item.partner}</small>
                        </td>
                        <td className="text-center border-end">
                          <small>
                            {item.title ? (isExpanded ? item.title : item.title.length > 10 ? `${item.title.slice(0, 10)}...` : item.title):("-")}
                          </small>

                        </td>
                        <td className="text-center border-end">
                          <small>{!item.tags?"-":item.tags}</small>
                        </td>
                        <td className="text-center border-end"
                            data-bs-toggle="tooltip"
                            data-bs-placement="top"
                            title={`${item.region}`} 
                        >
                          {/* <small>{handleCountryIcon(item.region)}</small> */}
                          <small dangerouslySetInnerHTML={{ __html: handleCountryIcon(item.region) }} />
                        </td>
                        <td className="text-center border-end">
                          <small>{handleStatus(item.status)}</small>
                        </td>
                        <td className="text-center border-end">
                          <small>{item.milestone}</small>
                        </td>
                        <td className="text-center border-end">
                          <small>{item.updatedAt}</small>
                        </td>
                        <td>
                      <Link
                      to={`https://${currentDomain}/projects/show/${item.id}`}
                      target="_top"
                      >
                       <IconEye color="darkblue" className="icon-eye"/>
                      </Link>
                        </td>
                        </tr>
                    )
                })}
            </tbody>
          )
        }
        </Table>

        </ContentStyled>
        <div className="d-flex  justify-content-between pagination-ui">
            <div className="mb-3" style={{ alignSelf: "flex-end" }}>{`Showing ${
              currentPage === 1
                ? getDashboardListData.length === 0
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
    </div>
  )
}

const ContentStyled = styled.div`
   small{
    white-space: pre-wrap;
    font-size: 1em;
   } 
`;
export default DashboardListTable;