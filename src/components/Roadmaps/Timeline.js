import React, { useEffect, useState } from "react";
import { Card } from "react-bootstrap";
import { useAppContext } from "../../context/appContext";
import { useRoadmapContext } from "../../context/roadmapContext/roadmapContext";
const data = {
  requestedDate: "2023-04-18",
  validatedDate: "2023-05-01",
  estimatedStartDate: "2023-05-31",
  estimatedEndDate: "2023-08-29",
  initialStartDate: "2023-05-31",
  initialEndDate: "2023-08-29",
};

const TimeLineHeader = ({
  data,
  value,
  complementaryData,
  complementaryValue,
}) => {
  const { isLoading, isPartnerLoading } = useRoadmapContext();
  return (
    <>
      <div className={`d-flex flex-column timeline-square`}>
        <div className="d-inline-flex justify-content-between pt-3 timeline-square-inside">
          <div className="flex-column">
            <h3>{data}:</h3>
          </div>

          <div className="flex-column">
            {isPartnerLoading ? "Loading..." : <b>{value}</b>}
          </div>
        </div>
        {complementaryData && complementaryValue ? (
          <h5 className="mb-0">
            {complementaryValue.length > 1 ? (
              <>
                <div className="d-flex justify-content-between">
                  <div className="flex-column">
                    <b>{complementaryData}:</b>
                  </div>
                  <div className="flex-column">
                    {isLoading ? "Loading..." : <b>{complementaryValue}</b>}
                  </div>
                </div>
              </>
            ) : (
              ""
            )}
          </h5>
        ) : (
          // ""
          ""
        )}
      </div>
    </>
  );
};

const formattedDate = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/ /g, '-').toUpperCase();
const Timeline = () => {
  const { roadmapInformation, isPartnerLoading } = useRoadmapContext();
  useEffect(() => {}, [roadmapInformation]);
  return (
    <>
      <Card>
        <Card.Body>
          <h1>Roadmap Dates</h1>

          {isPartnerLoading ? (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "400px",
              }}
            >
              <div class="cp-spinner cp-round"></div>
            </div>
          ) : (
            <div className="d-flex flex-row">
              <div className="timeline-container">
                <div>
                  <ul className="steps steps-vertical mx-0 pt-2">
                    {/* check with balu bro colors and flow */}

                    <li className={`step-item`} key={data.key}>
                      <TimeLineHeader
                        data={"Req. Date"}
                        value={roadmapInformation.requestedDate}
                      />
                    </li>

                    <li
                      className={`step-item ${
                        roadmapInformation.actualStartDate === "" &&
                        roadmapInformation.status !== "Completed"
                          ? "active"
                          : ""
                      }`}
                      key={data.key}
                    >
                      <TimeLineHeader
                        data={"Validated Date"}
                        value={roadmapInformation.validatedDate}
                      />
                    </li>

                    {/* actual start date  */}

                    {roadmapInformation.actualStartDate !== "" && roadmapInformation.actualStartDate !== formattedDate &&
                    roadmapInformation.status !== "Completed" ? (
                      <>
                        <li className={`step-item active`}>
                          <TimeLineHeader
                            data={"Act. Start Date"}
                            value={roadmapInformation.actualStartDate}
                            complementaryData={"Est. Start Date"}
                            complementaryValue={
                              roadmapInformation.estimatedStartDate
                            }
                          />
                        </li>

                        <li className={`step-item`}>
                          <TimeLineHeader
                            data={"Act. End Date"}
                            value={roadmapInformation.actualEndDate}
                            complementaryData={"Est. End Date"}
                            complementaryValue={
                              roadmapInformation.estimatedEndDate
                            }
                          />
                        </li>
                      </>
                    ) : roadmapInformation.actualStartDate !== "" && roadmapInformation.actualStartDate === formattedDate &&
                    roadmapInformation.status !== "Completed" ? (
                      <>
                        <li className={`step-item active`}>
                          <TimeLineHeader
                            data={"Act. Start Date"}
                            value={roadmapInformation.actualStartDate}
                            complementaryData={"Est. Start Date"}
                            complementaryValue={
                              roadmapInformation.estimatedStartDate
                            }
                          />
                        </li>

                        <li className={`step-item`}>
                          <TimeLineHeader
                            data={"Act. End Date"}
                            value={roadmapInformation.actualEndDate}
                            complementaryData={"Est. End Date"}
                            complementaryValue={
                              roadmapInformation.estimatedEndDate
                            }
                          />
                        </li>
                      </>
                    ) : roadmapInformation.actualEndDate !== "" &&
                      roadmapInformation.status === "Completed" ? (
                      <>
                        <li className={`step-item`}>
                          <TimeLineHeader
                            data={"Act. Start Date"}
                            value={roadmapInformation.actualStartDate}
                            complementaryData={"Ini. Start Date"}
                            complementaryValue={
                              roadmapInformation.initialStartDate
                            }
                          />
                        </li>

                        <li className={`step-item active`}>
                          <TimeLineHeader
                            data={"Act. End Date"}
                            value={roadmapInformation.actualEndDate}
                            complementaryData={"Ini. End Date"}
                            complementaryValue={
                              roadmapInformation.initialEndDate
                            }
                          />
                        </li>
                      </>
                    ) : (
                      <>
                        <li className={`step-item`}>
                          <TimeLineHeader
                            data={"Est. Start Date"}
                            value={roadmapInformation.estimatedStartDate}
                            complementaryData={"Ini. Start Date"}
                            complementaryValue={
                              roadmapInformation.initialStartDate
                            }
                          />
                        </li>

                        <li className={`step-item`}>
                          <TimeLineHeader
                            data={"Est. End Date"}
                            value={roadmapInformation.estimatedEndDate}
                            complementaryData={"Ini. End Date"}
                            complementaryValue={
                              roadmapInformation.initialEndDate
                            }
                          />
                        </li>
                      </>
                    )}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </Card.Body>
      </Card>
    </>
  );
};

export default Timeline;
