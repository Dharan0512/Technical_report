import React,{useState} from 'react'
import { Form,Card } from 'react-bootstrap'
import DatePicker from "react-date-picker";
import "react-date-picker/dist/DatePicker.css";
import "react-calendar/dist/Calendar.css";
import { useRoadmapContext } from '../../context/roadmapContext/roadmapContext';
import { formatUTC, formatFeatures } from '../../utils/formatedDates';
import { ReactComponent as CustomCalendarIcon } from '../../assets/images/Calendar_logo.svg'
const FeaturesDate_picker = ({commentDate, label,type=null}) => {
  const [value, onChange] = useState(new Date(commentDate));
  const { handleChange } = useRoadmapContext();

  const handleSubmit = (e) => {
    e.preventDefault();
  };
  
  const handleInput = (e) => {
    // console.log("inputData",e)
    onChange(e)
    if(type==="extend"){
      // for extend date format
      handleChange({ name: "selectedDate",value: formatFeatures(e)});
    }else{
      // for others date format
      handleChange({ name: "selectedDate",value: formatUTC(e)});
    }
  };
  return (
      <>
      <Form onSubmit={handleSubmit}>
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
            required={true}
            showNavigation={true}
            format="dd-MM-yyyy"
            dayPlaceholder="DD"
            monthPlaceholder="MM"
            yearPlaceholder="YYYY"
            // formatMonth={handleMonth}
            // showNeighboringMonth={false}
            locale="en"
            calendarPosition={"top"}
            calendarClassName={"custom-calender"}
          />
        </div>
      </Form>
    </>
  )
}

export default FeaturesDate_picker