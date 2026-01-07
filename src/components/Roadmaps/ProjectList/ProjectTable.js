import React, { useEffect, useState } from "react";
import { Card, Table } from "react-bootstrap";
import { useRoadmapContext } from "../../../context/roadmapContext/roadmapContext";
import ReactPaginate from "react-paginate";
import TableHead from "../../Common/Tables/TableHead";
import { useSearchParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHandshake,faLightbulb, faBug, faComment, faCodeBranch, faChevronCircleUp, faChevronCircleDown, faChevronCircleRight, faFire, faSquare, faMinusCircle, faTimesCircle, faTrophy, faVial, faFlagCheckered
} from "@fortawesome/free-solid-svg-icons";
import SkeletonLoading from "../../Common/SkeletonLoading";
const headData = [
  "LEAD",
  "TYPE",
  "PRTY",
  "PRODUCT",
  "CHANNEL",
  "PLATFORM",
  "PARTNER",
  "STATUS",
  "MILESTONE",
  "UPDATED",
];

const ProjectTable = ({ itemsPerPage, urlId }) => {
  const {
    roadmapProjectList,
    roadmapProjectListCount,
    projectListDataApi,
    isRoadmapProjectListLoading,
    projectListSelectedOption,
    projectListQuery,
  } = useRoadmapContext();
  const [currentItems, setCurrentItems] = useState(null);
  const [pageCount, setPageCount] = useState(0);
  // Here we use item offsets; we could also use page offsets
  // following the API or data you're working with.
  const [itemOffset, setItemOffset] = useState(0);


  const handleProjectTypeIcon = (str)=>{
    let icon;
    switch(str){
      case "New Deployment":
        icon = <FontAwesomeIcon icon={faHandshake} color="#5EBA00" size="lg"/>
      break;
      case "Enhancement":
        icon = <FontAwesomeIcon icon={faLightbulb} color="#F1C40F" size="lg"/>
      break;
      case "Bug Fix":
        icon = <FontAwesomeIcon icon={faBug} color="#CD201F" size="lg"/>
      break;
      case "Acknowledgement":
        icon = <FontAwesomeIcon icon={faComment} color="#467FCF" size="lg"/>
      break;
      case "Connection Change":
        // BUG
        icon = <FontAwesomeIcon icon={faCodeBranch} color="#467FCF" size="lg"/>
      break;
      default: 
      return 0;
    }
    return(
      icon
    )
  }

  const handleProductIcon = (str)=>{
    let icon;
    switch(str){
      case "High":
        icon = <FontAwesomeIcon icon={faChevronCircleUp} color="#CD201F" size="lg"/>
      break;
      case "Medium":
        icon = <FontAwesomeIcon icon={faChevronCircleRight} color="#F1C40F" size="lg"/>
      break;
      case "Low":
        icon = <FontAwesomeIcon icon={faChevronCircleDown} color="#467FCF" size="lg"/>
      break;
      case "Critical":
        icon = <FontAwesomeIcon icon={faFire} color="#CD201F" size="lg"/>
      break;
      default: 
      return 0;
    }
    return(
      icon
    )
  }

  const handleColorSquare = (str)=>{
    return(
      <FontAwesomeIcon icon={faSquare} color={str} size="lg"/>
    )
  }

  const handleStatusIcon = (str,returnType)=>{
    let icon
    let color
    switch(str){
      case "Blocked":
        icon = <FontAwesomeIcon icon={faMinusCircle} color="#CD201F" size="lg"/>
        color = "#CD201F"
      break;
      case "Cancelled":
        icon = <FontAwesomeIcon icon={faTimesCircle} color="#CD201F" size="lg"/>
        color = "#CD201F"
      break;
      case "Completed":
        icon = <FontAwesomeIcon icon={faTrophy} color="#467FCF" size="lg"/>
        color = "#467FCF"
      break;
      case "In Progress":
        icon = <FontAwesomeIcon icon={faVial} color="#5EBA00" size="lg"/>
        color = "#5EBA00"
      break;
      case "To Be Started":
        icon = <FontAwesomeIcon icon={faFlagCheckered} color="#8793D1" size="lg"/>
        color = "#8793D1"
      break;
      default: 
      return 0;
    }
    return(
      <>
        {returnType==="icon"?icon:color}
      </>
    )
  }



  // Invoke when user click to request another page.

  useEffect(() => {
    projectListDataApi(projectListQuery, urlId);
  }, [projectListQuery]);

  useEffect(() => {
    // if (!isRoadmapProjectListLoading) {
    // projectListDataApi(projectListQuery, urlId);
    // }
    const endOffset = itemOffset + itemsPerPage;
    setCurrentItems(roadmapProjectList.slice(itemOffset, endOffset));
    setPageCount(Math.ceil(roadmapProjectListCount / itemsPerPage));
  }, [itemOffset, itemsPerPage, roadmapProjectListCount]);

  const handlePageClick = (event) => {
    const newOffset = (event.selected * itemsPerPage) % roadmapProjectListCount;
    setItemOffset(newOffset);
  };
  return (
    <>
      <Card>
        <Card.Body className="border-bottom py-0 px-0">
          {/* <Table className="table_hover table-align border"> */}
          <Table className="table_hover table-align">
            <TableHead props={[headData]} />
            {isRoadmapProjectListLoading ? (
              // <div
              //   style={{
              //     border: "4px solid rgba(255, 255, 255, 0.3)",
              //     // borderTop: '4px solid #3498db',
              //     borderRadius: "50%",
              //     width: "40px",
              //     height: "400px",
              //     // animation: 'spin 1s linear infinite',
              //     position: "fixed",
              //     top: "50%",
              //     left: "50%",
              //     marginTop: "10px",
              //     marginLeft: "-20px",
              //   }}
              // >
              //   <div className="cp-spinner cp-round"></div>
              // </div>
              <>
                <SkeletonLoading count={20} height={100} style={{marginTop: '0.6rem', position: "absolute",
                  width: "98%",
                  display: "flex",
                  borderRaidus: "1rem",
                  marginLeft: "10px",
                  }} baseColor={"#f0f0f0"} highlightColor={"#e0e0e0"}/>
              </>
            ) : (
              <tbody>
                <>
                  {currentItems &&
                    currentItems.map((data, index) => {
                      
                      return (
                        <>
                          <tr key={index}>
                            <td>
                              <span className="avatar avatar-sm round">{`${
                                data.lead.split(" ")[0][0]
                              } ${data.lead.split(" ")[1][0]}`}</span>
                            </td>
                            <td>
                              {handleProjectTypeIcon(data.projectType)}
                              {/* {data.projectType} */}
                            </td>
                            <td>
                              {handleProductIcon(data.priority)}
                              {/* {data.priority} */}
                            </td>
                            <td>
                              {handleColorSquare(data.productColor)}
                              &nbsp;
                              {data.product}
                            </td>
                            <td>{data.channel}</td>
                            <td>{data.platform}</td>
                            <td>{data.partnerName}</td>
                            <td>
                              {handleStatusIcon(data.status, "icon")}
                              &nbsp;
                              <span style={{color: handleStatusIcon(data.status,"color").props.children}}>{data.status}</span>
                            </td>
                            <td>{data.milestone}</td>
                            <td>{data.updatedAt.split("T")[0]}</td>
                          </tr>
                        </>
                      );
                    })}
                </>
              </tbody>
            )}
          </Table>
        </Card.Body>
        <Card.Footer>
          <div className="d-flex justify-content-between">
            <div className="mb-3" style={{ alignSelf: "flex-end" }}>{`Showing ${
              itemOffset <= 0 ? 1 : itemOffset + 1
            } to ${
              itemOffset + 20 >= roadmapProjectListCount
                ? roadmapProjectListCount
                : itemOffset + 20
            } of ${roadmapProjectListCount} Entries`}</div>
            <div className="mt-3" style={{ alignSelf: "flex-end" }}>
              <ReactPaginate
                nextLabel="Next >"
                onPageChange={handlePageClick}
                pageRangeDisplayed={3}
                marginPagesDisplayed={2}
                pageCount={pageCount}
                previousLabel="< Previous"
                pageClassName="page-item"
                pageLinkClassName="page-link"
                previousClassName="page-item"
                previousLinkClassName="page-link"
                nextClassName="page-item"
                nextLinkClassName="page-link"
                breakLabel="..."
                breakClassName="page-item"
                breakLinkClassName="page-link"
                containerClassName="pagination"
                activeClassName="active"
                renderOnZeroPageCount={null}
              />
              {/* <ReactPaginate
        nextLabel="Next >"
        onPageChange={handlePageClick}
        pageRangeDisplayed={4}
        marginPagesDisplayed={2}
        pageCount={pageCount}
        previousLabel="< Previous"
        pageClassName="page-item"
        pageLinkClassName="page-link"
        previousClassName="page-item"
        previousLinkClassName="page-link"
        nextClassName="page-item"
        nextLinkClassName="page-link"
        breakLabel="..."
        breakClassName="page-item"
        breakLinkClassName="page-link"
        containerClassName="pagination"
        activeClassName="active"
        forcePage={0}
      /> */}
            </div>
          </div>
        </Card.Footer>
      </Card>
    </>
  );
};

export default ProjectTable;
