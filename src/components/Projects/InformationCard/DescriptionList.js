import PropTypes from "prop-types";
const DescriptionList = ({ children, className }) => {
  return <div className={`px-3 py-2 ${className || ""}`}>{children}</div>;
};

DescriptionList.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
};

export default DescriptionList;