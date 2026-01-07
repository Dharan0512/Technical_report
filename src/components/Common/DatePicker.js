import React, { useEffect, useState } from "react";
import { Form, Card } from "react-bootstrap";
import DatePicker from "react-date-picker";
import "react-date-picker/dist/DatePicker.css";
import "react-calendar/dist/Calendar.css";
import { useRoadmapContext } from "../../context/roadmapContext/roadmapContext";
import { formatUTC } from "../../utils/formatedDates";
import { ReactComponent as CustomCalendarIcon } from '../../assets/images/Calendar_logo.svg'
const Date_Picker = ({ commentDate,label }) => {
  // const [value, onChange] = useState(formatISOdate(commentDate));
  const [value, onChange] = useState(new Date(commentDate));
  const { handleChange } = useRoadmapContext();
  // const [selectedMonth, setSelectedMonth] = useState(new Date());

  // const formatDate = (date) => {
  //   const options = { day: '2-digit', month: 'short', year: 'numeric' };
  //   return date.toLocaleDateString('en', options);
  // };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleChange({name: "selectedDate", value: formatUTC(e)});
  };
  const handleInput = (e) => {
    // const format = moment.utc(e).add(1,'day').format()           

    // console.log("format", format);
    onChange(e)
  };

  return (
    <>
      <Form onSubmit={handleSubmit} className="mt-3">
        <Form.Group className="mb-3" controlId="datepicker2"></Form.Group>
        <Form.Label>{label}</Form.Label>
        <div className="input-icon">
          <DatePicker
            className={"form-control"}
            onChange={(date) => handleInput(date)}
            autoFocus={true}

            // onSelect={(date)=>onChange(date)}
            value={value}
            clearIcon={null}
            calendarIcon={<CustomCalendarIcon/>}
            clearAriaLabel={null}
            // prev2Label={null}
            // next2Label={null}
            format="dd-MM-yyyy"
            dayPlaceholder="DD"
            monthPlaceholder="MM"
            yearPlaceholder="YYYY"
            required={true}
            showNavigation={true}
            // formatMonth={handleMonth}
            // showNeighboringMonth={false}
            locale="en"
            // calendarClassName={"custom-calender"}
          />

        </div>
      </Form>
    </>
  );
};

export default Date_Picker;
