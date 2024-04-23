
import {Select} from "react-select"
export const SortByFilter = ({ SortByData, handleSortBy }) => (
  <Select
    defaultValue={SortByData[2]}
    onChange={(newValue, type) => handleSortBy(newValue, type)}
    options={SortByData}
    placeholder={"sortby.."}
    name="SortBy"
    isSearchable={false}
  />
);