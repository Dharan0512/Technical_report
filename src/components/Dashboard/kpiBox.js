import React, { useState, useEffect } from "react";
import SkeletonLoading from "../Common/SkeletonLoading";
import { Card } from "react-bootstrap";
import NumberTransition from "../Common/Animations/NumberTransition";
import CustomCard from "../Common/BootStrap/Card";
//min height - used for skeleton loading and for card height in kpi boxes,
const KpiBox = ({ apiUrl, heading, icon, data, loader = false, minHeight,bgColor,className,isToolTip=false}) => {
  const [currentTotal, setCurrentTotal] = useState(null);
  const [totalDifference, setTotalDifference] = useState(null);
  const [color, setColor] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch data from apiUrl and set state variables
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    // Call the fetchData function
    fetchData();
  }, []);

  // Define function to determine color and symbol
  const getColorAndSymbol = () => {
    let colorClass = "";
    let signSymbol = "";

    if (data.signValue === "Increased") {
      signSymbol = "+";
    }else if(data.signValue === "Decreased") {
      signSymbol = "-";
    } else {
      signSymbol = "";
    }

    if (data.signValue === "Increased") {
      colorClass = "text-success"; // Green color for positive sign
    }else if( data.signValue === "Decreased" ){
      colorClass = "text-danger"; // Red color for negative sign
    } else {
      colorClass = "font-weight-bold"; // Red color for negative sign
    }

    return { colorClass, signSymbol };
  };

  // Get color class and sign symbol based on data
  const { colorClass, signSymbol } = getColorAndSymbol();
  
  return (
    <>
      {loader ? (
        <div>
        <SkeletonLoading count={1} height={minHeight ? 202 : 130} width={minHeight ? "100%" : "100%" } baseColor={"white"} />
        </div>
      ) : (
          <CustomCard style={{minHeight : minHeight ? "200px" : "",background: bgColor ? bgColor : "white"}} className={className}>
          <div style={{ textAlign: "center" }} className={minHeight ? "mt-5" : "mt-1"}>
            <div style={{ padding: "10px" }}>
              <div style={{ alignContent: "middle", fontSize: "13px" }}>
                {minHeight ?
                <h5 style={{fontSize: "13px"}}>{icon}{heading}</h5>
                :
                <h6 style={{fontSize: "13px"}}>{icon}{heading}</h6>
                }
              </div>
              <div className="d-flex justify-content-center mt-3">
                {/* <h1 style={{ fontSize: "36px" }}>{data.currentTotal}</h1> */}
                <h1 style={{ fontSize: "36px" }}>
                  {
                   heading === "Turn Around Time" ? 
                    data?.currentTotal > 0 ?
                      <NumberTransition isVisible={true}>{data?.currentTotal}</NumberTransition>
                    : "NA" 
                    :""
                  }
                  {
                    heading !== "Turn Around Time" && (
                      <NumberTransition isVisible={true}>{data?.currentTotal}</NumberTransition>
                    )
                  }
                </h1>
                <h4 className="pt-2 mt-1">{isToolTip && `${data?.currentTotal == 1 ? 'Day' : data?.currentTotal > 1 ? 'Days' : ""}`}</h4>
              </div>
              {heading !== "Turn Around Time" && (
              <p style={{ fontSize: "11px" }} className="mt-3">
                < span style={{ fontWeight: "bold", fontSize: minHeight? "20px":"13px"}} className={colorClass}>{signSymbol} {data.totalDifference } </span> vs. the last period
              </p>
              )}
            </div>
          </div>
        </CustomCard>
      )}
    </>
  );
};

export default KpiBox;
