import React, { useState } from 'react'
import { Button } from 'react-bootstrap'
import { IconPlayerPauseFilled,IconReportAnalytics,IconX,IconMailFilled,IconPlayerPlayFilled   } from '@tabler/icons-react'

const RequestController = ({ type, onChange,isDisabled }) => {
  const getIcon = (requestType) => {
    const icons = {
      onHold: <IconPlayerPauseFilled />,
      cancel: <IconX style={{ strokeWidth: 3 }} />,
      auditLogs: <IconReportAnalytics />,
      emailLogs: <IconMailFilled />,
      resume: <IconPlayerPlayFilled/>
    };
    return icons[requestType] || null;
  };

  const getTooltip = (requestType) => {
    const tooltips = {
      onHold: "Mark as On-Hold",
      cancel: "Cancel Request",
      auditLogs: "Audit Logs",
      emailLogs: "Email Logs",
      resume: "Resume Enrichment Request"
    };
    return tooltips[requestType];
  };

  return (
    <Button
      className="rounded-circle"
      size="lg"
      onClick={onChange}
      data-bs-toggle="tooltip"
      data-bs-placement="bottom"
      title={getTooltip(type)}
      disabled={isDisabled}
    >
      {getIcon(type)}
    </Button>
  );
};

export default RequestController