
import {Select} from "react-select"
import DatePicker from "react-date-picker";
export const DateFilter = ({ sortDateDefault, selected, handleSortDateChange, handleFromDateInput, handleToDateInput, valueFrom, valueTo }) => (
  <>
    <Select
      styles={customStyles}
      onChange={(newValue, type) => handleSortDateChange(newValue, type)}
      options={sortDateDefault}
      placeholder={"Select."}
      name="sortDate"
      isClearable
      isSearchable={false}
    />
    {selected && (
      <>
        <DatePicker
          name="sortDate"
          className={"form-control"}
          onChange={(date, v) => handleFromDateInput(date)}
          value={valueFrom}
          clearIcon={null}
          required={true}
          showNavigation={true}
          format="dd-MM-yyyy"
          dayPlaceholder="DD"
          monthPlaceholder="MM"
          yearPlaceholder="YYYY"
          locale="en"
          calendarClassName={"custom-calendar"}
        />
        <DatePicker
          name="sortDate"
          className={"form-control"}
          onChange={(date) => handleToDateInput(date)}
          value={valueTo}
          clearIcon={null}
          required={true}
          showNavigation={true}
          format="dd-MM-yyyy"
          dayPlaceholder="DD"
          monthPlaceholder="MM"
          yearPlaceholder="YYYY"
          locale="en"
          calendarClassName={"custom-calendar"}
          //   disabled={showToDate}
        />
      </>
    )}
  </>
);