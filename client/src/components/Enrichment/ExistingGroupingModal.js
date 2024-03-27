import React, { useState, useEffect } from "react";
import { Col, Row, Modal, Button, Table } from "react-bootstrap";
import ReactPaginate from "react-paginate";
import { IconTrash } from "@tabler/icons-react";
import CustomerGroupingModal from "./CustomerGroupingModal";
import { useEnrichmentContext } from "../../context/enrichmentContext/enrichmentContext";
import { ReactComponent as CloseBtn } from "../../assets/images/icons/close-btn.svg";
import ReasonModal from "./ReasonModal";
import usePagination from "../../CustomHooks/usePagination";

const ExistingGroupingModal = ({ itemsPerPage, onClose,ids={} }) => {
  const {retreiveFromProductGroupOption,skipPartnerCodesGroupingforCustomer,handleClearLaraPlatform,existingProductListInEnrichProduct, isProductDetailLoading,isPlatformGroupLoading,showAlert,getGroupingLevelExisitingList,displayCustomerAPCodeDetails } = useEnrichmentContext();
  // Here we use item offsets; we could also use page offsets
  // following the API or data you're working with.
  const [itemOffset, setItemOffset] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [reasonModal, setReasonModal] = useState(false);
  const [bodyData, setBodyData] = useState(false)
  const [messageProduct,setMessageProduct] = useState(0);
  const [deletePartner,setDeletePartner] = useState([]);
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
    console.log("event trigger",event)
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
    getGroupingLevelExisitingList({requestId: ids.reqId, productId: ids.prodId, partnerCode: displayCustomerAPCodeDetails.code},rangeStr);
  };

  const handleGroupBySkipPartner = (exisitingProductListMessage) => {
    console.log("partnercodesGrouping id", exisitingProductListMessage);
    skipPartnerCodesGroupingforCustomer({
      requestId: ids.reqId,
      productId: ids.prodId,
      // messages: selectedValues,
      // partnerCodes: formData.textarea,
      userId: 1001,
    });
  }

  // handle add partners modal
  const handleOpenModal = () => {
    retreiveFromProductGroupOption({requestId: ids.reqId})
    setShowModal(true);
  };

  const handleCloseModal = () =>{
    handleClearLaraPlatform()
    setShowModal(false)
  }

  const handleRemovePartners = (e)=>{
    console.log("handleRemovePartners")
  }
  const handleTable = (e)=>{
    console.log("handleTable",e.target.name,typeof messageProduct,messageProduct,e.target.name === messageProduct)
    if(messageProduct !== e.target.name){
      setMessageProduct(parseInt(e.target.name))
    }
  }
  const handleCheckbox = (e)=>{
    console.log("handleCheckbox",e.target.name,e.target)
    const value = e.target.name;
    if(e.target.checked){
      setDeletePartner(prevValues => prevValues + (prevValues.length > 0 ? ',' : '') + value);
    }else{
      setDeletePartner(prevValues => prevValues.split(",").filter(val => val !== value).join(","));
    }
    // setDeletePartner([deletePartner, e.target.id])
  }
  const handleReasonOpen = ()=>{
    setReasonModal(true)
  }
  const handleReasonClose = ()=>{
    setReasonModal(false)
  }

  const headerConstant = ["","PARTNER CODE","NAME","ADDRESS","TOWN","COUNTRY",""];

  const handleSearchExistingProduct = (e)=>{
    setSearchValue(e.target.value)
    console.log("handleSearchExistingProduct",e.target.value,searchValue.length,e.key === 'Backspace',e.key,e)
    if(searchValue.length > 2 && e.ctrlKey === false){
      setRange("0-7")
      setCurrentPage(1)
      getGroupingLevelExisitingList({requestId: ids.reqId, productId: ids.prodId, partnerCode: displayCustomerAPCodeDetails.code,AffiliateNameContains:searchValue.toLocaleUpperCase()},range);
    }else if((e.keyCode === 8 && searchValue.length === 1) || (e.keyCode === 8 && searchValue.length === 0) || (e.keyCode === 8 && e.ctrlKey)){
        setRange("0-7");
        setCurrentPage(1);
      getGroupingLevelExisitingList({
        requestId: ids.reqId,
        productId: ids.prodId,
        partnerCode: displayCustomerAPCodeDetails.code,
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
        partnerCode: displayCustomerAPCodeDetails.code,
        AffiliateNameContains: ""
      }, range);
    }
    console.log("handleSearch",e)
  }
  const messageProductCount = 30;
  const handlePartnerDelete = (id,selectedPartnerCode)=>{
    console.log("handlePartnerDelete",deletePartner,ids,selectedPartnerCode,"delete",deletePartner.length)
    
    // TODO: set a state for delete api query
    // setDeletePartner([...deletePartner, id.messageSetups[0].messageCode])
    if(deletePartner.length < 1){
      setBodyData({productId: ids.prodId, requestId:ids.reqId, userId:1001, partnerCodes: selectedPartnerCode, message: id.messageSetups[0].messageCode})
    }else{
      setBodyData({productId: ids.prodId, requestId:ids.reqId, userId:1001, partnerCodes: deletePartner, message: id.messageSetups[0].messageCode})
    }
    handleReasonOpen()
  }
  useEffect(() => {
    const endOffset = itemOffset + itemsPerPage;
    // setCurrentItems(existingProductListInEnrichProduct[messageProduct]?.slice(itemOffset, endOffset));
    setPageCount(Math.ceil(15 / itemsPerPage));
    console.log("current Items",currentItems, existingProductListInEnrichProduct[messageProduct])
  }, [itemOffset, itemsPerPage,existingProductListInEnrichProduct]);


  useEffect(()=>{
    if (!isPlatformGroupLoading && showAlert) {
      // onClose();
      console.log("cma cma",isPlatformGroupLoading,showAlert,"req",ids)
      getGroupingLevelExisitingList({requestId: ids.reqId, productId: ids.prodId, partnerCode: displayCustomerAPCodeDetails.code},range)
      
    }
  //   console.log("existingProductListInEnrichProduct in cgm",existingProductListInEnrichProduct,displayEnrichmentProductsList)
  },[isPlatformGroupLoading])
  return (
    <>
      {showModal && (
        <CustomerGroupingModal onClose={handleCloseModal} ids={ids}/>
      )}
      {reasonModal && <ReasonModal onClose={handleReasonClose} reason="delete" type={"Delete"} data={bodyData} ids={{reqId: ids.reqId, prodId: ids.prodId}}/>}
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
              &nbsp;&nbsp;<Button onClick={()=>handleGroupBySkipPartner()} variant="danger" disabled={true || existingProductListInEnrichProduct[messageProduct]?.partnerDetails.length === 0}>Skip Partners</Button>
            </div>
              <div className="ml-2">
                &nbsp;&nbsp;<Button onClick={()=>handleRemovePartners} variant="danger">Remove partners</Button>
              </div> 
            </div>
            <div className="d-flex justify-content-between">
              <div className="mt-4 justify-content-between">
                {!isProductDetailLoading &&
                  existingProductListInEnrichProduct.map((item, index) => {
                    console.log("Button item", item,index);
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
                  id="existingGroupingSearch"
                />
              </div>
            </div>
           <div className="table-scroll">
            <Table className="table table-vcenter table-hover table-bordered mt-3 flex-widths" >
              <thead  style={{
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
              </thead>
              <tbody className="scroll">
                {isProductDetailLoading && (
                  <tr>
                     {headerConstant.map((item,index)=>{
                      return(
                        <td key={index} colSpan="0" className="">
                            {index === Math.floor(headerConstant.length/2) && <div className="loader"></div>}
                        </td>
                         )
                    })}
                  </tr>
                )}
                {!isProductDetailLoading &&
                  (existingProductListInEnrichProduct[messageProduct]?.partnerDetails.length === 0 ? (
                  // (currentItems?.partnerDetails.length === 0 ? (
                      <tr>
                        <td colSpan="7" className="text-center table-center-text">
                            No data found 
                        </td>
                      </tr>
                    ) : (
                      existingProductListInEnrichProduct[messageProduct]?.partnerDetails.map((id, pIndex) => {
                        console.log("existingProductLists", id);
                        return (
                          <tr className="" key={pIndex}>
                            <td>
                              <input
                                type="checkbox"
                                className="form-check-input"
                                name={id.partnerDescription.code}
                                id={pIndex}
                                onClick={handleCheckbox}
                              ></input>
                            </td>
                            <td>{id.partnerDescription.code}</td>
                            <td>{id.partnerDescription.fullName}</td>
                            <td>
                              {id.addresses.map((address, addressIndex) => (
                                <div key={addressIndex}>
                                  {address.addressLine1}
                                </div>
                              ))}
                            </td>
                            <td>
                              {id.addresses.map((address, addressIndex) => (
                                <div key={addressIndex}>
                                  {address.town.name}
                                </div>
                              ))}
                            </td>
                            <td
                                data-bs-toggle="tooltip"
                                data-bs-placement="top"
                                >
                              {id.addresses.map((address, addressIndex) => (
                                <div key={addressIndex} title={address.country.name}>
                                  {address.country.code}
                                </div>
                              ))}
                            </td>
                            <td>
                              <div key={pIndex} onClick={()=>handlePartnerDelete(id,id.partnerDescription.code)}>
                                <IconTrash role="button" size={20} color="darkred"/>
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
              {/* <div className="pagination-pages">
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
              </div> */}
              <button
                className="pagination-button switchPage nextPage"
                onClick={handlePageControlClick}
                disabled={existingProductListInEnrichProduct[messageProduct]?.nextCount === false}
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

export default ExistingGroupingModal;
