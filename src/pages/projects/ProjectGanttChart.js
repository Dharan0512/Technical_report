import React, { useEffect } from 'react'
import { Card, Container } from 'react-bootstrap'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlusSquare,
  faEdit,
} from "@fortawesome/free-solid-svg-icons";
import GanttChartUI from '../../components/Roadmaps/GanttChart';
import EnrichmentFilter from '../../components/Enrichment/EnrichmentFilter';
import ProjectGanttChartUI from '../../components/Projects/ProjectGanttChartUI';
import ProjectsFilter from '../../components/Projects/ProjectsFilter';
import RoadmapFilters from '../../components/Roadmaps/RoadmapFilters';
import { useDashboardContext } from '../../context/dashboardContext/dashboardContext';
const ProjectGanttChart = () => {
  const {handleDashboardQueryClear} = useDashboardContext()
    const createIcon= (
      <FontAwesomeIcon icon={faPlusSquare} style={{ color: "#ef343d" }} />
    );
    const editIcon = (
      <FontAwesomeIcon icon={faEdit} style={{color: '#ef343d'}}/>
    )
    const headData = [
        {title: "Gantt Chart"}
    ]
   useEffect(() => {
     handleDashboardQueryClear()
   },[]) 
  return (
    <>
    <div>
      <h1>EDI Gantt Chart</h1>
        <Card className='mb-5 mt-3'>
            <Container>
                {/* <EnrichmentFilter/> */}
                    <ProjectsFilter/>
                    {/* <RoadmapFilters/> */}
                {/* <ProjectFilters/> */}
            </Container>
        </Card>
        <Card>
            <Container>
                <ProjectGanttChartUI/>
            </Container>
        </Card>
    </div>
    </>
  )
}

export default ProjectGanttChart