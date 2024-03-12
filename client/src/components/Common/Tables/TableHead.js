import React from "react";

const TableHead = ({ props }) => {
  return (
    <>
      <thead
        style={{
          position: "sticky",
          top: "0",
          zIndex: "9",
          background: "white",
        }}
      >
        <tr>
          {props.map((data, index) => {
            return <th key={index}>{data}</th>;
          })}
        </tr>
      </thead>
    </>
  );
};

export default TableHead;
