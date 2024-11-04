import React, { useState, useEffect } from "react";
import { Button, Card, Collapse, Table } from "react-bootstrap";
import {
  IconEye,
  IconPlaylistAdd,
} from "@tabler/icons-react";
import EnrichmentFilter from "./EnrichmentFilter";
import CustomColumnModal from "./CustomColumnModal";
import { useEnrichmentContext } from "../../context/enrichmentContext/enrichmentContext";
import NewEnrichmentForm from "./NewEnrichmentForm";
import { usePagination } from "../../CustomHooks/usePagination";
import ScrollBar from "react-perfect-scrollbar";
import { Link,useLocation } from "react-router-dom";
import { handleLeads, handleStatus } from "./utils";
import { useAuthValidator } from "../../utils/validators";
import TableHead from "../Common/Tables/TableHead";

const EnrichmentTable = () => {
  const location = useLocation();
  const {
    viewEnrichmentColumn,
    handleColumnChangeDefault,
    handleColumnDragChange,
    displayAllEnrichmentRequest,
    getAllEnrichmentData,
    getAllEnrichmentDataCount,
    enrichmentTableLoading,
    // for loader
    isEnrichmentTableLoading,
    displayEnrichmentDataSuccess,
    enrichmentListQuery,
  } = useEnrichmentContext();

  const { hasPermission,hasAnyPermission } = useAuthValidator();
  const hasProjectFullAccess = hasPermission("PROJECTS_FULLACCESS");
  const hasAnyAccess = hasAnyPermission(["PROJECTS_READ", "PROJECTS_FI;;ACCESS"]);
  const [tableData, setTableData] = useState([]);
  const [isDefaultColumn, setDefualtColumn] = useState(true);
  const [isCustomColumn, setCustomColumn] = useState(false);
  const [isModal, setIsModal] = useState(false);
  const [isNewFormModal, setNewFormModal] = useState(false);

  // pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [range, setRange] = useState("0-24");
  const totalCount = getAllEnrichmentDataCount; 
  // const totalCount = 13;
  const pageSize = 25;
  const paginationRange = usePagination({ totalCount, pageSize, currentPage });

  const headData1 = Object.entries(viewEnrichmentColumn).filter(
    (ele, index) => {
      if (ele[1] === true && ele[0] !== undefined) {
        return ele[0];
      }
    }
  );


  const headerConstant = [
    "ID",
    "LEAD",
    "PARTNER NAME",
    "PLATFORM NAME",
    "LOA SCOPE",
    "STATUS",
    "LOA DATE",
    "UPDATED AT",
    "NOTIFIED",
    "VIEW",
  ];

  const handleDefaultColumn = (e) => {
    if (isDefaultColumn === true && isCustomColumn === false) {
      return null;
    } else {
      handleColumnChangeDefault();
      setDefualtColumn(e);
      setCustomColumn(!e);
    }
    // console.log("handleDefaultColumn", e);
  };

  const handleCustomColumn = (e) => {
    if (isCustomColumn === true && isDefaultColumn === false) {
      return null;
    } else {
      setCustomColumn(e);
      setDefualtColumn(!e);
      // console.log("handleCustomColumn", e);
    }
  };

  const handleModel = () => {
    setIsModal(true);
  };

  const handleNewFormModel = () => {
    setNewFormModal(true);
  };
  const handleCloseModal = () => {
    setIsModal(false);
    setNewFormModal(false);
  };

  //NOTE: changed to utils handleLeads
  // const handleLeads = (data) => {
  //   return data.map((char, index) => {
  //     if (data.length >= 2) {
  //       if (index <= 1) {
  //         return (
  //           <>
  //             <span className="avatar avatar-sm round icon-eye">
  //               {`${char[0][0]}...`}
  //             </span>
  //           </>
  //         );
  //       }
  //     } else {
  //       return (
  //         <>
  //           <span className="avatar avatar-sm round">
  //             {`${char[0][0]}&nsbp;`}
  //           </span>
  //         </>
  //       );
  //     }
  //   });
  // };

  // table header column and td column data mapping

  const TableDataMapping = () => {
    const finalData = [];
    const headerValue = headData1;

    if (getAllEnrichmentData.length === 0) {
      setTableData(finalData);
    } else {
      getAllEnrichmentData.forEach((data) => {
        const combinedObject = {};

        headerValue.forEach((header, index) => {
          const property = header instanceof Array ? header[0] : header;

          if (data.hasOwnProperty(property)) {
            combinedObject[property] = data[property];
          }
          // console.log("header property", property, combinedObject);
        });

        if (Object.keys(combinedObject).length > 0) {
          finalData.push(combinedObject);
        }
        setTableData(finalData);
      });
    }
    displayEnrichmentDataSuccess();
  };
  const fetchDataFromApi = async ({ rangeValue }) => {
    // Replace this with your API endpoint for fetching Gantt chart data
    displayAllEnrichmentRequest(enrichmentListQuery, rangeValue);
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
  const handlePaginationClick = (e) => {
    setCurrentPage(e.target.value);
    let lowerBound = (e.target.value - 1) * 25;
    let upperBound = e.target.value * 25 - 1;
    if(upperBound >= totalCount){
      upperBound = totalCount;
    }
    setRange(`${lowerBound}-${upperBound}`);
    fetchDataFromApi({ rangeValue: `${lowerBound}-${upperBound}` }); 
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

  useEffect(() => {
    TableDataMapping();
  }, [
    viewEnrichmentColumn,
    isEnrichmentTableLoading,
    range,
    currentPage,
    enrichmentListQuery,
  ]);

  useEffect(() => {
    displayAllEnrichmentRequest(enrichmentListQuery, "0-24");
    setCurrentPage(1)
  }, [enrichmentListQuery]);

  useEffect(()=>{
    const newFormPath = location.pathname === "/v2/enrichment/show/new"
    if(newFormPath){
      handleNewFormModel()
    }
  },[location])
  return (
    <div>
      {/* {isModal && <CustomColumnModal onClose={handleCloseModal} />} */}
      {isNewFormModal && <NewEnrichmentForm onClose={handleCloseModal} />}
      <div className="d-flex flex-row filtertable justify-content-end ">
        <div className="d-flex  me-auto">
          <div className="filter-btn mt-1">
            <Button variant="danger" onClick={() => handleNewFormModel()} disabled={isEnrichmentTableLoading || !hasProjectFullAccess}>
              <IconPlaylistAdd size={22} /> &nbsp; New Enrichment Request
            </Button>{" "}
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-sm-12" style={{overflow:"hidden"}}>
          <Table
            // id="enrichTable"
            className="table card-table table-vcenter table-hover "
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
            {/* <thead
              style={{
                position: "sticky",
                top: "0",
                zIndex: "9",
                background: "transparent",
              }}
              id="header"
            >
              <tr role="row">
                {headerConstant.map((tdata, index) => {
                  return (
                    <>
                      <th
                        scope="col"
                        className="text-center sorting header"
                        tabIndex="0"
                        key={index}
                        style={
                          tdata === "Lead" ? { zIndex: 1 } : { zIndex: 0 }
                        }
                      >
                        {tdata.length > 1 ? `${tdata.toUpperCase()}` : " "}
                      </th>
                    </>
                  );
                })}
              </tr>
            </thead> */}
            <TableHead props={headerConstant} tableType={"ENRICHMENT"} />
            {/* loader */}
            {isEnrichmentTableLoading && (
              <tbody>
                <tr>
                  {headData1.map((item, index) => {
                    return (
                      <td key={index} style={{ zIndex: 1 }}>
                        {index === 4 && (
                          <div className="loader-containers">
                              <div className="loader"></div>
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              </tbody>
            )}
            {tableData.length === 0 && !isEnrichmentTableLoading ? (
              <tbody>
                <tr>
                  {/*headData1 is async code  */}
                  {headData1.map((item, index) => {
                    return (
                      <td key={index}  style={{ zIndex: 1 }}>
                        {index === 4 ? (
                          <div>No Data Found</div>
                        ) : (
                          <div></div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              </tbody>
            ) : (
              //render with body
              // <div className="renderTables" style={{ height: '400px', overflowY: 'scroll' }}>
              // {/* <div className="renderTables" style={{ height: '400px', overflowY: 'scroll' }}> */}
              <tbody id="renderTable">
                {/*tableData is async code  */}
                {tableData.map((data, index) => (
                  <React.Fragment key={index}>
                    <tr
                      className={`pointer-cursor ${
                        index % 2 === 0 ? "odd" : "even"
                      }`}
                    >
                      {/*headData1 is async code  */}
                      {headData1.map((column, colIndex) => {
                        if (column[0] === "projectLeads") {
                          return (
                            <React.Fragment key={colIndex}>
                              <td
                                className="text-item-center text-align border-end "
                              >
                                <div
                                  data-bs-toggle="tooltip"
                                  data-bs-placement="top"
                                  title={`${data[column[0]]}`}
                                  style={{ position:'relative' }}
                                >
                                <div
                                  className="avatar-list avatar-list-stacked d-flex justify-content-center align-content-center"
                                  style={{ zIndex: 0 }}
                                >
                                  {handleLeads(data[column[0]].split(","), 0)}
                                  {/* <span
                                    className="avatar avatar-sm round icon-eye"
                                    style={{ zIndex: 0}}
                                  >
                                    {`${data[column[0][0]]}`}
                                  </span> */}
                                </div>
                                </div>
                              </td>
                            </React.Fragment>
                          );
                        } else if (column[0] === "status") {
                          return (
                            <React.Fragment key={colIndex}>
                              <td className="text-center border-end">
                                {handleStatus(data[column[0]])}
                              </td>
                            </React.Fragment>
                          );
                        }else if(column[0] === "notifiedFlag"){
                          return (
                            <React.Fragment key={colIndex}>
                              <td className="text-center border-end">
                                <span class={`status ${data.notifiedFlag === "Y" ? "status-green":"status-red"}`}>
                                {
                                  `${data.notifiedFlag}`
                                }
                                </span>
                              </td>
                            </React.Fragment>
                          );
                        }else if (column[0] === "view"){
                          return (
                            <React.Fragment key={colIndex}>
                              <td
                                className="text-center border-end"
                                data-bs-toggle="tooltip"
                                data-bs-placement="top"
                                title="view page"
                                style={{ position:'relative' }}
                              >
                                <Link to={`/v2/enrichment/show/${data.id}`}>
                                <div className="text-align-center text-center" style={{position:"absolute",top:"18px",left:"30%"}}>
                                  {/* <a href={`http://localhost:3000/enrichment/show/${data.id}`} target="_blank"> */}
                                  <IconEye className="icon-eye mx-1" style={{zIndex:0,
                                    position:"sticky",
                                    top:"13px",
                                    }} />
                                  {/* </a> */}
                                </div>
                                </Link>
                              </td>
                            </React.Fragment>
                          );
                        } else {
                          return (
                            <React.Fragment key={colIndex}>
                              <td className="text-center border-end">
                                {/* <span className="avatar avatar-sm round"> */}
                                {`${data[column[0]]}`}
                                {/* </span> */}
                              </td>
                            </React.Fragment>
                          );
                        }
                      })}
                    </tr>
                  </React.Fragment>
                ))}
              </tbody>
              // {/* </div> */}
            )}
          </Table>

          <div className="d-flex  justify-content-between pagination-ui">
            {/* pagination */}
            <div className="mb-3" style={{ alignSelf: "flex-end" }}>{`Showing ${
              currentPage === 1
                ? tableData.length === 0
                  ? 0
                  : currentPage
                : (currentPage - 1) * 25 + 1
            } to ${
              currentPage * 25 - 1 >= totalCount ? totalCount : currentPage * 25
            } of ${totalCount} Entries`}</div>

            <div className="pagination-container">
                {/* first 50 */}
              <div className="pagination-controls">
                <button
                  className="pagination-button switchPage previousPage"
                  id="1"
                  onClick={(e)=>handlePaginationClick(e)}
                  disabled={currentPage === 1}
                  title="Go to the first page"
                >
                  {"|<<"}
                </button>
              </div>
              {/* prev button */}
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
      </div>
    </div>
  );
};

export default EnrichmentTable;
