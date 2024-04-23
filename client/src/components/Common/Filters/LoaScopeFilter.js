import {Select} from "react-select"
export const LoaScopeFilter = ({ loaScopeOptionList, handleChange }) => (
  <Select
    onChange={(newValue, type) => handleChange(newValue, type)}
    options={loaScopeOptionList}
    placeholder={"Select."}
    name="LoaScope"
    isClearable
    isSearchable={false}
  />
);