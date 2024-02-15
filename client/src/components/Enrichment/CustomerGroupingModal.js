import { IconTrash } from '@tabler/icons-react'
import { IconTrashFilled } from '@tabler/icons-react'
import React,{useState, useEffect} from 'react'
import Select from "react-select";
import {Form, Col,Row, Modal, Button,Table } from 'react-bootstrap'
import ReactPaginate from 'react-paginate'
import { useEnrichmentContext } from '../../context/enrichmentContext/enrichmentContext';
import {toast} from 'react-toastify';
import { DropdownIndicatorCustoms } from '../../utils/reactSelectCustoms';
import TextArea from '../Common/TextArea';

const notifyError = (str)=>{toast.error(str,{theme:"colored"})}

const CustomerGroupingModal = ({itemsPerPage,onClose,ids}) => {
  console.log("customerGroupingIds",ids)
  const [currentItems, setCurrentItems] = useState(null);
  const [pageCount, setPageCount] = useState(0);
  const {isPlatformGroupLoading,displayCustomerAPCodeDetails,getGroupingLevelExisitingList,partnerCodesGroupingforPlatform,alertText,showAlert,existingProductListInEnrichProduct,displayEnrichmentProductsList} = useEnrichmentContext()
  // Here we use item offsets; we could also use page offsets
  // following the API or data you're working with.
  const limit = 1000;
  const [itemOffset, setItemOffset] = useState(0);
  
  const [formData, setFormData] = useState({  textarea: '',messageCode: '' });
  const [limitReached, setLimitReached] = useState(false);
  const [charCount, setCharCount] = useState(0);
  const [nameLabel, setNameLabel] = useState({});
  
  const selectedValue = existingProductListInEnrichProduct.map(item => item.message).join(",")
  const [selectedValues, setSelectedValues] = useState(selectedValue);

  const [suggestions, setSuggestions] = useState([]);
    
  // update selectedValues state based on checkbox selection
  const handleCheckboxChange = (e) => {
    const value = e.target.value;
    if(e.target.checked){
    console.log(">checkValue",value,e)
    // setSelectedValues(value);
    setSelectedValues(prevValues => prevValues + (prevValues.length > 0 ? ',' : '') + value);
  }else{
    setSelectedValues(prevValues => {
      const valuesArray = prevValues.split(',');
      const filteredValues = valuesArray.filter(val => val !== value);
      return filteredValues.join(',');
    });
  }
  };

  const customStyles = {
    control: (provided, state) => ({
      ...provided,
      // borderRadius: "none"
      height: "30px",
      width: "240px"
    }),
    indicatorSeparator: (provided) => ({
      ...provided,
      display: "none",
    }),
    singleValue: (provided) => ({
      ...provided,
      height: "20px", // Adjust the height of the selected value
    }),
  };

  const handlePageClick = (event) => {
    const newOffset = (event.selected * itemsPerPage) % 15;
    setItemOffset(newOffset);
  };
  
  const partnerSelectionOptionList = [
    {value: 1,label:"Partner Details"},
    {value: 2,label:"UO Code"},
    {value: 3,label:"Retreive from Product Group"},
  ]
  const [selectedPlatformOption, setSelectedPlatformOption] = useState(partnerSelectionOptionList[0]);
  const messageProductCount = 30;

  const handleGroupPartner = (exisitingProductListMessage)=>{
    console.log("partnercodesGrouping id",exisitingProductListMessage)
    partnerCodesGroupingforPlatform({requestId: ids.reqId, productId: ids.prodId, messages: selectedValues, partnerCodes: formData.textarea,userId:1001})
  }
  
  const handleInputChange = (e) => { 
     const inputText = e.target.value;
     const charCount = inputText.length;
     if (inputText.length <= Number(limit)) {
         console.log(e.target.name,e.target.value)
      setFormData({ ...formData, [e.target.name]: e.target.value });
       setCharCount(charCount);
       setLimitReached(false)
    } else {
        console.log("limit is reached")
        setLimitReached(true)
    }
};  

const handleObjChange = ()=>{}
const handleApiType = ()=>{}

  useEffect(()=>{
    const endOffset = itemOffset + itemsPerPage;
    // setCurrentItems(.slice(itemOffset, endOffset));
    setPageCount(Math.ceil(15 / itemsPerPage));
  },[itemOffset,itemsPerPage])

  useEffect(()=>{
    if (!isPlatformGroupLoading && showAlert){
      onClose();
      console.log("cma cma",isPlatformGroupLoading,showAlert,"req",ids)
      getGroupingLevelExisitingList({requestId: ids.reqId, productId: ids.prodId, partnerCode: displayCustomerAPCodeDetails.code})
    }
  //   console.log("existingProductListInEnrichProduct in cgm",existingProductListInEnrichProduct,displayEnrichmentProductsList)
  },[isPlatformGroupLoading])
  return (
    <>
        <Modal show onHide={onClose} fullscreen backdrop="static">
          {/* <Modal.Header> */}
          <div className="d-flex mt-2 justify-content-end">
         <div className="mt-1" onClick={()=>onClose()}>
            <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="tabler-icon tabler-icon-circle-x-filled" id="close-btn"><path d="M17 3.34a10 10 0 1 1 -14.995 8.984l-.005 -.324l.005 -.324a10 10 0 0 1 14.995 -8.336zm-6.489 5.8a1 1 0 0 0 -1.218 1.567l1.292 1.293l-1.292 1.293l-.083 .094a1 1 0 0 0 1.497 1.32l1.293 -1.292l1.293 1.292l.094 .083a1 1 0 0 0 1.32 -1.497l-1.292 -1.293l1.292 -1.293l.083 -.094a1 1 0 0 0 -1.497 -1.32l-1.293 1.292l-1.293 -1.292l-.094 -.083z" fill="currentColor" stroke-width="0"></path></svg>
          </div>
         </div>
          {/* </Modal.Header> */}
         <Modal.Body className='customer-grouping-modal'>
            {/* two seperate component */}
            <Row>
            <Col xs={8}>
              <Form>
              <div className='d-flex justify-content-between'>
                <label htmlFor='customerName' className='new-form'>Search-by</label>
                 {selectedPlatformOption.value === 1 && (
                  <>
                    <label htmlFor='customerName' className='new-form'>Customer Name</label>
                    <label htmlFor='customerCountry' className='new-form'>Customer Country</label>
                    <label></label>
                  </>
                 )}
                  {selectedPlatformOption.value === 2 && (
                  <>
                    <label htmlFor='customerName' className='new-form'>UO Code</label>
                    <label></label>
                    <label></label>
                  </>
                 )}
                 { selectedPlatformOption.value === 3 && (
                  <>
                   <label htmlFor='customerName' className='new-form'>Retreive from Product group</label>
                    <label></label>
                    <label></label>
                  </>
                 )}
              </div>
              <div className="d-flex justify-content-between">
                  <Form.Group>
                    <Select
                      options={partnerSelectionOptionList} 
                      // value={selectedPlatform}
                      defaultValue={partnerSelectionOptionList[0]}
                      onChange={setSelectedPlatformOption}
                      styles={customStyles}
                      isSearchable={false}
                    />
                  </Form.Group>
                {
                 selectedPlatformOption.value === 1 && (
                <>
                  {/* <Row> */}
                  {/* <Col> */}
                   <Form.Group>
                      <Select
                        // onChange={(newValue, type) => handleChanges(newValue, type)}
                        onChange={(newValue, type) =>
                          handleObjChange("name", newValue, type)
                        }
                        onInputChange={(newValue, meta) =>
                          handleApiType(newValue, meta, "Partner")
                        }
                        options={suggestions}
                        value={nameLabel}
                        placeholder={"Search.."}
                        name="customerName"
                        isSearchable
                        isClearable
                        required={true}
                        // noOptionsMessage={()=><div>Create</div>}
                        styles={customStyles}
                        components={{
                          DropdownIndicator: DropdownIndicatorCustoms,
                        }}
                      />
                    </Form.Group> 
                  {/* </Col> */}
                  {/* // <Col> */}
                    <label></label>
                        <Form.Group>
                      <Select
                        // onChange={(newValue, type) => handleChanges(newValue, type)}
                        onChange={(newValue, type) =>
                          handleObjChange("name", newValue, type)
                        }
                        onInputChange={(newValue, meta) =>
                          handleApiType(newValue, meta, "Partner")
                        }
                        options={suggestions}
                        value={nameLabel}
                        placeholder={"Search.."}
                        name="customerName"
                        isSearchable
                        isClearable
                        required={true}
                        // noOptionsMessage={()=><div>Create</div>}
                        styles={customStyles}
                        components={{
                          DropdownIndicator: DropdownIndicatorCustoms,
                        }}
                      />
                    </Form.Group> 
                    <label></label>
                    <label></label>
                  {/* </Col> */}
                  {/* // </Row> */}
                </>
                 )
                }
                {
                 selectedPlatformOption.value === 2 && (
                <>
                  {/* <Row> */}
                  {/* <Col> */}
                    <Select
                      options={partnerSelectionOptionList} 
                      // value={selectedPlatform}
                      defaultValue={partnerSelectionOptionList[0]}
                      onChange={setSelectedPlatformOption}
                      styles={customStyles}
                      isSearchable={false}
                    />
                     <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div> 
                  {/* </Col> */}
                  {/* </Row> */}
                </>
                 )
                }
                {
                 selectedPlatformOption.value === 3 && (
                <>
                    <Select
                      options={partnerSelectionOptionList} 
                      // value={selectedPlatform}
                      defaultValue={partnerSelectionOptionList[0]}
                      onChange={setSelectedPlatformOption}
                      styles={customStyles}
                      isSearchable={false}
                    />
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                </>
                 )
                }
              </div>
              {/* </div> */}
              {/* components for table */}

              
              <div className="d-flex justify-content-between mt-2">
                <div className='mt-4 d-flex justify-content-between'>
                  {existingProductListInEnrichProduct.map((id)=>{
                  return(
                    <>
                      <Button variant='success'>{id.message}</Button>&nbsp;&nbsp;
                    </>
                    )
                })
                }
                </div>
                <div className='justify-content-end'>
                  <label>Search</label>
                 <input type='text' className='form-inputbox form-control'></input>
                </div>
              </div>
              {/* table */}
              <Table className="table card-table table-vcenter table-hover table-bordered mt-4">
                <thead>
                  <tr className='text-center'>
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
                  </tr>
                </tbody>
              </Table>
              <div className='footer d-flex justify-content-between'>
                <div>
                  <div className="mb-1">
                    {`Showing ${itemOffset <= 0 ? 1 : itemOffset + 1} to ${itemOffset + 20 >= messageProductCount ? messageProductCount : itemOffset + 20} of ${messageProductCount} entries` }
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
            </Form>
            </Col>
            <Col xs={2} className='border-end' style={{marginLeft: "10px"}}>
            </Col>
            <Col xs={3} style={{marginLeft: "15px", flex: "1 0 auto"}}>
                <h2>Customer Grouping</h2>
                <i>Partner codes will be added to the selected messages</i>
              <div className="d-flex justify-content-between mt-6">
                <div>
                  <h5>Message</h5>
                </div>
                {existingProductListInEnrichProduct.map((id)=>{
                  return(
                    <div key={id}><input type="checkbox" className='form-input' key={id.message} value={id.message} size={25} defaultChecked={selectedValues.includes(id.message)} onChange={handleCheckboxChange}/>&nbsp;{id.message}</div>
                    )
                })
                }
                <div></div>
              </div>
              <div className="d-flex justify-content-between mt-3">
                <div className='mt-2'>
                  <h5>Partner Code</h5> {selectedValues} {ids.prodId}
                </div>
              </div>
              <div>
                <textarea style={{width: "400px", height: "110px"}} className='form-control' name="textarea" onChange={handleInputChange} disabled={false} ></textarea>
              </div>
                <i>Comma Seperated Values</i>
              <div className='mt-5' onClick={()=>handleGroupPartner(existingProductListInEnrichProduct)}>
                <Button variant='danger' key={1} name='add-partners'>Skip & ADD Partners</Button>
              </div>
            </Col>
            </Row>
               
         </Modal.Body>
        </Modal>
    </>
  )
}

export default CustomerGroupingModal
