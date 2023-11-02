import React from 'react'
import { Card, Container } from 'react-bootstrap'
import Title from '../../components/Roadmaps/Title'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlusSquare,
  faEdit,
} from "@fortawesome/free-solid-svg-icons";
import GanttChartUI from '../../components/Roadmaps/GanttChart';

const RoadmapGanttChart = () => {
    const createIcon= (
      <FontAwesomeIcon icon={faPlusSquare} style={{ color: "#ef343d" }} />
    );
    const editIcon = (
      <FontAwesomeIcon icon={faEdit} style={{color: '#ef343d'}}/>
    )
    const headData = [
        {title: "Gantt Chart"}
    ]
    
  return (
    <Card>
        <GanttChartUI/>
    </Card>
  )
}

export default RoadmapGanttChart