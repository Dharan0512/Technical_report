import React,{useState,useEffect} from 'react'
import Select from "react-select"
import { DropdownIndicatorCustoms } from '../../../utils/reactSelectCustoms';
import axios from 'axios';
import { saveAs } from 'file-saver';
import { toast } from 'react-toastify'
import {Row,Col,Button,Form,Spinner} from 'react-bootstrap'
import {useBoardingContext} from "../../../context/customerOnboardingContext/onBoardingContext"
import TitleHeader from '../../Common/Title/TitleHeader';
import SkeletonLoading from '../../Common/SkeletonLoading';
import { getCurrentDate } from '../../../utils/formatedDates';
import { CustomSelect, CustomSelectButton } from '../../Common/FormFields';
import { useEnrichmentContext } from '../../../context/enrichmentContext/enrichmentContext';
import { useProjectContext } from '../../../context/projectContext/projectContext';


const AUTOCLOSE = 3000;
const notify = (message, type = null) => {
  if (type === "red") {
    toast.error(message, { theme: "colored", autoClose: AUTOCLOSE });
  } else {
    toast.success(message, { theme: "colored", autoClose: AUTOCLOSE });
  }
};
const OnboardingReports = () => {

  // products
  const {
    teamsList,
    getEnrichmentTeams,
    isLoading, //teamsLoading
    getEnrichmentReportProduct,
    reportProductListId,
    reportProductList,
    ProjectSearchFilter,
    handleSuggestionsClear,
    projectFilterPartner
  } = useEnrichmentContext();
  const {geoScopeListOptions,projectListFilterOption,segmentListOptions} = useProjectContext();
  const {getOnboardingReports} = useBoardingContext();
  const [isDisabled,setIsDisabled]= useState(false);
  const [isSelectAll, setIsSelectAll] = useState(false);

  const [isDisabledTeams,setIsDisabledTeams]= useState(false);
  const [isSelectAllTeams,setIsSelectAllTeams] = useState(false);

  const [isLoader, setIsLoading] = useState(false);
    const teamsIdList = teamsList.map(item => item.id).join(","); 

  const [formData,setFormData] = useState({
    CustomerName: null,
    PlatfromName: null,
    Products: reportProductListId,
    Teams: teamsIdList,
    Scope: "All",
  });
  const productList = reportProductList || [];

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
  const geoScopeOption = geoScopeListOptions?.map((item) => {
    return {value: item.id, label: item.name};
  })
  const segmentOption = segmentListOptions?.map((item) => {
    return {value: item.id, label: item.name};
  })
  const field = {
    name: "date",
    defaultValue: "2022-01-01",
    editable: true,
  };
  const ReportScopeField = { id: "Others", name: "Scope", label: "Scope",editable: true,placeHolder: "option",options: [{label: "Active Requests",value: "Active"},{label: "All Requests",value: "All"}],defaultValue: {label: "All Requests",value: "All"}};

  const handleGenerateReport = async ()=>{
          if(formData.Products !== null){
      try {
        // setValidated(false)
        setIsLoading(true)
        const response = await axios.get(
          // "http://localhost:4000/api/apienrichment/reports",
          `${process.env.REACT_APP_API_URL}/api/onboarding/reports`,
          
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
          `onboarding_reports.xlsx`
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
  }
  const handleGenerateReportOld = async () => {
    if (formData.Products !== null) {
        try {
            console.log("Generating report with formData:", formData);

            setIsLoading(true);

            const response = await axios.get(
                `${process.env.REACT_APP_API_URL}/api/onboarding/reports`,
                {
                    responseType: "blob", // Ensure response is treated as a blob
                    params: formData,
                    crossdomain: true,
                }
            );

            console.log("Response received:", response);
            console.log("Response Headers:", response.headers);

            if (response.status !== 200) {
                console.warn("Unexpected response status:", response.status);
                notify("Failed to generate report. Please try again.", "red");
                setIsLoading(false);
                return;
            }

            const blob = new Blob([response.data], {
                type: response.headers["content-type"] || "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            });

            console.log("Blob created:", blob);

            if (blob.size === 0) {
                console.error("Blob size is 0. The file might be empty.");
                notify("Downloaded file is empty. Please check your report filters.", "red");
                setIsLoading(false);
                return;
            }

            saveAs(blob, `onboarding_reports.xlsx`);
            console.log("File download initiated.");

            setIsLoading(false);
        } catch (error) {
            console.error("Error downloading Excel file:", error);

            if (error.response) {
                console.log("Error Response Status:", error.response.status);
                console.log("Error Response Headers:", error.response.headers);
            }

            notify("Failed to download report. Please try again.", "red");

            if (error.response && error.response.data) {
                const reader = new FileReader();
                reader.onload = function () {
                    try {
                        const text = reader.result; // This will be the blob data as a string
                        console.log("Error Response Text:", text);
                        const jsonError = JSON.parse(text);
                        notify(jsonError.errors[0] || "Unknown error", "red");
                    } catch (parseError) {
                        console.error("Error parsing JSON:", parseError);
                        notify("Failed to parse error response", "red");
                    }
                };
                reader.readAsText(error.response.data);
            }

            setIsLoading(false);
        }
    } else {
        notify("Please select one Product", "red");
        console.warn("No product selected.");
    }
};


  const handleDeSelect = (type, value, flag) => {
  if (flag === 0) {
    setIsDisabled(true);
    setIsSelectAll(false);
  } else if (flag === 2) {
    setIsDisabledTeams(true);
    setIsSelectAllTeams(false);
  }

  // Avoid updating if the value is already null
    setFormData((prevFormData) => {
      if (prevFormData[type] === null) return prevFormData;
      return { ...prevFormData, [type]: null };
    });
};

const handleAllSelect = (type, value, flag) => {
  if (flag === 0) {
    setIsDisabled(false);
    setIsSelectAll(true);
  } else if (flag === 2) {
    setIsDisabledTeams(false);
    setIsSelectAllTeams(true);
  }

  // Update only if value is changing
  setFormData((prevFormData) => {
    if (prevFormData[type] === value) return prevFormData;
    return { ...prevFormData, [type]: value };
  });
};

  const groupedFields = [];
  let group = [];
  const rowFieldCounts = [7, 7, 7];

  productList.forEach((field, index) => {
    group.push(field);
    if (
      group.length === rowFieldCounts[groupedFields.length] ||
      index === productList.length - 1
    ) {
      groupedFields.push(group);
      group = [];
    }
  });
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
const handleProductsChange = (type, value, isDelete) => {
  // setFormData((prevFormData) => {
  //   const newFormData = { ...prevFormData };

  //   // Ensure we have a string to work with
  //   const currentValue = newFormData[type] || "";

  //   if (!isDelete && !isDisabled) {
  //     const updatedValue = currentValue
  //       .split(",")
  //       .filter((item) => item !== value.toString())
  //       .join(",");

  //     // Avoid unnecessary updates
  //     if (updatedValue === currentValue) return prevFormData;

  //     newFormData[type] = updatedValue;
  //   } else {
  //     newFormData[type] = currentValue
  //       ? `${currentValue},${value}`
  //       : value.toString();
  //   }

  //   return newFormData;
  // });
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

  useEffect(() => {
    getEnrichmentTeams();
    getEnrichmentReportProduct({range:"0-49"});
    projectListFilterOption();
  }, []);

  useEffect(() => {
    if (formData.Teams !== teamsIdList) {
      setFormData((prevData) => ({
        ...prevData,
        Teams: teamsIdList,
      }));
    }
  }, [teamsIdList]);

  return (
    <div>
    <Row className="justify-content-end">
      <Col className="d-flex">
        <TitleHeader title={"PRODUCT"} />
      </Col>
      <Col className='mt-3' style={{marginLeft:'79%'}}>
        {
          isDisabled ?
          <Button variant="primary"
          onClick={()=>handleAllSelect("Products",reportProductListId,0)}
          >
            Select-All
          </Button>
            :
          <Button variant="danger" 
          onClick={()=>handleDeSelect("Products",false,0)}
          >De-Select</Button>
        }
      </Col>
    </Row>
    {isLoading ?
    <SkeletonLoading count={1} height={50} style={{marginTop: '0.6rem',marginLeft: '14px'}} baseColor={"#f0f0f0"} highlightColor={"#e0e0e0"}/>
    :
    (groupedFields.map((group, groupIndex) => (
        <Row key={groupIndex} className="mt-3" style={{ marginLeft: "10px"}}>
        {group.map((field, fieldIndex) => (
          <Col key={fieldIndex}>
              <CustomSelectButton item={field} isDeselect={isDisabled} isSelectAll={isSelectAll} handleChange={handleProductsChange} name="Products"/>
            </Col>
          ))}
        </Row>
      )))
    }
    <Row className='mt-2'>
      <Col>
        <TitleHeader title={"TEAM"} />
      </Col>
      <Col className='mt-3' style={{marginLeft:'79%'}}>
        {
          isDisabledTeams ?
          <Button variant="primary"
          onClick={()=>handleAllSelect("Team",teamsIdList,2)}
          style={{height: '2rem'}}
          >
            Select-All
          </Button>
            :
          <Button variant="danger" 
          onClick={()=>handleDeSelect("Team",null,2)}
          style={{height: '2rem'}}
          >De-Select</Button>
        }
      </Col>
    </Row>
    <Row style={{marginLeft:"0px",gap: "20px"}}>
      {isLoading ?
      <SkeletonLoading count={1} height={50} style={{marginTop: '0.6rem',marginLeft: '14px'}} baseColor={"#f0f0f0"} highlightColor={"#e0e0e0"}/>
      :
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
      <Row>
        <TitleHeader title={"PARTNER DETAILS "} />
         <Row style={{ gap: "20px", width: "65%", marginLeft: "0", display: "flex", justifyContent: "space-between" }}>
        <Col style={{ display: "flex", flexDirection: "column" }}>
            <label htmlFor="CustomerName">Customer</label>
        </Col>
        <Col style={{ display: "flex", flexDirection: "column" }}>
            <label htmlFor="PlatformName">Segment</label>
        </Col>
        <Col style={{ display: "flex", flexDirection: "column" }}>
            <label htmlFor="GeographicalScope">Geographical Scope</label>
        </Col>
      </Row>
    </Row>
    <Row style={{ gap: "20px", width: "65%", marginLeft: "0", display: "flex", justifyContent: "space-between" }}>
      <Col>
        <Select
          options={optionsField}
          components={{ DropdownIndicator: DropdownIndicatorCustoms }}
          placeholder="Select Customer"
          name='CustomerName'
          isClearable={true}
          isSearchable={true}
          styles={customStyles}
          onChange={(newValue, { action }) =>
              handleObjChange("CustomerName",newValue, action)
          }
          onInputChange={(newValue, meta) =>
              handleInputChange(newValue, meta,"Partner")
          }
        />
      </Col>
      <Col>
        <Select
          options={segmentOption}
          components={{ DropdownIndicator: DropdownIndicatorCustoms }}
          placeholder="Select Platform"
          name='PlatformName'
          isSearchable={true}
          isClearable={true}
          styles={customStyles}
          onChange={(newValue, { action }) =>
              // handleObjChange("PlatformName",newValue, action)
              handleObjChange("Segment",newValue, action)
          }
          onInputChange={(newValue, meta) =>
              handleInputChange(newValue, meta, "Platform")
          }
        />
      </Col>
      <Col>
        <Select
          options={geoScopeOption}
          components={{ DropdownIndicator: DropdownIndicatorCustoms }}
          placeholder="Select Geographical Scope"
          name='GeographicalScope'
          isSearchable={true}
          styles={customStyles}
          isClearable
          onChange={(newValue, { action }) =>
              handleObjChange("GeoScope",newValue, action)
          }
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
            type="date"
            name={"FromDate"}
            onClick={(e)=>e.target.showPicker && e.target.showPicker()}
            value={formData[field.name]}
            // defaultValue={
            //   getCurrentDate()
            // }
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
      </Row>
      <TitleHeader title={"Others"}/>
      <Row style={{gap:"20px",width:"15%",marginLeft:"10px"}}>
        <Col>
        <label htmlFor='Scope'>
          Report Scope
          <span
          style={{color:"red"}}
          >&nbsp;*</span>
        </label>
        </Col>
      </Row>
      <Row style={{gap:"20px",width:"15%",marginLeft:"10px"}}>
        <Col>
          <CustomSelect
          field={ReportScopeField}
          isClearable={false}
          formData={formData}
          customStyles={customStyles}
          handleObjChange={handleObjDefault}
          isRequired={true}
          />
        </Col>
      </Row>
      <div className='d-flex mt-4 justify-content-center'>
        <Button type='btn' variant='danger'
        onClick={handleGenerateReport}
        disabled={isLoading}
        >
          <span className='px-2'>
            Generate Report
          </span>
          {isLoader ? <Spinner animation='border'/>:null}
        </Button>
      </div>
    </div>
  )
}

export default OnboardingReports;