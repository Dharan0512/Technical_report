import React, {useState, useEffect} from 'react'
import Gantt from './Gannt/Gantt'
import { Card, Container } from 'react-bootstrap'
import ProjectFilters from './ProjectList/ProjectFilters'
import RoadmapFilters from './RoadmapFilters'
import { useRoadmapContext } from '../../context/roadmapContext/roadmapContext'
import SkeletonLoading from "../Common/SkeletonLoading";
import CascadeSelect from './CascadeSelect'
import IntractiveCascade from '../Common/IntractiveCascade'
// import InfiniteScroller from './Gannt/GanttPagination'
import data from "./Gannt/data1.json"
import EnrichmentFilter from '../Enrichment/EnrichmentFilter'
// const GanttChartUI = () => {
//   const [state, setState] = useState("")
//   const [selectedFilter, setSelectedFilter] = useState("*");
//    const [isLoading, setIsLoading] = useState(true);
//   const {isRoadmapListLoading, roadmapDataList,roadmapListDataApi,projectListQuery} = useRoadmapContext()

//   const handleSelect = (e)=>{
//     setSelectedFilter(()=>(e))
//     setState(e)
//   }



//   const ganttChartdata = [data.map((id)=>{
//     return{
//       id: id.id,
//       team: id.team,
//       text: id.partnerName.length > 12 ? id.partnerName.slice(0,20)+"...":id.partnerName,
//       fullPartnerName: id.partnerName,
//       product: id.product,
//       productShortName: id.productShortName,
//       color: id.color,
//       start_date: id.start_date,
//       projectCount: id.projectCount,
//       type: id.projectType,
//       country: id.region,
//       duration: 80, 
//       key: id.id,
//       carrier: id.carrier,
//       // color: "#00c2e0",
//       end_date: id.end,
//       status: id.status,
//       delayed: id.delayed,
//     }
//   })]
  
//   useEffect(() => {
//     setTimeout(() => {
//       setIsLoading(false); 
//     }, 3000);  
//   }, []);
  

//   return (
//     <>


//       {/* <EnrichmentFilter/> */}
//       <div className="page-body">
//         <div className='px-4'>
//           {/* <Container fluid className="custom-container project-list"> */}
//               {/* <h1>Gantt Chart</h1> */}
//               <RoadmapFilters/>
//               {/* <ProjectFilters projectChannel={false}/> */}
//             {
//               isLoading?  
//               <SkeletonLoading count={1} height={1000} style={{marginTop: '0.6rem'}} baseColor={"#f0f0f0"} highlightColor={"#e0e0e0"}/> 
//               : 
//               <Gantt  data={null}/> 
//             }  
//             {/* <GanttTest/> */}
//             {/* <Pagination/> */}
//             {/* <GanttPagination/> */}
//             {/* <Gantt/> */}
//             {/* <Pagination/> */}
//             {/* </Container> */}
//         </div>
//       </div>
//     </>
//   ); 
// }
const GanttChartUI = ()=>{}
export default GanttChartUI