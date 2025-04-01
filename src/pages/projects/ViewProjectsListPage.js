import React, { useEffect } from 'react'
import {CustomCard} from '../../components/Common/BootStrap/Card'
import CustomContainer from '../../components/Common/BootStrap/Container'
import TotalKpiBox from '../../components/Common/KPIBox/TotalKpiBox'
import ProgressKpiBox from '../../components/Common/KPIBox/ProgressKpiBox'
import CustomRow from '../../components/Common/BootStrap/Row'
import ProjectsKPIBox from '../../components/Projects/ViewProjectsListPage/ProjectsKPIBox'
import { useProjectContext } from '../../context/projectContext/projectContext'
import ProjectsFilters from '../../components/Projects/ViewProjectsListPage/ProjectsFilters'
import ProjectsListTable from '../../components/Projects/ViewProjectsListPage/ProjectsListTable'
import { getTeamId } from '../../components/Common/utils/localStorage'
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
    console.log("projectListColumnQuery 1",projectListColumnQuery);
  },[])
  return (
    <>
    <ProjectsKPIBox/>
    <ProjectsListTable/>
    </>
  )
}

export default ViewProjectsListPage