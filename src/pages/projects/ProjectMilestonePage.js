import React,{useEffect} from 'react'
import { useProjectContext } from '../../context/projectContext/projectContext';
import ViewProjectMilestoneSetupListPage from '../../components/Projects/ViewProjectSetupPages/ViewProjectMilestoneSetupListPage';
import { projectSetupAPI } from '../../api/project/projects';

const ProjectMilestonePage = () => {
    const {projectListFilterOption,handleDynamicProjectsListQueryChange,displayDynamicProjectSetupsFiltersListRequest} = useProjectContext();
  useEffect(()=>{
    document.title = "Manage Milestone Setup - Niya | CMA CGM Group"
    projectListFilterOption();
    displayDynamicProjectSetupsFiltersListRequest({query:{filterName:"PRODUCTTYPE"},apiFn:projectSetupAPI.projectMilestoneFilters()})
    displayDynamicProjectSetupsFiltersListRequest({query:{filterName:"HOSTATUS"},apiFn:projectSetupAPI.projectMilestoneFilters()})
    displayDynamicProjectSetupsFiltersListRequest({query:{filterName:"CHANNELID"},apiFn:projectSetupAPI.projectMilestoneFilters()})
    displayDynamicProjectSetupsFiltersListRequest({query:{filterName:"NAME"},apiFn:projectSetupAPI.projectMilestoneFilters()})
    displayDynamicProjectSetupsFiltersListRequest({query:{filterName:"SHORTNAME"},apiFn:projectSetupAPI.projectMilestoneFilters()})
  },[])
  return (
    <>
        {/* <ViewProjectTagsSetupListPage/> */}
        <ViewProjectMilestoneSetupListPage/>
    </>
  )
}

export default ProjectMilestonePage