import React, { useState, useEffect } from "react";
import { Col, Row, Modal, Button, Table } from "react-bootstrap";
import ReactPaginate from "react-paginate";
import { IconTrash } from "@tabler/icons-react";
import CustomerGroupingModal from "./CustomerGroupingModal";
import { useEnrichmentContext } from "../../context/enrichmentContext/enrichmentContext";

const ExistingGroupingModal = ({ itemsPerPage, onClose }) => {
  const { existingProductListInEnrichProduct, isProductDetailLoading } =
    useEnrichmentContext();
  const [currentItems, setCurrentItems] = useState(null);
  const [pageCount, setPageCount] = useState(0);
  // Here we use item offsets; we could also use page offsets
  // following the API or data you're working with.
  const [itemOffset, setItemOffset] = useState(0);
  const [showModal, setShowModal] = useState(false);

  const handlePageClick = (event) => {
    const newOffset = (event.selected * itemsPerPage) % 15;
    setItemOffset(newOffset);
  };

  const handleOpenModal = () => {
    setShowModal(true);
  };

  const messageProductCount = 30;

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
  }, [existingProductListInEnrichProduct, isProductDetailLoading]);
  return (
    <>
      {showModal && (
        <CustomerGroupingModal onClose={() => setShowModal(false)} />
      )}
      <Modal show onHide={onClose} size="lg">
        {/* <Modal.Header> */}

        <div className="d-flex mt-2 justify-content-end">
          <div className="mt-1" onClick={() => onClose()}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="tabler-icon tabler-icon-circle-x-filled"
              id="close-btn"
            >
              <path
                d="M17 3.34a10 10 0 1 1 -14.995 8.984l-.005 -.324l.005 -.324a10 10 0 0 1 14.995 -8.336zm-6.489 5.8a1 1 0 0 0 -1.218 1.567l1.292 1.293l-1.292 1.293l-.083 .094a1 1 0 0 0 1.497 1.32l1.293 -1.292l1.293 1.292l.094 .083a1 1 0 0 0 1.32 -1.497l-1.292 -1.293l1.292 -1.293l.083 -.094a1 1 0 0 0 -1.497 -1.32l-1.293 1.292l-1.293 -1.292l-.094 -.083z"
                fill="currentColor"
                stroke-width="0"
              ></path>
            </svg>
          </div>
        </div>
        {/* </Modal.Header> */}
        <Modal.Body>
          {/* two seperate component */}
          <Row>
            <div className="d-flex justify-content-between">
              <h2>Existing Message Grouping</h2>
              <Button onClick={handleOpenModal}>Add Partners</Button>
            </div>
            <div className="d-flex justify-content-between">
              <div className="mt-4">
                {!isProductDetailLoading &&
                  existingProductListInEnrichProduct.map((item, index) => {
                    if (
                      !item.messageSetups ||
                      item.messageSetups.length === 0
                    ) {
                      return (
                        <Button variant="danger" disabled key={index}>
                          {"--"}
                        </Button>
                      );
                    } else {
                      return item.messageSetups.map((id, pIndex) => (
                        <div key={pIndex}>
                          <Button variant="danger">{id.messageCode}</Button>
                        </div>
                      ));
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
                  existingProductListInEnrichProduct.map((item, index) =>
                    item.partnerDetails.length === 0 ? (
                      <tr>
                        <td colSpan="7" className="text-center">
                          No data found
                        </td>
                      </tr>
                    ) : (
                      item.partnerDetails.map((id, pIndex) => {
                        console.log("existingProductLists", id);
                        return (
                          <tr className="text-center" key={pIndex}>
                            <td>
                              <input
                                type="checkbox"
                                className="form-check-input"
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
                              <div>
                                <IconTrash role="button" size={20} />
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
