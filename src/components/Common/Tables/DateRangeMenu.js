import React, { useState, useEffect, useRef } from "react";


const DateRangeMenu = ({props,style,fromDateValue,toDateValue,fromDateName="fromDate",toDateName="toDate",typeName="updatedAt"}) => {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const fromDateRef = useRef(null);
  const toDateRef = useRef(null);

  const handleDateChange = (type, value) => {
    if (type === "fromDate" || type === "milestoneFromDate") {
      setFromDate(value);
    } else if (type === "toDate" || type === "milestoneToDate") {
      setToDate(value);
    }

    // Keep the dropdown open after selection
    // props.selectProps.toggleMenu(true);

    // Send selected data to parent
    props(
  {
    value: value,
    label: value,
  },
  {
    action: "select-option",
    option: {
      label: `${fromDate || 'From'} - ${type === 'to' ? value : toDate || 'To'}`,
      value: { fromDate: type === 'from' ? value : fromDate, toDate: type === 'to' ? value : toDate },
    },
    name: type
  },
  typeName
);
  };

  // Prevent menu from closing when clicking inside the menu
  const handleMenuClick = (e) => {
    e.stopPropagation();
  };

  return (
    <div
      onMouseDown={handleMenuClick} // Prevents dropdown from closing
      style={style}
    >
      {/* From Date */}
      <div style={{ marginBottom: "12px" }}>
        <label style={{textAlign:"left", fontSize: "14px", fontWeight: "500", color: "#333", marginBottom: "3px", display: "block" }}>
          From Date :
        </label>
        <input
          ref={fromDateRef}
          type="date"
          value={fromDate || fromDateValue}
          onChange={(e) => handleDateChange(fromDateName, e.target.value)}
          onMouseDown={(e) => e.preventDefault()} // Prevents closing on click
          placeholder=""
          style={{
            width: "100%",
            padding: "6px 10px",
            border: "1px solid #ccc",
            borderRadius: "6px",
            fontSize: "14px",
            backgroundColor: "#fff",
          }}
        />
      </div>

      {/* To Date */}
      <div>
        <label style={{textAlign:"left", fontSize: "14px", fontWeight: "500", color: "#333", marginBottom: "3px", display: "block" }}>
          To Date :
        </label>
        <input
          ref={toDateRef}
          type="date"
          value={toDate || toDateValue}
          onChange={(e) => handleDateChange(toDateName, e.target.value)}
          onMouseDown={(e) => e.preventDefault()} // Prevents closing on click
        //   disabled={!fromDate} // Disable if From Date is not selected
          style={{
            width: "100%",
            padding: "6px 10px",
            border: "1px solid #ccc",
            borderRadius: "6px",
            fontSize: "14px",
            backgroundColor: !fromDate ? "#f0f0f0" : "#fff",
          }}
        />
      </div>
    </div>
  );
};

export default DateRangeMenu;
