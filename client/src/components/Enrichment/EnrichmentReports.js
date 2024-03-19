import React from 'react'
import {CustomDateInput, CustomSelect, CustomSelectButton} from '../Common/FormFields/index'
import TitleHeader from '../Common/Title/TitleHeader'
import {Row,Col,Form, Card} from "react-bootstrap"
const EnrichmentReports = () => {

const fields = [
  { text: "Value Added Services" },
  { text: "Track & Trace" },
  { text: "Shipment" },
  { text: "Lines & Services" },
  { text: "Routing Finder" },
  { text: "Voyages" },
  { text: "BL Copy PDF" },
  { text: "Pricing Contract" },
  { text: "Pricing DDSM" },
  { text: "Tracking Events" },
  { text: "OBL Remote Printing" },
  { text: "BL Data" },
  { text: "Shipping Instruction" },
  { text: "Booking Request" },
  { text: "Shipment Event" },
  { text: "Invoice Copy PDF" },
  { text: "BL Events" },
  { text: "RTVA-Allocation" },
  { text: "Pricing Intermodal" },
  { text: "Booking Confirmation PDF" },
  { text: "Invoice Data" }
]

const options = {
  options: [{label:"value1",value: 10},{label:"value2",value: 20},]
} 

const field = {
  name: 'date',
  defaultValue: '2022-01-01',
  editable: true,
};

const formData = {
  date: '2022-01-01',
};

const handleObjChange = (name, value) => {
  console.log('handleObjChange', name, value);
};

  const groupedFields = [];
  let group = [];
  const rowFieldCounts = [7,7,7];

  fields.forEach((field, index) => {
  group.push(field);
    if (group.length === rowFieldCounts[groupedFields.length] || index === fields.length - 1) {
      groupedFields.push(group);
      group = [];
    }
  });
  return (
    <div>
        <TitleHeader title={"PRODUCT"}/> 

        {/* <Form> */}
        {groupedFields.map((group, groupIndex) => (
          <Row key={groupIndex} className="mt-3" style={{marginLeft:"10px"}}>
          {group.map((field, fieldIndex) => (
            <Col key={fieldIndex}>
                <CustomSelectButton name={field.text}/>
            </Col>
          ))}
        </Row>
      ))}

          <TitleHeader title={"LOA SCOPE"}/>
            <Row style={{gap:"20px",marginLeft:"14px"}}>
                <CustomSelectButton name={"Global"}/>  
                <CustomSelectButton name={"Regional"}/>  
                <CustomSelectButton name={"Local"}/>  
            </Row>
          <TitleHeader title={"TEAM"}/>
            <Row  style={{marginLeft:"14px",gap:"20px"}}>
              <CustomSelectButton name={"ECOM_l2_HKG"}/>  
              <CustomSelectButton name={"ECOM_L3_MDR"}/>  
            </Row>
          <TitleHeader title={"PARTNER DETAILS"}/>
            <Row style={{gap:"20px",width:"50%",marginLeft:"10px"}}>
              <Col>
                <CustomSelect field={options} isRequired={false}/>
              </Col>
              <Col>
                <CustomSelect field={options} isRequired={false}/>
              </Col>
            </Row>
           <TitleHeader title={"ACTIVITY DATE RANGE"}/>
            <Row style={{gap:"20px",width:"50%",marginLeft:"10px"}}>
              <Col>
                <CustomDateInput field={field} formData={formData} handleObjChange={handleObjChange} />
              </Col>
              <Col>
                 <CustomDateInput field={field} formData={formData} handleObjChange={handleObjChange} />
              </Col>
            </Row>
              {/* </Form> */}
    </div>
  )
}

export default EnrichmentReports