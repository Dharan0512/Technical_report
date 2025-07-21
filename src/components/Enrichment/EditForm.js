import React, { useEffect, useState } from 'react'
import DynamicEditForm from '../Common/DynamicEditForm';
import { Button, Modal, Spinner } from 'react-bootstrap';
import ModalHeader from '../Common/Modal/ModalHeader';
import { useEnrichmentContext } from '../../context/enrichmentContext/enrichmentContext';
import { formatDate, formatDateForNewEnrichmentLOA, formatISOdate } from '../../utils/formatedDates';
import { getUserId } from '../Common/utils/localStorage';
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
  const prevScope = loaScopeOptionList.find((id)=>id.label===loaScope)
  const [formData, setFormData] = useState(
    {
        userId:getUserId(),thirdPartyEmail:"",
        loa:{...prevScope},
        representative:{name:"",email:""},
        loaCreationDate: formatDate(loaCreationDate),
        loaSignedDate: formatDate(loaSignedDate),
        representativeName:representativeName,
        representativeEmail:representativeEmail
    })

const [fields, setFields] = useState([
  { id: "customerName", name: "customerName", label: "Partner Name", editable: false,defaultValue: customerName },
  { id: "bpcode", name: "partnersbpcode", label: "Partner BP Code", editable: false, defaultValue: customerBpCode },
  { id: "representativeName", name: "representativeName", label: "Representative Name", editable: true, placeHolder: "string",defaultValue: representativeName},
  { id: "representativeEmail", name: "representativeEmail", label: "Representative Email", editable: true, placeHolder: "string",defaultValue: representativeEmail},
//   { id: "loaScope", name: "loaScope", label: "Loa Scope",editable: true,placeHolder: "option",options: loaScopeOptionList,value:prevScope},
  { id: "loaScope", name: "loa", label: "Loa Scope",editable: true,placeHolder: "option",options: loaScopeOptionList,defaultValue: prevScope},
  // { id: "loaCreationDate", name: "loaCreationDate", label: "Loa Creation Date", editable: true,placeHolder: "date",defaultValue:formatDate(loaCreationDate) },
  { id: "loaSignedDate", name: "loaSignedDate", label: "Loa Signed Date", editable: true,placeHolder: "date",defaultValue: formatDate(loaSignedDate)},
  { id: "platformName", name: "platformName", label: "Platform Name", editable: false,defaultValue: platformName },
  { id: "platformEmail", name: "thirdPartyEmail", label: "Platform Email", editable: true,placeHolder: "string",defaultValue: platformEmail},
  { id: "platformAPCode", name: "platformAPCode", label: "Platform AP Code", editable: false,defaultValue: platformApCode },
  { id: "platformBPCode", name: "platformBPCode", label: "Platform BP Code", editable: false,defaultValue: platformBpCode },
//   { id: "platformProducts", name: "platformProducts", label: "Platform Products", editable: false },
]);
const handleObjChangeOld = (field, value)=>{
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
}

const handleObjChangeNew = (field, value) => {
  if (value !== null && typeof value !== "undefined") {
    setFormData({ ...formData, [field]: value });

    // Mutate the matching field directly
    fields.forEach((f) => {
      if (f.name === field) {
        f.value = value;
      }
    });
  } else {
    setFormData({ ...formData, [field]: "" });
  }
};

const handleObjChange = (field, value) => {
  const newFormData = { ...formData, [field]: value ?? "" };
  setFormData(newFormData);

  const updatedFields = fields.map((f) =>
    f.name === field ? { ...f, defaultValue: value } : f
  );
  setFields(updatedFields);
};




const handleSubmit = ()=>{
  if(!formData?.thirdPartyEmail){
    updateEnrichmentRequest(id,{...formData,thirdPartyEmail: platformEmail})
    }else{
    updateEnrichmentRequest(id,formData)
    }
  }
useEffect(()=>{
    enrichmentFilterListOption()
},[])

useEffect(()=>{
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