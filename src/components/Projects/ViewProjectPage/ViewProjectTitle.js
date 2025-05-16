import React, { useEffect } from "react";
import { Button } from "react-bootstrap";
import "./ViewProject.css";
import CustomCard, { CustomCardBody } from "../../Common/BootStrap/Card";
import { Link, useNavigate } from "react-router-dom";
import {
  IconCopyPlus,
  IconDeviceImacCode,
  IconList,
} from "@tabler/icons-react";
import { useProjectContext } from "../../../context/projectContext/projectContext";
import SkeletonLoading from "../../Common/SkeletonLoading";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGlobe } from "@fortawesome/free-solid-svg-icons";
import styled from "styled-components";
import EditProjectForm from "../Form/EditProjectForm";
import RequestController from "../../Common/RequestController";
import { useAuthValidator } from "../../../utils/validators";
import LogsModal from "../../Common/LogsModal";
import ReasonModal from "./ReasonModel";
import { useBoardingContext } from "../../../context/customerOnboardingContext/onBoardingContext";

const ViewProjectTitle = ({
  title,
  id,
  product,
  flag,
  loader,
  requestInformation,
  partnerInformation,
  milestoneInformation,
}) => {

  const hasEDIGoLive = milestoneInformation[milestoneInformation?.length -2]?.inprogress === "Y"
  const hasEDIGoLiveCompleted = milestoneInformation[milestoneInformation?.length -2]?.completed === "Y"
  const isEDIProject = requestInformation?.channel?.id === "EDI"
  const [showModal, setShowModal] = React.useState(false);
  const [duplicateForm, setDuplicateForm] = React.useState(false);
  const projectId = id?.split(" - ")[1];
  const [emailLogModal, setEmailLogModal] = React.useState(false);
  const [auditLogModal, setAuditLogModal] = React.useState(false);

  const [modalConfig, setModalConfig] = React.useState({
    type: "",
    reason: "",
    data: {},
    ids: {},
  });
  const { hasAnyPermission } = useAuthValidator();
  const hasProjectFullAccess = hasAnyPermission(["PROJECTS_FULLACCESS"]);
  const DeleteAccess = hasAnyPermission(["PROJECTS_MANAGER", "SUPER-USER"]);
  const projectContext = useProjectContext();
  const navigate = useNavigate();
  const onboardingContext = useBoardingContext();
  const projectServices = {
    projectRequestBlock: projectContext.projectRequestBlock,
    projectRequestUnBlock: projectContext.projectRequestUnBlock,
    projectRequestCancel: projectContext.projectRequestCancel,
    deleteProjectRequest: projectContext.projectRequestDelete,
    getAllRequestsReasonType: onboardingContext.getAllRequestsReasonType,
  };
  const auditHeadData = [
    "EVENT ID",
    "EVENT CATEGORY",
    "EVENT",
    "IP",
    "USER",
    "CREATED AT",
    "DATA",
    "",
  ];
  const emailHeadData = [
    "ID",
    "SUBJECT",
    "EMAIL TO",
    "EMAIL CC",
    "SENT",
    "UPDATED AT",
  ];

  const handleOpenModal = (type, reason, data = {}, ids = {}) => {
    setModalConfig({
      type,
      reason,
      data,
      ids,
    });
    setShowModal(true);
  };

  const handleDuplicateProjectsOpen = () => {
    setDuplicateForm(true);
  };
  const handleDuplicateProjectsClose = () => {
    setDuplicateForm(false);
  };

  const handleTitle = (title) => {
    if (title?.length > 15) {
      return (
        <TooltipWrapper>
          {title?.substring(0, 15) + "..."}
          <Tooltip>{title} /</Tooltip>
        </TooltipWrapper>
      );
    } else {
      return title;
    }
  };

  const handleProduct = (product) => {
    if (product?.length > 15) {
      const getInitials = (str) => {
        return str
          .split(" - ")
          .map((word) => word.charAt(0))
          .join("")
          .toUpperCase();
      };
      return (
        <TooltipWrapper>
          {getInitials(product)}
          <Tooltip>{product}</Tooltip>
        </TooltipWrapper>
      );
      // return product?.substring(0, 15) + "...";
    } else {
      return product;
    }
  };
  const validFlags = {
    ae: ".flag-country-ae",
    af: ".flag-country-af",
    ag: ".flag-country-ag",
    ai: ".flag-country-ai",
    am: ".flag-country-am",
    ao: ".flag-country-ao",
    aq: ".flag-country-aq",
    ar: ".flag-country-ar",
    as: ".flag-country-as",
    at: ".flag-country-at",
    au: ".flag-country-au",
    aw: ".flag-country-aw",
    ax: ".flag-country-ax",
    az: ".flag-country-az",
    ba: ".flag-country-ba",
    bb: ".flag-country-bb",
    be: ".flag-country-be",
    bf: ".flag-country-bf",
    bg: ".flag-country-bg",
    bh: ".flag-country-bh",
    bi: ".flag-country-bi",
    bj: ".flag-country-bj",
    bl: ".flag-country-bl",
    bm: ".flag-country-bm",
    bn: ".flag-country-bn",
    bo: ".flag-country-bo",
    "bq-bo": ".flag-country-bq-bo",
    br: ".flag-country-br",
    bs: ".flag-country-bs",
    bt: ".flag-country-bt",
    bv: ".flag-country-bv",
    bw: ".flag-country-bw",
    by: ".flag-country-by",
    bz: ".flag-country-bz",
    ca: ".flag-country-ca",
    cc: ".flag-country-cc",
    cd: ".flag-country-cd",
    cf: ".flag-country-cf",
    cg: ".flag-country-cg",
    ch: ".flag-country-ch",
    ci: ".flag-country-ci",
    ck: ".flag-country-ck",
    cl: ".flag-country-cl",
    cm: ".flag-country-cm",
    cn: ".flag-country-cn",
    co: ".flag-country-co",
    cr: ".flag-country-cr",
    cu: ".flag-country-cu",
    cv: ".flag-country-cv",
    cw: ".flag-country-cw",
    cx: ".flag-country-cx",
    cy: ".flag-country-cy",
    cz: ".flag-country-cz",
    de: ".flag-country-de",
    dj: ".flag-country-dj",
    dk: ".flag-country-dk",
    dm: ".flag-country-dm",
    do: ".flag-country-do",
    dz: ".flag-country-dz",
    ec: ".flag-country-ec",
    ee: ".flag-country-ee",
    eg: ".flag-country-eg",
    eh: ".flag-country-eh",
    er: ".flag-country-er",
    es: ".flag-country-es",
    et: ".flag-country-et",
    eu: ".flag-country-eu",
    fi: ".flag-country-fi",
    fj: ".flag-country-fj",
    fk: ".flag-country-fk",
    fm: ".flag-country-fm",
    fo: ".flag-country-fo",
    fr: ".flag-country-fr",
    ga: ".flag-country-ga",
    gb: ".flag-country-gb",
    "gb-eng": ".flag-country-gb-eng",
    "gb-nir": ".flag-country-gb-nir",
    "gb-sct": ".flag-country-gb-sct",
    "gb-wls": ".flag-country-gb-wls",
    gd: ".flag-country-gd",
    ge: ".flag-country-ge",
    gf: ".flag-country-gf",
    gg: ".flag-country-gg",
    gh: ".flag-country-gh",
    gi: ".flag-country-gi",
    gl: ".flag-country-gl",
    gm: ".flag-country-gm",
    gn: ".flag-country-gn",
    gp: ".flag-country-gp",
    gq: ".flag-country-gq",
    gr: ".flag-country-gr",
    gs: ".flag-country-gs",
    gt: ".flag-country-gt",
    gu: ".flag-country-gu",
    gw: ".flag-country-gw",
    gy: ".flag-country-gy",
    hk: ".flag-country-hk",
    hm: ".flag-country-hm",
    hn: ".flag-country-hn",
    hr: ".flag-country-hr",
    ht: ".flag-country-ht",
    hu: ".flag-country-hu",
    id: ".flag-country-id",
    ie: ".flag-country-ie",
    il: ".flag-country-il",
    im: ".flag-country-im",
    in: ".flag-country-in",
    io: ".flag-country-io",
    iq: ".flag-country-iq",
    ir: ".flag-country-ir",
    is: ".flag-country-is",
    it: ".flag-country-it",
    je: ".flag-country-je",
    jm: ".flag-country-jm",
    jo: ".flag-country-jo",
    jp: ".flag-country-jp",
    ke: ".flag-country-ke",
    kg: ".flag-country-kg",
    kh: ".flag-country-kh",
    ki: ".flag-country-ki",
    km: ".flag-country-km",
    kn: ".flag-country-kn",
    kp: ".flag-country-kp",
    kr: ".flag-country-kr",
    kw: ".flag-country-kw",
    ky: ".flag-country-ky",
    kz: ".flag-country-kz",
    la: ".flag-country-la",
    lb: ".flag-country-lb",
    lc: ".flag-country-lc",
    li: ".flag-country-li",
    lk: ".flag-country-lk",
    lr: ".flag-country-lr",
    ls: ".flag-country-ls",
    lt: ".flag-country-lt",
    lu: ".flag-country-lu",
    lv: ".flag-country-lv",
    ly: ".flag-country-ly",
    ma: ".flag-country-ma",
    mc: ".flag-country-mc",
    md: ".flag-country-md",
    me: ".flag-country-me",
    mf: ".flag-country-mf",
    mg: ".flag-country-mg",
    mh: ".flag-country-mh",
    mk: ".flag-country-mk",
    ml: ".flag-country-ml",
    mm: ".flag-country-mm",
    mn: ".flag-country-mn",
    mo: ".flag-country-mo",
    mp: ".flag-country-mp",
    mq: ".flag-country-mq",
    mr: ".flag-country-mr",
    ms: ".flag-country-ms",
    mt: ".flag-country-mt",
    mu: ".flag-country-mu",
    mv: ".flag-country-mv",
    mw: ".flag-country-mw",
    mx: ".flag-country-mx",
    my: ".flag-country-my",
    mz: ".flag-country-mz",
    na: ".flag-country-na",
    nc: ".flag-country-nc",
    ne: ".flag-country-ne",
    nf: ".flag-country-nf",
    ng: ".flag-country-ng",
    ni: ".flag-country-ni",
    no: ".flag-country-no",
    np: ".flag-country-np",
    nr: ".flag-country-nr",
    nu: ".flag-country-nu",
    nz: ".flag-country-nz",
    om: ".flag-country-om",
    pa: ".flag-country-pa",
    pe: ".flag-country-pe",
    pf: ".flag-country-pf",
    pg: ".flag-country-pg",
    ph: ".flag-country-ph",
    pk: ".flag-country-pk",
    pl: ".flag-country-pl",
    pm: ".flag-country-pm",
    pn: ".flag-country-pn",
    pr: ".flag-country-pr",
    ps: ".flag-country-ps",
    pt: ".flag-country-pt",
    pw: ".flag-country-pw",
    py: ".flag-country-py",
    qa: ".flag-country-qa",
    re: ".flag-country-re",
    ro: ".flag-country-ro",
    rs: ".flag-country-rs",
    ru: ".flag-country-ru",
    rw: ".flag-country-rw",
    sa: ".flag-country-sa",
    sb: ".flag-country-sb",
    sc: ".flag-country-sc",
    sd: ".flag-country-sd",
    se: ".flag-country-se",
    sg: ".flag-country-sg",
    sh: ".flag-country-sh",
    si: ".flag-country-si",
    sj: ".flag-country-sj",
    sk: ".flag-country-sk",
    sl: ".flag-country-sl",
    sm: ".flag-country-sm",
    sn: ".flag-country-sn",
    so: ".flag-country-so",
    sr: ".flag-country-sr",
    ss: ".flag-country-ss",
    st: ".flag-country-st",
    sv: ".flag-country-sv",
    sx: ".flag-country-sx",
    sy: ".flag-country-sy",
    sz: ".flag-country-sz",
    tc: ".flag-country-tc",
    td: ".flag-country-td",
    tf: ".flag-country-tf",
    tg: ".flag-country-tg",
    th: ".flag-country-th",
    tj: ".flag-country-tj",
    tk: ".flag-country-tk",
    tl: ".flag-country-tl",
    tm: ".flag-country-tm",
    tn: ".flag-country-tn",
    to: ".flag-country-to",
    tr: ".flag-country-tr",
    tt: ".flag-country-tt",
    tv: ".flag-country-tv",
    tw: ".flag-country-tw",
    tz: ".flag-country-tz",
    ua: ".flag-country-ua",
    ug: ".flag-country-ug",
    um: ".flag-country-um",
    us: ".flag-country-us",
    uy: ".flag-country-uy",
    uz: ".flag-country-uz",
    va: ".flag-country-va",
    vc: ".flag-country-vc",
    ve: ".flag-country-ve",
    vg: ".flag-country-vg",
    vi: ".flag-country-vi",
    vn: ".flag-country-vn",
    vu: ".flag-country-vu",
    wf: ".flag-country-wf",
    ws: ".flag-country-ws",
    ye: ".flag-country-ye",
    za: ".flag-country-za",
    zm: ".flag-country-zm",
    zw: ".flag-country-zw",
  };

  const getFlagCode = (value) => {
    if (!value) return null;

    if (!value) return null;
    const code = value.toLowerCase();
    return validFlags[code] ? code : null;
  };
  const handleFlag = (flag) => {
    if (flag === "WWW") {
      return <FontAwesomeIcon icon={faGlobe} size="lg" />;
    }
    const code = getFlagCode(flag);
    if (!code) {
      return <span>{flag}</span>;
    } else {
      return (
        <>
          <span className={`me-1 flag flag-sm flag-country-${code}`}></span>
          <span>{flag}</span>
        </>
      );
    }
  };

  const handleAuditLinks = () => {
    setAuditLogModal(true);
    // getOnboardingAuditLogs({id},"0-7")
  };
  const handleEmail = () => {
    setEmailLogModal(true);
    //  getOnboardingEmailLogs({id},"0-7")
  };

  useEffect(() => {
    if (
      onboardingContext?.setColor === "green" &&
      onboardingContext?.isProjectBlockLoading
    ) {
      setShowModal(false);
    }
  }, [onboardingContext?.setColor]);
  useEffect(() => {
    if (projectContext?.alertMsg[0] === "Project Deleted Successfully") {
      navigate("/v2/projects");
    }
  }, [projectContext?.alertMsg]);
  return (
    <>
      {showModal && (
        <ReasonModal
          show={showModal}
          onClose={() => setShowModal(false)}
          type={modalConfig.type}
          reason={modalConfig.reason}
          data={modalConfig.data}
          ids={modalConfig.ids}
          services={projectServices}
          module="project"
          context={projectContext}
          isLoading={loader}
          requestInformation={requestInformation}
        />
      )}
      {duplicateForm && (
        <EditProjectForm
          handleClose={() => handleDuplicateProjectsClose()}
          onSubmit={() => {}}
          show={duplicateForm}
          isDuplicateProjectForm={true}
        />
      )}
      {auditLogModal && (
        // productAuditLogsList
        <LogsModal
          onClose={() => setAuditLogModal(false)}
          title={"AUDIT LOGS"}
          header={auditHeadData}
          handleApi={projectContext.displayProjectAuditLogsDetails}
          type={"audit"}
          loading={projectContext.isLogsDetailsLoading}
          isProjectModule={true}
        />
      )}
      {/* productEmailLogsList */}
      {emailLogModal && (
        <LogsModal
          onClose={() => setEmailLogModal(false)}
          title={"EMAIL LOGS"}
          header={emailHeadData}
          handleApi={projectContext.displayProjectEmailLogsDetails}
          type={"email"}
          loading={projectContext.isLogsDetailsLoading}
          isProjectModule={true}
        />
      )}
      <CustomCard
        className="d-flex title-align"
        id="enrichmentPageTitle"
        style={{ height: "80px",fontSize:"1rem" }}
        xs={12}
        md={12}
        lg={12}
        xl={12}
        xxl={12}
      >
        {/* {loader ? (
           <SkeletonLoading
              count={1}
              height={60}
              style={{ marginTop: "0.6rem", marginLeft: "0px" }}
              baseColor={"#f0f0f0"}
              highlightColor={"#e0e0e0"}
            />
        ) : ( */}
        <CustomCardBody>
          <div className="d-flex justify-content-between align-items-center mt-1 flex-wrap">
            <div className="d-flex align-items-center flex-grow-1" style={{ minWidth: 0 }}>
              <div className="project-icon me-2 flex-shrink-0" style={{ flexShrink: 0, width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <IconDeviceImacCode color="#BD0000" size={40} />
              </div>
              <h1 className="mb-0 text-navy text-truncate"  style={{ minWidth: 0, flexGrow: 1, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
                

                {id} / {product} / {partnerInformation?.partner} - &nbsp;
                {/* <div className="d-flex align-items-center"> */}
                {handleFlag(flag)}
                {/* </div> */}
                
              </h1>
            </div>
            <div
              className="d-flex justify-content-between align-items-center d-flex flex-wrap justify-content-end align-items-center gap-2 button-group-wrapper"
              style={{ gap: "0px 10px" }}
            >
              {requestInformation?.status?.value === "Blocked" ? (
                <RequestController
                  type={"resume"}
                  onChange={() =>
                    handleOpenModal(
                      "Resume",
                      "UnBlock",
                      {},
                      { reqId: projectId }
                    )
                  }
                  isDisabled={!hasProjectFullAccess}
                />
              ) : requestInformation?.status?.value === "Cancelled" ||
                requestInformation?.status?.value === "Completed" || hasEDIGoLive || hasEDIGoLiveCompleted ? (
                <RequestController
                  type={"onHold"}
                  onChange={() =>
                    handleOpenModal(
                      "Block",
                      "Block",
                      {},
                      { reqId: projectId, id: "weather" }
                    )
                  }
                  isDisabled={true}
                />
              ) : (
                <RequestController
                  type={"onHold"}
                  onChange={() =>
                    handleOpenModal(
                      "Block",
                      "Block",
                      {},
                      { reqId: projectId, id: "weather" }
                    )
                  }
                  isDisabled={
                    !hasProjectFullAccess ||
                    requestInformation?.status?.value === "Cancelled" ||
                    requestInformation?.status?.value === "Completed" || hasEDIGoLive
                  }
                />
              )}
              {requestInformation?.status === "Cancelled" ||
              requestInformation?.status === "Completed" || hasEDIGoLive || hasEDIGoLiveCompleted? (
                <RequestController
                  type={"cancel"}
                  onChange={() =>
                    handleOpenModal(
                      "Cancell",
                      "Cancel",
                      {},
                      { reqId: projectId }
                    )
                  }
                  isDisabled={true}
                />
              ) : (
                <RequestController
                  type={"cancel"}
                  onChange={() =>
                    handleOpenModal(
                      "Cancell",
                      "Cancel",
                      {},
                      { reqId: projectId }
                    )
                  }
                  isDisabled={
                    requestInformation?.status?.value === "Cancelled" ||
                    requestInformation?.status?.value === "Completed"
                  }
                />
              )}

              <RequestController
                type={"auditLogs"}
                onChange={handleAuditLinks}
              />
              <RequestController type={"emailLogs"} onChange={handleEmail} />
              {DeleteAccess &&  (
                <RequestController
                  type={"delete"}
                  onChange={() =>
                    handleOpenModal(
                      "Delete",
                      "Delete",
                      { projectId: projectId },
                      { reqId: projectId }
                    )
                  }
                  isDisabled={!hasProjectFullAccess || requestInformation?.status?.value === "Completed" || hasEDIGoLiveCompleted}
                />
              )}

              <Button
                className="btn btn-block"
                size="xl"
                variant="warning"
                onClick={handleDuplicateProjectsOpen}
              >
                <IconCopyPlus size={20} />
                <span className="px-1">Duplicate Projects</span>
              </Button>
              <Link to={"/v2/projects"}>
                <Button className="btn btn-block" size="xl">
                  <IconList size={20} />
                  <span className="px-1">Manage Projects</span>
                </Button>
              </Link>
            </div>
          </div>
        </CustomCardBody>
        {/* )} */}
      </CustomCard>
    </>
  );
};

const TooltipWrapper = styled.span`
  position: relative;
  display: inline-block;

  &:hover > div {
    visibility: visible;
    opacity: 1;
  }
`;

const Tooltip = styled.div`
  visibility: hidden;
  background-color: grey;
  font-size: 14px;
  color: black;
  text-align: center;
  padding: 0 2px;
  border-radius: 4px;
  position: absolute;
  bottom: 150%;
  left: 0;
  z-index: 1;
  opacity: 0;
  transition: opacity 0.3s ease;
`;

export default ViewProjectTitle;
