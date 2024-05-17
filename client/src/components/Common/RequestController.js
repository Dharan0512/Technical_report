import React, { useState } from 'react'
import { Button } from 'react-bootstrap'
import { IconPlayerPauseFilled,IconReportAnalytics,IconX,IconMailFilled,IconPlayerPlayFilled, IconTrash   } from '@tabler/icons-react'

const RequestController = ({ type, onChange,isDisabled }) => {
  const getIcon = (requestType) => {
    const icons = {
      onHold: <IconPlayerPauseFilled />,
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
      resume: "Resume Enrichment Request",
      delete: "Delete Enrichment Request"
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