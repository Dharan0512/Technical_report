import React, { useState,useEffect } from "react";
import { Container, Table } from "react-bootstrap";
import { useDashboardContext } from "../../context/dashboardContext/dashboardContext";
import usePagination from "../../CustomHooks/usePagination";
import { Link } from "react-router-dom";
import { IconEye } from "@tabler/icons-react";
import TableHead from "../Common/Tables/TableHead";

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
}) => {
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
  const [range, setRange] = useState("0-4");
  const totalCount = dataTotalListCount;
  const pageSize = 5;
  const paginationRange = usePagination({ totalCount, pageSize, currentPage });

  const fetchDataFromApi = async ({ rangeValue }) => {
    console.log("rangeValue in api",rangeValue) 
    apiUrl({}, rangeValue); //{} - should be partnersListQuery
  };
  const handlePageClick = (e) => {
    const pageValue = parseInt(e.target.value);
    if (!isNaN(pageValue)) {
      let lowerBound;
      let upperBound;
      if (pageValue) {
        lowerBound = (pageValue - 1) * 5;
        upperBound = pageValue * 5 - 1;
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
      lowerBound = (newPage - 1) * 5;
      upperBound = newPage * 5 - 1;
    }

    let rangeStr = `${lowerBound}-${upperBound}`;
    setRange(rangeStr);

      console.log("rangeValue",rangeStr) 
    setCurrentPage(newPage);
    fetchDataFromApi({ rangeValue: rangeStr });
  };


  // useEffect(() => {
  //   apiUrl();
  // }, []);

useEffect(() => {
    console.log("dashboard dataList", paginationRange);
    setRange("0-4")
    setCurrentPage(1)
}, [queryList]);

  return (
    <Container>
    <div style={{ position: 'relative', marginTop: '5px' }}>
      <h3 style={{ fontSize: '12px' }}>{icon}{heading}</h3>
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
        >
          <TableHead props={projectHeaderConstant}/>
          {loader && (
          <thead>
            <tr>
              {projectHeaderConstant.map((item, index) => {
                return (
                  <td key={index} className="px-2" style={{ zIndex: 1 }}>
                    {index ===
                      Math.floor(projectHeaderConstant.length / 3) && (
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
                      Math.floor(projectHeaderConstant.length / 3) && (
                      <div>No Data Found</div>
                    )}
                  </td>
                );
              })}
            </tr>
          </tbody>
        ) : (
          <tbody>
            {dataList.map((item, index)=>{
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
                  {item.status}
                  </td>
                  <td>
                    <Link
                      to={`https://niya-uat.cma-cgm.com/projects/show/${item.id}`}
                      target="_blank"
                      >
                       <IconEye color="darkblue"/>
                      </Link>
                  </td>
                </tr>              
              )
            })}
          </tbody>
        )}

            {/* {dataListCount === 0 && loader === false ? (
          <tbody id="renderTable">
              <tr>
                {}
                <td colSpan="8"><sm>No data</sm></td>
              </tr>
            </tbody>
            ) : (
              
          <tbody id="renderTable">
            {dataList?.map((item, index) => {
               return(
                 <tr key={index}>
                 <td>
                  <small>
                    {item.projectId}
                    </small>
                    </td>
                 <td>
                  <small>
                    {item.type}
                    </small>
                    </td>
                 <td>
                  <small>
                    {item.product}
                    </small>
                    </td>
                 <td>
                  <small>
                    {item.partner}
                    </small>
                    </td>
                 {/* <td> */}
                  {/* <small> */}
                    {/* {item.platform} */}
                    {/* </small> */}
                    {/* </td> */}
                 {/* <td> */}
                  {/* <small> */}
                    {/* {item.milestone} */}
                    {/* </small> */}
                    {/* </td> */}
                  {/* <td>
                    <small>
                    {item.status}
                    </small>
                  </td> */}
                 {/* <td>
                  <small>
                    {item.goliveDate}
                    </small>
                    </td> 
                  <td>
                    <small>
                      <Link
                      to={`https://niya-uat.cma-cgm.com/projects/show/${item.projectId}`}
                      target="_blank"
                      >
                       <IconEye color="darkblue"/>
                      </Link>
                    </small>
                  </td>
                 </tr>
               )
              })
            )}}
          </tbody> */}
        </Table>
      </div>
      <div className="d-flex justify-content-between pagination-ui mt-2 mb-2">
        <div className="mb-3" style={{alignSelf: "flex-end"}}>
            {`Showing ${
              currentPage === 1
              ? totalCount === 0 ? 0 : currentPage : (currentPage-1)*5+1
            } to ${currentPage * 5 -1 >= totalCount ? totalCount : currentPage * 5} of ${dataTotalListCount === undefined ? 0 : dataTotalListCount} Entries`}
        </div>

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
