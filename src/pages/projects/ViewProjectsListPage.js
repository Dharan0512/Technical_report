import React, { useEffect } from 'react'
import ProjectsKPIBox from '../../components/Projects/ViewProjectsListPage/ProjectsKPIBox'
import { useProjectContext } from '../../context/projectContext/projectContext'
import ProjectsListTable from '../../components/Projects/ViewProjectsListPage/ProjectsListTable'
const ViewProjectsListPage = () => {
  const {
    getProjectListStatus,displayAllProjectListDetails
  ,projectListFilterOption,projectListColumnQuery} = useProjectContext();

  useEffect(()=>{
    // list kpi box
    getProjectListStatus({...projectListColumnQuery});
    // list details
    displayAllProjectListDetails({...projectListColumnQuery});
    // filter options
    projectListFilterOption();
  },[])
  return (
    <>
    <ProjectsKPIBox/>
    <ProjectsListTable/>
    </>
  )
}

export default ViewProjectsListPage