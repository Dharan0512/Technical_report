import { useEffect } from "react";
import { useProjectContext } from "../../context/projectContext/projectContext";
const useProjectFilter = ()=>{
  const {projectChannelFilterList,projectFilterTypeList,
    channelTypeOptionList,
projectProductsFilterList,partnerTypeListOption,integrationTypeListOptions,carrierListOptions,projectRegionFilterList,messageListOptions,projectFilterPrioritesList,leadListOption,workloadsListOptions,TrackListOption,projectListSearchFilterOption,
getPlatfromAndPartnerBPCode,
isPartnerLoading,
PartnerOptionList,
isPlatformLoading,
PlatformOptionList,
partnerIdListOption,
platformIdListOption,
projectProductsNestedFilterList,
projectAPIProductsNestedFilterList,
projectEDIProductsNestedFilterList,
teamListOptions,
// get all projects list api
projectListFilterOption,
segmentListOptions,
geoScopeListOptions,
isProjectFilterLoading,

} = useProjectContext()
 const channelOptions = projectChannelFilterList?.map(p => ({
  label: p.name,
  value: p.id
}));
const typeFilterOptions = projectFilterTypeList?.map((type)=>{return{label:type.name,value:type.id}});
const partnerOptions = partnerIdListOption;
const platformOptions = platformIdListOption;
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
const projectTeamOptions = teamListOptions?.map(t => ({label: t.name,value:t.id}))

const partnerBpCodeList = PartnerOptionList?.map((type)=>({label:type.name,value:type.id}));
const platformBpCodeList = PlatformOptionList?.map((type)=>({label:type.name,value:type.id}));

  return{
    projectChannelFilterOption:channelOptions,
    projectTypeFilterOption:typeFilterOptions,
    channelTypeOptions:channelTypeOptions,
    partnerTypeListOption:partnerTypeListOption,

    partnerListOption:partnerOptions,
    platformListOption:platformOptions,

    projectProductsFilterList:productOptions,
    integrationTypeOptions:integrationTypeOptions,
    carrierTypeOptions:carrierTypeOptions,
    projectsRegionOptions:regionOptions,
    projectsMessageTypeOptions:messageTypeOptions,
    projectFilterPrioritesList:priorityOptions,
    leadFilterOptions:leadFilterOptions,
    workloadsListOptions:workloadsListOption,
    projectProductsNestedFilterList:projectProductsNestedFilterList || [],
    projectAPIProductsNestedFilterList:projectAPIProductsNestedFilterList || [],
    projectEDIProductsNestedFilterList:projectEDIProductsNestedFilterList || [],
    projectTeamOptions,
    geoScopeListOptions,
    segmentListOptions,
    // without filtered
    teamListOptions,
    handlers:{
      getPlatfromAndPartnerBPCode,
      projectListSearchFilterOption,
    },
    loaders:{
      isProjectFilterLoading,
    }
  }
}

export default useProjectFilter