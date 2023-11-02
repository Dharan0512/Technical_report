import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGlobe } from "@fortawesome/free-solid-svg-icons";
import { useAppContext } from "../../../context/appContext";
import UtilsLoader from "../../Common/utilsLoader";
import { useRoadmapContext } from "../../../context/roadmapContext/roadmapContext";
import "../../../assets/css/Roadmap/spinner.css";
const Description = ({
  dt,
  dd,
  link,
  icon = null,
  colsize = 5,
  desc,
  descTitle,
  flag = null,
  ddicon = null,
  success = false,
  warning = false,
  square = false,
  status,
  cIcon,
}) => {
  const { isPartnerLoading, carrierIcon, roadmapInformation } = useRoadmapContext();
  return (
    <>
      {desc && descTitle ? (
        <div className="mb-2">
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
            <div className="d-flex mb-2">
              <dt className={`col-${colsize}`}>{dt}:</dt>
              <dd className={`col-${12 - colsize}`}>
                {cIcon ? (
                  <span className="d-flex flex-row">
                    {carrierIcon.map((id, index) => {
                      return (
                        <img
                          className="w-4 mx-1"
                          key={index}
                          src={`https://niya.cma-cgm.com/images/logo/carrier-logo/icons/h25/${id}.png`}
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
                    ):
                    <div className="d-flex flex-row">

                    <span className={`flag flag-sm flag-country-${roadmapInformation.region.toLowerCase()}`}></span>
                    {/* <span className={`flag flag-sm flag-country-br`}></span> */}
                    <span className="mt-1">&nbsp;&nbsp;{`${flag.split(0, 2)}`}</span>
                    </div>
                ) : null}
                {/* {flag !== "WWW" ?(
                    <span className={`flag flag-sm flag-country-${roadmapInformation.region.toLowerCase()}`}/>
                  ): null
                } */}
                {!success && !warning && !(dd === "GLOBAL") ? dd : null}
                {status ? (
                  <span className={`status status-${status[0]}`}>
                    <strong>{status[1]}</strong>
                  </span>
                ) : null}
                {link ? (
                  <a href="https://localhost:40000/projects/partners/show/200184">
                    {link}
                  </a>
                ) : null}
                {/* {carrier && dd ?
            <span className="d-flex flex-row"> */}
                {/* {img.map((id)=>{
                <ol><img className="w-5 mah-4" src={id}/></ol>
              })} */}
                {/* <img src={"https://niya.cma-cgm.com/images/logo/carrier-logo/icons/h25/0001.png"}></img>
            </span>
            :
            null} */}
              </dd>
            </div>
          {/* ) */}
          {/* } */}
        </>
      )}
    </>
  );
};

export default Description;
