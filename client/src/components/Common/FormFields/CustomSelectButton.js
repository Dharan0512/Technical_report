import React,{useState} from 'react'
import styled from 'styled-components';
import { Button } from 'react-bootstrap'
import { IconPlayerPauseFilled,IconReportAnalytics,IconX,IconMailFilled,IconPlayerPlayFilled   } from '@tabler/icons-react'

/*
  form UI, custom select button api,
*/ 
export const CustomSelectButton = ({name}) => {
  const [clicked, setClicked] = useState(false);
  const [rotated, setRotated] = useState(false);

  const handleClick = () => {
     if (clicked && rotated) {
      setRotated(false);
    } else {
      setClicked(!clicked);
      // setRotated(true);
    }
  };
  return (
    <Wrapper>
        <Button size='lg' variant={clicked? "secondary" :"primary"} 
        style={{ width: '156px',justifyContent: clicked?'end':"start"}} 
        type='checkbox'
        onClick={handleClick}
        className={`${clicked && rotated ? "rotateBack" : ""} ${clicked ? "rotate" : ""}`}
        >
          <small  className={clicked ? "rotateText d-flex justify-content-between" : "d-flex justify-content-between"}>
            <span>
              {name}
            </span>
            <span className='justify-align-center'>
              {clicked?<IconX style={{ strokeWidth: 2,color:'lightRed'}}/>:"tick"}
            </span>
          </small>
        </Button>
    </Wrapper>
  )
}

const Wrapper = styled.span`
   .rotate {
    transition: transform 0.5s;
    transform: rotateY(180deg);
  }

  .rotateBack {
    transition: transform 0.5s;
    transform: rotateY(180deg);
    justifyContent:'start'
  }

  .rotateText {
    transition: transform 0.5s;
    transform: rotateY(180deg);
    justifyContent:'start'
  }

  .rotateText.danger {
    color: red;
  }
`
