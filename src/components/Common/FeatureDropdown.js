import React, { useState } from "react";
import { Form } from "react-bootstrap";
import { useRoadmapContext } from "../../context/roadmapContext/roadmapContext";
const FeatureDropdown = ({
  disabled = null,
  isvalid = null,
  isinvalid = null,
  type,
}) => {
  const { roadmapInformation, handleChange } = useRoadmapContext();
  const [selectedOption, setSelectedOption] = useState("");
  const options = ["update", "on-hold", "cancel"];
  const handleSelectOption = (e) => {
    setSelectedOption(e.target.value);
    handleChange({ name: "selectStatusId", value: e.target.value });
  };
  // console.log("selectedOption", selectedOption);
  return (
    <>
      <Form>
        <Form.Label>
          {type === "on-hold" || type === "cancel"
            ? "Responsible Party*"
            : "Select Status*"}
        </Form.Label>
        <Form.Group>
          <Form.Control
            type="dropdown"
            size="lg"
            placeholder="Search..."
            className={`form-select ${isvalid ? "is-valid" : ""} ${
              isinvalid ? "is-invalid" : ""
            }`}
            disabled={disabled}
            as="select"
            value={selectedOption}
            // onChange={(e)=>{setSelectedOption(e.target.value)}}
            onChange={handleSelectOption}
          >
            {options.map((option) => {
              if (option === "update" && type === "update") {
                if (roadmapInformation.status === "In-Progress") {
                  return (
                    <>
                      <option value="null">-- Select Status--</option>
                      <option className="_options" value={"28"}>
                        {"Go-Live"}
                      </option>
                      <option className="_options" value={"40"}>
                        {"Completed"}
                      </option>
                    </>
                  );
                }
                if (
                  roadmapInformation.status === "Validated" ||
                  roadmapInformation.status === "On-Hold"
                ) {
                  return (
                    <>
                      <option value="">-- Select Status--</option>
                      // BUG
                      <option className="_options" value={"20"}>{"In-Progress"}</option>
                    </>
                  );
                }
                if (roadmapInformation.status === "Go-live") {
                  return (
                    <>
                      <option value="">-- Select Status--</option>
                      <option className="_options" value={"40"}>
                        {"Completed"}
                      </option>
                    </>
                  );
                }
              }
              if (option === "on-hold" && type === "on-hold") {
                return (
                  <>
                    <option value="null">-- Select Party --</option>
                    <option value="C">Customer</option>
                    <option value="E">E-Commerce</option>
                    <option value="G">Global Accounts</option>
                    <option value="I">IT</option>
                    <option value="O">Others</option>
                    <option value="P">Platform</option>
                  </>
                );
              }

              if (option === "cancel" && type === "cancel") {
                return (
                  <>
                    <option value="null">-- Select Party --</option>
                    <option value="C">Customer</option>
                    <option value="E">E-Commerce</option>
                    <option value="G">Global Accounts</option>
                    <option value="I">IT</option>
                    <option value="O">Others</option>
                    <option value="P">Platform</option>
                  </>
                );
              }
              //   return <option className="_options">{name.value}</option>;
            })}
          </Form.Control>
        </Form.Group>
        {/* <Form.Group className="mb-3" controlId="formBasicCheckbox2">
                  <Select options={options} isMulti={true} />
                </Form.Group> */}
      </Form>
    </>
  );
};

export default FeatureDropdown;
