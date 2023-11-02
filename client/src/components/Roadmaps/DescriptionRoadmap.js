import React, { useState } from "react";
import { Card } from "react-bootstrap";
import { IconEdit } from "@tabler/icons-react";
import DescriptonList from "../Common/Description/DescriptonList";
import { useAppContext } from "../../context/appContext";
import { useRoadmapContext } from "../../context/roadmapContext/roadmapContext";
const DescriptionRoadmap = () => {
  const [isHover, setIsHover] = useState(false);
  const { roadmapInformation, isLoading, isPartnerLoading } =
    useRoadmapContext();
  const handleIsHover = () => {
    setIsHover(true);
  };
  const handleIsHoverOut = () => {
    setIsHover(false);
  };
  return (
    <>
      <Card onMouseOver={handleIsHover} onMouseOut={handleIsHoverOut}>
        <Card.Title className="d-flex flex-row justify-content-between">
          <div>
            <h1>Description</h1>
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
              minHeight: "25px",
            }}
          >
            <div class="cp-spinner cp-round"></div>
          </div>
        ) : (
          <Card.Body>
            <DescriptonList>
              <p>
                {roadmapInformation.description?roadmapInformation.description: "-"}
              </p>
            </DescriptonList>
          </Card.Body>
        )}
      </Card>
    </>
  );
};

export const Contact = () => {
  const [isHover, setIsHover] = useState(false);
  const { roadmapInformation, isPartnerLoading } = useRoadmapContext();
  const handleIsHover = () => {
    setIsHover(true);
  };
  const handleIsHoverOut = () => {
    setIsHover(false);
  };
  return (
    <Card onMouseOver={handleIsHover} onMouseOut={handleIsHoverOut}>
      <Card.Title className="d-flex flex-row justify-content-between">
        <div>
          <h1>Contact</h1>
        </div>
        <div>
          {isHover && (
            <a href="/projects/roadmaps/edit/:id">
              <IconEdit />
            </a>
          )}
        </div>
      </Card.Title>
      <Card.Body>
        {isPartnerLoading ? (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              minHeight: "25px",
            }}
          >
            <div class="cp-spinner cp-round"></div>
          </div>
        ) : (
          <>{roadmapInformation.contact}</>
        )}
      </Card.Body>
    </Card>
  );
};

export default DescriptionRoadmap;
