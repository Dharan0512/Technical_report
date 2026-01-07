import React, {memo, useCallback, useEffect, useState} from "react";
import { Table,Button,Row,Col, Image } from "react-bootstrap";
import TableHead from "../Common/Tables/TableHead";
import { IconEdit, IconEye } from "@tabler/icons-react";
import { Link } from "react-router-dom";
import usePagination from "../../CustomHooks/usePagination";
import styled from "styled-components";
import { useDashboardContext } from "../../context/dashboardContext/dashboardContext";
import { useApiDashboardContext } from "../../context/apiDashboardContext/apiDashboardContext";
import { handleLeads } from "../Enrichment/utils";
import { handleCarrierIcon, handleCountryIcon, handleLeadsArrayJoins, handlePriorityIcon, handleProductSquare, handleStatus, handleTypeIcon } from "../Enrichment/utils/tableUI";
import { REDIRECTDOMAIN } from '../../context/globalContext/redirectContext'

const currentDomain = REDIRECTDOMAIN;
// tableType = handle if the enrichment or onboarding header
// headerConstant = Partners,Enrichment,Onboarding
const DashboardAPIListTable = ({projectListURL,tableType,headerConstant}) => {
    const {getApiDashboardListData,getApiDashboardListDataCount,isApiDashboardListLoading,apiDashboardListFilterQuery} = useApiDashboardContext();
    const [currentPage, setCurrentPage] = useState(1);
    const [range, setRange] = useState("0-24");
    const pageSize = 25;
    const totalCount = getApiDashboardListDataCount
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

 const dashboardHeaderConstant = headerConstant;
  const fetchDataFromApi = async ({ rangeValue }) => {
    // Replace this with your API endpoint for fetching Gantt chart data
    projectListURL(apiDashboardListFilterQuery, rangeValue); //{} - should be partnersListQuery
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
    // let newPage = Math.ceil(totalCount/pageSize);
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
  const handleMiddleLoader = (type)=>{
    switch(type){
      case "Onboarding":
        return 4
      case "Enrichment":
        return 4
      case "Partner":
        return 3
    }
  }

  useEffect(()=>{
    projectListURL(apiDashboardListFilterQuery,"0-24")
    setCurrentPage(1)
  },[apiDashboardListFilterQuery])
  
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
            <TableHead props={dashboardHeaderConstant} tableType={tableType}/>
            {isApiDashboardListLoading && (
                <thead>
                    <tr style={{backgroundColor:"white"}}>
                        {dashboardHeaderConstant.map((item,index)=>{
                            return(
                                <td key={index} style={{zIndex:1}}>
                                    {index === handleMiddleLoader(tableType) && (
                                    <div className="loader-containers">
                                        <div className="loader"></div>
                                    </div>
                                    )}
                                </td>
                            )
                        })}
                    </tr>
                </thead>
            )}

        {getApiDashboardListDataCount === 0 && !isApiDashboardListLoading? (
          <tbody style={{backgroundColor:"white"}}>
            <tr>
               {dashboardHeaderConstant.map((item, index) => {
                return (
                  <td key={index} className="text-center" style={{ zIndex: 1 }}>
                    {index === handleMiddleLoader(tableType) && (
                      <span>No Data Found</span>
                    )}
                  </td>
                );
              })}
            </tr>
          </tbody> ) :(
            <tbody id="renderTable">
                {getApiDashboardListData && getApiDashboardListData.map((item,index)=>{
                  switch (tableType) {
                    case "Onboarding":
                      const isExpanded = item && expandedRows.includes(item.title);
                    return(
                        <tr key={index}  onClick={() => handleRowClick(item.title)}>
                          <td className="border-end text-center">{item.id}</td>
                          {/* <td className="border-end text-center">{item.crmId}</td> */}
                          <td className="border-end text-center">{item.type}</td>
                          <td className="border-end text-center">{item.channel}</td>
                          <td className="border-end text-center">{item.partner}</td>
                          <td className="border-end text-center">
                            {/* handleCountryIcon(item?.country.toLowerCase()) */}
                            <small className="text-info"><span className={`flag flag-xm flag-country-${item?.country.toLowerCase()}`}></span> &nbsp;</small>	
                            </td>
                          <td className="border-end text-center">{item.ro}</td>
                          <td className="border-end text-center">{item.requestedOn}</td>
                          <td className="border-end text-center">{handleStatus(item.status)}</td>
                          <td className="border-end text-center">{item.updatedAt}</td>
                          <td className="text-center">
                            <Link
                              to={`https://${currentDomain}/b2b-onboarding/show/${item.id}`}
                              target="_top"
                            >
                              <IconEye color="darkblue" className="icon-eye"/>
                            </Link>
                          </td>
                        </tr>
                    )
                    case "Enrichment":
                      return(
                        <tr key={index}  onClick={() => handleRowClick(item.title)}>
                          <td className="border-end text-center">
                            {item?.id}
                          </td>
                          <td className="border-end text-center">
                            <div
                                  data-bs-toggle="tooltip"
                                  data-bs-placement="top"
                                  title={`${item.lead}`}
                                  style={{ position:'relative' }}
                                >
                                <div
                                  className="avatar-list avatar-list-stacked d-flex justify-content-center align-content-center"
                                  style={{ zIndex: 0 }}
                                >
                                  {handleLeads(item?.lead?.split(","))}
                                </div>
                                </div>
                            </td>
                          <td className="border-end text-center">{item.partnerName}</td>
                          <td className="border-end text-center">{item.platformName}</td>
                          <td className="border-end text-center">{item.loaScope}</td>
                          <td className="border-end text-center">{handleStatus(item.status)}</td>
                          <td className="border-end text-center">{item.loaDate}</td>
                          <td className="border-end text-center">{item.updatedAt}</td>
                          <td className="text-center border-end">
                                <span class={`status ${item.notifitedAt ? "status-green":"status-red"}`}>
                                {
                                  `${item.notifitedAt ? "Y":"N"}`
                                }
                                </span>
                          </td>
                          <td className="text-center">
                            <Link
                              to={`https://${currentDomain}/v2/enrichment/show/${item.id}`}
                              target="_top"
                            >
                              <IconEye color="darkblue" className="icon-eye"/>
                            </Link>
                          </td>
                        </tr>
                      )
                    case "Partner":
                      return(
                        // <tr key={index}  onClick={() => handleRowClick(item.title)}>
                        //   <td className="border-end text-center">{item.id}</td>
                        //   <td className="border-end text-center">{item.name}</td>
                        //   <td className="border-end text-center">{item.type}</td>
                        //   <td className="border-end text-center">{item.category}</td>
                        //   <td className="border-end text-center">{item.partnerCode}</td>
                        //   <td className="border-end text-center">{item.uoCode}</td>
                        //   <td className="border-end text-center">{item.segment}</td>
                        //   <td className="border-end text-center">{item.globalAccount}</td>
                        //   <td className="border-end text-center">{item.strategicAccount}</td>
                        //   <td className="border-end text-center">{item.active}</td>
                        //   <td className="text-center">
                        //     <Link
                        //       to={`https://${currentDomain}/projects/partners/show/${item.id}`}
                        //       target="_top"
                        //     >
                        //       <IconEye color="darkblue" className="icon-eye"/>
                        //     </Link>
                        //   </td>
                        // </tr>

                  <tr key={index}>
                  <td className="border-end text-center" 
                  >
                  {item.name}
                  </td>
                  <td className="text-center border-end">
                  {item.type}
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
                 {item.segment}
                  </td>
                  <td className="text-center border-end">
                  <span className={`status ${item.globalAccount=== 'Y' ? 'status-green': 'status-red'}`}>
                    {item.globalAccount? item.globalAccount: "-"}  
                  </span>
                  </td>
                  <td className="text-center border-end">
                  <span className={`status ${item.strategicAccount === 'Y' ? 'status-green': 'status-red'}`}>
                    {item.strategicAccount ? item.strategicAccount : "-"}  
                  </span>
                  </td>
                  <td className="text-center border-end">
                     <span className={`status ${item.active === 'Y' ? 'status-green': 'status-red'}`}>
                      {item.active}
                     </span>
                  </td>
                  <td className="text-center">
                    <Col className="mx-1">
                    <Link
                      to={`https://${currentDomain}/projects/partners/show/${item.id}`}
                      target="_top"
                      >
                       <IconEye color="darkblue" className="icon-eye"/>
                      </Link>
                    </Col>
                  </td>
                </tr> 
                      )
                    default:
                      break;
                  }
                    
                })}

            </tbody>
          )
        }
        </Table>

        </ContentStyled>
        <div className="d-flex  justify-content-between pagination-ui">
            <div className="mb-3" style={{ alignSelf: "flex-end" }}>{`Showing ${
              currentPage === 1
                ? getApiDashboardListData.length === 0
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

export default DashboardAPIListTable