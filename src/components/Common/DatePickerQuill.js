import React from 'react'
import DatePicker from 'react-date-picker'
import 'react-date-picker/dist/DatePicker.css'
// import 'react-calender/dist/Calender.css'
import "./Calender.css"
import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCalendarDays } from '@fortawesome/free-solid-svg-icons'
import { useRoadmapContext } from '../../context/roadmapContext/roadmapContext'
import { formatUTC } from '../../utils/formatedDates'
const DatePickerQuill = () => {
    const [value,onChange] = useState(new Date())
    const {handleChange} = useRoadmapContext()

    const handleSubmit = (e)=>{
      e.preventDefault()
    }
    const handleInput = (e)=>{
      // console.log('quill',e,value)
      onChange(e)
      handleChange({name: "selectedDate",value: formatUTC(e)})
    }
  return (
    <>
      <div className='d-flex flex-row'>
        <FontAwesomeIcon icon={faCalendarDays} style={{color: "#2c497d",}} size='xl' className='mt-1'/>
        
        <DatePicker
            className={"form-control date-picker"}
            onChange={(date)=>handleInput(date)}
            value={value}
            clearIcon={null}
            calendarIcon={null}
            clearAriaLabel={null}
            prev2Label={null}
            next2Label={null}
            format='dd-MM-yyyy'
            locale='en'
            onSubmit={handleSubmit}
            />
      </div>
    </>
  )
}

export default DatePickerQuill