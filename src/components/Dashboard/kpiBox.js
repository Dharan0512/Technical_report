import React, { useState, useEffect } from "react";
import SkeletonLoading from "../Common/SkeletonLoading";
import { Card } from "react-bootstrap";

const KpiBox = ({ apiUrl, heading, icon, data, loader = false,minHeight,bgColor }) => {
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
    } else {
      signSymbol = "-";
    }

    if (data.sign === "Positive") {
      colorClass = "text-success"; // Green color for positive sign
    } else {
      colorClass = "text-danger"; // Red color for negative sign
    }

    return { colorClass, signSymbol };
  };

  // Get color class and sign symbol based on data
  const { colorClass, signSymbol } = getColorAndSymbol();
  
  return (
    <>
      {loader ? (
        <SkeletonLoading count={1} height={minHeight ? 226 : 134} width={minHeight ? 156 : 186 } baseColor={"white"} />
      ) : (
          <Card style={{minHeight : minHeight ? "229px" : "",background: bgColor ? bgColor : "white"}}>
          <div style={{ textAlign: "center" }} className={minHeight ? "mt-5" : "mt-1"}>
            <div style={{ padding: "10px" }}>
              <div style={{ alignContent: "middle", fontSize: "13px" }}>
                {minHeight ?
                <h5>
                  {icon}
                  {heading}
                </h5>
                :
                <h6>
                  {icon}
                  {heading}
                </h6>
                }
              </div>
              <div>
                <h1 style={{ fontSize: "36px" }}>{data.currentTotal}</h1>
              </div>
              <p style={{ fontSize: "10px"  }}>
                < span style={{ fontWeight: "bold", fontSize: minHeight? "20px":"10px"}} className={colorClass}>{signSymbol} {data.totalDifference } </span> vs. the last period
              </p>
            </div>
          </div>
        </Card>
      )}
    </>
  );
};

export default KpiBox;
