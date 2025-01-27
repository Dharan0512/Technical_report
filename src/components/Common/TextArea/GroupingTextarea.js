import React from 'react'

const GroupingTextarea = ({
  width = "400px",
  height = "110px",
  className = "form-control",
  name = "textarea",
  onChange,
  value,
  placeholder = "Enter text here...",
  isDisabled=false
}) => {
return (
    <textarea
      style={{ width, height }}
      className={className}
      name={name}
      onChange={onChange}
      value={value}
      placeholder={placeholder}
      disabled={isDisabled}
    ></textarea>
  );
}

export default GroupingTextarea