import React from 'react'

const BarChart = ({ apiUrl, Xaxis, Yaxis, icon, heading, fileName }) => {
      var chartOptions = {
          series: [{
          data: [400, 430, 448, 470, 540, 580, 690, 1100, 1200, 1380]
        }],
          chart: {
          type: 'bar',
          height: 350
        },
        plotOptions: {
          bar: {
            borderRadius: 4,
            borderRadiusApplication: 'end',
            horizontal: true,
          }
        },
        dataLabels: {
          enabled: false
        },
        xaxis: {
          categories: ['South Korea', 'Canada', 'United Kingdom', 'Netherlands', 'Italy', 'France', 'Japan',
            'United States', 'China', 'Germany'
          ],
        }
        };

  const seriesData = [{
    name: 'Project Count',
    // data: Yaxis
    data: Yaxis === undefined ? [] : Yaxis
    // data: []

  }];
  return (
    <div>
      <div id="chart">
        <ReactApexChart options={chartOptions} series={seriesData} type="bar" height={350} />
      </div>
      <div id="html-dist"></div>
    </div>
  )
}

export default BarChart