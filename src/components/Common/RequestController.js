import React, { useState } from 'react'
import { Button, OverlayTrigger, Tooltip } from 'react-bootstrap'
import { IconPlayerPauseFilled,IconReportAnalytics,IconX,IconMailFilled,IconPlayerPlayFilled, IconTrash   } from '@tabler/icons-react'

const RequestController = ({ type, onChange,isDisabled }) => {
  const getIcon = (requestType) => {
    const icons = {
      onHold: <IconPlayerPauseFilled/>,
      cancel: <IconX style={{ strokeWidth: 3 }} />,
      auditLogs: <IconReportAnalytics />,
      emailLogs: <IconMailFilled />,
      resume: <IconPlayerPlayFilled/>,
      delete: <IconTrash/>
    };
    return icons[requestType] || null;
  };

  const getTooltip = (requestType) => {
    const tooltips = {
      onHold: "Block Request",
      cancel: "Cancel Request",
      auditLogs: "Audit Logs",
      emailLogs: "Email Logs",
      resume: "Resume Request",
      delete: "Delete Request"
    };
    return tooltips[requestType];
  };
  const renderTooltip = (code) => (
  <Tooltip id={`tooltip-${code}`}>
    {getTooltip(code)}
  </Tooltip>
);

  return (
    <OverlayTrigger key={type} placement="bottom" overlay={renderTooltip(type)}>
    <Button
      className="rounded-circle"
      size="lg"
      onClick={onChange}
      // data-bs-toggle="tooltip"
      // data-bs-placement="bottom"
      // title={getTooltip(type)}
      disabled={isDisabled}
    >
      {getIcon(type)}
    </Button>
    </OverlayTrigger>
  );
};

export default RequestController