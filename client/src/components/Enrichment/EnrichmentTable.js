import React, { useState, useEffect } from "react";
import { Button, Card, Collapse, Table } from "react-bootstrap";
import roadmapList from "../../utils/roadmapList.json";
import TableHead from "../Common/Tables/TableHead";
import {
  IconAdjustmentsAlt,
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
  console.log("hasAnyAccess",hasProjectFullAccess)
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
      console.log("inside map", ele[1] === true);
      if (ele[1] === true && ele[0] !== undefined) {
        return ele[0];
      }
    }
  );


  const headerConstant = [
    "ID",
    "LEAD",
    "CUSTOMER NAME",
    "PLATFORM NAME",
    "LOA SCOPE",
    "STATUS",
    "LOA DATE",
    "UPDATEDAT",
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

    console.log(
      "getAllEnrichmentData inside TableData",
      getAllEnrichmentData.length
    );
    if (getAllEnrichmentData.length === 0) {
      console.log("what in finalData", finalData);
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
    console.log("TableDataMapping", finalData);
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
    displayAllEnrichmentRequest(enrichmentListQuery, range);
    console.log("enrichmentListQuery", enrichmentListQuery);
  }, [enrichmentListQuery]);

  useEffect(()=>{
    const newFormPath = location.pathname === "/enrichment/show/new"
    if(newFormPath){
      handleNewFormModel()
    }
  },[location])
  return (
    <div>
      {isModal && <CustomColumnModal onClose={handleCloseModal} />}
      {isNewFormModal && <NewEnrichmentForm onClose={handleCloseModal} />}
      <div className="d-flex flex-row filtertable justify-content-end ">
        <div className="d-flex  me-auto">
          <div className="filter-btn mt-1">
            <Button variant="danger" onClick={() => handleNewFormModel()} disabled={isEnrichmentTableLoading || !hasProjectFullAccess}>
              <IconPlaylistAdd size={22} /> &nbsp; New Enrichment Request
            </Button>{" "}
          </div>
        </div>
        {/* <div className="d-flex">
          <Button
            variant={isDefaultColumn ? "warning" : "secondary"}
            onClick={() => handleDefaultColumn(!isDefaultColumn)}
          >
            DEFAULT
          </Button>
          <Button
            variant={isCustomColumn ? "danger" : "secondary"}
            onClick={() => handleCustomColumn(!isCustomColumn)}
          >
            CUSTOM
          </Button>
        </div>
        <div>
          <Button
            variant="light"
            size="sm"
            disabled={!isCustomColumn}
            onClick={() => handleModel()}
          >
            <IconAdjustmentsAlt />
          </Button>
        </div> */}
      </div>
      {/* <EnrichmentFilter/> */}
      <div className="row">
        <div className="col-sm-12">
          <Table
            id="enrichTable"
            className="table card-table table-vcenter table-hover table-responsive"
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
            <thead
              style={{
                position: "sticky",
                top: "0",
                zIndex: "9",
                background: "transparent",
              }}
              id="header"
            >
              <tr role="row">
                {/* async code */}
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
                        // aria-controls="ProjectsTable"
                        // aria-label="Lead: activate to sort column ascending"
                        // style={{ width: "33.1719px", fontSize: "14px", position:"sticky",top:"0" }}
                      >
                        {tdata.length > 1 ? `${tdata.toUpperCase()}` : " "}
                      </th>
                    </>
                  );
                })}
              </tr>
            </thead>
            {/* loader */}
            {isEnrichmentTableLoading && (
              <tbody>
                <tr>
                  {headData1.map((item, index) => {
                    console.log("headDatalenght", headData1.length);
                    return (
                      <td key={index} className="px-2" style={{ zIndex: 1 }}>
                        {index === Math.floor(headData1.length / 2) && (
                          <div className="loader"></div>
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
                    console.log("headDatalenght", headData1.length);
                    return (
                      <td key={index} className="px-2" style={{ zIndex: 1 }}>
                        {index === Math.floor(headData1.length / 2) ? (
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
                        // console.log("headData1col",column,headData1.lastIndexOf(),data[column[0]],column[0] == "status")
                        if (column[0] === "projectLeads") {
                          return (
                            <React.Fragment key={colIndex}>
                              <td
                                className="text-center  border-end "
                                data-bs-toggle="tooltip"
                                data-bs-placement="top"
                                title={`${data[column[0]]}`}
                                style={{ position:'relative' }}
                              >
                                <div
                                  className="avatar-list avatar-list-stacked d-flex justify-content-center align-content-center"
                                  style={{ zIndex: 0, position:'absolute',top:'10px' }}
                                >
                                  {handleLeads(data[column[0]].split(","), 0)}
                                  {/* <span
                                    className="avatar avatar-sm round icon-eye"
                                    style={{ zIndex: 0}}
                                  >
                                    {`${data[column[0][0]]}`}
                                  </span> */}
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
                        } else if (column[0] === "view") {
                          return (
                            <React.Fragment key={colIndex}>
                              <td
                                className="text-center border-end"
                                data-bs-toggle="tooltip"
                                data-bs-placement="top"
                                title="view page"
                                style={{ position:'relative' }}
                              >
                                <Link to={`/enrichment/show/${data.id}`}>
                                  {/* <a href={`http://localhost:3000/enrichment/show/${data.id}`} target="_blank"> */}
                                  <IconEye className="icon-eye mx-1" style={{zIndex:0,position:"absolute",top:"13px",right:"47px"}} />
                                  {/* </a> */}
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
              <button
                className="pagination-button switchPage nextPage"
                onClick={handlePageControlClick}
                disabled={paginationRange.length === currentPage}
              >
                {">>"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnrichmentTable;
