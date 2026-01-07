import {Select} from "react-select"
export const PartnerFilter = ({ suggestions, handleChanges, handleApiType }) => (
  <Select
    onChange={(newValue, type) => handleChanges(newValue, type)}
    onInputChange={(newValue, meta) => handleApiType(newValue, meta, "Partner")}
    options={suggestions}
    placeholder={"Search.."}
    name="CustomerName"
    isSearchable
    isClearable
  />
);

