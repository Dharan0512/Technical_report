import React from "react";
import { useState } from "react";
import { useEffect } from "react";
import Select from "react-select";

const customStyles = {
  option: (provided, state) => ({
    ...provided,
    color: state.isFocused && !(state.isSelected)? "white" : "#04246a",
    fontWeight: state.isSelected ? "bold" : "none",
  }),
  singleValue: (provided, state) => ({
    ...provided,
    color: state.isSelected ? "#white" : "#04246a",
  }),
  control: (provided, state) => ({
    ...provided,
    borderColor: "black",
  }),
}

const CascadeSelect = ({ options }) => {
  const [parentValue, setParentValue] = useState(null);
  const [childValue, setChildValue] = useState(null);
  const [childOptions, setChildOptions] = useState([]);

  useEffect(() => {
    if (parentValue) {
      const parentOption = options.find(
        (option) => option.value === parentValue.value
      );
      setChildOptions(parentOption.children);
      setChildValue(null);
    }
  }, [parentValue]);

  return (
    <>
      <Select
        options={options}
        value={parentValue}
        onChange={setParentValue}
        className="visibleInput cascade-margin"
        maxMenuHeight={190}
        styles={customStyles}
        theme={(theme) => ({
          ...theme,
          borderRadius: 0,
          colors: {
            ...theme.colors,
            primary: "#DEEBFF",
            primary25: "#2684FF",
          },
        })}
      />
      {
        <Select
          options={childOptions}
          value={childValue}
          className="visibleInput"
          onChange={setChildValue}
          styles={customStyles}
          maxMenuHeight={190}
          theme={(theme) => ({
            ...theme,
            borderRadius: 0,
            colors: {
              ...theme.colors,
              primary: "#DEEBFF",
              primary25: "#2684FF",
            },
          })}
        />
      }
    </>
  );
};

export default CascadeSelect;