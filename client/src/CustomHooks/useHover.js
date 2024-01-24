import { useState } from "react";

export const useHover = () => {
    const [isHovered, setHovered] = useState(false);

    const handleMouseOver = ()=>{
        setHovered(true)
    }

    const handleMouseOut = ()=>{
        setHovered(false)
    }

    const hoverProps = {
        onMouseOver: handleMouseOver,
        onMouseOut: handleMouseOut,
  };

  return [isHovered, hoverProps];
}