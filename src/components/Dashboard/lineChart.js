import { useDashboardContext } from '../../context/dashboardContext/dashboardContext';
import React, { useState, useEffect } from 'react';
import ReactApexChart from 'react-apexcharts';
import SkeletonLoading from '../Common/SkeletonLoading';

const LineChart = ({ apiUrl, Xaxis, Yaxis, icon, heading, bgColor,loader=false}) =>
{
  const [loading, setLoading] = useState(true);
  // const {projectsMonthWiseState} = useDashboardContext()
  const chartData = {
    series: [{
      name: "Project Count",
      data: Yaxis ? Yaxis : []
    }],
    options: {
      // noData: {
      //   text: loader ? `Processing...`:'No data available',
      //   align: 'center',  
      //   verticalAlign: 'middle',  
      //   offsetX: 0,  
      //   offsetY: 0,  
      //   style: {  
      //   color: "#000000",  
      //     fontSize: '14px',  
      //     fontFamily: "Helvetica"  
      //   }  
      // },
      chart: {
        background: bgColor?bgColor:"#ffff",
        height: '100px',
        type: 'line',
        // locales: [null],
        toolbar: {
          show: false,
          tools: {
            download: true,
            selection: false,
            zoom: false,
            zoomin: false,
            zoomout: false,
            pan: false,
            reset: false
          },
          autoSelected: 'zoom'
        },
      },
      dataLabels: {
        enabled: true,
        style: {
          colors: ['#666']
        }
      },
      stroke: {
        curve: 'smooth',
        width: 2
      },
      grid: {
        row: {
          colors: ['#f3f3f3', 'transparent'],
          opacity: 0.5
        },
        borderColor: '#e0e0e0'
      },
      xaxis: {
        // categories: Xaxis === undefined ? [] : Xaxis,
        categories: Xaxis ? ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"] : ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"] ,

        labels: {
          rotate: -45,
          style: {
            fontSize: '12px'
          }
        }
      },
      yaxis: {
        title: {
          text: "Number of Projects",
          style: {
            fontSize: '10px'
          }
        }
      },
      markers: {
        size: 5,
        colors: ['#008FFB'],
        hover: {
          size: 7,
          sizeOffset: 2
        }
      },
      tooltip: {
        enabled: false,
        theme: 'dark',
        style: {
          fontSize: '10px'
        }
      },
      zoom: {
        enabled: true,
        type: 'x', 
        autoScaleYaxis: true,
      }
    }
  };

  useEffect(() =>
  {
    apiUrl()
  }, []);

  return (
    <>
      <div>
      <div id="chart">
        <ReactApexChart options={chartData.options} series={chartData.series} type="line" height={150} />
      </div>
      <div id="html-dist"></div>
    </div>
    </>
  );
};

export default LineChart;

