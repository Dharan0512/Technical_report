import React, { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts'

const LoadingSpinner = ()=>{
  <div id='pie-chart' style={{width:"100px",height:"100px"}}>
    <div className="spinner"></div>
    <p>Loading...</p>
  </div>

}

const PieChart = ({apiUrl,Xaxis,Yaxis,icon,heading,bgColor,loader=false}) => {
  if (loader || !Xaxis || !Yaxis || Xaxis.length === 0 || Yaxis.length === 0) {
    return <ReactApexChart type='pie' options={{}} series={[]} width={"380"} height={"350"}/>;
  }
    const chartDataOld = {
    series: Yaxis === undefined ? [] : Yaxis, // Example data values
    options: {
      chart: {
        type: 'pie',
        redrawOnWindowResize: false,
      },
      // labels: ["Regional","Global","Local",], // Labels for data
      labels: Xaxis === undefined ? [] : Xaxis,
      responsive: [{
        breakpoint: 480,
        options: {
          chart: {
            width: 200,
            height: 350
          },
          legend: {
            position: 'bottom'
          }
        }
      }]
    }
  };

    const chartData = {
    series: Yaxis || [], // Using shorthand for conditional assignment
    options: {
      chart: {
        type: 'pie',
        redrawOnWindowResize: false,
        animations: {
          enabled: true,
          easing: 'easeinout',
          speed: 800,
        }
      },
      labels: Xaxis || [],
    }
  };
  
  return (
    <>
        <div id="pie-chart">
            {/* <ReactApexChart type='pie' options={chartData.options} series={chartData.series} width={"380"} height={"350"}/> */}
            <ReactApexChart type='pie' options={chartData.options} series={chartData.series} height={360}/>
        </div>
    </>
  )
}

export default PieChart