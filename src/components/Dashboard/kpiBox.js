import React, { useState, useEffect } from "react";
import SkeletonLoading from "../Common/SkeletonLoading";
import { Card } from "react-bootstrap";

const KpiBox = ({ apiUrl, heading, icon, data, loader = false }) => {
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
        <SkeletonLoading count={1} height={135} width={128} baseColor={"white"} />
      ) : (
        <Card>
          <div style={{ textAlign: "center" }}>
            <div style={{ padding: "10px" }}>
              <div style={{ alignContent: "middle", fontSize: "13px" }}>
                <h6>
                  {icon}
                  {heading}
                </h6>
              </div>
              <div>
                <h1 style={{ fontSize: "36px" }}>{data.currentTotal}</h1>
              </div>
              <p style={{ fontSize: "10px"  }}>
                < span style={{ fontWeight: "bold", fontSize:"12px"}} className={colorClass}>{signSymbol} {data.totalDifference } </span> vs. the last period
              </p>
            </div>
          </div>
        </Card>
      )}
    </>
  );
};

export default KpiBox;
