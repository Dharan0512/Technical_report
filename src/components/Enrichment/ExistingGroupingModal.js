import React, { useState, useEffect } from "react";
import { Col, Row, Modal, Button, Table } from "react-bootstrap";
import ReactPaginate from "react-paginate";
import { IconInfoCircle, IconTrash } from "@tabler/icons-react";
import CustomerGroupingModal from "./CustomerGroupingModal";
import { useEnrichmentContext } from "../../context/enrichmentContext/enrichmentContext";
import { ReactComponent as CloseBtn } from "../../assets/images/icons/close-btn.svg";
import ReasonModal from "./ReasonModal";
import usePagination from "../../CustomHooks/usePagination";
import { getUserId } from "../Common/utils/localStorage";
import styled from "styled-components";
import PlatformGroupingModal from "./PlatformGroupingModal";
import TableHead from "../Common/Tables/TableHead";

const ExistingGroupingModal = ({ itemsPerPage, onClose,ids={},skip, isLayer1=false }) => {
  const {getEnrichmentIdData,retreiveFromProductGroupOption,skipPartnerCodesGroupingforCustomer,handleClearLaraPlatform,existingProductListInEnrichProduct, isProductDetailLoading,isPlatformGroupLoading,showAlert,setColor,getGroupingLevelExisitingList,displayCustomerAPCodeDetails } = useEnrichmentContext();
  //platfrom AP code is used for l1 year platform grouping
  const {platformApCode} = getEnrichmentIdData; 
  // Here we use item offsets; we could also use page offsets
  // following the API or data you're working with.
  const [itemOffset, setItemOffset] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [platformModal, setPlaformModal] = useState(false);
  const [reasonModal, setReasonModal] = useState(false);
  const [bodyData, setBodyData] = useState(false)
  const [messageProduct,setMessageProduct] = useState(0);
  const [deletePartner,setDeletePartner] = useState("");
  const [messageCode, setMessageCode] = useState("");
  const [currentItems, setCurrentItems] = useState(existingProductListInEnrichProduct[messageProduct]);
  const [pageCount, setPageCount] = useState(0);
  const [searchValue, setSearchValue] = useState("")

  // pagination state
  const totalCount = 10
  const pageSize = 10
  const [currentPage, setCurrentPage] = useState(1);
  const [range, setRange] = useState("0-7");
  const paginationRange = usePagination({ totalCount, pageSize, currentPage });
  const handlePageClick = (event) => {
    const newOffset = (event.selected * itemsPerPage) % 15;
    setItemOffset(newOffset);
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
      lowerBound = (newPage - 1) * 8;
      upperBound = newPage * 8 - 1;
    }

    let rangeStr = `${lowerBound}-${upperBound}`;
    setRange(rangeStr);

    setCurrentPage(newPage);
    // fetchDataFromApi({ rangeValue: rangeStr });
    getGroupingLevelExisitingList({requestId: ids.reqId, productId: ids.prodId,
        partnerCode: isLayer1 ? platformApCode :displayCustomerAPCodeDetails.code,
      },rangeStr);
  };

  const handleGroupBySkipPartner = (exisitingProductListMessage) => {
    skipPartnerCodesGroupingforCustomer({
      requestId: ids.reqId,
      productId: ids.prodId,
      // messages: selectedValues,
      // partnerCodes: formData.textarea,
      userId: getUserId(),
    });
  }

  // handle add partners modal
  const handleOpenModal = () => {
    retreiveFromProductGroupOption({requestId: ids.reqId})
    if(isLayer1){
      setPlaformModal(true)
    }else{
      setShowModal(true)
    }
  };

  const handleCloseModal = () =>{
    handleClearLaraPlatform()
    if(isLayer1){
      setPlaformModal(false)
    }else{
      setShowModal(false)
    }
  }


  const handleTable = (e)=>{
    if(messageProduct !== e.target.name){
      setMessageProduct(parseInt(e.target.name))
    }
  }
  const handleCheckbox = (e,id)=>{
    const value = e.target.name;
    if(e.target.checked){
      setDeletePartner(prevValues => prevValues + (prevValues.length > 0 ? ',' : '') + value);
      setMessageCode(id.messageSetups[0].messageCode)
    }else{
      setDeletePartner(prevValues => prevValues.split(",").filter(val => val !== value).join(","));
      if(deletePartner.length < 11){
        setMessageCode("")
      }
    }
    // setDeletePartner([deletePartner, e.target.id])
  }
  const handleReasonOpen = ()=>{
    setReasonModal(true)
  }
  const handleReasonClose = ()=>{
    setReasonModal(false)
    // refresh selected values
    // setDeletePartner([])
  }

  const headerConstant = ["","PARTNER CODE","NAME","ADDRESS","TOWN","COUNTRY",""];

  const handleSearchExistingProduct = (e)=>{
    setSearchValue(e.target.value)
    if(searchValue.length > 2 && e.ctrlKey === false){
      setRange("0-7")
      setCurrentPage(1)
      getGroupingLevelExisitingList({requestId: ids.reqId, productId: ids.prodId, partnerCode: isLayer1 ? platformApCode :displayCustomerAPCodeDetails.code,AffiliateNameContains:searchValue.toLocaleUpperCase()},range);
    }else if((e.keyCode === 8 && searchValue.length === 1) || (e.keyCode === 8 && e.ctrlKey)){
        setRange("0-7");
        setCurrentPage(1);
      getGroupingLevelExisitingList({
        requestId: ids.reqId,
        productId: ids.prodId,
        partnerCode: isLayer1 ? platformApCode :displayCustomerAPCodeDetails.code,
        AffiliateNameContains: ""
      }, range);
    }
  }
  const handleSearch = (e)=>{
    if(e.key === 'Backspace' && searchValue.length === 1){
      setRange("0-7");
      setCurrentPage(1);
      getGroupingLevelExisitingList({
        requestId: ids.reqId,
        productId: ids.prodId,
        partnerCode: isLayer1 ? platformApCode :displayCustomerAPCodeDetails.code,
        AffiliateNameContains: ""
      }, range);
    }
  }
  const messageProductCount = 30;
  const handlePartnerDelete = (id,selectedPartnerCode)=>{
    
    // TODO: set a state for delete api query
    // setDeletePartner([...deletePartner, id.messageSetups[0].messageCode])
    if(deletePartner.length < 11){
      setBodyData({productId: ids.prodId, requestId:ids.reqId, userId:getUserId(), partnerCodes: selectedPartnerCode, message: id.messageSetups[0].messageCode})
      handleReasonOpen()
    }else{
      // setBodyData({productId: ids.prodId, requestId:ids.reqId, userId:getUserId(), partnerCodes: deletePartner, message: id.messageSetups[0].messageCode})
    }
  }
  const handleRemovePartners = ()=>{
      if(deletePartner.length>11){
        setBodyData({productId: ids.prodId, requestId:ids.reqId, userId:getUserId(), partnerCodes: deletePartner, message: messageCode})
        handleReasonOpen()
      }
    }

  useEffect(() => {
    const endOffset = itemOffset + itemsPerPage;
    setPageCount(Math.ceil(15 / itemsPerPage));
  }, [itemOffset, itemsPerPage,existingProductListInEnrichProduct]);


  useEffect(()=>{
    if (!isPlatformGroupLoading && showAlert && setColor === "green") {
      setDeletePartner("")
      getGroupingLevelExisitingList({requestId: ids.reqId, productId: ids.prodId, partnerCode: isLayer1 ? platformApCode :displayCustomerAPCodeDetails.code},range)

    }
  },[isPlatformGroupLoading])
  return (
    <>
      {showModal && (
        <CustomerGroupingModal onClose={handleCloseModal} ids={ids}/>
      )}
      {platformModal && (
        <PlatformGroupingModal onClose={handleCloseModal} ids={ids}/>
      )}
      {reasonModal && <ReasonModal onClose={handleReasonClose} reason="delete" type={"Delete"} data={bodyData} ids={{reqId: ids.reqId, prodId: ids.prodId,layer: isLayer1 ? true: false}}/>}
      <Modal show onHide={onClose} backdrop="static" fullscreen id="enrichment-grouping-modal">
        {/* <Modal.Header> */}
        <div className="d-flex mt-2 justify-content-end">
          <div className="mt-1" onClick={() => onClose()}>
            <CloseBtn/>
          </div>
        </div>
        {/* </Modal.Header> */}
        <Modal.Body className="existing-grouping-modal">
          {/* two seperate component */}
          <Row>
          <div className="d-flex justify-content-between">
            <div className="d-flex">
              <h2>Existing Message Grouping</h2>
              &nbsp;&nbsp;<Button onClick={handleOpenModal}>Add Partners</Button>
              &nbsp;&nbsp;
                <Button onClick={()=>handleGroupBySkipPartner()}  variant="danger"
                //  disabled={existingProductListInEnrichProduct[messageProduct]?.partnerDetails.length === 0 || skip}>
                //  disabled={skip===true || existingProductListInEnrichProduct[messageProduct]?.partnerDetails.length === 0}>
                 disabled={ existingProductListInEnrichProduct[messageProduct]?.partnerDetails.length === 0 || isProductDetailLoading}>
                  <span>
                    Skip Partners
                  </span>
                  <span data-bs-toggle="tooltip" data-bs-placement="top" title="add existing partners for grouping" className="px-1">
                    <IconInfoCircle size={20}/> 
                  </span>
              </Button>
            </div>
              <div className="ml-2">
                {/* &nbsp;&nbsp;<Button onClick={()=>handleRemovePartners()} variant="primary">Select-All-TODO</Button> */}
                &nbsp;&nbsp;<Button onClick={()=>handleRemovePartners()} variant="danger" disabled={deletePartner.length<11}>Remove partners</Button>
              </div> 
            </div>
            <div className="d-flex justify-content-between">
              <div className="mt-4 justify-content-between">
                {!isProductDetailLoading &&
                  existingProductListInEnrichProduct.map((item, index) => {
                    if (
                      !item.message ||
                      item.message.length === 0
                    ) {
                      return (
                        <Button variant="danger" disabled key={index} >
                          {"None"}
                        </Button>
                      );
                    } else {
                      return (
                        <Button variant={index === messageProduct ? "success" : "secondary"} key={`${index}`} name={`${index}`} onClick={handleTable} size="lg" style={{marginRight: "5px"}}>
                          {item.message}
                        </Button>
                      );
                    }
                  })}
              </div>
              <div className="justify-content-end">
                <label htmlFor="existingGroupingSearch">Search</label>
                <input
                  type="text"
                  className="form-inputbox form-control"
                  value={searchValue}
                  onChange={(e)=>setSearchValue(e.target.value)}
                  onKeyDown={handleSearchExistingProduct}
                  // onChange={(e)=>handleSearchExistingProduct(e)}
                  id="existingGroupingSearch"
                />
              </div>
            </div>
           <div className="table-scroll mt-3">
            <Table className="table table-vcenter table-hover table-bordered flex-widths" >
              {/* <thead  style={{
                position: "sticky",
                top: "0px",
                background: "white",
                overflowY:"auto"
              }}>
                <tr className="">
                  {headerConstant.map((data, index) => (
                    <th key={index}>{data}</th>
                  ))}
                </tr>
              </thead> */}
              <TableHead props={headerConstant} tableType={"Existing Grouping"}/>
              <tbody className="scroll">
                {isProductDetailLoading && (
                  <tr>
                     {headerConstant.map((item,index)=>{
                      return(
                        <td key={index} colSpan="0" className="text-center">
                            {index === Math.floor(6/2) && <div className="loader" style={{margin:"auto"}}></div>}
                        </td>
                         )
                    })}
                  </tr>
                )}
                {!isProductDetailLoading &&
                  (existingProductListInEnrichProduct[messageProduct]?.partnerDetails.length === 0 ? (
                  // (currentItems?.partnerDetails.length === 0 ? (
                      // <tr style={{position:"absolute"}}>
                      // <td colSpan="7" className="text-center table-center-text">
                      //       No data found 
                      //   </td>
                      // </tr>
                      //  <tr>
                    <tr>
                     {headerConstant.map((item,index)=>{
                      return(
                        <td key={index} colSpan="0" className="text-center">
                            {index === Math.floor(6/2) && (
                              <span>No Data Found</span>
                            )}
                        </td>
                         )
                    })}
                  </tr>
                    ) : (
                      existingProductListInEnrichProduct[messageProduct]?.partnerDetails.map((id, pIndex) => {
                        return (
                          <tr className="" key={pIndex}>
                            <td style={{width:"2%"}}>
                              <input
                                type="checkbox"
                                className="form-check-input"
                                name={id?.partnerDescription?.code ?? `partner-${pIndex}` }
                                id={pIndex}
                                onClick={(e)=>handleCheckbox(e,id)}
                                checked={deletePartner.split(",").includes(id?.partnerDescription?.code ?? "")}  
                              ></input>
                            </td>
                            <td style={{width:"2%"}} className="text-center">
                              {id?.partnerDescription?.code ?? "-"}</td>
                            <td style={{width:"10%"}} className="text-center">
                              {id?.partnerDescription?.fullName ?? "-"}
                            </td>
                            <td style={{width:"12%"}} className="text-center">
                              {id?.addresses?.map((address, addressIndex) => (
                                <div key={addressIndex}>
                                   {address?.addressLine1 ?? "-"}
                                </div>
                              ))}
                            </td>
                            <td style={{width:"10%"}} className="text-center">
                              {(id?.addresses ?? []).map((address, addressIndex) => (
                                <div key={addressIndex}>
                                  {address?.town?.name ?? "Unknown Town"}
                                </div>
                              ))}
                            </td>
                            <td
                                data-bs-toggle="tooltip"
                                data-bs-placement="top"
                                style={{width:"2%"}}
                                className="text-center"
                                >
                              {id.addresses.map((address, addressIndex) => (
                                <div key={addressIndex} title={address?.country?.name ?? "-"}>
                                  {address?.country?.code ?? "-"}
                                </div>
                              ))}
                            </td>
                            <td>
                              <div key={pIndex} onClick={()=>handlePartnerDelete(id,id?.partnerDescription?.code)}>
                                <IconTrash role="button" size={20} color={deletePartner.length>11 ? "grey" : "darkred"}/>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )
                  )}
                
              </tbody>
            </Table>
           </div>
            <div className=" d-flex justify-content-end">
              {/* <div> */}
                {/* <div className="mb-1">
                  {`Showing ${itemOffset <= 0 ? 1 : itemOffset + 1} to ${
                    itemOffset + 20 >= messageProductCount
                      ? messageProductCount
                      : itemOffset + 20
                  } of ${messageProductCount} entries`}
                </div> */}
                {/* ------- */}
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
              <button
                className="pagination-button switchPage nextPage"
                onClick={handlePageControlClick}
                // disabled={existingProductListInEnrichProduct[messageProduct]?.nextCount === false || true}
                disabled={!existingProductListInEnrichProduct[messageProduct]?.nextCount}
                // disabled={currentItems.nextCount === false}
              >
                {"Next >>"}
              </button>
            </div>
            </div>
          </Row>
        </Modal.Body>
      </Modal>
    </>
  );
};


const  TooltipWrapper = styled.span`
`;

export default ExistingGroupingModal;
