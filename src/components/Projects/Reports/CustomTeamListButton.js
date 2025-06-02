import React, { useEffect, useState } from 'react';
import { Button } from 'react-bootstrap';
import styled from 'styled-components';

import {IconX,IconChecks  } from '@tabler/icons-react'

/*
  form UI, custom select button api,
  used in the enrichment reports page
*/

export const CustomTeamListButton = ({ item, handleChange, name, selectedIds = [] }) => {
  const [clicked, setClicked] = useState(false);

  // Sync visual state with selectedIds
  useEffect(() => {
    setClicked(selectedIds.includes(item?.id));
  }, [selectedIds, item?.id]);

  const handleClick = () => {
    const wasSelected = selectedIds.includes(item?.id);
    handleChange(name, item?.id, wasSelected); // parent handles update
    setClicked(!wasSelected);
  };

  const truncateText = (text, maxLength) => {
    return text?.length > maxLength ? text.substring(0, maxLength) + "..." : text;
  };

  const handleVariant = () => (clicked ? "primary" : "secondary")

  return (
    <Wrapper>
      <Button
        size="lg"
        variant={handleVariant()}
        style={{
          display: "flex",
          width: '176px',
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap:"wrap",
          flexGrow:"1"
        }}
        onClick={handleClick}
        id={item?.id}
        name={item?.productId}
      >
        <small>
          <TooltipWrapper>
            <span>{truncateText(item?.name, 15)}</span>
            <Tooltip>{item?.name}</Tooltip>
          </TooltipWrapper>
        </small>
        <span className="iconChecks">
          {clicked ? <IconChecks size={22} color='white' /> : <IconX size={22} color='white'/>}
        </span>
      </Button>
    </Wrapper>
  );
};

const Wrapper = styled.span`
  .iconChecks {
    color: #667382;
  }
`;

const TooltipWrapper = styled.span`
  position: relative;
  display: inline-block;

  &:hover > div {
    visibility: visible;
    opacity: 1;
  }
`;

const Tooltip = styled.div`
  visibility: hidden;
  background-color: black;
  color: white;
  text-align: center;
  padding: 4px 8px;
  border-radius: 4px;
  position: absolute;
  bottom: 150%;
  left: 0;
  z-index: 1;
  opacity: 0;
  transition: opacity 0.3s ease;
`;
