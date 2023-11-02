import React from 'react'
import DataRow from './DataRow'

const TableBody = ({props}) => {
  // console.log("props",props)
  return (
    <>
        <tbody>
            <DataRow props={props}/>
            <DataRow props={props}/>
            <DataRow props={props}/>
        </tbody>
    </>
  )
}

export default TableBody