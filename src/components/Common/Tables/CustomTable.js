import React from 'react'
import { Table } from 'react-bootstrap'

const CustomTable = ({id="enrichTable",children,isLoading=null,...restProps}) => {
  return (
    <Table
    id={id}
     className={`table card-table table-vcenter ${isLoading ? "": "table-hover"} table-responsive`}
          role="grid"
          aria-describedby="ProjectsTable_info"
          cellPadding={0}
          cellSpacing={0}
          border={0}
          style={{
              position: "relative",
              borderCollapse: "collapse",
              borderSpacing: 0,
          }}
    {...restProps} 
    >{children}</Table>
  )
}

export default CustomTable