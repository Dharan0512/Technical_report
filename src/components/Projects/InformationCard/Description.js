import React from "react";
import CustomRow from "../../Common/BootStrap/Row";
import CustomCol from "../../Common/BootStrap/Col";
import PropTypes from "prop-types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IconPencil, IconTag } from "@tabler/icons-react";
import { faGlobe } from "@fortawesome/free-solid-svg-icons";
import { REDIRECTDOMAIN } from "../../../context/globalContext/redirectContext";
import { handleStatus } from "../../Enrichment/utils";
const currentDomain = REDIRECTDOMAIN;

const Tags = ({ tags }) => {
  return (
    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
      {tags.map((tag, index) => (
        <span
          key={index}
          style={{
            backgroundColor: '#e2f0fb',
            color: '#0a5d9d',
            padding: '4px 15px',
            borderRadius: '9999px',
            fontSize: '13px',
            fontWeight: 500,
            border: '1px solid #b3d7f2',
            whiteSpace: 'nowrap',
            lineHeight: '20px',
          }}
        >
          {tag}
        </span>
      ))}
    </div>
  );
};

const Description = ({ dt, dd, status, flag, testId,carrier=null,tags,isHover=false,onTagsEdit,link }) => {
  return (
    <CustomRow className="mb-3" data-testid={testId}>
      <CustomCol xs={4} md={5} lg={5} xl={5} xxl={5} className="lh-2">
        {/* <span style={{ fontWeight: "600", userSelect: "none",fontSize:"11px" }}>{dt}:</span> */}
        <dt>{dt}:</dt>
      </CustomCol>
      <CustomCol xs={8} md={5} lg={7} xl={7} xxl={7} className="lh-2">
        {status ? (
          <div className="d-flex align-items-center">
            {/* <IconCircleFilled className={`text-${status} me-1`} size={10} /> */}
            <span>{handleStatus(status)}</span>
          </div>
        ) : flag ? (
          <div className="d-flex align-items-center">
            {flag === "www"? (
              <>
              <FontAwesomeIcon icon={faGlobe} size="lg" />
              &nbsp;
              <span style={{ fontWeight: "300" }}>{dd}</span>
              </>
            ) :(
              <>
            <span className={`me-1 flag flag-sm flag-country-${flag}`}></span>
            <span style={{ fontWeight: "300" }}>{dd}</span>
              </>
            )}
          </div>
        ) : tags ? (
          <span className="d-flex flex-row justify-content-between">
            <span>
              <Tags tags={tags}/>
            </span>
            {isHover && (
            <span>
              <IconPencil size={22} className="icon-hightlight cursor-pointer" onClick={onTagsEdit}/>
            </span>
            )}
          </span>
        ) : carrier ? (
            <span className="d-flex flex-row">
                    {carrier && carrier?.map((id, index) => {
                      return (
                        <img
                          className="w-4 mx-1"
                          key={index}
                          src={`https://${currentDomain}/images/logo/carrier-logo/icons/h25/${id}.png`}
                        />
                      );
                    })}
                  </span>
        ) : link ? (
          <span>
            <a href={`https://${currentDomain}/v2/b2b-onboarding/show/${link}`} className="link-opacity-100">{link}</a>
          </span>
        ) : (
          <span style={{ fontWeight: "300" }}>
            {dd || "-"}
          </span>
        )}
      </CustomCol>
    </CustomRow>
  );
};

Description.propTypes = {
  dt: PropTypes.string.isRequired,
  dd: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  status: PropTypes.array,
  flag: PropTypes.string,
  testId: PropTypes.string,
};

export default Description;