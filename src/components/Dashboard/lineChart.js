import { useDashboardContext } from '../../context/dashboardContext/dashboardContext';
import React, { useState, useEffect } from 'react';
import ReactApexChart from 'react-apexcharts';

const LineChart = ({ apiUrl, Xaxis, Yaxis, icon, heading }) =>
{
  console.log("line chart data:", icon, heading)
  // const {projectsMonthWiseState} = useDashboardContext()
  const chartData = {
    series: [{
      name: "Project Count",
      data: Yaxis === undefined ? [] : Yaxis
    }],
    options: {
      chart: {
        height: 400,
        type: 'line',
        toolbar: {
          show: true,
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
        }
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
        categories: Xaxis === undefined ? [] : Xaxis,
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
        enabled: true,
        theme: 'dark',
        style: {
          fontSize: '14px'
        }
      },
      zoom: {
        enabled: false
      }
    }
  };

  useEffect(() =>
  {
    apiUrl()
  }, []);


  return (
    <div>
      <div style={{ alignContent: "middle", fontSize: "13px" }}>
        <h6>{icon}
          {heading}</h6>
      </div>
      <div id="chart">
        <ReactApexChart options={chartData.options} series={chartData.series} type="line" height={350} />
      </div>
      <div id="html-dist"></div>
    </div>
  );
};

export default LineChart;

