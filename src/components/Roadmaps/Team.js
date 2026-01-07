import React, { useState } from "react";
import { IconEdit } from "@tabler/icons-react";
import { Card } from "react-bootstrap";
import { useAppContext } from "../../context/appContext";
import { useRoadmapContext } from "../../context/roadmapContext/roadmapContext";
const Team = ({ flag }) => {
  const [isHover, setIsHover] = useState(false);
  // const {roadmapInformation,isLoading} = useAppContext()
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
      <Card
        style={{ height: "120px", position: "relative" }}
        onMouseOver={handleIsHover}
        onMouseOut={handleIsHoverOut}
      >
        <Card.Title className="d-flex flex-row justify-content-between">
          <span>
            <h1>Team</h1>
          </span>
          <span className="pt-1">
            {isHover && (
              <a href="/projects/roadmaps/edit/:id">
                <IconEdit />
              </a>
            )}
          </span>
        </Card.Title>
        {isPartnerLoading ? (
          <div
            style={{
              //   display: "flex",
              // alignItems: "center",
              // justifyContent: "center",
              // minHeight: "0px",
              position: "absolute",
              top: "80%",
              left: "50%",
              transform: "translate(-50%, -50%)",
            }}
          >
            <div class="cp-spinner cp-round"></div>
          </div>
        ) : (
          <>
            <Card.Body className="d-flex flex-row pt-1">
              <span>
                {flag ? (
                  <span
                    className={`flag flag-sm flag-country-${
                      roadmapInformation.teamFlag
                        ? roadmapInformation.teamFlag.toLowerCase()
                        : null
                    }`}
                  />
                ) : null}
              </span>
              <span className="mx-4 mt-1">
                {!isLoading ? (
                  <span
                    dangerouslySetInnerHTML={{
                      __html: `&nbsp;<strong>${roadmapInformation.team}</strong>`,
                    }}
                  />
                ) : (
                  "Loading.."
                )}
              </span>
            </Card.Body>
          </>
        )}
      </Card>
    </>
  );
};

export default Team;
