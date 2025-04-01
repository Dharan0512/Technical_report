import React from 'react'
import { Container } from 'react-bootstrap'
import styled from 'styled-components'

const CustomContainer = ({className="",children,...restProps}) => {
  return (
    <>
      <Container className={`${className}`} {...restProps}>
        {children}
      </Container>
    </>
  )
}


export default CustomContainer