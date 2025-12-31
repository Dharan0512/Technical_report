import React, { useEffect } from 'react'
import { useProjectContext } from '../../context/projectContext/projectContext'
import ViewProjectTagsSetupListPage from '../../components/Projects/ViewProjectTags/ViewProjectTagsSetupListPage';

const ProjectTagsPage = () => {
  const {projectListFilterOption,handleDynamicProjectsListQueryChange} = useProjectContext();
  useEffect(()=>{
    document.title = "Manage Tags Setup - Niya | CMA CGM Group"
    projectListFilterOption();
          //  handleDynamicProjectsListQueryChange("projectsTagsSetupListQuery",{name:"",action:"all-clear"},"")
  },[])
  return (
    <>
        <ViewProjectTagsSetupListPage/>
    </>
  )
}

export default ProjectTagsPage