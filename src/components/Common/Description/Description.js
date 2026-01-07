import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGlobe } from "@fortawesome/free-solid-svg-icons";
import { useAppContext } from "../../../context/appContext";
import UtilsLoader from "../../Common/utilsLoader";
import { useRoadmapContext } from "../../../context/roadmapContext/roadmapContext";
import "../../../assets/css/Roadmap/spinner.css";
import { REDIRECTDOMAIN } from "../../../context/globalContext/redirectContext";
import styled from "styled-components";
const currentDomain = REDIRECTDOMAIN;
const Description = ({
  dt,
  dd,
  link,
  url,
  icon = null,
  colsize = 6,
  desc,
  descTitle,
  flag = null,
  ddicon = null,
  success = false,
  warning = false,
  square = false,
  status,
  cIcon,
  prefix = false,
}) => {
  const { isPartnerLoading, carrierIcon, roadmapInformation } = useRoadmapContext();
  return (
    <>
      {desc && descTitle ? (
        <div className="mb-2 lh-lg">
          {icon ? icon : null}
          {<span dangerouslySetInnerHTML={{ __html: `&nbsp;${descTitle}` }} />}
          {flag ? (
            <span className={`flag flag-sm flag-country-${flag} mx-2`} />
          ) : null}
          {
            <span
              dangerouslySetInnerHTML={{
                __html: `&nbsp;<strong>${desc}</strong>`,
              }}
            />
          }
        </div>
      ) : (
        <>
          {/* {isPartnerLoading ? (
            <div>
              <div className="cp-spinner cp-round"></div>
            </div>
          ) :  */}
          {/* ( */}
            <div className="d-flex mb-2 lh-lg">
              <DescriptionTermWrapper className={`col-${colsize} d-flex align-items-center`}>
                <span className="text-align-center">{dt} :</span></DescriptionTermWrapper>
              <DescriptionDetailsWrapper className={`col-${12 - colsize}`}>
                {cIcon ? (
                  <span className="d-flex flex-row">
                    {carrierIcon.map((id, index) => {
                      return (
                        <img
                          className="w-4 mx-1"
                          key={index}
                          src={`https://${currentDomain}/images/logo/carrier-logo/icons/h25/${id}.png`}
                        />
                      );
                    })}
                  </span>
                ) : null}
                {/* {flag === "www" ? (
                  <>
                    <div className="d-flex flex-row">
                      <span
                        className={`flag flag-sm flag-country-${flag.toLowerCase()} me-2`}
                      ></span>
                      <span className="mt-1">{flag.split(0, 2)}</span>
                    </div>
                  </>
                ) : null} */}
                {square && (
                  // <span className="desc-square" style={{backgroundColor: `${square}`}}>
                  //   <i className="fa fa-square"></i>
                  // </span>
                  <div
                    className="desc-square"
                    style={{ backgroundColor: `${square}` }}
                  />
                )}
                {success ? (
                  <span className={`text-success`}>
                    {ddicon ? (
                      <FontAwesomeIcon icon={ddicon} size="lg" />
                    ) : null}
                    &nbsp;{dd}
                  </span>
                ) : null}
                {warning ? (
                  <span className="text-warning">
                    {ddicon ? (
                      <FontAwesomeIcon icon={ddicon} size="lg" />
                    ) : null}
                    &nbsp;{dd}
                  </span>
                ) : null}
                {flag ? (
                  flag === "WWW"?(
                    <span>
                    <FontAwesomeIcon icon={faGlobe} size="lg" />
                  </span>
                    )
                    :
                    <div className="d-flex flex-row">
                      <span className={`flag flag-sm flag-country-${flag.toLowerCase()}`}></span>
                      <span className="mt-1">&nbsp;&nbsp;{`${flag.toUpperCase().split(0, 2)}`}</span>
                    </div>
                ) : null}
                {!success && !warning && !(dd === "GLOBAL") ? <span className="d-inline mt-1">{dd}</span> : null}
                {status ? (
                  <div className="mt-1">
                  <span className={`status status-${status[0]}`}>
                    <span>{status[1]}</span>
                  </span>
                  </div>
                ) : null}
                {link ? (
                  <a href={url}>
                    {link}
                  </a>
                ) : null}
               
              </DescriptionDetailsWrapper>
            </div>
          {/* ) */}
          {/* } */}
        </>
      )}
    </>
  );
};

const DescriptionTermWrapper = styled.dt`
  color: var(--theme-blue-hover);
  /* dynamic  */
  font-size: 14px;
`
const DescriptionDetailsWrapper = styled.dd`
  /* color: rgb(24,36,51); */
  color: inherit;
`

export default Description;
