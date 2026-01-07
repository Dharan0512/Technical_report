import React from 'react'
import { Card } from 'react-bootstrap'

export const CustomCard = ({className,children,...restProps}) => {
  return (
    <Card className={className} {...restProps}>
        {children}
    </Card>
  )
}

export const CustomCardBody = ({className,children,...restProps}) => {
  return (
    <Card.Body className={className} {...restProps}>
        {children}
    </Card.Body>
  )
}

export const CustomCardTitle = ({className,children,...restProps}) => {
  return (
    <Card.Title className={className} {...restProps}>
        {children}
    </Card.Title>
  )
}

export default CustomCard;
