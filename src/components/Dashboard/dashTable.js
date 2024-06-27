import React, { useEffect } from "react";
import { Container, Table } from "react-bootstrap";
import { useDashboardContext } from "../../context/dashboardContext/dashboardContext";

const DashTable = ({
  apiUrl,
  heading,
  dataList,
  icon,
  project_id,
  type,
  product,
  partner,
  platform,
  milestone,
  status,
  goliveDate,
}) => {
  console.log("data list dashtable:", dataList);

  useEffect(() => {
    apiUrl();
  }, []);

  useEffect(() => {}, [dataList]);

  return (
    <Container>
       <div style={{ position: 'relative', marginTop: '5px' }}>
      <h3 style={{ fontSize: '12px' }}>{icon}{heading}</h3>
      </div>
      <div style={{ overflowX: "auto" }}>
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>PROJECT_ID</th>
              <th>TYPE</th>
              <th>PRODUCT</th>
              <th>PARTNER</th>
              <th>PLATFORM</th>
              <th>MILESTONE</th>
              <th>STATUS</th>
              <th>GO_LIVE</th>
            </tr>
          </thead>
          <tbody>
            {dataList.length === 0 ? (
              <tr>
                <td colSpan="8">No data</td>
              </tr>
            ) : (
              dataList.map((item, index) => (
                <tr key={index}>
                  <td>{item.projectId}</td>
                  <td>{item.type}</td>
                  <td>{item.product}</td>
                  <td>{item.partner}</td>
                  <td>{item.platform}</td>
                  <td>{item.milestone}</td>
                  <td>{item.status}</td>
                  <td>{item.goliveDate}</td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
      </div>
    </Container>
  );
};

export default DashTable;
