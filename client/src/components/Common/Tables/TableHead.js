import React from 'react'

const TableHead = ({props}) => {
    const [header] = props
  return (
     <>
    <thead>
    <tr>
        {
            header.map((data , index)=>{
                return( <th key={index}>{data}</th>)
            })
        }
    </tr>
    </thead>
    </>
  )
}

export default TableHead