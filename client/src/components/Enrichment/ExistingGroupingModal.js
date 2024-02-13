import React, { useState, useEffect } from "react";
import { Col, Row, Modal, Button, Table } from "react-bootstrap";
import ReactPaginate from "react-paginate";
import { IconTrash } from "@tabler/icons-react";
import CustomerGroupingModal from "./CustomerGroupingModal";
import { useEnrichmentContext } from "../../context/enrichmentContext/enrichmentContext";
import { ReactComponent as CloseBtn } from "../../assets/images/icons/close-btn.svg";
const ExistingGroupingModal = ({ itemsPerPage, onClose,ids={} }) => {
  const { existingProductListInEnrichProduct, isProductDetailLoading } =
    useEnrichmentContext();
  const [currentItems, setCurrentItems] = useState(null);
  const [pageCount, setPageCount] = useState(0);
  // Here we use item offsets; we could also use page offsets
  // following the API or data you're working with.
  const [itemOffset, setItemOffset] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [messageProduct,setMessageProduct] = useState(0);
  const [deletePartner,setDeletePartner] = useState([]);
  const handlePageClick = (event) => {
    const newOffset = (event.selected * itemsPerPage) % 15;
    setItemOffset(newOffset);
  };

  const handleOpenModal = () => {
    setShowModal(true);
  };

  const handleCloseModal = () =>{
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
    console.log("handleCheckbox",e.target.id)
    setDeletePartner([...deletePartner, e.target.id])
  }
  const messageProductCount = 30;
  const handlePartnerDelete = ()=>{
    console.log("handlePartnerDelete",deletePartner)
  }
  useEffect(() => {
    const endOffset = itemOffset + itemsPerPage;
    // setCurrentItems(.slice(itemOffset, endOffset));
    setPageCount(Math.ceil(15 / itemsPerPage));
  }, [itemOffset, itemsPerPage]);
  useEffect(() => {
    console.log(
      "existingProductListInEnrichProduct",
      existingProductListInEnrichProduct
    );
  }, [existingProductListInEnrichProduct, isProductDetailLoading,messageProduct]);
 
  return (
    <>
      {showModal && (
        <CustomerGroupingModal onClose={handleCloseModal} ids={ids}/>
      )}
      <Modal show onHide={onClose} size="lg" backdrop="static">
        {/* <Modal.Header> */}

        <div className="d-flex mt-2 justify-content-end">
          <div className="mt-1" onClick={() => onClose()}>
            <CloseBtn/>
          </div>
        </div>
        {/* </Modal.Header> */}
        <Modal.Body>
          {/* two seperate component */}
          <Row>
          <div className="d-flex justify-content-between">
            <div className="d-flex">
              <h2>Existing Message Grouping</h2>
              &nbsp;&nbsp;<Button onClick={handleOpenModal}>Add Partners</Button>
            </div>
              <div className="ml-2">
                &nbsp;&nbsp;<Button onClick={handleRemovePartners} variant="danger">Remove partners</Button>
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
                <label>Search</label>
                <input
                  type="text"
                  className="form-inputbox form-control"
                ></input>
              </div>
            </div>
            {/* table */}
            <Table className="table card-table table-vcenter table-hover table-bordered mt-4">
              <thead>
                <tr className="text-center">
                  <th></th>
                  <th>PARTNER CODE</th>
                  <th>NAME</th>
                  <th>ADDRESS</th>
                  <th>TOWN</th>
                  <th>COUNTRY</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {isProductDetailLoading && (
                  <tr>
                    <td colSpan="7" className="text-center">
                      Loading...
                    </td>
                  </tr>
                )}
                {!isProductDetailLoading &&
                  (existingProductListInEnrichProduct[messageProduct].partnerDetails.length === 0 ? (
                      <tr>
                        <td colSpan="7" className="text-center">
                          No data found
                        </td>
                      </tr>
                    ) : (
                      existingProductListInEnrichProduct[messageProduct].partnerDetails.map((id, pIndex) => {
                        console.log("existingProductLists", id);
                        return (
                          <tr className="text-center" key={pIndex}>
                            <td>
                              <input
                                type="checkbox"
                                className="form-check-input"
                                name="checkbox"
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
                            <td>
                              {id.addresses.map((address, addressIndex) => (
                                <div key={addressIndex}>
                                  {address.country.code}
                                </div>
                              ))}
                            </td>
                            <td>
                              <div key={pIndex} onClick={handlePartnerDelete}>
                                <IconTrash role="button" size={20} color="darkred"/>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )
                  )}
                {/* <tr>
                    <td>
                      <input type='checkbox' className='form-check-input'></input>
                    </td>
                    <td>0007006423</td>
                    <td>GIVVEN LOGISTICS PRIVATE LIMITED</td>
                    <td>NEW 15 OLD 7 RAKIAYAPA STREET</td>
                    <td>CHENNAI</td>
                    <td>IN</td>
                    <td> 
                      <div>
                        <IconTrash role='button' size={20}/>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <input type='checkbox' className='form-check-input'></input>
                    </td>
                    <td>0007006423</td>
                    <td>GIVVEN LOGISTICS PRIVATE LIMITED</td>
                    <td>NEW 15 OLD 7 RAKIAYAPA STREET</td>
                    <td>CHENNAI</td>
                    <td>IN</td>
                    <td>
                      <div>
                        <IconTrash size={20} role='button'/>
                      </div>
                    </td>
                  </tr> */}
              </tbody>
            </Table>
            <div className="footer d-flex justify-content-between">
              <div>
                <div className="mb-1">
                  {`Showing ${itemOffset <= 0 ? 1 : itemOffset + 1} to ${
                    itemOffset + 20 >= messageProductCount
                      ? messageProductCount
                      : itemOffset + 20
                  } of ${messageProductCount} entries`}
                </div>
              </div>
              <ReactPaginate
                nextLabel="Next >"
                onPageChnage={handlePageClick}
                pageRangeDisplayed={3}
                marginPagesDisplayed={2}
                pageCount={pageCount}
                previousLabel="< Previous"
                pageClassName="page-item"
                pageLinkClassName="page-link"
                previousClassName="page-item"
                previousLinkClassName="page-link"
                nextClassName="page-item"
                nextLinkClassName="page-link"
                breakLabel="..."
                breakClassName="page-item"
                breakLinkClassName="page-link"
                containerClassName="pagination"
                activeClassName="active"
                renderOnZeroPageCount={null}
              />
            </div>
          </Row>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default ExistingGroupingModal;
