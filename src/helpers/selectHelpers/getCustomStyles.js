import React from 'react';
import {components} from 'react-select'
// project list page column filter
export const getListFilterCustomStyles = {
  container: (provided) => ({
    ...provided,
    fontSize: "11px",
    minHeight: "32px",
    height: "32px",
    maxHeight: "32px",
  }),
  input: (provided) => ({
    ...provided,
    margin: 0,
    padding: 0,
    fontSize: '11px',
    // Important: ensures input is always visible
    position: "relative",
    opacity: 1,
    zIndex: 1,
    height: "100%",
  }),
  menu: (provided) => ({
    ...provided,
    maxHeight: "300px",
    overflowY: "auto",
    width: "auto",
    minWidth: "180px",
    maxWidth: "400px",
    zIndex: 10,
    whiteSpace: 'nowrap',
    textAlign: "left",
    fontSize: "11px"
  }),
  menuList: (provided) => ({
    ...provided,
    '::-webkit-scrollbar': {
      width: '4px',
    },
    '::-webkit-scrollbar-track': {
      background: '#f1f1f1',
    },
    '::-webkit-scrollbar-thumb': {
      background: '#888',
    },
  }),
  placeholder: (provided) => ({
    ...provided,
    fontSize: "11px",
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    // color: '#6c757d',
  }),
  option: (provided, state) => ({
    ...provided,
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    backgroundColor: state.isSelected ? "#e6f0fa" : provided.backgroundColor,
    color: state.isSelected ? "#04246a" : provided.color,
    fontWeight: state.isSelected ? "600" : "normal",
    padding: "8px 12px",
    fontSize: "11px",
    cursor: "pointer",
    '&:hover': {
      backgroundColor: '#f0f8ff',
    }
  }),
  // Still hiding the multi-value elements since we're showing our own counter
  multiValue: () => ({
    display: 'none',
  }),
  multiValueLabel: () => ({
    display: 'none',
  }),
  multiValueRemove: () => ({
    display: 'none',
  }),
  dropdownIndicator: () => ({
    display: "none",
  }),
  indicatorSeparator: () => ({
    display: "none",
  }),
    clearIndicator: (provided) => ({
  ...provided,
  padding: 0,
  marginLeft: 'auto',
  marginRight: '4px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#999',
  cursor: 'pointer',
  ':hover': {
    color: '#000',
  },
}),
control: (provided, state) => ({
  ...provided,
  minHeight: "30px",
  height: "32px",
  maxHeight: "32px",
  fontSize: "11px",
  borderColor: state.isFocused ? "#90b5e2" : provided.borderColor,
  boxShadow: state.isFocused
    ? "0 0 0 0.25rem rgba(32, 107, 196, 0.25)"
    : provided.boxShadow,
  display: "flex", // Make sure layout is flex
  alignItems: "center",
  paddingRight: "4px", // Space for X button
}),
valueContainer: (provided) => ({
  ...provided,
  padding: "0 6px",
  minHeight: "32px",
  maxHeight: "32px",
  display: "flex",
  fontSize: "11px",
  alignItems: "center",
  flex: 1,
  overflow: "hidden",
  flexWrap: "nowrap",
}),

};

export const getListFilterValueContainerStyles = ({ children, ...props }) => {
  const { getValue, hasValue, selectProps } = props;
  const selectedValues = getValue();
  const count = selectedValues.length;
  const menuIsOpen = selectProps.menuIsOpen;

  // Find input node to render
  const inputChild = React.Children.toArray(children).find(
    (child) => React.isValidElement(child) && child.type?.name === "Input"
  );

  return (
    <components.ValueContainer {...props}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          flex: 1,
          minWidth: 0, // enables ellipsis
        }}
      >
        {/* Show count only when menu is closed */}
        {!menuIsOpen && hasValue && count > 0 && (
          <span
            style={{
              marginRight: 6,
              fontSize: 12,
              color: "#04246a",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              display: "block",
              minWidth: 0,
              flex: 9,
            }}
            title={count === 1 ? selectedValues[0].label : `${count} items`}
          >
            {count === 1 ? selectedValues[0].label : `${count} items`}
          </span>
        )}
        {/* Always show input */}
        {inputChild}
      </div>
    </components.ValueContainer>
  );
};