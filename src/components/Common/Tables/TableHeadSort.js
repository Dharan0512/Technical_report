import React from "react";
import { handleHeaderWidth } from "../utils/handleHeaderWidth";
import styled from "styled-components";

const TableHeadSortOld = ({ props, tableType=null,children=null,  sortColumn = null,
  sortDirection = null,handleSortClick}) => {
  return (
    <>
      <StickyTableHead hasChildren={children}>
        <tr role="row">
          {props.map((data, index) => {
                        const isSortedAsc = sortColumn === data && sortDirection === "asc";
            const isSortedDesc = sortColumn === data && sortDirection === "desc";
            const isLastColumn = index === props.length - 1;
            return <StyledTH key={index}
            isLastColumn={isLastColumn}
            scope="col"
            className={`text-center sorting header ${isSortedAsc ? "asc" : isSortedDesc ? "desc" : ""}`}
                        tabIndex="0"
                        style={handleHeaderWidth(data,tableType)}
            onClick={()=>!isLastColumn && handleSortClick(data,sortDirection)}
            >{data}
            </StyledTH>;
          })}
        </tr>
        {children}
      </StickyTableHead>
    </>
  );
};

const TableHeadSort = ({
  props,
  tableType = null,
  children = null,
  sortColumn = null,
  sortDirection = null,
  handleSortClick
}) => {
  return (
    <StickyTableHead hasChildren={children}>
      <tr role="row">
        {props.map((data, index) => {
          const isSortedAsc = sortColumn === data && sortDirection === "asc";
          const isSortedDesc = sortColumn === data && sortDirection === "desc";
          const isLastColumn = index === props.length - 1;

          return (
            <StyledTH
              key={index}
              isLastColumn={isLastColumn}
              scope="col"
              className={`text-center sorting header ${isSortedAsc ? "asc" : isSortedDesc ? "desc" : ""}`}
              tabIndex="0"
              style={handleHeaderWidth(data, tableType)}
              onClick={() => !isLastColumn && handleSortClick(data, sortDirection)}
            >
              <div className="th-content">
                <span className="label">{data}</span>
                {!isLastColumn && (
                  <span className="sort-icon">
                    {isSortedAsc ? "↑" : isSortedDesc ? "↓" : "⇅"}
                  </span>
                )}
              </div>
            </StyledTH>
          );
        })}
      </tr>
      {children}
    </StickyTableHead>
  );
};


const StickyTableHeadOld = styled.thead`
  position: sticky;
  top: ${props => props?.hasChildren ? "56px" : "0px"};
  z-index: 9;
  background: #fff; // Add a background color to ensure content doesn't show through
  box-shadow: 0 2px 3px rgba(0, 0, 0, 0.1); // Optional: adds a subtle shadow for visual separation
  padding-bottom: 0px;
`;

const StyledTHOld = styled.th`
  cursor: pointer;
  user-select: none;
  position: relative;
  font-weight: 600;
  font-size: 14px;
  color: #333;
  padding: 8px 32px 0px 12px; /* Extra right padding for icon */
  white-space: nowrap;
  flex-wrap: wrap;


  ${({ isLastColumn }) =>
    !isLastColumn &&
    `
    &::after {
      content: "⇅";
      position: absolute;
      right: 8px;
      top: 50%;
      transform: translateY(-50%);
      font-size: 12px;
      color: #888;
      pointer-events: none;
    }

    &.asc::after {
      content: "↑";
      color: #ff0000;
    }

    &.desc::after {
      content: "↓";
      color: #ff0000;
    }
  `}
`;
const StickyTableHead = styled.thead`
  position: sticky;
  top: ${(props) => (props?.hasChildren ? "56px" : "0px")};
  z-index: 9;
  background: #fff;
  box-shadow: 0 2px 3px rgba(0, 0, 0, 0.1);
`;

const StyledTH = styled.th`
  cursor: ${({ isLastColumn }) => (!isLastColumn ? "pointer" : "default")};
  user-select: none;
  font-weight: 600;
  font-size: 14px;
  color: #333;
  padding: 8px 12px;
  white-space: nowrap;
  text-align: center;
  vertical-align: middle;

  .th-content {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px; /* spacing between label and icon */
    flex-wrap: wrap;
  }

  .label {
    overflow-wrap: break-word;
    word-break: break-all;
  }

  .sort-icon {
    font-size: 12px;
    color: #888;
  }

  &.asc .sort-icon {
    color: #ff0000;
    content: "↑";
  }

  &.desc .sort-icon {
    color: #ff0000;
    content: "↓";
  }
`;




export default TableHeadSort;
