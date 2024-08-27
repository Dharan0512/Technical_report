import React, { useState,useEffect, useRef } from "react";
import { Container, Table } from "react-bootstrap";
import { useDashboardContext } from "../../context/dashboardContext/dashboardContext";
import usePagination from "../../CustomHooks/usePagination";
import { Link } from "react-router-dom";
import { IconEye } from "@tabler/icons-react";
import TableHead from "../Common/Tables/TableHead";
import { handleStatus } from "../Enrichment/utils";
import MenuIconDropdown from "../Common/MenuIconDropdown";
import { REDIRECTDOMAIN } from "../../context/globalContext/redirectContext";
const currentDomain = REDIRECTDOMAIN;
const DashTable = ({
  apiUrl,
  heading,
  dataList,
  dataListCount,
  dataTotalListCount,
  queryList,
  loader,
  icon,
  project_id,
  type,
  product,
  partner,
  platform,
  milestone,
  status,
  goliveDate,
  fileName,
}) => {
  const tableRef = useRef(null);
  const projectHeaderConstant = [
    "PROJECT_ID",
    "TYPE",
    "PRODUCT",
    "PARTNER",
    "STATUS",
    " ",
  ]
  //pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [showAllRows, setShowAllRows] = useState(false);
  const [range, setRange] = useState("0-49");
  const totalCount = dataTotalListCount;
  const pageSize = 50;
  const paginationRange = usePagination({ totalCount, pageSize, currentPage });

  const fetchDataFromApi = async ({ rangeValue }) => {
    apiUrl({}, rangeValue); //{} - should be partnersListQuery
  };
  const handlePageClick = (e) => {
    const pageValue = parseInt(e.target.value);
    if (!isNaN(pageValue)) {
      let lowerBound;
      let upperBound;
      if (pageValue) {
        lowerBound = (pageValue - 1) * 50;
        upperBound = pageValue * 50 - 1;
      }
      
      let rangeStr = `${lowerBound}-${upperBound}`;
      setRange(rangeStr);

      setCurrentPage(pageValue);
      fetchDataFromApi({ rangeValue: rangeStr });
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
      lowerBound = (newPage - 1) * 50;
      upperBound = newPage * 50 - 1;
    }

    let rangeStr = `${lowerBound}-${upperBound}`;
    setRange(rangeStr);

      console.log("rangeValue",rangeStr) 
    setCurrentPage(newPage);
    fetchDataFromApi({ rangeValue: rangeStr });
  };

  const handleDownloadCSV = async ()=>{
      const rows = Array.from(tableRef.current.querySelectorAll('tr'));
      const data = rows.map(row => {
        const cells = Array.from(row.querySelectorAll('th, td'));
        return cells.map(cell => cell.textContent).join(',');
      }).join('\n');
      
      const blob = new Blob([data], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.href = url;
      link.download = fileName;
      link.click();
      URL.revokeObjectURL(url);
  }
  const handleSeeMoreClick = () => {
    setShowAllRows(true);
  };
  const handleSeeLessClick = () => {
    setShowAllRows(false);
  };


useEffect(() => {
    console.log("dashboard dataList", paginationRange);
    setRange("0-49");
    setCurrentPage(1);
    setShowAllRows(false);
}, [queryList]);

  return (
    <Container>
      <div  className="d-flex justify-content-between">
        <div style={{ position: 'relative', marginTop: '5px' }}>
          <h3 style={{ fontSize: '12px' }}>{icon}{heading}</h3>
        </div>
        <div style={{ position: 'relative', marginTop: '5px' }}>
          <MenuIconDropdown csvFunction={handleDownloadCSV}/>
        </div>
      </div>
      <div>
      <Table
        id="enrichTable"
        role="grid"
        aria-describedby="ProjectsTable_info"
        cellPadding={0}
        cellSpacing={0}
        className="table card-table table-vcenter table-hover table-responsive"
        border={0}
        ref={tableRef}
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
          {projectHeaderConstant.map((data, index) => {
            return <th key={index}
            scope="col"
            className="text-center sorting header"
            tabIndex="0"
            style={data === 'PROJECT_ID' ? { width: '12px', zIndex: 1 } : { zIndex: 0 }}
            >{data}</th>;
          })}
        </tr>
      </thead> */}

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
          <th style={{width: '9%'}} className="text-center">PROJECT_ID</th>
          <th className="text-center" style={{width: '150px'}}>TYPE</th>
          <th className="text-center" style={{width: '150px'}}>PRODUCT</th>
          <th className="text-center" style={{width: '27%'}}>PARTNER</th>
          <th className="text-center" style={{width: '150px'}}>STATUS</th>
          <th className="text-center" style={{width: '150px'}}></th>
        </tr>
      </thead>
          {loader && (
          <thead>
            <tr>
              {projectHeaderConstant.map((item, index) => {
                return (
                  <td key={index} className="px-2" style={{ zIndex: 1 }}>
                    {index ===
                      Math.floor(projectHeaderConstant.length / 2) && (
                      <div className="loader"></div>
                    )}
                  </td>
                );
              })}
            </tr>
          </thead>
        )}

         {dataListCount === 0 && !loader ? (
          <tbody>
            <tr>
               {projectHeaderConstant.map((item, index) => {
                return (
                  <td key={index} className="px-2" style={{ zIndex: 1 }}>
                    {index ===
                      Math.floor(projectHeaderConstant.length / 2) && (
                      <div>No Data Found</div>
                    )}
                  </td>
                  // <td></td>
                );
              })}
            </tr>
          </tbody>
        ) : (
          <tbody>
            {dataList.slice(0, showAllRows ? dataList.length : 5).map((item, index)=>{
               return(
                 <tr key={index}>
                  <td className="text-center border-end">
                  {item.projectId}
                  </td>
                  <td className="text-center border-end">
                  {item.type}
                  </td>
                  <td className="text-center border-end">
                  {/* <small>{item.product}</small> */}
                  {item.product}
                  </td>
                  <td className="text-center border-end">
                  {item.partner}
                  </td>
                  <td className="text-center border-end">
                  {handleStatus(item.status)}
                  </td>
                  <td className="text-center">
                    <Link
                      to={`https://${currentDomain}/projects/show/${item.projectId}`}
                      target="_blank"
                      >
                       <IconEye color="darkblue"/>
                      </Link>
                  </td>
                </tr>              
              )
            })}
            {!showAllRows && !loader && dataList.length > 5 && (
                <tr>
                  <td colSpan={6} className="text-center">
                    <button onClick={handleSeeMoreClick} className="btn btn-link">
                      Show More
                    </button>
                  </td>
                </tr>
              )}
          </tbody>
        )}

        </Table>
      </div>
      <div className="d-flex justify-content-between pagination-ui mt-2 mb-2">
        <div className="mb-3" style={{alignSelf: "flex-end"}}>
            {`Showing ${
              currentPage === 1
              ? totalCount === 0 ? 0 : currentPage : (currentPage-1)*50+1
            } to ${currentPage * 50 -1 >= totalCount ? totalCount : currentPage * 50} of ${dataTotalListCount === undefined ? 0 : dataTotalListCount} Entries`}
        </div>
          {
            showAllRows === true && !loader && dataTotalListCount > 5? 
            <div>
            <button onClick={handleSeeLessClick} className="btn btn-link">
              Show Less 
            </button>
          </div>  
          : null
          }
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
              {paginationRange.map((page, index)=>(
                <input
                  key={index}
                  type="button"
                  value={page}
                  className={`pagination-button pageNumber ${
                    page === currentPage ? "active" : ""
                  }`}
                  onClick={(e)=>handlePageClick(e)}
                />
              ))}
            </div>
            <button
                className="pagination-button switchPage nextPage"
                onClick={handlePageControlClick}
                // disabled={paginationRange.lastIndexOf(currentPage) === 4}
                disabled={paginationRange[paginationRange.length - 1] === currentPage || paginationRange.length === 0}
              >
                {">>"}
              </button>
        </div>

      </div>
    </Container>
  );
};

export default DashTable;
