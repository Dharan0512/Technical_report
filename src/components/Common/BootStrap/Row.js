import React from 'react'
import { Row } from 'react-bootstrap'

const CustomRow = ({className,children, ...restProps}) => {
  return (
    <Row className={className} {...restProps}>
        {children}
    </Row>
  )
}

export default CustomRow