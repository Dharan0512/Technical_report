import React, { useEffect } from 'react'
import ProjectsKPIBox from '../../components/Projects/ViewProjectsListPage/ProjectsKPIBox'
import { useProjectContext } from '../../context/projectContext/projectContext'
import ProjectsListTable from '../../components/Projects/ViewProjectsListPage/ProjectsListTable'
import useApiDashboardFilter from '../../CustomHooks/FilterHooks/useAPIDashboardFilter'
const ViewProjectsListPage = () => {
  const {
    getProjectListStatus,displayAllProjectListDetails
  ,projectListFilterOption,projectListColumnQuery} = useProjectContext();
  const {teamsFilter} = useApiDashboardFilter("EDI");

  useEffect(()=>{
    // list kpi box
    // getProjectListStatus({...projectListColumnQuery});
    // list details
    // displayAllProjectListDetails({...projectListColumnQuery});
    // filter options
    projectListFilterOption();
    document.title = "Manage Projects - Niya | CMA CGM Group"
  },[])
  return (
    <>
    <ProjectsKPIBox teamsFilter={teamsFilter||[]}/>
    <ProjectsListTable teamsFilter={teamsFilter||[]}/>
    </>
  )
}

export default ViewProjectsListPage