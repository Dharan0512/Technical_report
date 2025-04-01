import React from 'react'
import ShipLoader from '../../../assets/css/Loader/ShipLoader'

const TableLoader = ({height="80vh",columnList}) => {
  return (
      <tbody>
    <tr>
      <td colSpan={columnList?.length} className="p-0">
        <div className="d-flex justify-content-center align-items-center w-100"  style={{
            height: {height},           // Adjust height as needed
            backgroundColor: "#f8f9fa", // Light gray background (Bootstrap’s bg-light)
            pointerEvents: "none",     // Disable hover interactions
          }}>
          <ShipLoader/>
        </div>
      </td>
    </tr>
  </tbody>
  )
}

export default TableLoader