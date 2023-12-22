import React, { useState } from 'react';
import { Row, Col } from 'react-bootstrap';

const DandD= () => {
 const [disabledWidgets, setDisabledWidgets] = useState([
    'Widget1',
    'Widget2',
    'Widget3',
  ]);

  const [enabledWidgets, setEnabledWidgets] = useState([
    'Widget4',
    'Widget5',
    'Widget6',
  ]);

  const handleSort = (draggedIndex, newIndex, sourceContainer) => {
    const sourceWidgets = sourceContainer === 'disabled' ? disabledWidgets : enabledWidgets;
    const targetWidgets = sourceContainer === 'disabled' ? enabledWidgets : disabledWidgets;

    const draggedWidget = sourceWidgets[draggedIndex];

    // Remove from source
    sourceWidgets.splice(draggedIndex, 1);

    // Add to target at newIndex
    targetWidgets.splice(newIndex, 0, draggedWidget);

    setDisabledWidgets([...disabledWidgets]);
    setEnabledWidgets([...enabledWidgets]);
  };

  return (
    <Row className="d-flex align-items-center">
      <Col className="disabled-container">
        <h4>Disabled Widgets</h4>
        {disabledWidgets.map((widget, index) => (
          <div
            key={index}
            draggable
            onDragStart={(e) => {
              e.dataTransfer.setData('text/plain', index.toString());
              e.dataTransfer.setData('sourceContainer', 'disabled');
            }}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              const draggedIndex = parseInt(e.dataTransfer.getData('text/plain'), 10);
              const sourceContainer = e.dataTransfer.getData('sourceContainer');

              // Check if dragging from right to left
              if (sourceContainer === 'enabled') {
                handleSort(draggedIndex, disabledWidgets.length, 'disabled');
              }
            }}
          >
            <span>{widget.toUpperCase()}</span>
          </div>
        ))}
      </Col>
      <Col className="enabled-container">
        <h4>Enabled Widgets</h4>
        {enabledWidgets.map((widget, index) => (
          <div
            key={index}
            draggable
            onDragStart={(e) => {
              e.dataTransfer.setData('text/plain', index.toString());
              e.dataTransfer.setData('sourceContainer', 'enabled');
            }}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              const draggedIndex = parseInt(e.dataTransfer.getData('text/plain'), 10);
              const sourceContainer = e.dataTransfer.getData('sourceContainer');

              // Check if dragging from left to right
              if (sourceContainer === 'disabled') {
                handleSort(draggedIndex, enabledWidgets.length, 'enabled');
              }
            }}
          >
            <span>{widget.toUpperCase()}</span>
          </div>
        ))}
      </Col>
    </Row>
  ); 
};

export default DandD;
