import React, { useState } from "react";
import {
  faExpand,
  faRetweet,
  faMinusCircle,
  faPowerOff,
  faCircleStop,
  faBusinessTime,
  faTrophy,
  faFlagCheckered,
  faBarsProgress,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Card, Button } from "react-bootstrap";
import FeaturesEditor from "./FeaturesEditor";
import { useRoadmapContext } from "../../context/roadmapContext/roadmapContext";

export const ExtendRoadmap = () => {
  const [isModal, setIsModal] = useState(false);

  const handleOpenModal = () => {
    setIsModal(()=>true);
  };
  const handleCloseModal = () => {
    setIsModal(()=>false);
  };

  return (
    <>
      <Button
        className="btn-light border-light-2 btn-md mt-1"
        style={{ justifyContent: "start" }}
        onClick={handleOpenModal}
      >
        <a>
          {" "}
          <FontAwesomeIcon icon={faExpand} />
          &nbsp;Extend Roadmap
        </a>
      </Button>
      {/* features editor props
          onclose - close modal
          title = dynamic type for modal
          type = different type of features modal
        */}
      {isModal && (
        <FeaturesEditor
          onClose={handleCloseModal}
          title={"Extend Roadmap"}
          type={"extend"}
        />
      )}
    </>
  );
};

export const UpdateStatus = () => {
  const [isModal, setIsModal] = useState(false);
  const handleOpenModal = () => {
    setIsModal(true);
  };
  const handleCloseModal = () => {
    setIsModal(false);
  };

  return (
    <>
      <Button
        className="btn-light border-light-2 btn-md mt-1"
        style={{ justifyContent: "start" }}
        onClick={handleOpenModal}
      >
        <a>
          {" "}
          <FontAwesomeIcon icon={faRetweet} />
          &nbsp;Update Status
        </a>
      </Button>
      {isModal && (
        <FeaturesEditor
          onClose={handleCloseModal}
          title={"Update Roadmap"}
          type={"update"}
        />
      )}
    </>
  );
};

export const OnholdStatus = () => {
  const [isModal, setIsModal] = useState(false);

  const handleOpenModal = () => {
    setIsModal(true);
  };
  const handleCloseModal = () => {
    setIsModal(false);
  };
  return (
    <>
      <Button
        className="btn-light border-light-2 btn-md mt-1"
        style={{ justifyContent: "start" }}
        onClick={handleOpenModal}
      >
        <a>
          {" "}
          <FontAwesomeIcon icon={faCircleStop} />
          &nbsp;Flag as On-Hold
        </a>
      </Button>
      {isModal && (
        <FeaturesEditor
          onClose={handleCloseModal}
          title={"Flag as on-Hold"}
          type={"on-hold"}
        />
      )}
    </>
  );
};

export const CancelStatus = () => {
  const [isModal, setIsModal] = useState(false);

  const handleOpenModal = () => {
    setIsModal(true);
  };
  const handleCloseModal = () => {
    setIsModal(false);
  };
  return (
    <>
      <Button
        className="btn-light border-light-2 btn-md mt-1 "
        style={{ justifyContent: "start" }}
        onClick={handleOpenModal}
      >
        <a>
          <FontAwesomeIcon icon={faPowerOff} />
          &nbsp;Cancel Roadmap
        </a>
      </Button>
      {isModal && (
        <FeaturesEditor
          onClose={handleCloseModal}
          title={"Cancel Roadmap"}
          type={"cancel"}
        />
      )}
    </>
  );
};
