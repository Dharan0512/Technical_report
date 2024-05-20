import { customStyles } from "./CustomStyles";
import {Select} from "react-select"
export const StatusFilter = ({ statusOptionList, handleChange }) => (
  <Select
    onChange={(newValue, type) => handleChange(newValue, type)}
    options={statusOptionList}
    placeholder={"Select"}
    name="Status"
    isMulti
    isSearchable={false}
    isClearable
    styles={customStyles}
  />
);