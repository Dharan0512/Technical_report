//columnChart.js

import React, { useState, useEffect } from 'react';
import ReactApexChart from 'react-apexcharts';
import axios from 'axios';
import { useDashboardContext } from '../../context/dashboardContext/dashboardContext';

const ColumnChart = ({ apiUrl, Xaxis, Yaxis, icon, heading, fileName }) =>
{
  const { getBacklogProductWiseCount } = useDashboardContext()
  const [productName, setpProductName] = useState([]);
  const [projectCount, setpProjectCount] = useState([]);
  const [milestoneId, setMilestoneId] = useState([]);
  const [count, setCount] = useState([]);

  // seperate x axis y axis from api response


  const chartOptions = {
    chart: {
      type: 'bar',
      height: 400,
      marginLeft: 30,
      marginRight: 30,
      animations: {
        enabled: true,
        easing: 'easeInOutQuart',
        speed: 2000, // Increased animation speed
        animateGradually: {
          enabled: true,
          delay: 200 // Reduced animation delay
        },
        dynamicAnimation: {
          enabled: true,
          speed: 1000 // Increased dynamic animation speed
        }
      },
      toolbar: {
        show: true,
        tools: {
          download: true,
          selection: true,
          zoom: true,
          zoomin: true,
          zoomout: true,
          pan: true,
          reset: true
        },
        export:{
            csv:{
              filename: fileName,
            },
            svg:{
              filename: fileName 
            },
            png:{
              filename: fileName 
            },
        },
        autoSelected: 'zoom'
      }
    },
    plotOptions: {
      bar: {
        columnWidth: '70%',
        endingShape: 'rounded',
        dataLabels: {
          enabled: true,
          position: 'top', // Display data labels at the top of each bar
          offsetY: -15, // Adjust the vertical position of the data labels
          style: {
            fontSize: '14px',
            fontWeight: 'bold',
            colors: ['#333333']
          }
        },
        animate: {
          enabled: true, // Enable animation
          speed: 1000, // Set custom animation speed
          easing: 'easeOutBounce' // Set easing function
        }
      }
    },
    dataLabels: {
      enabled: true,
      style: {
        fontSize: '10px',
        fontWeight: 'bold',
        colors: ['#333333']
      }
    },
    stroke: {
      show: true,
      width: 2,
      colors: ['transparent']
    },
    xaxis: {
      // categories: Xaxis
      categories: Xaxis === undefined ? [] : Xaxis,
      labels: {
        rotateAlways: false, // Rotate the labels to 0 degrees (horizontal)
        align: 'center', // Align the labels to the center of the tick
        style: {
          fontSize: '9px' // Optionally adjust the font size of the x-axis labels
        }
      },
      offsetX: 10,
    },
    yaxis: {
      title: {
        text: ''
      }
    },
    fill: {
      type: 'gradient',
      gradient: {
        shade: 'light',
        type: 'vertical',
        shadeIntensity: 0.3,
        gradientToColors: ['#6495ED'],
        inverseColors: false,
        opacityFrom: 0.7,
        opacityTo: 0.9
      }
    },
    grid: {
      borderColor: '#e0e0e0',
      row: {
        colors: ['#f3f3f3', 'transparent'],
        opacity: 0.5
      }
    },
    tooltip: {
      enabled: true,
      shared: true,
      intersect: false,
      y: {
        formatter: function (val)
        {
          return val.toFixed(2);
        }
      }
    }
  };

  const seriesData = [{
    name: 'Project Count',
    // data: Yaxis
    data: Yaxis === undefined ? [] : Yaxis
    // data: []

  }];

  useEffect(() =>
  {
    apiUrl()

  }, []);

  return (
    <div>
      <div id="chart">
        <ReactApexChart options={chartOptions} series={seriesData} type="bar" height={350} />
      </div>
      <div id="html-dist"></div>
    </div>
  );
};

export default ColumnChart;
