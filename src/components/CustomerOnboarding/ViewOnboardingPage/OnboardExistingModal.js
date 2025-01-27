import React, { useCallback, useEffect,useState } from 'react'
import {Row,Modal,Button,Table,Col, Spinner} from "react-bootstrap";
import { IconInfoCircle, IconTrash } from '@tabler/icons-react';
import { useBoardingContext } from '../../../context/customerOnboardingContext/onBoardingContext';
import ReasonModal from '../../Enrichment/ReasonModal';
import usePagination from '../../../CustomHooks/usePagination';
import { getUserId } from '../../Common/utils/localStorage';
import styled from 'styled-components';
import TableHead from '../../Common/Tables/TableHead';
import CustomModal from '../../Common/Modal/CustomModal';
import CustomModalBody from '../../Common/Modal/CustomModalBody';
import CustomModalTitle from '../../Common/Modal/CustomModalTitle';
import SkeletonLoading from '../../Common/SkeletonLoading';
import GroupingTextarea from '../../Common/TextArea/GroupingTextarea';
import PlatformGroupingModal from '../../Enrichment/PlatformGroupingModal';
const OnboardExistingModal = ({req={},isCloseModal}) => {
  const {isPlatformGroupLoading,isProductMessageLoading,
    onboardProductMessageList,getOnboardExistingPartnersList} = useBoardingContext(); 
  const selectedValue = onboardProductMessageList
    .map((item) => item.message)
    .join(",");
  
    // handle query
  const [productId,setProductId] = useState(req?.productId);
  const [requestId,setRequestId] = useState(req?.requestId);
  const [partnerCode,setPartnerCode] = useState(req?.partnerCode)

  const [isPlatformGroupModal,setPlatformGroupModal] = useState(false)

  const [selectedValues, setSelectedValues] = useState(selectedValue);
  const [formData, setFormData] = useState({ textarea: "" });
  const [range,setRange] = useState("0-7");
  const [messageProduct,setMessageProduct] = useState(0);
  const [deletePartner,setDeletePartner] = useState("");
  const [messageCode, setMessageCode] = useState("");
  const [searchValue,setSearchValue] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const headerConstant = ["","PARTNER CODE","NAME","ADDRESS","TOWN","COUNTRY",""];

  const handleCheckboxChange = (e) => {
    const value = e.target.value;
    if (e.target.checked) {
      // setSelectedValues(value);
      setSelectedValues(
        (prevValues) => prevValues + (prevValues.length > 0 ? "," : "") + value
      );
    } else {
      setSelectedValues((prevValues) => {
        const valuesArray = prevValues.split(",");
        const filteredValues = valuesArray.filter((val) => val !== value);
        return filteredValues.join(",");
      });
    }
  };

  const handleSearchExistingProduct = (e)=>{
    setSearchValue(e.target.value)
    if(searchValue.length > 2 && e.ctrlKey === false){ 
      // setRange("0-7") 
      // setCurrentPage(1)
      getOnboardExistingPartnersList(
        {
          requestId: requestId, 
          productId: productId, 
          partnerCode: partnerCode,
          AffiliateNameContains:searchValue.toLocaleUpperCase()
        },range);
    }else if((e.keyCode === 8 && searchValue.length === 1) || (e.keyCode === 8 && searchValue.length === 1) || (e.keyCode === 8 && e.ctrlKey)){
        // setRange("0-7");
        // setCurrentPage(1);
      getOnboardExistingPartnersList({
        requestId: req?.requestId,
        productId: req?.productId,
        partnerCode: req?.partnerCode,
        AffiliateNameContains: ""
      }, range);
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

  const handleOpenModal = ()=>{
    setPlatformGroupModal(true)
  }

  return (
    <>
    {
    isPlatformGroupModal && 
    <PlatformGroupingModal
      itemsPerPage={7}
      onClose={()=>setPlatformGroupModal(false)}
      ids={{}}
      isOnboarding={true}
    />
    } 
    <CustomModal show  style={{margin:"auto 0"}} onHide={isCloseModal} centered className="modal-lg" fullscreen backdrop="static" id="enrichment-grouping-modal">
        <CustomModalTitle title={"Business Partner Grouping"} redirectFun={isCloseModal}></CustomModalTitle>
        <CustomModalBody className="customer-grouping-modal" >
          <Row>
          <Col xs={8}>
          <div className="d-flex">
            <h2>Existing Message Grouping</h2>
              &nbsp;&nbsp;<Button onClick={handleOpenModal}>Add Partners</Button>
              &nbsp;&nbsp;
                  <Button 
                // onClick={()=>handleGroupBySkipPartner()}  
                variant='danger'
                //  disabled={ existingProductListInEnrichProduct[messageProduct]?.partnerDetails.length === 0 || isProductDetailLoading}>
                >
                  <span>
                    Skip Partners
                  </span>
                  <span data-bs-toggle="tooltip" data-bs-placement="top" title="add existing partners for grouping" className="px-1">
                    <IconInfoCircle size={20}/> 
                  </span>
              </Button> 
            </div>
            <div className="d-flex justify-content-between">
              <div className="mt-4 justify-content-between">
                {!isProductMessageLoading &&
                  onboardProductMessageList.map((item, index) => {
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
            <Table className="table table-vcenter table-hover table-bordered flex-widths">
              <TableHead props={headerConstant} tableType={"Existing Grouping"}/>
              <tbody className='scroll'>
                {isProductMessageLoading && (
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
                {
                  !isProductMessageLoading &&
                  (onboardProductMessageList[messageProduct]?.partnerDetails.length === 0 ? (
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
                  ):(
                  onboardProductMessageList[messageProduct]?.partnerDetails.map((id,pIndex)=>{
                    return(
                          <tr className="" key={pIndex}>
                            <td style={{width:"2%"}}>
                              <input
                                type="checkbox"
                                className="form-check-input"
                                name={id.partnerDescription.code}
                                id={pIndex}
                                onClick={(e)=>handleCheckbox(e,id)}
                                checked={deletePartner.split(",").includes(id.partnerDescription.code)}  
                              ></input>
                            </td>
                            <td style={{width:"2%"}} className="text-center">
                              {id.partnerDescription.code}</td>
                            <td style={{width:"10%"}} className="text-center">
                              {id.partnerDescription.fullName}</td>
                            <td style={{width:"12%"}} className="text-center">
                              {id.addresses.map((address, addressIndex) => (
                                <div key={addressIndex}>
                                  {address.addressLine1}
                                </div>
                              ))}
                            </td>
                            <td style={{width:"10%"}} className="text-center">
                              {id.addresses.map((address, addressIndex) => (
                                <div key={addressIndex}>
                                  {address.town.name}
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
                                <div key={addressIndex} title={address.country.name}>
                                  {address.country.code}
                                </div>
                              ))}
                            </td>
                            <td>
                              <div key={pIndex} 
                              // onClick={()=>handlePartnerDelete(id,id.partnerDescription.code)}
                              >
                                <IconTrash role="button" size={20} color={deletePartner.length>11 ? "grey" : "darkred"}/>
                              </div>
                            </td>
                          </tr>
                    )
                  })
                  ))
                }
              </tbody>
            </Table>
          </div>
            </Col>
            <Col xs={2} className="border-end" style={{marginLeft: "10px"}}></Col>
            <Col xs={3} style={{marginLeft:"15px",flex:"1 0 auto"}}>
              <h2>Add New Partners</h2>
              <i>Partner codes will be added to above choosed messages</i>
              <div className="d-flex justify-content-between mt-6">
              <div>
                <h5>Message</h5>
              </div>
              {isProductMessageLoading ? 
              <SkeletonLoading count={1} height={1} baseColor={'grey'}/>
              :
              onboardProductMessageList?.map((id,index) => {
                return (
                  <h4 key={index} className='d-flex align-items-center mb-2'>
                    <input
                      type="checkbox"
                      className="form-input"
                      key={id?.message}
                      value={id?.message}
                      id={index}
                      size={25}
                      defaultChecked={selectedValues.includes(id?.message)}
                      onChange={handleCheckboxChange}
                    />
                    <label className='ms-2' htmlFor={index}>
                      {id?.message}
                    </label>
                  </h4>
                );
              })}
              <div>
                {/* <span>Search partner code</span>
                <span>
                  <Button>Search Partner Code</Button>
                </span> */}
              </div>
              </div>
               <div className="mt-3">
              <div className="mt-2">
                <h5>Partner Code</h5>
              </div>
              <div>
                <GroupingTextarea
                  value={formData?.textarea.trim().replace(/(\d{10})(?=\d)/g,"$1,")}
                  onChange={handleInputChange}
                  placeholder='Enter Partner Codes'
                  isDisabled={false}
                />
              </div>
              <i>Comma Seperated Values</i>
              <div className='mt-5 d-flex justify-content-between'>
                <div>
                <Button
                onClick={()=>{
                  // handleGroupPartner(onboardProductMessageList)
                }}
                variant='primary'
                key={1}
                name="add-partners"
                >
                <span className='px-2'>Add Partners</span>
                  {isPlatformGroupLoading && <Spinner animation="border" /> }
                </Button>
                </div>
                <div>
                {/* <Button 
                // onClick={()=>handleGroupBySkipPartner()}  
                variant='danger'
                //  disabled={ existingProductListInEnrichProduct[messageProduct]?.partnerDetails.length === 0 || isProductDetailLoading}>
                >
                  <span>
                    Skip Partners
                  </span>
                  <span data-bs-toggle="tooltip" data-bs-placement="top" title="add existing partners for grouping" className="px-1">
                    <IconInfoCircle size={20}/> 
                  </span>
              </Button> */}
                </div>
              </div>
              </div>
            </Col>
          </Row> 
        </CustomModalBody>
    </CustomModal>
    </>
  )
}

export default OnboardExistingModal