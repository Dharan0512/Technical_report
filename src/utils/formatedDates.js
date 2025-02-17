import React from 'react'
import moment from 'moment/moment'

const formatedDates = () => {
  return (
    <div>formatedDates</div>
  )
}

export const formatISOdate = (inputDate)=>{
    const convertedDate = moment().utc(inputDate).format()
    return convertedDate
}

export const formatUTC = (date)=>{
  const currentTime = new Date()
  const utcDate = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), currentTime.getHours(), currentTime.getMinutes(), currentTime.getSeconds()));
  // console.log("formatutc",date,utcDate)
  return utcDate.toISOString()
}

// get date format to yyyy-mm-dd
export const formatFeatures = (date)=>{
  const currentDate = moment(date).format("yyyy-MM-DD")
  return currentDate.toString()
}

export const formatDateForNewEnrichmentLOA = (date)=>{
  const currentDate = moment(date).format("DD-MM-YYYY")
  return currentDate.toString()
}

// is today date is later to true or false
export const compareDates = (selectedDate,target)=>{
  const dateA = moment(selectedDate,"YYYY-MM-DD")
  const dateB = moment(target,"DD-MMM-YYYY")
  
  const isCheck = dateA.isBefore(dateB)
  // console.log("compareDates",selectedDate,target,isCheck)
  return isCheck 
}


// used in roadmap filters
export const getPreviousDate = (value, type)=>{
  let date
   if(type === "month"){
     date = moment().subtract(value,"months").calendar()
  }
  if(type === "year"){
     date = moment().subtract(value,"year").calendar()
  }
  if(type === "day"){
     date = moment().subtract(value,"days").calendar()
  }
  if(type === "CurrentYearOfFirstDay"){
     date = moment().startOf('year')
  }
  if(type === "CurrentYearOfLastDay"){
     date = moment().endOf('year')
  }
  return moment(date).format("yyyy-MM-DD")
}

export const getNextDate = (value, type)=>{
  let date
    if(type === "month"){
     date = moment().add(value,"months").calendar()
  }
  if(type === "NextYearOfFirstDay"){
     date = moment().add(1,"year").startOf('year')
  }
  if(type === "NextYearOfLastDay"){
     date = moment().add(1,"year").endOf('year')
  }
  return moment(date).format("yyyy-MM-DD")
}

export const formatDate = (date)=>{
  return moment(date).format("yyyy-MM-DD")
}

export const formatDateString = (date,standard=null)=>{
  // const date = ("0" + date.getDate()).slice(-2); // Ensure two digits for day
  const dateDigit = date.getDate()
  const day = dateDigit < 10 ? '0'+dateDigit : dateDigit; 
  const month = date.toLocaleString('default', { month: 'long' }); // Get full month name
  const year = date.getFullYear();
  if(standard){
    return `${day} ${month} ${year}`;
  }else{
    return `${day}${month}${year}`;
  }
}

export const formatMonth = (date)=>{
  const parsedDate = moment(date,"DD-MMM-YYYY")
  return parsedDate.format("DD-MM-YYYY")
}

export const getCurrentDate = (dates=null) => {
  if(!dates){
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0'); // January is 0!
    const yyyy = today.getFullYear();
    return `${yyyy}-${mm}-${dd}`;
  }else{
    const today = new Date(dates);
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0'); // January is 0!
    const yyyy = today.getFullYear();
    return `${yyyy}-${mm}-${dd}`;
  }

};

export const getCurrentMonth = ()=>{
  const currentMonthNumber = new Date();
  const currentMonth = currentMonthNumber.toLocaleString('default', { month: 'long' });
  return currentMonth;
}

export const getCurrentYear = ()=>{
  const currentYear = new Date().getFullYear()
  return currentYear;
}

export const getSelectedMonthLastDate = (year,month)=>{
  const date = new Date(year, month, 0);
  // Return the last date of the current month
  return date.getDate(); 
}

//input => "20-Jan-2020"
//output => "2020-01-20"
export const formatDateForInput = (dateString)=>{
    if (!dateString) return ""; // Handle empty value
  
  const months = {
    Jan: "01", Feb: "02", Mar: "03", Apr: "04", May: "05", Jun: "06",
    Jul: "07", Aug: "08", Sep: "09", Oct: "10", Nov: "11", Dec: "12"
  };

  const [day, month, year] = dateString.split("-");
  return `${year}-${months[month]}-${day.padStart(2, "0")}`; // Convert to YYYY-MM-DD
}
export default formatedDates