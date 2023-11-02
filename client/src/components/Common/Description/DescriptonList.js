import React from 'react'

const DescriptonList = ({children}) => {
  return (
    <>
    <dl className='row'>
        {children}
    </dl>
    </>
  )
}

export default DescriptonList