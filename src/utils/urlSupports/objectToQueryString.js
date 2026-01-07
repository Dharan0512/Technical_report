 const objectToQueryString = (obj)=> {
     const queryString = Object.keys(obj)
        .map(key => {
            const value = obj[key];
            // Encode only if it's not already a comma-separated string
            return `${encodeURIComponent(key)}=${typeof value === 'string' && value.includes(',')
                ? value  // Leave as is if it includes commas
                : encodeURIComponent(value)}`;  // Otherwise, encode normally
        })
        .join('&');
    
    return queryString;
}

export default objectToQueryString