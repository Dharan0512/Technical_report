import { Modal } from 'react-bootstrap'

const CustomModalFooter = ({children, ...props}) => {
  return (
    <Modal.Footer {...props}>
        {children}
    </Modal.Footer>
  )
}

export default CustomModalFooter