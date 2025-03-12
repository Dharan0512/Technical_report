import { useCallback, useEffect, useState } from "react";
import { useApiDashboardContext } from "../../context/apiDashboardContext/apiDashboardContext";
import { useDashboardContext } from "../../context/dashboardContext/dashboardContext";

// with help of this hook we can get the filter data from local storage and avoid unnecessary api call
const useApiDashboardFilter = (type) => {
  const { getProductsFilter, productsFilter } = useApiDashboardContext();
  const {
    getTeamsFilter,
    getTypeFilter,
    getChannelFilter,
    getSegmentFilter,
    getCategoryFilter,
    teamsFilter,
    typeFilter,
    channelFilter,
    categoryFilter,
    segmentFilter,
    getProductsFilterEDI,
    productsFilterEDI
  } = useDashboardContext();

  const [localStorageTeamFilter, setLocalStorageTeamFilter] = useState(JSON.parse(localStorage.getItem("dashboardTeamFilter")));
  const [localStorageProductFilter, setLocalStorageProductFilter] = useState(JSON.parse(localStorage.getItem("dashboardProductFilter")));
  const [localStorageCategoryFilter, setLocalStorageCategoryFilter] = useState(JSON.parse(localStorage.getItem("dashboardCategoryFilter")));
  const [localStorageSegmentFilter, setLocalStorageSegmentFilter] = useState(JSON.parse(localStorage.getItem("dashboardSegmentFilter")));
  const [localStorageTypeFilter, setLocalStorageTypeFilter] = useState(JSON.parse(localStorage.getItem("dashboardTypeFilter")));
  const [localStorageChannelFilter, setLocalStorageChannelFilter] = useState(JSON.parse(localStorage.getItem("dashboardChannelFilter")));
  const [localStoageEDIProductFilter, setLocalStoageEDIProductFilter] = useState(JSON.parse(localStorage.getItem("dashboardEDIProductFilter")));
  const globalFilterOptions = [{label:"YES",value:"Y"},{label:"NO",value:"N"}]
  const strategicAccountFilterOptions = [{label:"YES",value:"Y"},{label:"NO",value:"N"}]
  const moduleFilterOptions = [{label:"Enrichment",value:"Enrichment"},{label:"Onboarding",value:"Onboarding"}];
    // useEffect(() => {
    //     const storedTeamFilter = localStorage.getItem("DashboardTeamFilter");
    //     if (storedTeamFilter) {
    //         setLocalStorageTeamFilter(JSON.parse(storedTeamFilter));
    //     }
    // }, []);

  useEffect(() => {
    const fetchData = async () => {
      if(type==="API"){
      if (!localStorageTeamFilter) {
        // Only call the API if the data is not in localStorage
        await getTeamsFilter();
      }
      if(!localStorageProductFilter){
        await getProductsFilter();
      }
      if(!localStorageCategoryFilter){
        await getCategoryFilter();
      }
      if(!localStorageSegmentFilter){
        await getSegmentFilter();
      }
      }
      if(type==="EDI"){
       if (!localStorageTeamFilter) {
        // Only call the API if the data is not in localStorage
        await getTeamsFilter();
      }
      if(!localStorageTypeFilter){
        await getTypeFilter();
      }
      if(!localStorageChannelFilter){
        await getChannelFilter();
      }
      // edi product filter;
      if(!localStoageEDIProductFilter){
        await getProductsFilterEDI();
      }
      if(!localStorageSegmentFilter){
        await getSegmentFilter();
      }
      if(!localStorageCategoryFilter){
        await getCategoryFilter();
      }
      }

    
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (teamsFilter?.length > 0 && !localStorageTeamFilter) {
      localStorage.setItem("dashboardTeamFilter", JSON.stringify(teamsFilter));
      setLocalStorageTeamFilter(teamsFilter);
    }
    if(typeFilter?.length > 0 && !localStorageTypeFilter){
      localStorage.setItem("dashboardTypeFilter", JSON.stringify(typeFilter));
      setLocalStorageTypeFilter(typeFilter);
    }
    if(productsFilter?.length > 0 && !localStorageProductFilter){
      localStorage.setItem("dashboardProductFilter", JSON.stringify(productsFilter));
      setLocalStorageProductFilter(productsFilter);
    }
    if(categoryFilter?.length > 0 && !localStorageCategoryFilter){
      localStorage.setItem("dashboardCategoryFilter", JSON.stringify(categoryFilter));
      setLocalStorageCategoryFilter(categoryFilter);
    }
    if(channelFilter?.length > 0 && !localStorageChannelFilter){
      localStorage.setItem("dashboardChannelFilter", JSON.stringify(channelFilter));
      setLocalStorageChannelFilter(channelFilter);
    }
    if(segmentFilter?.length > 0 && !localStorageSegmentFilter){
      localStorage.setItem("dashboardSegmentFilter", JSON.stringify(segmentFilter));
      setLocalStorageSegmentFilter(segmentFilter);
    }
    if(productsFilterEDI.length>0 && !localStoageEDIProductFilter){
      localStorage.setItem("dashboardEDIProductFilter", JSON.stringify(productsFilterEDI));
      setLocalStoageEDIProductFilter(productsFilterEDI);
    }
  }, [teamsFilter,localStorageTeamFilter,productsFilter,localStorageProductFilter,categoryFilter,localStorageCategoryFilter,segmentFilter,localStorageSegmentFilter,typeFilter,localStorageTypeFilter,channelFilter,localStorageChannelFilter,productsFilterEDI,localStoageEDIProductFilter]);

    return{
        teamsFilter: localStorageTeamFilter || JSON.parse(localStorage.getItem("dashboardTeamFilter")),
        typeFilter: localStorageTypeFilter || JSON.parse(localStorage.getItem("dashboardTypeFilter")),
        productsFilter: localStorageProductFilter || JSON.parse(localStorage.getItem("dashboardProductFilter")),
        categoryFilter: localStorageCategoryFilter || JSON.parse(localStorage.getItem("dashboardCategoryFilter")),
        channelFilter: localStorageChannelFilter || JSON.parse(localStorage.getItem("dashboardChannelFilter")),
        segmentFilter: localStorageSegmentFilter || JSON.parse(localStorage.getItem("dashboardSegmentFilter")),
        productsFilterEDI: localStoageEDIProductFilter || JSON.parse(localStorage.getItem("dashboardEDIProductFilter")),
        globalFilterOptionsList: globalFilterOptions,
        strategicAccountFilterOptionsList: strategicAccountFilterOptions,
        moduleFilterOptionsList: moduleFilterOptions
    }
};

export default useApiDashboardFilter;
