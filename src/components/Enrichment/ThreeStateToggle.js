// ThreeStateToggle.js
import React, { useState,useCallback, useEffect } from 'react';
import { Button, Container, Spinner } from 'react-bootstrap';
import styled from 'styled-components';
import { useEnrichmentContext } from '../../context/enrichmentContext/enrichmentContext';
import { getUserId } from '../Common/utils/localStorage';
import {debounce} from "lodash";
import CustomModal from '../Common/Modal/CustomModal';
import ModalHeader from '../Common/Modal/ModalHeader';
import CustomModalBody from '../Common/Modal/CustomModalBody';
const ThreeStateToggle = ({productDetails,defaultValue,isAlreadyLevelFixedOrIsDisabled,index}) => {
  const { updateEnrichmentProductsLayer,alertMsg,setColor,isUpdateProductsGroupingLevelLoading} = useEnrichmentContext();
  const [sliderValue, setSliderValue] = useState(defaultValue || 2);
  const [content, setContent] = useState("")
  //used to set loader for seprate button
  const [localIndex, setLocalIndex] = useState(null)
  const [confirmationModal, setConfimationModal] = useState(false)

  const debouncedUpdateEnrichment = useCallback(
    debounce((value) => {
      if (value === 3) {
       
        updateEnrichmentProductsLayer(productDetails.requestId, {
          productId: productDetails.productId,
          userId: getUserId(),
          layer: '2',
        });
      } else if(value === 1) {
        updateEnrichmentProductsLayer(productDetails.requestId, {
          productId: productDetails.productId,
          userId: getUserId(),
          layer: value.toString(),
        }).then((status)=>{
          console.log("status :",status)
        });
      }else{
        console.log("nothing to update!")
      }
    }, 300), // Adjust the debounce delay as necessary
    [productDetails]
  );

  const handleGroupingConfirmation = (value)=>{
    console.log("grouping value:",value)
      if (value === 3) {
       debouncedUpdateEnrichment(value); 
      } else if(value === 1) {

       debouncedUpdateEnrichment(value); 
      }else{
        console.log("nothing to update!")
      }
  }

  const handleSliderChange = (event) => {
    const value = parseInt(event.target.value, 10);
    setSliderValue(value);
    if(value === 3){
      setContent("Do you confirm to Customer & Platform Grouping?")
      setConfimationModal(true)
      setSliderValue(value);
    }else if(value === 1){
      setContent("Do you confirm to Only Platform Grouping?")
      setConfimationModal(true)
      setSliderValue(value);
    }else{
      return ""
    }
  };

  const handleLabelClick = (value) => {
    if(!isAlreadyLevelFixedOrIsDisabled){
    setSliderValue(value);
    if(value === 3){
      setContent("Do you confirm to Customer & Platform Grouping?")
      setConfimationModal(true)
    }else if(value === 1){
      setContent("Do you confirm to Only Platform Grouping?")
      setConfimationModal(true)
    }else{
      return ""
    }
    console.log("handleSliderchange label click",value)
    }
  };

  const getToggleClass = () => {
      if (sliderValue === 1) return 'tgl-on';
      if (sliderValue === 2) return 'tgl-def';
      if (sliderValue === 3) return 'tgl-off';
  };

  const getToggleText = () => {
    if (sliderValue === 1) return 'L1';
    if (sliderValue === 2) return '';
    if (sliderValue === 3) return 'L1,L2';
  };

  const handleModalClose = ()=>{
    setConfimationModal(false)
    setSliderValue(defaultValue || 2)
  }

  useEffect(()=>{
    if(setColor === "green" && alertMsg[0] === "Layer updated successfully"){
      setConfimationModal(false)
    }
  },[alertMsg])

  return (
    <>
    {confirmationModal && sliderValue !== defaultValue && 
    (<CustomModal show onHide={()=>handleModalClose()} 
      aria-labelledby="contained-modal-title-vcenter"
      size="sm" 
      centered
      backdrop="static">
      <ModalHeader title={"Confirmation Group Level"} onClose={()=>handleModalClose()}/>
      <CustomModalBody>
        <div className='d-flex justify-content-center align-items-center'>
          <span>{content}</span>
        </div>
          <div className='d-flex justify-content-center mt-5'>
            <Button variant='danger' onClick={()=>handleGroupingConfirmation(sliderValue)}>
              Confirm &nbsp;
              {isUpdateProductsGroupingLevelLoading  && (
                <Spinner as="span" animation="border" size="sm"/>
              )}
            </Button>
          </div>
      </CustomModalBody>
    </CustomModal>)
    }
    <Container>
    <Wrapper>
      <div className='toggle-container'>
      <div className="wrapper">
        <label className='toggle-option-left'
          onClick={() => handleLabelClick(1)}
        >
          {sliderValue === 1 || sliderValue === 3 ? (
            ""
          ): "L1"}
        </label>
        &nbsp;
        <input
          type="range"
          name="points"
          onChange={handleSliderChange}
          min="1"
          step="1"
          id="custom-toggle"
          className={`tgl ${getToggleClass()}`}
          max="3"
          value={sliderValue}
          disabled={isAlreadyLevelFixedOrIsDisabled}
          />
      <span className='toggle-text'>
        {getToggleText()}
      </span>
        &nbsp;
      <label className='toggle-option-right'
        onClick={() => handleLabelClick(3)}
      >
        {sliderValue === 3 || sliderValue === 1? (
            ""
          ): "L2"}
      </label>
      </div>
      </div>
    </Wrapper>        
    </Container>
    
    </>
  );
};

