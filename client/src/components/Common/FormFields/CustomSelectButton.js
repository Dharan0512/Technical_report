import React,{useEffect, useState} from 'react'
import styled from 'styled-components';
import { Button } from 'react-bootstrap'
import { IconPlayerPauseFilled,IconReportAnalytics,IconX,IconCheck  } from '@tabler/icons-react'

/*
  form UI, custom select button api,
*/ 
export const CustomSelectButton = ({item, handleChange ,name , isDeselect}) => {
  const [clicked, setClicked] = useState(false);
  const [rotated, setRotated] = useState(false);

  const handleClick = () => {
     if (clicked && rotated) {
      setRotated(false);
    } else {
      setClicked(!clicked);
      handleChange(name,item?.id,clicked);
    }
    // if ( isDeselect && clicked && rotated) {
    //   setRotated(false);
    //   setClicked(!clicked);
    // }else if(isDeselect && clicked ){
    //   setRotated(false);
    //   setClicked(!clicked);
    // }else if(clicked && rotated){
    //   setRotated(false);
    // }else {
    //   setClicked(!clicked);
    //   handleChange(name,item?.id,clicked);
    // }
    console.log("------",isDeselect,"clicked",clicked,"rotated",rotated)
  };
  function truncateText(text, maxLength) {
    if (text?.length > maxLength) {
      return text.substring(0, maxLength) + "..."; // Truncate and add ellipsis
    }
    return text;
  }
  const handleVariant=()=>{
    // if(isDeselect && clicked && rotated){
    //   return "primary" 
    // }else if(isDeselect && !clicked){
    //   return "secondary"
    // }else if(isDeselect){
    //   return "secondary"
    // }else if(clicked){
    //   return "secondary"
    // }else{
    //   return "primary" 
    // }
    if(isDeselect === false && clicked){
      return "secondary"
    }else if(isDeselect && clicked){
      return "secondary"
    }else{
      return "primary"
    }
  }
  const handleClassName=()=>{
    // if(isDeselect && clicked && rotated){
    //   return "rotateBack"
    // }else if(isDeselect && clicked ){
    //   return "rotate"
    // }else if(clicked && rotated){
    //   return "rotateBack"
    // }else if(clicked){
    //   return "rotate"
    // }else{
    //   return ""
    // }
    if(!isDeselect || clicked){
      return "rotateBack"
    }else{
      return "rotate"
    }
  }
  useEffect(()=>{
    if(isDeselect){
      setClicked(false)
      setRotated(false)
    }
    console.log("isDeselect",isDeselect,clicked,rotated)
  },[isDeselect])
  return (
    <Wrapper>
        <Button size='lg' 
          // variant={clicked ? "secondary" :"primary"} 
          variant={handleVariant()} 
        //  varant={isDeselect ? "secondary" : clicked ? "secondary" : "primary"}
         style={{ width: '156px',justifyContent: clicked?'flex-end' : 'flex-start'}} 
         type='checkbox'
         onClick={handleClick}
        className={`${clicked && rotated ? "rotate" : ""} ${clicked ? "rotateBack" : ""}`}
        // className={`${clicked ? "rotateBack" : ""}`}
        // className={handleClassName()}
         id={item?.id}
         name={item?.productId}
        >
          <small  className={clicked ? "rotateText" : ""}>
            <span>
              {truncateText(item?.name, 20)}
            </span>
            {/* <span className='justify-align-center'> */}
            {/* {clicked?
            <IconX style={{ strokeWidth: 2,color:'lightRed'}} size={20}/>:
            <IconCheck style={{ strokeWidth: 2,color:'lightRed'}} size={20}/>
            } */}
            {/* </span> */}
          </small>
        </Button>
    </Wrapper>
  )
}

const Wrapper = styled.span`
   .rotate {
    transition: transform 0.5s;
    transform: rotateY(180deg);
    color: red;
  }

  .rotateBack {
    transition: transform 0.5s;
    transform: rotateY(180deg);
    justifyContent:'start'
    color: yellow;
  }

  .rotateText {
    transition: transform 0.5s;
    transform: rotateY(180deg);
    justifyContent:'start'
    color: black;
  }

  .rotateText.danger {
    color: red;
  }
`
