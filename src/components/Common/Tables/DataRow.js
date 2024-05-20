import React from 'react'

const DataRow = ({props}) => {
    const [rowdata] = props
  return (
    <>
    <tr>
        {
         rowdata.map((data , index)=>{
           return( <td key={index}>{data}</td>)
         })
        }
    </tr>
    </>
  )
}

export default DataRow