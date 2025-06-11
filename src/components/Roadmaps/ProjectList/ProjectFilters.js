import React, { useState, useEffect } from "react";
import { Card } from "react-bootstrap";
import Select from "react-select";
import { Container, Row, Col } from "react-bootstrap";
import { useRoadmapContext } from "../../../context/roadmapContext/roadmapContext";


const ProjectFilters = ({projectChannel=true}) => {
  const defaultOption = { value: "", label: "-" };
  const [selectedOption, setSelectedOption] = useState(null);
  const [filterType, setFilterType] = useState(null);
  const [inputValue, setInputValue] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const {
    projectListFilterOption,
    projectFilterType,
    projectFilterPriorites,
    projectFilterProducts,
    projectFilterChannel,
    projectFilterStatus,
    projectFilterMilestone,
    // filters
    ProjectSearchFilter,
    projectFilterPartner,
    isProjectFilterLoading,
    // test
    handleChangeFilter,
  } = useRoadmapContext();

  // const ProjectTypes = projectFilterType.map((id)=>{
  //     return { value: id.id, label: id.name, order: id.order}
  // })
  const ProjectTypes = [
    defaultOption,
    ...projectFilterType.map((id) => ({
      value: id.id,
      label: id.name,
      order: id.order,
    })),
  ];

  const ProjectPriorities = [
    defaultOption,
    ...projectFilterPriorites.map((id) => {
      return { value: id.id, label: id.name };
    }),
  ];
  const ProjectProducts = [
    defaultOption,
    ...projectFilterProducts.map((id) => {
      return { value: id.id, label: id.name };
    }),
  ];
  const ProjectChannel = [
    defaultOption,
    ...projectFilterChannel.map((id) => {
      return { value: id.id, label: id.name };
    }),
  ];
  const ProjectStatus = [
    defaultOption,
    ...projectFilterStatus.map((id) => {
      return { value: id.id, label: id.name };
    }),
  ];
  const ProjectMilestone = [
    defaultOption,
    ...projectFilterMilestone.map((id) => {
      return { value: id.id, label: id.name };
    }),
  ];
  const ProjectPartnerSuggestions = projectFilterPartner.map((id) => {
    return { value: id.id, label: id.name };
  });

  const handleChange = (newValue, type) => {
    const typeName = "";
    if (type.name === "status" || type.name === "milestone") {
    }
    // handleChangeFilter({value: type.action === "clear"?"":type.name !== 'status' || type.name !== 'milestone'?typeof(newValue.value) === 'number'?newValue.label: newValue.value, type: type.name: ""})
    handleChangeFilter({
      value:
        type.action === "clear"
          ? ""
          : type.name === "status" || type.name === "milestone"
          ? newValue.value
          : typeof newValue.value === "number"
          ? newValue.label
          : newValue.value,
      type: type.name,
    });
  };
  // console.log("projectListSelectedOption",projectListSelectedOption,projectListQuery)

  const handleApiType = (input, meta, type) => {
    setFilterType(type);
    setInputValue(input);
    if (input.length >= 3) {
      ProjectSearchFilter(inputValue, filterType);
      // handleChange(inputValue,type)
    }
  };


  useEffect(() => {
    if (inputValue.length >= 3) {
      setSuggestions(ProjectPartnerSuggestions);
    }
    if (inputValue.length < 3) {
      setSuggestions([]);
    }
  }, [inputValue, isProjectFilterLoading]);
  return (
    <>
      <Card>
        <Card.Body className="mt-2">
          <Container className="custom-container project-list">
            <Row>
              <Col>Type</Col>
              <Col>Product</Col>
              {
              projectChannel && (
              <Col>Channel</Col>
                )}
              <Col>Status</Col>
              <Col>Milestone</Col>
              <Col>Plaform</Col>
              <Col>Partner</Col>
            </Row>
            <Row>
              <Col>
                <Select
                classNamePrefix="react-select"
                  defaultValue={defaultOption}
                  // onChange={(value)=>setSelectedOption(value)}
                  onChange={(newValue, type) => handleChange(newValue, type)}
                  options={ProjectTypes}
                  placeholder={"Type"}
                  name="type"
                />
              </Col>
              {/* <Col>
                <Select
                  defaultValue={selectedOption}
                  onChange={setSelectedOption}
                  options={ProjectPriorities}
                  placeholder={"Priorities"}
                />
              </Col> */}
              <Col>
                <Select
                classNamePrefix="react-select"
                  defaultValue={defaultOption}
                  onChange={(newValue, type) => handleChange(newValue, type)}
                  options={ProjectProducts}
                  placeholder={"Product"}
                  name="product"
                />
              </Col>
              {
                projectChannel && (
                  <Col>
                <Select
                classNamePrefix="react-select"
                  defaultValue={defaultOption}
                  onChange={(newValue, type) => handleChange(newValue, type)}
                  options={ProjectChannel}
                  placeholder={"Channel"}
                  name={"channel"}
                  />
              </Col>
                  )
                }
              <Col>
                <Select
                classNamePrefix="react-select"
                  defaultValue={defaultOption}
                  onChange={(newValue, type) => handleChange(newValue, type)}
                  options={ProjectStatus}
                  placeholder={"Status"}
                  name={"status"}
                />
              </Col>
              <Col>
                <Select
                classNamePrefix="react-select"
                  defaultValue={defaultOption}
                  onChange={(newValue, type) => handleChange(newValue, type)}
                  options={ProjectMilestone}
                  placeholder={"Milestone"}
                  name={"milestone"}
                />
              </Col>
              {/* Get the values through the filters */}
              <Col>
                <Select
                classNamePrefix="react-select"
                  defaultValue={selectedOption}
                  // onChange={setSelectedOption}
                  onChange={(newValue, type) => handleChange(newValue, type)}
                  onInputChange={(newValue, meta) =>
                    handleApiType(newValue, meta, "Platform")
                  }
                  // onInputChange={(newValue)=>setInputValue(newValue)}
                  options={suggestions}
                  placeholder={"search.."}
                  name="platform"
                  isClearable
                  isSearchable
                />
              </Col>
              <Col>
                <Select
                classNamePrefix="react-select"
                  defaultValue={selectedOption}
                  onChange={(newValue, type) => handleChange(newValue, type)}
                  onInputChange={(newValue, meta) =>
                    handleApiType(newValue, meta, "Partner")
                  }
                  options={suggestions}
                  placeholder={"search.."}
                  name="partner"
                  isClearable
                />
              </Col>
              {/* test */}
            </Row>
          </Container>
        </Card.Body>
      </Card>
    </>
  );
};

export default ProjectFilters;
