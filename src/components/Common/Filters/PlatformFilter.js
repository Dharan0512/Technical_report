
import Select from "react-select";

export const PlatformFilter = ({ suggestions, handleChanges, handleApiType }) => (
  <Select
    onChange={(newValue, type) => handleChanges(newValue, type)}
    onInputChange={(newValue, meta) => handleApiType(newValue, meta, "Platform")}
    options={suggestions}
    placeholder={"Search.."}
    name="PlatformName"
    isSearchable
    isClearable
  />
);