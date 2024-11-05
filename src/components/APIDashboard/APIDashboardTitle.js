import React, { memo } from 'react';
import { Row, Col, Button, Card } from 'react-bootstrap';
import {IconArrowLeft, IconInfoCircleFilled} from '@tabler/icons-react'; // Replace with the correct import path
import FilterButton from './FilterButton';
import DownloadDashboardPNG from './downloadDashboardPNG';
import { useNavigate } from 'react-router-dom';

const DashboardTitle = memo(({
  title,
  setFilterTriggerOnce,
  handleClearFilter,
  handleDownload,
  periodText,
  KPIBoxBackLogLoading,
  toBeStartedLoader,
  inProgressLoader,
  blockedLoader,
  cancelledLoader,
  noUpdateLoader,
  newRequestLoader,
  pngLoader,
  filterOff=true,
}) => {
const navigate = useNavigate();
  const handleBack = () => {
        navigate(-1); // Goes back one step in the history stack
    };
  return (
    <div>
      <Row className="Title & Buttons">
        <Col>
        <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
          <div>
            <Button>
              <IconArrowLeft
                onClick={handleBack}
                size={30}
                color="#ff6666"
              />
              Back
            </Button>
          </div>
          <div
            className="text-left"
            style={{
              paddingTop: '20px',
              fontSize: '27px',
              fontWeight: 'bold',
              marginTop: '5px',
            }}
          >
            {title}
          </div>
        </div>
        </Col>

        {filterOff &&
              <>
        <Col>
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              marginTop: '25px',
              marginRight: '18px',
            }}
          >
            <div style={{ marginRight: '12px' }}>
              <FilterButton initalFilterState={() => setFilterTriggerOnce(true)} />
            </div>
            <div style={{ marginRight: '12px' }}>
              <Button
                variant="danger"
                size="lg"
                style={{ fontSize: '16px' }}
                onClick={handleClearFilter}
                disabled={
                  KPIBoxBackLogLoading ||
                  toBeStartedLoader ||
                  inProgressLoader ||
                  blockedLoader ||
                  cancelledLoader ||
                  noUpdateLoader ||
                  newRequestLoader
                }
                >
                Clear
              </Button>
            </div>
            <div>
              <DownloadDashboardPNG
                handleDownload={handleDownload}
                loader={pngLoader}
                />
            </div>
          </div>
        </Col>
                </>
                }
      </Row>
      <div>
        <div
          className="text-left"
          style={{ fontSize: '12px', fontWeight: 'bold', maxWidth: '29%' }}
        >
          <Card className="mb-1" style={{ borderRadius: '8px' }}>
            <Card.Body>
              <Card.Text>
                <div className="d-flex align-items-center">
                  <span className="info-icon">
                    <IconInfoCircleFilled color="#ff6666" size={34} />
                  </span>
                  &nbsp;
                  <span>{periodText}</span>
                </div>
              </Card.Text>
            </Card.Body>
          </Card>
        </div>
      </div>
    </div>
  );
});


export default DashboardTitle