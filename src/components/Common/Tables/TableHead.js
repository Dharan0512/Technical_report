import React from "react";
import { handleHeaderWidth } from "../utils/handleHeaderWidth";

const TableHead = ({ props, tableType}) => {
  return (
    <>
      <thead
        style={{
          position: "sticky",
          top: "0",
          zIndex: "9",
          background: "transparent",
        }}
        id="header"
      >
        <tr role="row">
          {props.map((data, index) => {
            return <th key={index}
            scope="col"
            className="text-center sorting header"
                        tabIndex="0"
                        // style={
                        //   data === "Lead" ? { zIndex: 1 } : { zIndex: 0 }
                        // }
                        // style={data === 'Name' ? { width: '200px', zIndex: 1 } : { zIndex: 0 }}
                        style={handleHeaderWidth(data,tableType)}
            >{data}
            </th>;
          })}
        </tr>
      </thead>
    </>
  );
};

export default TableHead;
