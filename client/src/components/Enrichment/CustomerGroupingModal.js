import React from 'react'
import { Modal } from 'react-bootstrap'
const CustomerGroupingModal = () => {
  return (
    <div>
        <Modal show size='xl'>
            <div class="d-flex mt-4 justify-content-between modal-head">
          <div></div>
         {/* <div class="justify-content-center mt-4"><h2>Applicative partner </h2></div> */}
         <div class="mt-4" onClick={()=>onClose()}><svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="tabler-icon tabler-icon-circle-x-filled" id="close-btn"><path d="M17 3.34a10 10 0 1 1 -14.995 8.984l-.005 -.324l.005 -.324a10 10 0 0 1 14.995 -8.336zm-6.489 5.8a1 1 0 0 0 -1.218 1.567l1.292 1.293l-1.292 1.293l-.083 .094a1 1 0 0 0 1.497 1.32l1.293 -1.292l1.293 1.292l.094 .083a1 1 0 0 0 1.32 -1.497l-1.292 -1.293l1.292 -1.293l.083 -.094a1 1 0 0 0 -1.497 -1.32l-1.293 1.292l-1.293 -1.292l-.094 -.083z" fill="currentColor" stroke-width="0"></path></svg></div></div>
         <Modal.Body>
            {/* two seperate component */}
            <div className="d-flex">
                
            </div>
         </Modal.Body>
        </Modal>
    </div>
  )
}

export default CustomerGroupingModal
