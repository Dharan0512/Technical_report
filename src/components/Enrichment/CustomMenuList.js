export const CustomMenuList = (props) => {
  const { options, children, getValue } = props;
  const [value] = getValue();
  
  return (
    <div>
      {options.map((option, index) => {
        const isFocused = value ? value.includes(option) : false;
        return (
          <div
            key={index}
            style={{ backgroundColor: isFocused ? "#f0f0f0" : "transparent", cursor: "pointer" }}
            onMouseOver={() => props.selectOption(option)}
            onClick={() => props.setValue(option)}
          >
            {children({ option, index })}
          </div>
        );
      })}
    </div>
  );
};
