import React from 'react'
import { Table,Button } from 'react-bootstrap'
import TableHead from '../Common/Tables/TableHead'
const PartnersListTable = () => {

  const partnersHeaderConstant = [
    "Name",
    "Partner type",
    "Category",
    "Partner Code",
    "UO Code",
    "Segment",
    "GA",
    "ACTIVE",
    " ",
    " ",
    " ",
  ]
  return (
    <>
    <Table
        id='enrichTable' 
        className="table card-table table-vcenter table-hover table-responsive"
        role="grid"
        aria-describedby="ProjectsTable_info"
        cellPadding={0}
        cellSpacing={0}
        border={0}
    >
        <TableHead props={partnersHeaderConstant}/>
        <tbody id='renderTable'>
        </tbody>
    </Table>
    </>
  )
}

export default PartnersListTable