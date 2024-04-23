import React, {useState, useEffect} from 'react'
// import Gantt from '../Roadmaps/Gannt/Gantt'
import Gantt from "../Common/Gannt/Gantt"
import { Card, Container } from 'react-bootstrap'
import { useRoadmapContext } from '../../context/roadmapContext/roadmapContext'
import SkeletonLoading from "../Common/SkeletonLoading";
// import InfiniteScroller from './Gannt/GanttPagination'
import data from "../Roadmaps/Gannt/data1.json"
import { useProjectContext } from '../../context/projectContext/projectContext';

const ProjectGanttChartUI = () => {
  const [state, setState] = useState("")
  const [selectedFilter, setSelectedFilter] = useState("*");
  const [isLoading, setIsLoading] = useState(true);
  const {
    isListLoading,
  } = useProjectContext();
  const handleSelect = (e)=>{
    setSelectedFilter(()=>(e))
    setState(e)
  }

  const ganttChartdata = [data.map((id)=>{
    return{
      id: id.id,
      team: id.team,
      text: id.partnerName.length > 12 ? id.partnerName.slice(0,20)+"...":id.partnerName,
      fullPartnerName: id.partnerName,
      product: id.product,
      productShortName: id.productShortName,
      color: id.color,
      start_date: id.start_date,
      projectCount: id.projectCount,
      type: id.projectType,
      country: id.region,
      duration: 80, 
      key: id.id,
      carrier: id.carrier,
      // color: "#00c2e0",
      end_date: id.end,
      status: id.status,
      delayed: id.delayed,
    }
  })]
  
  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false); 
    }, 3000);  
  }, []);
  

  return (
    <>

      <div className="page-body">
      <Card>
          {/* <Container fluid className="custom-container project-list"> */}
              {/* <h1>Gantt Chart</h1> */}
              {/* <ProjectFilters projectChannel={false}/> */}
            {
              isListLoading && isLoading ?  
              <SkeletonLoading count={1} height={1000} style={{marginTop: '0.6rem'}} baseColor={"#f0f0f0"} highlightColor={"#e0e0e0"}/> 
              : 
              // <GanttChart/>

              <div>
              <Gantt  data={null} context={useProjectContext}/> 
                {/* <TestGanttChartUI/> */}
              </div>
            }  
      </Card>
      </div>
    </>
  ); 
}



export default ProjectGanttChartUI