// const Wrapper = styled.span`
// .toggle-container {
//   display: flex;
//   flex-direction: row;
//   align-items: center;
//   }
//   .wrapper {
//     display: flex;
//     flex-direction: row;
//     align-items: center;
//     position: relative;
//     width: 100%;
//   }

// .toggle-text{
//   // margin-bottom: 5px;
//       position: absolute;
//     left: 50%;
//     transform: translateX(-50%);
//     z-index: 1;
//     color: white;
//     user-select: none;
// }

// .toggle-option-left{
//   position: absolute;
//   left: 0;
//   user-select: none;
//   z-index: 2;
//   color: white;
// }

// .toggle-option-right{
//   position: absolute;
//   right: 0;
//   user-select: none;
//   color: white
// }

// //--
// .tgl {
//     -webkit-appearance: none;
//     appearance: none;
//     height: 25px;
//     width: 100%;
//     background-color: #c6d7ff;
//     border-radius: 25px;
//     padding: 0 2px;
//     margin: 0;
//     cursor: pointer;
//     position: relative;
//   }

//   .tgl::-webkit-slider-thumb {
//     -webkit-appearance: none;
//     appearance: none;
//     width: 30px;
//     height: 30px;
//     border-radius: 50%;
//     background-color: white;
//     transition: background-color 0.3s ease-in-out;
//   }
//   .tgl-def {
//     background-color: #c6d7ff;
//     transition:all 1s ease-in-out;
//   }

//   .tgl-on,
//   .tgl-off {
//     background-color: green;
//     transition:all 1s ease-in-out;
//   }
//     //--

// .tgl tgl-on{
//     background-color: green;
//     transition:all 1s ease-in-out;
//   }

// #custom-toggle {
//   -webkit-appearance: none;
//   appearance: none;
//   height: 25px;
//   width: 69px;
//   -webkit-border-radius: 25px;
//   border-radius: 10px;
//   padding: 0 2px;
//   margin: 0;
//   cursor: pointer; 
//   }
//   #custom-toggle.tgl-def::-webkit-slider-thumb {
//     // width: 8px;
//     // height: 30px;
//     background-color: #FFFFFF; 
//   }
//   #custom-toggle.tgl-on::-webkit-slider-thumb {
//     // width: 8px;
//     // height: 30px;
//     background-color: #FFFFFF;
//   }
//   #custom-toggle.tgl-off::-webkit-slider-thumb {
//     // width: 8px;
//     // height: 30px;
//     background-color: #FFFFFF; 
//   }
//   #custom-toggle::-webkit-slider-thumb {
//     -webkit-appearance: none;
//     appearance: none;
//     width: 16px;
//     height: 16px;
//     -webkit-border-radius: 25px;
//     border-radius: 25px; 
//   }
//   #custom-toggle:focus {
//     outline: none; 
//   }
// .rangeActive {
//   background-color: green; 
//   }
// `;

const Wrapper = styled.div`
  .toggle-container {
    display: flex;
    flex-direction: row;
    align-items: center;
  }

  .wrapper {
    display: flex;
    flex-direction: row;
    align-items: center;
    position: relative;
    max-width: 70px;
  }
  .toggle-option-left{
    position: absolute;
    left: 10px;
    user-select: none;
    z-index: 1;
    color: white;
    cursor: pointer;
  }
  .toggle-option-right{
    position: absolute;
    right: 4px;
    user-select: none;
    z-index: 1;
    color: white;
    cursor: pointer;
  }

  .toggle-text {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    // z-index: 1;
    color: white;
    user-select: none;
  }

  .tgl {
    -webkit-appearance: none;
    appearance: none;
    height: 25px;
    width: 100%;
    border-radius: 25px;
    padding: 0 2px;
    margin: 0;
    cursor: pointer;
    position: relative;
  }

  .tgl::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background-color: white;
    transition: background-color 0.3s ease-in-out;
  }

  .tgl-def {
    background-color: #04246A;
    transition: all 1s ease-in-out;
  }

  .tgl-on,
  .tgl-off {
    background-color: green;
    transition: all 1s ease-in-out;
  }

  #custom-toggle {
    -webkit-appearance: none;
    appearance: none;
    height: 25px;
    width: 100%;
    min-width: 69px;
    border-radius: 25px;
    padding: 0 2px;
    margin: 0;
    cursor: pointer;
  }

  #custom-toggle.tgl-def::-webkit-slider-thumb {
    background-color: #ffffff;
  }

  #custom-toggle.tgl-on::-webkit-slider-thumb {
    background-color: #ffffff;
  }

  #custom-toggle.tgl-off::-webkit-slider-thumb {
    background-color: #ffffff;
  }

  #custom-toggle::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 16px;
    height: 16px;
    border-radius: 25px;
  }

  #custom-toggle:focus {
    outline: none;
  }

  .rangeActive {
    background-color: green;
  }
`;



export default ThreeStateToggle;
