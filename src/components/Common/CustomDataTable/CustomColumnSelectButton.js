import { useState, useEffect } from "react";
import { Button } from "react-bootstrap";
import { IconChecks, IconX } from "@tabler/icons-react"; // Adjust if you're using different icons
import styled from "styled-components";

export const CustomColumnSelectButtonOld = ({ item, handleChange, name, isRequired , isSelected }) => {
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    if (isRequired) {
      setClicked(true); // Always selected if required
    } else {
      setClicked(isSelected); // Reflect selected/unselected state
    }
  }, [isRequired, isSelected]);

  const handleClick = () => {
    if (isRequired) return; // Prevent toggle if required
    const newClickedState = !clicked;
    setClicked(newClickedState);
    handleChange(item, newClickedState);
  };

  const truncateText = (text, maxLength = 15) => {
    return text?.length > maxLength ? text.substring(0, maxLength) + "..." : text;
  };

  const handleVariantOld = () => {
    if (isRequired || clicked) return "secondary"; // Selected look
    return "success"; // Unselected look
  };

  const handleVariant = () => {
  if (item.required === "Y") {
    return "success"; // Required buttons are always blue (primary)
  }
  if (isRequired || clicked) {
    return "success"; // Deselected or clicked buttons are gray (secondary)
  }
  return isSelected ? "success" : "primary"; // Active state fallback
};


  return (
    <Wrapper>
      <Button
        size="lg"
        variant={handleVariant()}
        style={{
          display: "flex",
          width: "100%",
          justifyContent: "space-between",
          alignItems: "center",
        }}
        onClick={handleClick}
        id={item?.id}
        name={item?.productId}
        disabled={item?.required === "Y"}
      >
        <small>
          <TooltipWrapper>
            <span>{truncateText(item?.name.toUpperCase())}</span>
            <Tooltip>{item?.name?.toUpperCase()}</Tooltip>
          </TooltipWrapper>
        </small>
        <span>
        {
          clicked  || isRequired ? <IconChecks size={14} /> : <IconX size={14} />
        }
        </span>
      </Button>
    </Wrapper>
  );
};

export const CustomColumnSelectButton = ({
  item,
  handleChange,
  isRequired,
  isSelected,
}) => {
  const handleClick = () => {
    if (isRequired) return;
    handleChange(item, !isSelected); // Use isSelected from parent
  };

  const truncateText = (text, maxLength = 15) => {
    return text?.length > maxLength ? text.substring(0, maxLength) + "..." : text;
  };

  const handleVariant = () => {
    if (item.required === "Y") return "success";
    return isSelected ? "success" : "primary";
  };

  return (
    <Wrapper>
      <Button
        size="lg"
        variant={handleVariant()}
        style={{
          display: "flex",
          width: "100%",
          justifyContent: "space-between",
          alignItems: "center",
        }}
        onClick={handleClick}
        id={item?.id}
        name={item?.productId}
        disabled={item?.required === "Y"}
      >
        <small>
          <TooltipWrapper>
            <span>{truncateText(item?.name.toUpperCase())}</span>
            <Tooltip>{item?.name?.toUpperCase()}</Tooltip>
          </TooltipWrapper>
        </small>
        <span>{isSelected || isRequired ? <IconChecks size={14} /> : <IconX size={14} />}</span>
      </Button>
    </Wrapper>
  );
};


const Wrapper = styled.span`
  .iconChecks{
    color: #667382;
  }
`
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
