import React from 'react'
import { Modal } from 'react-bootstrap'

const CustomModalBody = ({children, ...props}) => {
  return (
    <Modal.Body {...props}>
        {children}
    </Modal.Body>
  )
}

export default CustomModalBody