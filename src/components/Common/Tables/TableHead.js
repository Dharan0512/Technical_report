import React from "react";
import { handleHeaderWidth } from "../utils/handleHeaderWidth";
import styled from "styled-components";

const TableHead = ({ props, tableType=null,children=null}) => {
  return (
    <>
      <StickyTableHead hasChildren={children}>
        {/* style={{
          position: "sticky",
          top: `${children?"58px":"0px"}`,
          zIndex: "9",
          background: "transparent",
        }}
        id="header"
      > */}
        <tr role="row">
          {props.map((data, index) => {
            return <th key={index}
            scope="col"
            className="text-center sorting header"
                        tabIndex="0"
                        style={handleHeaderWidth(data,tableType)}
            >{data}
            </th>;
          })}
        </tr>
        {children}
      </StickyTableHead>
    </>
  );
};

const StickyTableHead = styled.thead`
  position: sticky;
  top: ${props => props?.hasChildren ? "58px" : "-9px"};
  z-index: 9;
  background: #fff; // Add a background color to ensure content doesn't show through
  box-shadow: 0 2px 3px rgba(0, 0, 0, 0.1); // Optional: adds a subtle shadow for visual separation
  user-select: none;
`;

export default TableHead;
