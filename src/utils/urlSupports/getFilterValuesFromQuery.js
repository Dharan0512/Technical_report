const getFilterValuesFromQuery = (queryValue="", options, isMulti = false) => {
  if (!queryValue || !options?.length) return isMulti ? [] : null;
  if(!queryValue || queryValue === undefined) return null;
  console.log("queryValue",queryValue);
  let valuesArray;
  if(typeof queryValue === Number){
    valuesArray = isMulti ? queryValue : [queryValue];
  }else{
    valuesArray = isMulti ? String(queryValue)?.split(",") : [queryValue];
  }

  const selected = valuesArray
    .map(val => options.find(opt => opt.value === val || opt.value === Number(val)))
    .filter(Boolean); // remove undefined

  return isMulti ? selected : selected[0] || null;
};



export default getFilterValuesFromQuery;