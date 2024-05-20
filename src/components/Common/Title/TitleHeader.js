import React from 'react'
import { Card } from 'react-bootstrap'

const TitleHeader = ({title}) => {
  return (
    <Card>
        <Card.Title>
            <h3 className='titles'>{title}</h3>
        </Card.Title>
    </Card>
  )
}

export default TitleHeader