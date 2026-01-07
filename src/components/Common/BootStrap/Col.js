import React from 'react'
import { Col } from 'react-bootstrap'
const CustomCol = ({className,children, ...restProps}) => {
  return (
    <Col className={className} {...restProps}>
    {children}
    </Col>
  )
}

export default CustomCol