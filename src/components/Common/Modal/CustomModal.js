import React from 'react'
import { Modal as BootStrapModal } from 'react-bootstrap'

const CustomModal = ({children, ...props}) => {
  return (
    <BootStrapModal {...props}>{children}</BootStrapModal>
  )
}

export default CustomModal