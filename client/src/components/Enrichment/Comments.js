import React,{useState} from 'react'
import OffCanvasComponent from '../Common/OffcanvasComponent'
import {Card, Button, Row, Col} from "react-bootstrap"
import { IconSquareRoundedArrowLeftFilled } from '@tabler/icons-react'
const Comments = () => {
  const [active, setActive] = useState(false);
  const [showOffCanvas, setShowOffCanvas] = useState(false);

  const handleButtonClick = () => {
      setShowOffCanvas(true);
      setActive(true);
  };
    const handleClose = () => {
      setShowOffCanvas(false);
  };
  
  const bodyContent =
    "Lorem ipsum dolor sit amet consectet8ur, adipisicing elit. Rem, numquam.";
  return (
    <div>
        <IconSquareRoundedArrowLeftFilled size={39} color='maroon' id='close-btn' onClick={handleButtonClick}/>
        {(showOffCanvas && active) && (
        <div>
            <OffCanvasComponent
            heading={"Comments"}
            body={bodyContent}
            onClose={handleClose}
            placement={"end"}
            />
        </div>
        )}
    </div>
  )
}

export default Comments