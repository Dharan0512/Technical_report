import React from 'react'
import DatePicker from 'react-date-picker'
const EnrichDatePicker = ({name,handleChange,valueFrom}) => {
  return (
    <>
    <DatePicker
        name={name}
        className={"form-control"}
        onChange={(date)=> handleChange(date)}
        value={valueFrom}
        clearIcon={null}
        required={true}
        showNavigation={true}
        format='dd-MM-yyyy'
        dayPlaceholder="DD"
        monthPlaceholder="MM"
        yearPlaceholder="YYYY"
        locale="en"
        calendarClassName={"custom-calendar"}        
    /> 
    </>
  )
}

export default EnrichDatePicker