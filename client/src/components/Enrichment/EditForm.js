import React, { useEffect, useState } from 'react'
import DynamicEditForm from '../Common/DynamicEditForm';
import { Button, Modal, Spinner } from 'react-bootstrap';
import ModalHeader from '../Common/Modal/ModalHeader';
import { useEnrichmentContext } from '../../context/enrichmentContext/enrichmentContext';
// Usage
const EditForm = ({onClose}) => {
    const {getEnrichmentIdData,showAlert,setColor,loaScopeFilterOption,enrichmentFilterListOption,isLoading,updateEnrichmentRequest} = useEnrichmentContext()
     const loaScopeOptionList = [
    ...loaScopeFilterOption.map((id) => {
      return {
        value: id.id,
        label: id.name,
      };
    }),
  ];
    const {
    id,
    customerName,
    customerBpCode,
    representativeEmail,
    representativeName,
    loaScope,
    status,
    createdAt,
    updatedAt,
    loaCreationDate,
    loaSignedDate,
    platformApCode, platformName, platformEmail,platformBpCode,
  } = getEnrichmentIdData;
  const [formData, setFormData] = useState({userId:"1001",loaScope:{value:""}})
  const prevScope = loaScopeOptionList.find((id)=>id.label===loaScope)
  console.log("tense scope",prevScope)

const fields = [
  { id: "customerName", name: "customerName", label: "Customer Name", editable: false,value: customerName },
  { id: "bpcode", name: "partnersbpcode", label: "Customer BP Code", editable: false, value: customerBpCode },
  { id: "representativeName", name: "representativeName", label: "Representative Name", editable: true, placeHolder: "string",defaultValue: representativeName},
  { id: "representativeEmail", name: "representativeEmail", label: "Representative Email", editable: true, placeHolder: "string",defaultValue: representativeEmail},
//   { id: "loaScope", name: "loaScope", label: "Loa Scope",editable: true,placeHolder: "option",options: loaScopeOptionList,value:prevScope},
  { id: "loaScope", name: "loaScope", label: "Loa Scope",editable: true,placeHolder: "option",options: loaScopeOptionList,defaultValue: prevScope},
  { id: "loaCreationDate", name: "loaCreationDate", label: "Loa Creation Date", editable: false,value: loaCreationDate },
  { id: "loaSignedDate", name: "loaSignedDate", label: "Loa Signed Date", editable: true,placeHolder: "date",value: loaSignedDate},
  { id: "platformName", name: "platformName", label: "Platform Name", editable: false,value: platformName },
  { id: "platformEmail", name: "platformEmail", label: "Platform Email", editable: true,placeHolder: "string",value: platformEmail},
  { id: "platformAPCode", name: "platformAPCode", label: "Platform AP Code", editable: false,value: platformApCode },
  { id: "platformBPCode", name: "platformBPCode", label: "Platform BP Code", editable: false,value: platformBpCode },
//   { id: "platformProducts", name: "platformProducts", label: "Platform Products", editable: false },
]
const handleObjChange = (field, value)=>{
    if (value !== null && typeof value !== "undefined") {
        setFormData({ ...formData, [field]: value});
        fields.map((field)=>{
            if(field.name === field){
                field.value = value
            }
        })
    }else{
       setFormData({ ...formData, [field]: ""}); 
    }
    console.log(" handleObjChange",formData,"field",field,"value",value)
}

const handleSubmit = ()=>{
    updateEnrichmentRequest(id,formData)
}
useEffect(()=>{
    enrichmentFilterListOption()
},[])

useEffect(()=>{
    console.log("tense onClose", onClose,setColor)
    if(!isLoading && setColor === "green"){   
        onClose()
    }
},[isLoading])
  return (
    <>
    <Modal show onHide={onClose} centered backdrop="static" size='lg'>
        <ModalHeader title={"Edit Form"} onClose={onClose}/>
        <Modal.Body>
            {loaScopeOptionList && (
                <DynamicEditForm fields={fields} formData={formData} handleObjChange={handleObjChange} handleSubmit={handleSubmit}/>
            )}
        </Modal.Body>
    </Modal>
    </>
  )
}



export default EditForm