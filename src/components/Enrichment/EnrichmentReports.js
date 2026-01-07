import React, { useEffect, useState } from "react";
import {
  CustomDateInput,
  CustomSelect,
  CustomSelectButton,
} from "../Common/FormFields/index";
import TitleHeader from "../Common/Title/TitleHeader";
import { Row, Col, Form, Card, Button, Spinner } from "react-bootstrap";
import { useEnrichmentContext } from "../../context/enrichmentContext/enrichmentContext";
import { getCurrentDate } from "../../utils/formatedDates";
import { DropdownIndicatorCustoms } from "../../utils/reactSelectCustoms";
import Select from "react-select";
import SkeletonLoading from "../Common/SkeletonLoading";
import axios from "axios"
import { saveAs } from "file-saver";
import { toast } from "react-toastify";

const AUTOCLOSE = 3000;
const notify = (message, type = null) => {
  if (type === "red") {
    toast.error(message, { theme: "colored", autoClose: AUTOCLOSE });
  } else {
    toast.success(message, { theme: "colored", autoClose: AUTOCLOSE });
  }
};
const EnrichmentReports = () => {
  const {
    projectFilterPartner,
    reportProductList,
    loaScopeFilterOption,
    teamsList,
    ProjectSearchFilter,
    reportProductListId,
    isLoading,
    handleSuggestionsClear
  } = useEnrichmentContext();
  const teamsIdList = teamsList.map(item => item.id).join(",");
  const scopeList = loaScopeFilterOption.map(item => item.id).join(",");
  const [formData, setFormData] = useState(
    {CustomerName: null,PlatformName: null,Products:reportProductListId,Teams:teamsIdList,LoaScope: scopeList,Scope: 'All'}
    );

  // products
  const [isDisabled,setIsDisabled]= useState(false);
  const [isSelectAll, setIsSelectAll] = useState(false);

  // Loa scope
  const [isDisabledLoaScope,setIsDisabledLoaScope]= useState(false);
  const [isSelectAllLoaScope, setIsSelectAllLoaScope] = useState(false);

  // Teams
  const [isDisabledTeams,setIsDisabledTeams]= useState(false);
  const [isSelectAllTeams, setIsSelectAllTeams] = useState(false);

  // setLoader
  const [isLoader, setIsLoading] = useState(false);

  const fieldss = reportProductList;
  const projectFilterProducts = [
		{
			"id": 7,
			"name": "BL Copy PDF",
			"productId": "CBL"
		},
		{
			"id": 12,
			"name": "BL Data",
			"productId": "CBL"
		},
		{
			"id": 21,
			"name": "BL Events",
			"productId": "CBL"
		},
		{
			"id": 24,
			"name": "Booking Confirmation PDF",
			"productId": "BKC"
		},
		{
			"id": 15,
			"name": "Booking Request",
			"productId": "BKR"
		},
		{
			"id": 20,
			"name": "Invoice Copy PDF",
			"productId": "INV"
		},
		{
			"id": 25,
			"name": "Invoice Data",
			"productId": "IND"
		},
		{
			"id": 4,
			"name": "Lines & Services",
			"productId": "SCC"
		},
		{
			"id": 11,
			"name": "OBL Remote Printing",
			"productId": "OBL"
		},
		{
			"id": 8,
			"name": "Pricing Contract",
			"productId": "PRQ"
		},
		{
			"id": 9,
			"name": "Pricing DDSM",
			"productId": "PRQ"
		},
		{
			"id": 23,
			"name": "Pricing Intermodal",
			"productId": "PIT"
		},
		{
			"id": 5,
			"name": "Routing Finder",
			"productId": "SCC"
		},
		{
			"id": 22,
			"name": "RTVA-Allocation",
			"productId": "ALC"
		},
		{
			"id": 3,
			"name": "Shipment",
			"productId": "TRK"
		},
		{
			"id": 16,
			"name": "Shipment Event",
			"productId": "TRK"
		},
		{
			"id": 14,
			"name": "Shipping Instruction",
			"productId": "SIR"
		},
		{
			"id": 2,
			"name": "Track & Trace",
			"productId": "TRK"
		},
		{
			"id": 10,
			"name": "Tracking Events (Transport + Equipment)",
			"productId": "TRK"
		},
		{
			"id": 1,
			"name": "Value Added Services",
			"productId": "VAS"
		},
		{
			"id": 6,
			"name": "Voyages",
			"productId": "SCC"
		}
	]

  // const fieldss = projectFilterProducts;

  const customStyles = {
    control: (provided, state) => ({
      ...provided,
      // borderRadius: "none"
      height: "30px",
      width: "275px",
      color: "blue",
    }),
    indicatorSeparator: (provided) => ({
      ...provided,
      display: "none",
    }),
    singleValue: (provided) => ({
      ...provided,
      height: "20px", // Adjust the height of the selected value
    }),
    menu: (provided) => ({
    ...provided,
    width: "270px", // Set the width of the menu options
  }),
  };
  const filterDataDetails = projectFilterPartner;

  //customer and platform field
  const optionsField = filterDataDetails.map((id) => {
    return { value: id.partner.code, label: id.name };
  });
  
  const field = {
    name: "date",
    defaultValue: "2022-01-01",
    editable: true,
  };
  const ReportScopeField = { id: "Others", name: "Scope", label: "Scope",editable: true,placeHolder: "option",options: [{label: "Active Requests",value: "Active"},{label: "All Requests",value: "All"}],defaultValue: {label: "All Requests",value: "All"}};
//   { id: "platformProducts", name: "platformProducts", label: "Platform Products", editable: false },


  const handleObjDefault = (type, value, action)=>{
    setFormData({...formData,[type]: value.value});
  }
  const handleObjChange = (type,value, action) => {
    if(value === null){
      setFormData({...formData,[type]: ""});
    }else{
      if(type === "FromDate" || type === "ToDate"){
      setFormData(
        (prevFormData) => ({ ...prevFormData, [type]: value }));
      }else{
        setFormData(
          (prevFormData) => ({ ...prevFormData, [type]: value.label }));
        }
        handleSuggestionsClear()
      }
  };

  /*
    if the isDelete is true then the matched value in the setFormData.
    if the isDelete is false then the value will be added to the setFormData
  */ 
  const handleProductsChange = (type, value, isDelete) => {   
    setFormData((prevFormData) => {
     const newFormData = { ...prevFormData };
    if (!isDelete && !isDisabled) {
      newFormData[type] = newFormData[type].split(",").filter((item) => item !== value.toString()).join(",");
    } else {
      newFormData[type] = newFormData[type] ? `${newFormData[type]},${value}` : value;
      // setIsDisabled(!isDisabled)
    }
    return newFormData;
  });
  };

  const handleInputChange = (value, meta,type) => {
    if (value.length > 3) {
      ProjectSearchFilter(value, type);
    }
  };
  

  const handleGenerateReport = async ()=>{
      // setIsFileDownload(false)
    // if (checkMandatoryFields && customerValue) {
      if(formData.Products !== null){
      try {
        // setValidated(false)
        setIsLoading(true)
        const response = await axios.get(
          // "http://localhost:4000/api/apienrichment/reports",
          `${process.env.REACT_APP_API_URL}/api/apienrichment/reports`,
          
          {
            responseType: "blob", // Ensure response is treated as a blob
            params: formData,
            crossdomain: true,
          }
        );
        const blob = new Blob([response.data], {
          type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        });
        saveAs(
          blob,
          `enrichment_reports.xlsx`
        );
        // setIsLoading(false)
        setIsLoading(false)
        
        // setIsFileDownload(false)
      } catch (error) {
        notify(error.response.data,"red")
        console.error("Error downloading Excel file:", error);
        // Assuming error.response.data is a blob
        const reader = new FileReader();
        reader.onload = function () {
          const text = reader.result; // This will be the blob data as a string

          const jsonError = JSON.parse(text);
          notify(jsonError.errors[0], "red");
        };
        reader.readAsText(error.response.data);
        setIsLoading(false)
      }
    }else{
          notify("Please select one Products","red")
        }
    // }
    //  else {
      // setValidated(true);
      // setIsFileDownload(false)
    // }
  }

  const handleDeSelect = (type,value,flag)=>{
    // setFormData((prevFormData) => ({ ...prevFormData, Products: null }));
    if(flag === 0){
      setIsDisabled(true);
      setIsSelectAll(false)
    }else if(flag === 1){
      setIsDisabledLoaScope(true);
      setIsSelectAllLoaScope(false)
    }else if(flag === 2){
      setIsDisabledTeams(true);
      setIsSelectAllTeams(false)
    }
    setFormData((prevFormData) => ({ ...prevFormData, [type]: null }));
    // setIsDisabled(true);
    // setIsSelectAll(false)
    }

  const handleAllSelect = (type,value,flag)=>{
  //  setFormData((prevFormData) => ({ ...prevFormData, Products: reportProductListId}));
  if(flag === 0){
    setIsDisabled(false);
    setIsSelectAll(true)
  }else if(flag === 1){
    setIsDisabledLoaScope(false);
    setIsSelectAllLoaScope(true)
  }else if(flag === 2){
    setIsDisabledTeams(false);
    setIsSelectAllTeams(true)
  }
   setFormData((prevFormData) => ({ ...prevFormData, [type]: value}));
  }

  const groupedFields = [];
  let group = [];
  const fieldRow = fieldss?.length / 7
  const rowFieldCounts = new Array(Math.ceil(fieldss?.length / 7)).fill(7);


  fieldss.forEach((field, index) => {
    group.push(field);
    if (
      group.length === rowFieldCounts[groupedFields.length] ||
      index === fieldss.length - 1
    ) {
      groupedFields.push(group);
      group = [];
    }
  });

  useEffect(()=>{
    setFormData((prevFormData) => ({ ...prevFormData,Products:reportProductListId,Teams:teamsIdList,LoaScope: scopeList})); 
  },[reportProductListId,teamsIdList,scopeList])

  return (
    <div>
      <Row className="justify-content-end">
        <Col className="d-flex">
          <TitleHeader title={"PRODUCT"} />
        </Col>
        <Col className="mt-3" style={{ marginRight: "79%" }}>
          {isDisabled ? 
            <Button variant="primary" onClick={()=>handleAllSelect("Products",reportProductListId,0)} style={{height: '2rem'}}>{"Select-All"}</Button>:
            <Button variant="danger" onClick={()=>handleDeSelect("Products",false,0)} style={{height: '2rem'}}>{"De-Select"}</Button>
          }
        </Col>
      </Row>
      {/* <Form> */}
      {/* {isLoading ?  <SkeletonLoading count={1} height={50} style={{marginTop: '0.6rem',marginLeft: '14px'}} baseColor={"#f0f0f0"} highlightColor={"#e0e0e0"}/>
      :
      (groupedFields.map((group, groupIndex) => (
        <Row key={groupIndex} className="mt-3" style={{ marginLeft: "10px"}}>
        {group.map((field, fieldIndex) => (
        console.log("group",fieldIndex,groupedFields),
          <Col key={fieldIndex}>
              <CustomSelectButton item={field} isDeselect={isDisabled} isSelectAll={isSelectAll} handleChange={handleProductsChange} name="Products"/>
            </Col>
          ))}
        </Row>
          )))
        } */}
        {isLoading ? (
  <SkeletonLoading
    count={1}
    height={50}
    style={{ marginTop: '0.6rem', marginLeft: '14px' }}
    baseColor={"#f0f0f0"}
    highlightColor={"#e0e0e0"}
  />
) : (
  groupedFields.map((group, groupIndex) => {
    const paddedGroup = [...group];
    while (paddedGroup.length < 7) {
      paddedGroup.push(null); // Add empty cells
    }

    return (
      <Row key={groupIndex} className="mt-3" style={{ marginLeft: "10px" }}>
        {paddedGroup.map((field, fieldIndex) => (
          <Col key={fieldIndex}>
            {field ? (
              <CustomSelectButton
                item={field}
                isDeselect={isDisabled}
                isSelectAll={isSelectAll}
                handleChange={handleProductsChange}
                name="Products"
              />
            ) : (
              <div style={{ height: "38px" }} /> // Empty placeholder for alignment
            )}
          </Col>
        ))}
      </Row>
    );
  })
)}
      <Row className="mt-2">
        <Col>
          <TitleHeader title={"LOA SCOPE"} />
        </Col>
        <Col className="mt-3" style={{ marginRight: "79%" }}>
          {isDisabledLoaScope ? 
            <Button variant="primary" onClick={()=>handleAllSelect("LoaScope",scopeList,1)} style={{height: '2rem'}}>{"Select-All"}</Button>:
            <Button variant="danger" onClick={()=>handleDeSelect("LoaScope",null,1)} style={{height: '2rem'}}>{"De-Select"}</Button>
          }
        </Col>
      </Row>

      <Row style={{ gap: "20px", marginLeft: "14px" }}>
        {isLoading ?  <SkeletonLoading count={1} height={50} style={{marginTop: '0.6rem'}} baseColor={"#f0f0f0"} highlightColor={"#e0e0e0"}/>
        :
        (loaScopeFilterOption.map((item, index) => {
          return (
            <Col>
              <CustomSelectButton item={item} handleChange={handleProductsChange} name="LoaScope" isDeselect={isDisabledLoaScope} isSelectAll={isSelectAllLoaScope}/>
            </Col>
          );
        }))
      }
        <Col></Col>
        <Col></Col>
        <Col></Col>
        <Col></Col>
      </Row>

      <Row className="justify-content-end">
        <Col>
          <TitleHeader title={"TEAM"} />
        </Col>
        <Col className="mt-3" style={{ marginRight: "79%" }}>
           {isDisabledTeams? 
            <Button variant="primary" onClick={()=>handleAllSelect("Teams",teamsIdList,2)} style={{height: '2rem'}}>{"Select-All"}</Button>:
            <Button variant="danger" onClick={()=>handleDeSelect("Teams",null,2)} style={{height: '2rem'}}>{"De-Select"}</Button>
          }
        </Col>
      </Row>
      <Row style={{ marginLeft: "14px", gap: "20px" }}>
        {isLoading ?  <SkeletonLoading count={1} height={50} style={{marginTop: '0.6rem'}} baseColor={"#f0f0f0"} highlightColor={"#e0e0e0"}/>:
        (teamsList.map((item, index) => {
          return (
            <Col>
              <CustomSelectButton item={item} name="Teams" handleChange={handleProductsChange} isDeselect={isDisabledTeams} isSelectAll={isSelectAllTeams}/>
            </Col>
          );
        }))
      }
        <Col></Col>
        <Col></Col>
      </Row>
      <TitleHeader title={"PARTNER DETAILS"} />
       <Row style={{ gap: "20px", width: "50%", marginLeft: "10px" }}>
        <Col>
            <label htmlFor="CustomerName">Customer Name</label>
        </Col>
        <Col>
            <label htmlFor="PlatformName">Platform Name</label>
        </Col>

      </Row>
      <Row style={{ gap: "20px", width: "50%", marginLeft: "10px" }}>
        <Col>
          <Select
            onChange={(newValue, { action }) =>
              handleObjChange("CustomerName",newValue, action)
            }
            onInputChange={(newValue, meta) =>
              handleInputChange(newValue, meta,"Partner")
            }
            options={optionsField}
            placeholder={"Customer Name"}
            name={"CustomerName"}
            isClearable
            isSearchable={true}
            required={false}
            styles={customStyles}
            components={{ DropdownIndicator: DropdownIndicatorCustoms }}
          />
        </Col>
        <Col>
            <Select
            onChange={(newValue, { action }) =>
              handleObjChange("PlatformName",newValue, action)
            }
            onInputChange={(newValue, meta) =>
              handleInputChange(newValue, meta, "Platform")
            }
            options={optionsField}
            placeholder={"Platform Name"}
            name={"PlatformName"}
            defaultValue={field.defaultValue}
            isClearable
            isSearchable={true}
            required={false}
            styles={customStyles}
            components={{ DropdownIndicator: DropdownIndicatorCustoms }}
          />
        </Col>
      </Row>
      <TitleHeader title={"CREATED DATE RANGE"} />
       <Row style={{ gap: "20px", width: "50%", marginLeft: "10px" }}>
        <Col>
            <label htmlFor="fromDate">FromDate</label>
        </Col>
        <Col>
            <label htmlFor="toDate">ToDate</label>
        </Col>
      </Row>
      <Row style={{ gap: "20px", width: "50%", marginLeft: "10px" }}>
        {/* customer details */}
        <Col>
          <Form.Control
            as="input"
            className="form-inputbox"
            // id={field.id}
            type="date"
            name={"FromDate"}
            value={formData[field.name]}
            // defaultValue={
            //   getCurrentDate()
            // }
            onClick={(e)=>e.target.showPicker && e.target.showPicker()}
            onChange={(e) => handleObjChange("FromDate", e.target.value)}
            required
            max={getCurrentDate()}
          />
        </Col>
        {/* partner details */}
        <Col>
          <Form.Control
            as="input"
            className="form-inputbox"
            // id={field.id}
            type="date"
            name={"ToDate"}
            value={formData[field.name]}
            // defaultValue={
            //   getCurrentDate()
            // }
            onClick={(e)=>e.target.showPicker && e.target.showPicker()}
            onChange={(e) => handleObjChange("ToDate", e.target.value)}
            required
            max={getCurrentDate()}
          />
        </Col>
      </Row >
      <TitleHeader title={"Others"} />
      <Row style={{ gap: "20px", width: "15%", marginLeft: "10px" }}>
        <Col>
            <label htmlFor="Scope">Report Scope  <span style={{ color: "red" }}>&nbsp;*</span></label>
        </Col>
      </Row>
      <Row style={{ gap: "20px", width: "15%", marginLeft: "10px" }}>
        <Col>
        <CustomSelect field={ReportScopeField} isClearable={false} formData={formData} customStyles={customStyles} handleObjChange={handleObjDefault} isRequired={true}/>
        </Col>
      </Row>
      {/* This method is used to get the Enrichment Report */}
        <div className="d-flex mt-4 justify-content-center">
            <Button type='btn' variant="danger" onClick={handleGenerateReport}>
            <span className="px-2">
              Generate Report
            </span>
              {isLoader ? <Spinner animation="border" /> : null}
              </Button>
        </div>
      {/* </Form> */}
    </div>
  );
};

export default EnrichmentReports;
