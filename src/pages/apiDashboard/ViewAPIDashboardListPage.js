import React from 'react'
import DashboardTitle from '../../components/Dashboard/DashboardTitle'
import APIDashboardFilter from '../../components/APIDashboard/APIDashboardFIlter'
import DashboardListTable from '../../components/Dashboard/DashboardListTable'

const ViewAPIDashboardListPage = () => {
  return (
    <>
      <DashboardTitle
        title={`API Dashboard List Page`}
        pngLoader={false}
      />
      <APIDashboardFilter/>
      <DashboardListTable
        projectListURL={(query, rangeValue) => {}}
      />
    </>
  )
}

export default ViewAPIDashboardListPage