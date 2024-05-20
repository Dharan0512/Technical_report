import React, { useState } from "react";
import { Card, Row, Col } from "react-bootstrap";
import { IconEdit } from "@tabler/icons-react";
import { faChevronCircleRight } from "@fortawesome/free-solid-svg-icons";
import Description from "../Common/Description/Description";
import DescriptonList from "../Common/Description/DescriptonList";
import { useRoadmapContext } from "../../context/roadmapContext/roadmapContext";
const RoadmapInformation = () => {
  const [isHover, setIsHover] = useState(false);
  // const {roadmapInformation} = useAppContext()
  const { roadmapInformation, isPartnerLoading } = useRoadmapContext();
  const handleIsHover = () => {
    setIsHover(true);
  };
  const handleIsHoverOut = () => {
    setIsHover(false);
  };
  return (
    <Card
      style={{ width: "100%", marginRight: "1rem" }}
      onMouseOver={handleIsHover}
      onMouseOut={handleIsHoverOut}
    >
      <Card.Title className="d-flex flex-row justify-content-between">
        <div>
          <h1>Roadmap Information</h1>
        </div>
        <div>
          {isHover && (
            <a href="/projects/roadmaps/edit/:id">
              <IconEdit />
            </a>
          )}
        </div>
      </Card.Title>
      {isPartnerLoading ? (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: "150px",
          }}
        >
          <div class="cp-spinner cp-round"></div>
        </div>
      ) : (
        <Card.Body>
          <DescriptonList>
            <Row>
              <Col>
                <Description dt={"Roadmap ID"} dd={roadmapInformation.id} />
                <Description
                  dt={"Project Type"}
                  dd={roadmapInformation.projectType}
                />
                {/* <Description
              dt={"Status"}
              dd={roadmapInformation.status}
              ddicon={faFlagCheckered}
              success="true"
              /> */}
                <Description
                  dt={"Priority"}
                  dd={roadmapInformation.priority}
                  warning="true"
                  ddicon={faChevronCircleRight}
                />{" "}
                {/*BUG*/}
                <Description
                  dt={"Product"}
                  dd={roadmapInformation.product}
                  square={roadmapInformation.productColor}
                />{" "}
                {/*BUG*/}
                <Description
                  dt={"Source Id"}
                  dd={roadmapInformation.sourceId}
                />
              </Col>
              <Col>
                <Description dt={"Channel"} dd={roadmapInformation.channel} />
                <Description
                  dt={"Channel-Type"}
                  dd={roadmapInformation.channelType}
                />
                {roadmapInformation.channelType == "Direct" ? (
                  <Description dt={"Third Party"} link={"-"} />
                ) : (
                  <Description
                    dt={"Platform"}
                    link={roadmapInformation.platform}
                  />
                )}
                <Description dt={"Carrier"} cIcon={"true"} />
                <Description dt={"Region"} flag={roadmapInformation.region} />
              </Col>
            </Row>
          </DescriptonList>
        </Card.Body>
      )}
    </Card>
  );
};

export default RoadmapInformation;
