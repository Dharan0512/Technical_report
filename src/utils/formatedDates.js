
import moment from 'moment/moment'


const formatedDates = () => {
  return (
    <div>formatedDates</div>
  )
}

/**
 * Converts input date to ISO string in UTC
 * ❗ NOTE: moment().utc(inputDate) is unusual usage
 *
 * input  : "2025-01-06"
 * output : "2025-01-06T00:00:00Z" (example, depends on input)
 */
export const formatISOdate = (inputDate)=>{
    const convertedDate = moment().utc(inputDate).format()
    return convertedDate
}

/**
 * Combines given date with current time and converts to UTC ISO string
 *
 * input  : new Date("2025-01-06")
 * output : "2025-01-06T07:45:30.000Z" (example, time depends on current time)
 */
export const formatUTC = (date)=>{
  const currentTime = new Date()
  const utcDate = new Date(
    Date.UTC(
      date.getFullYear(),
      date.getMonth(),
      date.getDate(),
      currentTime.getHours(),
      currentTime.getMinutes(),
      currentTime.getSeconds()
    )
  );
  return utcDate.toISOString()
}

/**
 * Formats date to yyyy-MM-DD
 *
 * input  : "2025-01-06"
 * output : "2025-01-06"
 */
export const formatFeatures = (date)=>{
  const currentDate = moment(date).format("yyyy-MM-DD")
  return currentDate.toString()
}

/**
 * Formats date for Enrichment LOA screen
 *
 * input  : "2025-01-06"
 * output : "06-01-2025"
 */
export const formatDateForNewEnrichmentLOA = (date)=>{
  const currentDate = moment(date).format("DD-MM-YYYY")
  return currentDate.toString()
}

/**
 * Compares two dates
 * Returns true if selectedDate < target
 *
 * input  : selectedDate = "2025-01-01"
 *          target       = "10-Jan-2025"
 * output : true
 */
export const compareDates = (selectedDate,target)=>{
  const dateA = moment(selectedDate,"YYYY-MM-DD")
  const dateB = moment(target,"DD-MMM-YYYY")
  return dateA.isBefore(dateB)
}

/**
 * Gets previous date based on type
 *
 * input  : (1, "month")
 * output : "2024-12-06" (example, depends on today)
 *
 * input  : (1, "year")
 * output : "2024-01-06"
 *
 * input  : (1, "day")
 * output : "2025-01-05"
 *
 * input  : (null, "CurrentYearOfFirstDay")
 * output : "2025-01-01"
 *
 * input  : (null, "CurrentYearOfLastDay")
 * output : "2025-12-31"
 */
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

/**
 * Gets next date based on type
 *
 * input  : (1, "month")
 * output : "2025-02-06"
 *
 * input  : (null, "NextYearOfFirstDay")
 * output : "2026-01-01"
 *
 * input  : (null, "NextYearOfLastDay")
 * output : "2026-12-31"
 */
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

/**
 * Formats date to yyyy-MM-DD
 *
 * input  : new Date("2025-01-06")
 * output : "2025-01-06"
 */
export const formatDate = (date)=>{
  return moment(date).format("yyyy-MM-DD")
}

/**
 * Formats date to readable string
 *
 * input  : new Date("2025-01-06"), standard = true
 * output : "06 January 2025"
 *
 * input  : new Date("2025-01-06"), standard = false
 * output : "06January2025"
 */
export const formatDateString = (date,standard=null)=>{
  const dateDigit = date.getDate()
  const day = dateDigit < 10 ? '0'+dateDigit : dateDigit; 
  const month = date.toLocaleString('default', { month: 'long' });
  const year = date.getFullYear();
  if(standard){
    return `${day} ${month} ${year}`;
  }else{
    return `${day}${month}${year}`;
  }
}

/**
 * Converts DD-MMM-YYYY to DD-MM-YYYY
 *
 * input  : "20-Jan-2020"
 * output : "20-01-2020"
 */
export const formatMonth = (date)=>{
  const parsedDate = moment(date,"DD-MMM-YYYY")
  return parsedDate.format("DD-MM-YYYY")
}

/**
 * Gets current date or formatted date from input
 *
 * input  : null
 * output : "2025-01-06"
 *
 * input  : "2024-12-25"
 * output : "2024-12-25"
 */
export const getCurrentDate = (dates=null) => {
  const today = dates ? new Date(dates) : new Date();
  const dd = String(today.getDate()).padStart(2, '0');
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const yyyy = today.getFullYear();
  return `${yyyy}-${mm}-${dd}`;
};

/**
 * Gets current month name
 *
 * output : "January"
 */
export const getCurrentMonth = ()=>{
  return new Date().toLocaleString('default', { month: 'long' });
}

/**
 * Gets current year
 *
 * output : 2025
 */
export const getCurrentYear = ()=>{
  return new Date().getFullYear()
}

/**
 * Gets last date of selected month
 *
 * input  : (2025, 2)
 * output : 28
 */
export const getSelectedMonthLastDate = (year,month)=>{
  const date = new Date(year, month, 0);
  return date.getDate(); 
}

/**
 * Converts DD-MMM-YYYY to YYYY-MM-DD
 *
 * input  : "20-Jan-2020"
 * output : "2020-01-20"
 */
export const formatDateForInput = (dateString)=>{
  if (!dateString) return "";

  const months = {
    Jan: "01", Feb: "02", Mar: "03", Apr: "04", May: "05", Jun: "06",
    Jul: "07", Aug: "08", Sep: "09", Oct: "10", Nov: "11", Dec: "12"
  };

  const [day, month, year] = dateString.split("-");
  return `${year}-${months[month]}-${day.padStart(2, "0")}`;
}

export const getTodayDate = () => {
  return moment().format("DD-MMM-YYYY");
};

export default formatedDates