import React from 'react'
import { Button } from 'react-bootstrap'
export const CustomSelectButton = ({name, layOut=[]}) => {
  return (
    <Button size='lg' style={{ width: '156px',justifyContent:'start' }} type='checkbox'>
      <small>{name}</small>
    </Button>
  )
}
