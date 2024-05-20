import React,{useEffect, useState} from 'react'
import styled from 'styled-components';
import { Button } from 'react-bootstrap'
import { IconPlayerPauseFilled,IconReportAnalytics,IconX,IconChecks  } from '@tabler/icons-react'

/*
  form UI, custom select button api,
*/ 
export const CustomSelectButton = ({item, handleChange, name, isDeselect, isSelectAll}) => {
  const [clicked, setClicked] = useState(false);
  const [DeSelectAll, setDeSelectAll] = useState(false)
  const [selectAll, setSelectAll] = useState(false)

  const handleClick = () => {
    // if (isDeselect && clicked) {
      setClicked(!clicked);
    // }else if(isDeselect && clicked){
    //   setClicked(!clicked);
    // }else {
    //   setClicked(!clicked);
    // }
    handleChange(name,item?.id,clicked);
  };
  function truncateText(text, maxLength) {
    if (text?.length > maxLength) {
      return text.substring(0, maxLength) + "..."; // Truncate and add ellipsis
    }
    return text;
  }

  const handleVariant = ()=>{
    // clicked ? "secondary" : "primary"
    if(clicked){
      return "secondary"
    }else if(selectAll){
      return "primary"
    }
};

  useEffect(()=>{
    if(isDeselect){
      // setClicked((prevClick)=>!prevClick)
      setClicked(true)
    }
    if(isSelectAll){
      setClicked(false)
    }
  },[isDeselect,isSelectAll])

  return (
        <Wrapper>
        <Button size='lg' 
         variant={handleVariant()} 
         style={{ display: "flex", width: '156px',justifyContent:"space-between", alignItems: "center"}} 
         type='checkbox'
         onClick={handleClick}
         id={item?.id}
         name={item?.productId}
        >
          <small>
            <span>
              {truncateText(item?.name, 15)} 
            </span>
          </small>
          <span>
              {
                !clicked ?
                <IconChecks size={14}/>
                :
                <IconX size={14} />
              }
           </span>
        </Button>
        </Wrapper>
  )
}

const Wrapper = styled.span`
  .iconChecks{
    color: #667382;
  }
`
