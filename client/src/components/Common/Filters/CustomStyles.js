export const customStyles = {
    valueContainer: (provided) => ({
      ...provided,
      width: "80px",
      whiteSpace: "nowrap" /* Prevent text from wrapping */,
      overflow: "hidden" /* Hide overflow text */,
      textOverflow: "ellipsis",
    }),
    menu:(provided,state)=>({
      ...provided,
      zIndex:100,
      transition: "background-color 0.3s ease"
    })
  };