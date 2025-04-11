import { useEffect } from "react";
import { useProjectContext } from "../../context/projectContext/projectContext";
const useProjectFilter = ()=>{
  const {projectChannelFilterList,projectFilterTypeList,
    channelTypeOptionList,
partnerListOption,platformListOption,projectProductsFilterList,partnerTypeListOption,integrationTypeListOptions,carrierListOptions,projectRegionFilterList,messageListOptions,projectFilterPrioritesList,leadListOption,workloadsListOptions,TrackListOption,projectListSearchFilterOption} = useProjectContext()
 const channelOptions = projectChannelFilterList?.map(p => ({
  label: p.name,
  value: p.id
}));
const typeFilterOptions = projectFilterTypeList?.map((type)=>{return{label:type.name,value:type.id}});
const partnerOptions = partnerListOption;
const channelTypeOptions = channelTypeOptionList?.map(p=>({
  value: p.id,
  label: p.name
}))

const productOptions = projectProductsFilterList?.map(p => ({
  label: p.name,
  value: p.id,
  isEdi: p.edi.ediFlag,
  isApi: p.api.apiFlag,
}));
const integrationTypeOptions = integrationTypeListOptions?.map(p => ({
    label: p.name,
    value: p.id
}));
const carrierTypeOptions = carrierListOptions?.map(p => ({
    label: p.name,
    value: p.id
}));
const regionOptions = projectRegionFilterList?.map(r => ({
  label: r.name,
  value: r.id
}));
const messageTypeOptions = messageListOptions?.map(e =>({
  value: e.id,
  label: e.name
}))
const priorityOptions = projectFilterPrioritesList?.map(p =>({
    label: p.name,
    value: p.id
}))
const leadFilterOptions = leadListOption?.map((type)=>({label:type.label,value:type.value}));

const workloadsListOption = workloadsListOptions?.map((type)=>({label:type.name,value:type.id}));


  return{
    projectChannelFilterOption:channelOptions,
    projectTypeFilterOption:typeFilterOptions,
    channelTypeOptions:channelTypeOptions,
    partnerListOption:partnerOptions,
    partnerTypeListOption:partnerTypeListOption,
    platformListOption:platformListOption,
    projectProductsFilterList:productOptions,
    integrationTypeOptions:integrationTypeOptions,
    carrierTypeOptions:carrierTypeOptions,
    projectsRegionOptions:regionOptions,
    projectsMessageTypeOptions:messageTypeOptions,
    projectFilterPrioritesList:priorityOptions,
    leadFilterOptions:leadFilterOptions,
    workloadsListOptions:workloadsListOption,
  }
}

export default useProjectFilter