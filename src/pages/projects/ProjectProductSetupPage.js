import React,{useEffect} from 'react'
import { useProjectContext } from '../../context/projectContext/projectContext';
import ViewProjectProductSetupListPage from '../../components/Projects/ViewProjectSetupPages/ViewProjectProductSetupListPage';
import { projectSetupAPI } from '../../api/project/projects';

const ProjectProductSetupPage = () => {
    const {projectListFilterOption,displayDynamicProjectSetupsFiltersListRequest,handleDynamicProjectsListQueryChange} = useProjectContext();
  useEffect(()=>{
    document.title = "Manage Product Setup - Niya | CMA CGM Group"
    // projectListFilterOption();
    displayDynamicProjectSetupsFiltersListRequest({query:{filter:"",filterName:"ID"},apiFn:projectSetupAPI.projectProductFilters()})
    displayDynamicProjectSetupsFiltersListRequest({query:{filter:"",filterName:"PARENTID"},apiFn:projectSetupAPI.projectProductFilters()})
    displayDynamicProjectSetupsFiltersListRequest({query:{filter:"",filterName:"NAME"},apiFn:projectSetupAPI.projectProductFilters()})
    displayDynamicProjectSetupsFiltersListRequest({query:{filter:"",filterName:"HONAME"},apiFn:projectSetupAPI.projectProductFilters()})
    displayDynamicProjectSetupsFiltersListRequest({query:{filter:"",filterName:"SHORTNAME"},apiFn:projectSetupAPI.projectProductFilters()})
    displayDynamicProjectSetupsFiltersListRequest({query:{filter:"",filterName:"APIMESSAGE"},apiFn:projectSetupAPI.projectProductFilters()})
    displayDynamicProjectSetupsFiltersListRequest({query:{filter:"",filterName:"LEAD"},apiFn:projectSetupAPI.projectProductFilters()})
    displayDynamicProjectSetupsFiltersListRequest({query:{filter:"",filterName:"ORDER"},apiFn:projectSetupAPI.projectProductFilters()})
    //  handleDynamicProjectsListQueryChange("projectsSetupListQuery",{name:"",action:"all-clear"},"")
  },[])
  return (
    <>
        <ViewProjectProductSetupListPage/>
    </>
  )
}

export default ProjectProductSetupPage