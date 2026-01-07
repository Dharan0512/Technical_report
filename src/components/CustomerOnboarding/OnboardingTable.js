import React,{useEffect,useState} from 'react';
import {Table,Button,Row,Col} from "react-bootstrap";
import TableHead from '../Common/Tables/TableHead';
import { Link,useLocation } from 'react-router-dom';
import { IconPlaylistAdd } from '@tabler/icons-react';
import { useBoardingContext } from '../../context/customerOnboardingContext/onBoardingContext';
import { handleLeads, handleStatus } from '../Enrichment/utils';
import {
  IconEye,
} from "@tabler/icons-react";
import usePagination from '../../CustomHooks/usePagination';
import NewOnboardingForm from './Form/NewOnboardingForm';
import { getUserId } from '../Common/utils/localStorage';
import CustomTable from '../Common/Tables/CustomTable';
const OnboardingTable = () => {
  const location = useLocation();
  const {isOnboardingListLoading,onboardingListData,onboardingListDataCount,displayAllOnboardingRequest,onboardingFilterQuery} = useBoardingContext(); 
  
  // pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [range, setRange] = useState("0-24");
  const totalCount = onboardingListDataCount;
    const pageSize = 25;
  const paginationRange = usePagination({ totalCount, pageSize, currentPage });
  const onBoardingHeaderConstant = [
    "ID",
    "CRM ID",
    "PARTNER",
    "TYPE",
    "COUNTRY",
    "ECOMMERCE RO",
    "REQUESTED ON",
    "STATUS",
    "UPDATED",
    ""
  ]

  //localstate
  const [isCreateFormModal, setCreateFormModal] = useState(false)

  const fetchDataFromApi = async ({ rangeValue }) => {
    // Replace this with your API endpoint for fetching Gantt chart data
    displayAllOnboardingRequest({...onboardingFilterQuery,userId:getUserId()}, rangeValue)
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

  const handleNewFormModel = ()=>{
    setCreateFormModal(true)
  }
  const handleCloseModal = ()=>{
    setCreateFormModal(false)
  }

  useEffect(()=>{
    const newFormPath = location.pathname === "/v2/b2b-onboarding/show/new"
    if(newFormPath){
      handleNewFormModel()
    }
  },[location])
  return (
    <>
    {isCreateFormModal && <NewOnboardingForm onClose={handleCloseModal}/>}
      <div className='d-flex flex-row filtertable justify-content-start'>
        <div className="d-flex me-auto">
          <div className="filter-btn mt-1">
            <Button variant='danger' onClick={() => handleNewFormModel()} >
              <IconPlaylistAdd size={22}/>&nbsp; New Onboarding Request
            </Button>{" "}
          </div>
        </div>
      </div>
      {/* <Table
          id="enrichTable"
          className={`table card-table table-vcenter ${isOnboardingListLoading ? "": "table-hover"} table-responsive`}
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
      > */}
        <CustomTable isLoading={isOnboardingListLoading}>

        <TableHead props={onBoardingHeaderConstant} tableType={"ONBOARDING"}/>
         {isOnboardingListLoading && (
              <tbody>
                <tr>
                  {onBoardingHeaderConstant?.map((item, index) => {
                    return (
                      <td key={index} className="pt-6" style={{ zIndex: 1 }}>
                        {index === Math.floor(onBoardingHeaderConstant?.length / 2) && (
                          <div>
                          <div className="loader-container">
                            <div className="loader"></div>
                          </div>
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              </tbody>
            )}
          {onboardingListData?.length === 0 && !isOnboardingListLoading ? (
            <tbody>
                <tr>
                  {onBoardingHeaderConstant.map((item, index) => {
                    return (
                      <td key={index} className="text-center" style={{ zIndex: 1 }}>
                        {index === Math.floor(4) ? (
                          <div>No Data Found</div>
                        ) : (
                          <div></div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              </tbody>
          ):(
            <tbody id='renderTable'>
               {onboardingListData.map((data, index)=>{
                return(
                <>
                  <tr key={index}>
                    <td className='text-center border-end'datatype='text' headers='ID'>{data.id}</td>
                    <td className='text-center border-end'datatype='text' headers='CRM ID'>{data.crmId}</td>
                    <td className='text-center border-end'>{data.partner}</td>
                    <td className='text-center border-end'>{data.partnerType}</td>
                    <td className='text-center border-end'>
                     <span className={`flag flag-ssm flag-country-${data.country.toLowerCase()} mx-1`}/>
                        {data.country}
                    </td>
                    <td className='text-center border-end'>{data.ro}</td>
                    <td className='text-center border-end'>{data.requested_date}</td>
                    <td className='text-center border-end'>{handleStatus(data.status)}</td>
                    <td className='text-center border-end'>{data.updated_at}</td>
                    <td className='text-center border-end'
                    style={{position:"relative"}}
                    >
                        {/* <Link to={`/onboarding/${data.id}`}> */}
                        <Link to={`/v2/b2b-onboarding/show/${data.id}`}>
                          <div className="text-align-center text-center" style={{position:"absolute",top:"12px",left:"24%"}}>
                            <IconEye className="icon-eye mx-1" style={{
                              zIndex:0,
                              top:"14px",
                              right:"47px",
                              position:"sticky",
                              // top: "15px",
                              // left: "24%",
                              }}/>
                          </div>
                        </Link>
                    </td>
                  </tr>
                </>
               )
               })}
              </tbody>
          )}
        </CustomTable>
       <div className="d-flex  justify-content-between pagination-ui">
            {/* pagination */}
            <div className="mb-3" style={{ alignSelf: "flex-end" }}>{`Showing ${
              currentPage === 1
                ? onboardingListData.length === 0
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
  )
}

export default OnboardingTable