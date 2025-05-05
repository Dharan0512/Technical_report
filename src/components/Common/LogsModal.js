import React, { useEffect, useState } from 'react'
import { Modal, Table } from 'react-bootstrap'
import TableHead from './Tables/TableHead'
import TableBody from './Tables/TableBody'
import ModalHeader from './Modal/ModalHeader'
import { useEnrichmentContext } from '../../context/enrichmentContext/enrichmentContext'
import { useParams } from 'react-router-dom'
import { formatDate } from '../../utils/formatedDates'
import {handleLeads} from "../../components/Enrichment/utils/index"
import { useBoardingContext } from '../../context/customerOnboardingContext/onBoardingContext'
import { useProjectContext } from '../../context/projectContext/projectContext'
const LogsModal = ({onClose,title,type,header, handleApi,loading=false,isOnboardModule=false,isProjectModule=false}) => {
  const {enrichmentEmailLogList,isLogLoading,enrichmentAuditLogList}= useEnrichmentContext()
  const {
    onboardingAuditLogsList,
    onboardingEmailLogsList
  } = useBoardingContext();
  const {productEmailLogsList,productAuditLogsList} = useProjectContext();
  const {id} = useParams()
  const [currentPage, setCurrentPage] = useState(1);
  const [range, setRange] = useState("0-7");
  const [itemOffset, setItemOffset] = useState(0);
  const [expandedRow, setExpandedRow] = useState(null);

const handlePageControlClick = (e) => {
     e.preventDefault();
    const switcher = e.target.className;
    let newPage = currentPage;

    if (switcher.indexOf("previousPage") > -1) {
      newPage = currentPage - 1;
      setItemOffset(itemOffset - 12);
    } else {
      newPage = currentPage + 1;
      setItemOffset(itemOffset + 12);
    }
    let lowerBound;
    let upperBound;
    if (newPage) {
      lowerBound = (newPage - 1) * 12;
      upperBound = newPage * 12 - 1;
    }
    
    let rangeStr = `${lowerBound}-${upperBound}`;
    setRange(rangeStr);

    setCurrentPage(newPage);
    // fetchDataFromApi({ rangeValue: rangeStr });
    // getAuditLogsEnrichmentRequest(id,rangeStr);
    if(isOnboardModule){
      handleApi({id},rangeStr)
    }else{
      handleApi(id,rangeStr)
    }
  };

  const handleRowClick = (index) => {
    if (expandedRow === index) {
      setExpandedRow(null); // Collapse the row if already expanded
    } else {
      setExpandedRow(index); // Expand the clicked row
    }
  };
   function truncateText(text, maxLength) {
    if (text?.length > maxLength) {
      return text.substring(0, maxLength) + "..."; // Truncate and add ellipsis
    }
    return text;
  }

  useEffect(()=>{
    console.log("productEmailLogsList,productAuditLogsList",productEmailLogsList,productAuditLogsList);
    console.log("head",header);
    handleApi(id);
  },[])

return (
    <>
    <Modal show onHide={onClose} centered backdrop="static" fullscreen style={{ 
          height: "98%", width: "100vw",  
          marginTop:"2% auto", overflow: "hidden",
          justifyContent:"center",display:'flex',alignItems:"center"}}>
        <ModalHeader title={title} onClose={onClose}/>
        {isProjectModule ? 
        <Modal.Body style={{width:"96%"}}>
          
           <div className='table-container' style={{background:"white"}}>
            <Table className={`table ${loading ? "" : "table-bordered table-hover"} table-responsive`} style={{
              position: "relative",
             borderCollapse: "collapse",
              borderSpacing: 0,
              overflowX:"scroll"
            }}>
    <TableHead props={header} tableType={"AUDIT"}/>
    {type === "audit" && 
        <tbody>
        {
            loading ? ( 
                <tr>
                    {header.map((item, index) => {
                        return (
                            <td key={index} className="text-center" style={{ zIndex: 1 }}>
                                {index === Math.floor(header?.length / 3) && (
                                    <div className="loader-container" style={{marginTop:"6%"}}>
                                      <div className="loader"></div>
                                    </div>
                                )}
                            </td>
                        );
                    })}
                </tr>
            ) : (
               productAuditLogsList?.data.length === 0 ? (
                    <tr>
                        {header.map((item, index) => {
                            return (
                                <td key={index} className="mt-6" style={{ zIndex: 1 }}>
                                    {index === Math.floor(3) && (
                                        <div>No data found</div>
                                    )}
                                </td>
                            );
                        })}
                    </tr>
                ) :

                productAuditLogsList?.data.map((data, index) => (
                    <tr id={data.id} className={expandedRow === index ? '' : 'truncate-text'} onClick={() => handleRowClick(index)}>
                        <td className='text-center'>
                            <p>{data.id}</p>
                        </td>
                        <td className='text-center'>
                            <p>{data.eventCategory}</p>
                        </td>
                        <td className='text-center'>
                            <p>
                                {expandedRow === index ? data.event : truncateText(data?.event, 50)}
                            </p>
                        </td>
                        <td className='text-center'>
                            <p>{data.ip}</p>
                        </td>
                        <td  
                        data-bs-toggle="tooltip"
                        data-bs-placement="top"
                        title={data.createdBy}
                        className='text-center'
                        style={{ position:'relative'}}>
                        <div className="text-center avatar-list avatar-list-stacked d-flex justify-content-center align-content-center" style={{ zIndex: 0, position:'absolute',top:'10px' }}
                        >
                            <p>{handleLeads([data.createdBy])}</p>
                        </div>
                        </td>
                        <td className='text-center'>
                            <p>{formatDate(data.createdAt)}</p>
                        </td>
                        <td style={{position:"relative"}} className="text-center">
                            <p>{expandedRow === index ? data.data : truncateText(data.data, 50)}</p>
                        </td>
                        <td></td>
                    </tr>
                ))
            )
        }
        </tbody>
    }
    {type === "email" && 
        <tbody>
        {
            loading ? (
                <tr>
                    {header?.map((item, index) => {
                        return (
                            <td key={index} className="" style={{ zIndex: 1 }}>
                                {index === Math.floor(6 / 2) && (
                                    <div className="loader-container" style={{marginTop:"6%"}}>
                                      <div className="loader"></div>
                                    </div>
                                )}
                            </td>
                        );
                    })}
                </tr>
            ) : (
                productEmailLogsList?.count === 0 ? (
                    <tr>
                        {header?.map((item, index) => {
                            return (
                                <td key={index} className="mt-3" style={{ zIndex: 1 }}>
                                    {index === Math.floor(2) && (
                                        <div>No data found</div>
                                    )}
                                </td>
                            );
                        })}
                    </tr>
                ) : (
                   productEmailLogsList?.data.map((data, index) => (
                        <tr id={data.id} className={expandedRow === index ? '' : 'truncate-text'} onClick={() => handleRowClick(index)}>
                            <td className='text-center'>
                                <p>{data.id}</p>
                            </td>
                            <td className='text-center'>
                                <p>{data.subject}</p>
                            </td>
                            <td className='text-center'>
                                <p>{data.emailTo}</p>
                            </td>
                            <td className='text-center'>
                                <p>{data.emailCc !== null ? data.emailCc : "NA"}</p>
                            </td>
                            <td className='text-center'>
                                <p>{data.sent}</p>
                            </td>
                            <td className='text-center'>
                                <p>{formatDate(data.updatedAt)}</p>
                            </td>
                        </tr>
                    ))
                )
            )
        }
        </tbody>
    }
</Table>

          </div>
          {type === "audit" &&(
           <div className="d-flex  justify-content-between pagination-ui">
            <div className='mb-3'  style={{ alignSelf: "flex-end" }}>
                  {`Showing ${itemOffset <= 0 ? 1 : itemOffset + 1} to ${
                    itemOffset + 12 >= productAuditLogsList.count 
                      ? productAuditLogsList?.count 
                      : itemOffset + 12
                  } of ${productAuditLogsList?.count || "loading..."} entries`}
                </div>

                <div className="pagination-container">
                  <div className="pagination-controls">
                    <button
                      className="pagination-button switchPage previousPage"
                      onClick={handlePageControlClick}
                      disabled={currentPage === 1}
                    >
                      {"<< Prev"}
                    </button>
                  </div>
                  <div className="pagination-pages">
                  </div>
                  <button
                    className="pagination-button switchPage nextPage"
                    onClick={handlePageControlClick}
                    disabled={!onboardingAuditLogsList.next}
                  >
                    {"Next >>"}
                  </button>
            </div>
              </div>
          )}
           {type === "email" &&(
           <div className="d-flex  justify-content-between pagination-ui">
                <div className='mb-3'  style={{ alignSelf: "flex-end" }}>
                  {`Showing ${itemOffset <= 0 ? 1 : itemOffset + 1} to ${
                    itemOffset + 12 >= productEmailLogsList?.count 
                      ? productEmailLogsList?.count 
                      : itemOffset + 12 
                  } of ${productEmailLogsList?.count || "loading..."} entries`}
                </div>

                <div className="pagination-container">
                  <div className="pagination-controls">
                    <button
                      className="pagination-button switchPage previousPage"
                      onClick={handlePageControlClick}
                      disabled={currentPage === 1}
                    >
                      {"<< Prev"}
                    </button>
                  </div>
                  <div className="pagination-pages">
                    
                  </div>
                  <button
                    className="pagination-button switchPage nextPage"
                    onClick={handlePageControlClick}
                    disabled={!onboardingEmailLogsList.next}
                  >
                    {"Next >>"}
                  </button>
            </div>
              </div>
          )}
        </Modal.Body>

// -------------------


//             <Modal.Body style={{width:"96%"}}>
//           <div className='table-container' style={{background:"white"}}>
//             <Table className={`table ${loading ? "" : "table-bordered table-hover"} table-responsive`} style={{
//               position: "relative",
//              borderCollapse: "collapse",
//               borderSpacing: 0,
//               overflowX:"scroll"
//             }}>
//     <TableHead props={header} tableType={"AUDIT"}/>
//     {type === "audit" && 
//         <tbody>
//         {
//             loading ? ( 
//                 <tr>
//                     {header.map((item, index) => {
//                         return (
//                             <td key={index} className="text-center" style={{ zIndex: 1 }}>
//                                 {index === Math.floor(header?.length / 3) && (
//                                     <div className="loader-container" style={{marginTop:"6%"}}>
//                                       <div className="loader"></div>
//                                     </div>
//                                 )}
//                             </td>
//                         );
//                     })}
//                 </tr>
//             ) : (
//                productAuditLogsList?.data.length === 0 ? (
//                     <tr>
//                         {header.map((item, index) => {
//                             return (
//                                 <td key={index} className="" style={{ zIndex: 1 }}>
//                                     {index === Math.floor(header.length / 2) && (
//                                         <div>No data found</div>
//                                     )}
//                                 </td>
//                             );
//                         })}
//                     </tr>
//                 ) :

//                 productAuditLogsList?.data.map((data, index) => (
//                     <tr id={data.id} className={expandedRow === index ? '' : 'truncate-text'} onClick={() => handleRowClick(index)}>
//                         <td className='text-center'>
//                             <p>{data.id}</p>
//                         </td>
//                         <td className='text-center'>
//                             <p>{data.eventCategory}</p>
//                         </td>
//                         <td className='text-center'>
//                             <p>
//                                 {expandedRow === index ? data.event : truncateText(data?.event, 50)}
//                             </p>
//                         </td>
//                         <td className='text-center'>
//                             <p>{data.ip}</p>
//                         </td>
//                         <td  
//                         data-bs-toggle="tooltip"
//                         data-bs-placement="top"
//                         title={data.createdBy}
//                         className='text-center'
//                         style={{ position:'relative'}}>
//                         <div className="text-center avatar-list avatar-list-stacked d-flex justify-content-center align-content-center" style={{ zIndex: 0, position:'absolute',top:'10px' }}
//                         >
//                             <p>{handleLeads([data.createdBy])}</p>
//                         </div>
//                         </td>
//                         <td className='text-center'>
//                             <p>{formatDate(data.createdAt)}</p>
//                         </td>
//                         <td style={{position:"relative"}} className="text-center">
//                             <p>{expandedRow === index ? data.data : truncateText(data.data, 50)}</p>
//                         </td>
//                         <td></td>
//                     </tr>
//                 ))
//             )
//         }
//         </tbody>
//     }
//     {type === "email" && 
//         <tbody>
//         {
//             loading ? (
//                 <tr>
//                     {header?.map((item, index) => {
//                         return (
//                             <td key={index} className="" style={{ zIndex: 1 }}>
//                                 {index === Math.floor(6 / 2) && (
//                                     <div className="loader-container" style={{marginTop:"6%"}}>
//                                       <div className="loader"></div>
//                                     </div>
//                                 )}
//                             </td>
//                         );
//                     })}
//                 </tr>
//             ) : (
//                 productEmailLogsList?.count === 0 ? (
//                     <tr>
//                         {header?.map((item, index) => {
//                             return (
//                                 <td key={index} className="" style={{ zIndex: 1 }}>
//                                     {index === Math.floor(header?.length / 2) && (
//                                         <div>No data found</div>
//                                     )}
//                                 </td>
//                             );
//                         })}
//                     </tr>
//                 ) : (
//                    productEmailLogsList?.data.map((data, index) => (
//                         <tr id={data.id} className={expandedRow === index ? '' : 'truncate-text'} onClick={() => handleRowClick(index)}>
//                             <td className='text-center'>
//                                 <p>{data.id}</p>
//                             </td>
//                             <td className='text-center'>
//                                 <p>{data.subject}</p>
//                             </td>
//                             <td className='text-center'>
//                                 <p>{data.emailTo}</p>
//                             </td>
//                             <td className='text-center'>
//                                 <p>{data.emailCc !== null ? data.emailCc : "NA"}</p>
//                             </td>
//                             <td className='text-center'>
//                                 <p>{data.sent}</p>
//                             </td>
//                             <td className='text-center'>
//                                 <p>{formatDate(data.updatedAt)}</p>
//                             </td>
//                         </tr>
//                     ))
//                 )
//             )
//         }
//         </tbody>
//     }
// </Table>

//           </div>
//           {type === "audit" &&(
//            <div className="d-flex  justify-content-between pagination-ui">
//             <div className='mb-3'  style={{ alignSelf: "flex-end" }}>
//                   {`Showing ${itemOffset <= 0 ? 1 : itemOffset + 1} to ${
//                     itemOffset + 12 >= productAuditLogsList.count 
//                       ? productAuditLogsList?.count 
//                       : itemOffset + 12
//                   } of ${productAuditLogsList?.count || "loading..."} entries`}
//                 </div>

//                 <div className="pagination-container">
//                   <div className="pagination-controls">
//                     <button
//                       className="pagination-button switchPage previousPage"
//                       onClick={handlePageControlClick}
//                       disabled={currentPage === 1}
//                     >
//                       {"<< Prev"}
//                     </button>
//                   </div>
//                   <div className="pagination-pages">
//                   </div>
//                   <button
//                     className="pagination-button switchPage nextPage"
//                     onClick={handlePageControlClick}
//                     disabled={!onboardingAuditLogsList.next}
//                   >
//                     {"Next >>"}
//                   </button>
//             </div>
//                 {/* </div> */}
//               </div>
//           )}
//            {type === "email" &&(
//            <div className="d-flex  justify-content-between pagination-ui">
//                 <div className='mb-3'  style={{ alignSelf: "flex-end" }}>
//                   {`Showing ${itemOffset <= 0 ? 1 : itemOffset + 1} to ${
//                     itemOffset + 12 >= productEmailLogsList?.count 
//                       ? productEmailLogsList?.count 
//                       : itemOffset + 12 
//                   } of ${productEmailLogsList?.count || "loading..."} entries`}
//                 </div>

//                 <div className="pagination-container">
//                   <div className="pagination-controls">
//                     <button
//                       className="pagination-button switchPage previousPage"
//                       onClick={handlePageControlClick}
//                       disabled={currentPage === 1}
//                     >
//                       {"<< Prev"}
//                     </button>
//                   </div>
//                   <div className="pagination-pages">
//                     {/* {paginationRange.map((page, index) => (
//                       <input
//                         key={index}
//                         type="button"
//                         value={page}
//                         className={`pagination-button pageNumber ${
//                           page === currentPage ? "active" : ""
//                         }`}
//                         // onClick={(e) => handlePageClick(e)}
//                       />
//                     ))} */}
//                   </div>
//                   <button
//                     className="pagination-button switchPage nextPage"
//                     onClick={handlePageControlClick}
//                     disabled={!onboardingEmailLogsList.next}
//                   >
//                     {"Next >>"}
//                   </button>
//             </div>
//                 {/* </div> */}
//               </div>
//           )}
//         </Modal.Body>
        :isOnboardModule ? 
        <Modal.Body style={{width:"96%"}}>
          <div className='table-container' style={{background:"white"}}>
            <Table className={`table ${loading ? "" : "table-bordered table-hover"} table-responsive`} style={{
              position: "relative",
             borderCollapse: "collapse",
              borderSpacing: 0,
              overflowX:"scroll"
            }}>
    <TableHead props={header} tableType={"AUDIT"}/>
    {type === "audit" && 
        <tbody>
        {
            loading ? ( 
                <tr>
                    {header.map((item, index) => {
                        return (
                            <td key={index} className="text-center" style={{ zIndex: 1 }}>
                                {index === Math.floor(header?.length / 3) && (
                                    <div className="loader-container" style={{marginTop:"6%"}}>
                                      <div className="loader"></div>
                                    </div>
                                )}
                            </td>
                        );
                    })}
                </tr>
            ) : (
               onboardingAuditLogsList.data.length === 0 ? (
                    <tr>
                        {header.map((item, index) => {
                            return (
                                <td key={index} className="" style={{ zIndex: 1 }}>
                                    {index === Math.floor(header.length / 2) && (
                                        <div>No data found</div>
                                    )}
                                </td>
                            );
                        })}
                    </tr>
                ) :

                onboardingAuditLogsList.data.map((data, index) => (
                    <tr id={data.id} className={expandedRow === index ? '' : 'truncate-text'} onClick={() => handleRowClick(index)}>
                        <td className='text-center'>
                            <p>{data.id}</p>
                        </td>
                        <td className='text-center'>
                            <p>{data.eventCategory}</p>
                        </td>
                        <td className='text-center'>
                            <p>
                                {expandedRow === index ? data.event : truncateText(data?.event, 50)}
                            </p>
                        </td>
                        <td className='text-center'>
                            <p>{data.ip}</p>
                        </td>
                        <td  
                        data-bs-toggle="tooltip"
                        data-bs-placement="top"
                        title={data.createdBy}
                        className='text-center'
                        style={{ position:'relative'}}>
                        <div className="text-center avatar-list avatar-list-stacked d-flex justify-content-center align-content-center" style={{ zIndex: 0, position:'absolute',top:'10px' }}
                        >
                            <p>{handleLeads([data.createdBy])}</p>
                        </div>
                        </td>
                        <td className='text-center'>
                            <p>{formatDate(data.createdAt)}</p>
                        </td>
                        <td style={{position:"relative"}} className="text-center">
                            <p>{expandedRow === index ? data.data : truncateText(data.data, 50)}</p>
                        </td>
                        <td></td>
                    </tr>
                ))
            )
        }
        </tbody>
    }
    {type === "email" && 
        <tbody>
        {
            loading ? (
                <tr>
                    {header.map((item, index) => {
                        return (
                            <td key={index} className="" style={{ zIndex: 1 }}>
                                {index === Math.floor(6 / 2) && (
                                    <div className="loader-container" style={{marginTop:"6%"}}>
                                      <div className="loader"></div>
                                    </div>
                                )}
                            </td>
                        );
                    })}
                </tr>
            ) : (
                onboardingEmailLogsList.data.length === 0 ? (
                    <tr>
                        {header.map((item, index) => {
                            return (
                                <td key={index} className="" style={{ zIndex: 1 }}>
                                    {index === Math.floor(header.length / 2) && (
                                        <div>No data found</div>
                                    )}
                                </td>
                            );
                        })}
                    </tr>
                ) : (
                   onboardingEmailLogsList.data.map((data, index) => (
                        <tr id={data.id} className={expandedRow === index ? '' : 'truncate-text'} onClick={() => handleRowClick(index)}>
                            <td className='text-center'>
                                <p>{data.id}</p>
                            </td>
                            <td className='text-center'>
                                <p>{data.subject}</p>
                            </td>
                            <td className='text-center'>
                                <p>{data.emailTo}</p>
                            </td>
                            <td className='text-center'>
                                <p>{data.emailCc !== null ? data.emailCc : "NA"}</p>
                            </td>
                            <td className='text-center'>
                                <p>{data.sent}</p>
                            </td>
                            <td className='text-center'>
                                <p>{formatDate(data.updatedAt)}</p>
                            </td>
                        </tr>
                    ))
                )
            )
        }
        </tbody>
    }
</Table>

          </div>
          {type === "audit" &&(
           <div className="d-flex  justify-content-between pagination-ui">
            <div className='mb-3'  style={{ alignSelf: "flex-end" }}>
                  {`Showing ${itemOffset <= 0 ? 1 : itemOffset + 1} to ${
                    itemOffset + 12 >= onboardingAuditLogsList.count 
                      ? onboardingAuditLogsList.count 
                      : itemOffset + 12
                  } of ${onboardingAuditLogsList.count || "loading..."} entries`}
                </div>

                <div className="pagination-container">
                  <div className="pagination-controls">
                    <button
                      className="pagination-button switchPage previousPage"
                      onClick={handlePageControlClick}
                      disabled={currentPage === 1}
                    >
                      {"<< Prev"}
                    </button>
                  </div>
                  <div className="pagination-pages">
                  </div>
                  <button
                    className="pagination-button switchPage nextPage"
                    onClick={handlePageControlClick}
                    disabled={!onboardingAuditLogsList.next}
                  >
                    {"Next >>"}
                  </button>
            </div>
                {/* </div> */}
              </div>
          )}
           {type === "email" &&(
           <div className="d-flex  justify-content-between pagination-ui">
                <div className='mb-3'  style={{ alignSelf: "flex-end" }}>
                  {`Showing ${itemOffset <= 0 ? 1 : itemOffset + 1} to ${
                    itemOffset + 12 >= onboardingEmailLogsList.count 
                      ? onboardingEmailLogsList.count 
                      : itemOffset + 12 
                  } of ${onboardingEmailLogsList.count || "loading..."} entries`}
                </div>

                <div className="pagination-container">
                  <div className="pagination-controls">
                    <button
                      className="pagination-button switchPage previousPage"
                      onClick={handlePageControlClick}
                      disabled={currentPage === 1}
                    >
                      {"<< Prev"}
                    </button>
                  </div>
                  <div className="pagination-pages">
                    {/* {paginationRange.map((page, index) => (
                      <input
                        key={index}
                        type="button"
                        value={page}
                        className={`pagination-button pageNumber ${
                          page === currentPage ? "active" : ""
                        }`}
                        // onClick={(e) => handlePageClick(e)}
                      />
                    ))} */}
                  </div>
                  <button
                    className="pagination-button switchPage nextPage"
                    onClick={handlePageControlClick}
                    disabled={!onboardingEmailLogsList.next}
                  >
                    {"Next >>"}
                  </button>
            </div>
                {/* </div> */}
              </div>
          )}
        </Modal.Body>
        :
        <Modal.Body style={{width:"96%"}}>
          <div className='table-container' style={{background:"white"}}>
            <Table className={`table ${isLogLoading || loading ? "" : "table-bordered table-hover"} table-responsive`} style={{
              position: "relative",
             borderCollapse: "collapse",
              borderSpacing: 0,
              overflowX:"scroll"
}}>
    <TableHead props={header} tableType={"AUDIT"}/>
    {type === "audit" && 
        <tbody>
        {
            isLogLoading || loading ? ( 
                <tr>
                    {header.map((item, index) => {
                        return (
                            <td key={index} className="text-center" style={{ zIndex: 1 }}>
                                {index === Math.floor(header?.length / 3) && (
                                    <div className="loader-container" style={{marginTop:"6%"}}>
                                      <div className="loader"></div>
                                    </div>
                                )}
                            </td>
                        );
                    })}
                </tr>
            ) : (
               enrichmentAuditLogList.data.length === 0 ? (
                    <tr>
                        {header.map((item, index) => {
                            return (
                                <td key={index} className="" style={{ zIndex: 1 }}>
                                    {index === Math.floor(header.length / 2) && (
                                        <div>No data found</div>
                                    )}
                                </td>
                            );
                        })}
                    </tr>
                ) :

                enrichmentAuditLogList.data.map((data, index) => (
                    <tr id={data.id} className={expandedRow === index ? '' : 'truncate-text'} onClick={() => handleRowClick(index)}>
                        <td className='text-center'>
                            <p>{data.id}</p>
                        </td>
                        <td className='text-center'>
                            <p>{data.eventCategory}</p>
                        </td>
                        <td className='text-center'>
                            <p>
                                {expandedRow === index ? data.event : truncateText(data.event, 50)}
                            </p>
                        </td>
                        <td className='text-center'>
                            <p>{data.ip}</p>
                        </td>
                        <td  
                        data-bs-toggle="tooltip"
                        data-bs-placement="top"
                        title={data.createdBy}
                        className='text-center'
                        style={{ position:'relative'}}>
                        <div className="text-center avatar-list avatar-list-stacked d-flex justify-content-center align-content-center" style={{ zIndex: 0, position:'absolute',top:'10px' }}
                        >
                            <p>{handleLeads([data.createdBy])}</p>
                        </div>
                        </td>
                        <td className='text-center'>
                            <p>{formatDate(data.createdAt)}</p>
                        </td>
                        <td style={{position:"relative"}} className="text-center">
                            <p>{expandedRow === index ? data.data : truncateText(data.data, 50)}</p>
                        </td>
                        <td></td>
                    </tr>
                ))
            )
        }
        </tbody>
    }
    {type === "email" && 
        <tbody>
        {
            isLogLoading || loading ? (
                <tr>
                    {header.map((item, index) => {
                        return (
                            <td key={index} className="" style={{ zIndex: 1 }}>
                                {index === Math.floor(6 / 2) && (
                                    <div className="loader-container" style={{marginTop:"6%"}}>
                                      <div className="loader"></div>
                                    </div>
                                )}
                            </td>
                        );
                    })}
                </tr>
            ) : (
                enrichmentEmailLogList.data.length === 0 ? (
                    <tr>
                        {header.map((item, index) => {
                            return (
                                <td key={index} className="" style={{ zIndex: 1 }}>
                                    {index === Math.floor(header.length / 2) && (
                                        <div>No data found</div>
                                    )}
                                </td>
                            );
                        })}
                    </tr>
                ) : (
                   enrichmentEmailLogList.data.map((data, index) => (
                        <tr id={data.id} className={expandedRow === index ? '' : 'truncate-text'} onClick={() => handleRowClick(index)}>
                            <td className='text-center'>
                                <p>{data.id}</p>
                            </td>
                            <td className='text-center'>
                                <p>{data.subject}</p>
                            </td>
                            <td className='text-center'>
                                <p>{data.emailTo}</p>
                            </td>
                            <td className='text-center'>
                                <p>{data.emailCc !== null ? data.emailCc : "NA"}</p>
                            </td>
                            <td className='text-center'>
                                <p>{data.sent}</p>
                            </td>
                            <td className='text-center'>
                                <p>{formatDate(data.updatedAt)}</p>
                            </td>
                        </tr>
                    ))
                )
            )
        }
        </tbody>
    }
</Table>

          </div>
          {type === "audit" &&(
           <div className="d-flex  justify-content-between pagination-ui">
            <div className='mb-3'  style={{ alignSelf: "flex-end" }}>
                  {`Showing ${itemOffset <= 0 ? 1 : itemOffset + 1} to ${
                    itemOffset + 12 >= enrichmentAuditLogList.count 
                      ? enrichmentAuditLogList.count 
                      : itemOffset + 12
                  } of ${enrichmentAuditLogList.count || "loading..."} entries`}
                </div>

                <div className="pagination-container">
                  <div className="pagination-controls">
                    <button
                      className="pagination-button switchPage previousPage"
                      onClick={handlePageControlClick}
                      disabled={currentPage === 1}
                    >
                      {"<< Prev"}
                    </button>
                  </div>
                  <div className="pagination-pages">
                    {/* {paginationRange.map((page, index) => (
                      <input
                        key={index}
                        type="button"
                        value={page}
                        className={`pagination-button pageNumber ${
                          page === currentPage ? "active" : ""
                        }`}
                        // onClick={(e) => handlePageClick(e)}
                      />
                    ))} */}
                  </div>
                  <button
                    className="pagination-button switchPage nextPage"
                    onClick={handlePageControlClick}
                    disabled={!enrichmentAuditLogList.next}
                  >
                    {"Next >>"}
                  </button>
            </div>
                {/* </div> */}
              </div>
          )}
           {type === "email" &&(
           <div className="d-flex  justify-content-between pagination-ui">
                <div className='mb-3'  style={{ alignSelf: "flex-end" }}>
                  {`Showing ${itemOffset <= 0 ? 1 : itemOffset + 1} to ${
                    itemOffset + 12 >= enrichmentEmailLogList.count 
                      ? enrichmentEmailLogList.count 
                      : itemOffset + 12 
                  } of ${enrichmentEmailLogList.count || "loading..."} entries`}
                </div>

                <div className="pagination-container">
                  <div className="pagination-controls">
                    <button
                      className="pagination-button switchPage previousPage"
                      onClick={handlePageControlClick}
                      disabled={currentPage === 1}
                    >
                      {"<< Prev"}
                    </button>
                  </div>
                  <div className="pagination-pages">
                    {/* {paginationRange.map((page, index) => (
                      <input
                        key={index}
                        type="button"
                        value={page}
                        className={`pagination-button pageNumber ${
                          page === currentPage ? "active" : ""
                        }`}
                        // onClick={(e) => handlePageClick(e)}
                      />
                    ))} */}
                  </div>
                  <button
                    className="pagination-button switchPage nextPage"
                    onClick={handlePageControlClick}
                    disabled={!enrichmentEmailLogList.next}
                  >
                    {"Next >>"}
                  </button>
            </div>
                {/* </div> */}
              </div>
          )}
        </Modal.Body>
        }
    </Modal>
    </>
  )
}

export default LogsModal