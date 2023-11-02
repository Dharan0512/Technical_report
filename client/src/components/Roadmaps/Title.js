import React from "react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faRoad,
  faGlobe,
  faHandshake,
  faPlusCircle,
} from "@fortawesome/free-solid-svg-icons";
import { useRoadmapContext } from "../../context/roadmapContext/roadmapContext";

const roadwayIcon = (
  <FontAwesomeIcon icon={faRoad} size="sm" style={{ color: "#ef343d" }} />
);

const Title = ({ dataProps, icon , arrows = false, muted = false, flag, visibleOption=true }) => {
const {roadmapInformation} = useRoadmapContext()
  return (
    <div style={{ textAlign: "left" }}>
      <ol style={{ display: "inline-block", marginLeft: 0, marginTop: "30px" }}>
        {dataProps.map((data, index) => {
          // const flag = roadmapInformation.region;
          const flagIcon = Array(flag);
          const flagLength = data.region?.split(",").length
          // console.log("flags",flag,flagIcon,flagLength)
          return (
            <h1
              className={`breadcrumb-item ${data.isActive ? "active" : ""} ${
                data.isDisabled ? "disabled" : ""
              }`}
              key={index}
            >
              <a href={data.url}>
                {index === 0 ? icon : ""} &nbsp;
                {data.title ? data.title : ""} {flag?"-":""}{" "}
                {data.region === "GLOBAL" ? (
                  <FontAwesomeIcon icon={faGlobe} size="sm" />
                ) : //flag icon

                !data.title ? (
                  "loading..."
                ) : (
                  flag?(
                    flag === "WWW"?
                    <FontAwesomeIcon icon={faGlobe} size="sm" />
                    :
                    (
                      flagLength > 1 ? 
                      flagIcon.map((index)=>{
                        return(
                          <span key={index} className={`flag flag-sm flag-country-${index.toLowerCase()}`}></span>
                          )                      
                        })
                        : 
                        <span className={`flag flag-sm flag-country-${roadmapInformation.region?.toLowerCase()}`}></span>
                        )
                        ):(<span></span>)
                        )}
                        </a>
                        </h1>
                        );
                      })}
                      </ol>

      {/* Buttons container with margin */}
      {
        visibleOption && (

        <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          marginRight: "20px",
          marginTop: "-60px",
          marginBottom: "10px",
        }}
      >
        <a href="https://google.com">
          <button className="btn btn-outline-info">
            <FontAwesomeIcon icon={faHandshake} />
            &nbsp; Manage Roadmaps
          </button>
        </a>
        &nbsp; &nbsp;
        {dataProps[0].title==="New Roadmap"?null:
        <a href="/projects/roadmaps/create">
          <button className="btn btn-outline-success">
            <FontAwesomeIcon icon={faPlusCircle} />
            &nbsp; New Roadmaps
          </button>
        </a>
        }
      </div>
        )
        }
    </div>
  );
};

export default Title;
