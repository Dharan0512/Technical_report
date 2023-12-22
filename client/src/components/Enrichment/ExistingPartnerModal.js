import React,{useEffect,useState} from "react";
import { Modal, Table, Button } from "react-bootstrap";
import { useEnrichmentContext } from "../../context/enrichmentContext/enrichmentContext";
import { IconCircleXFilled } from "@tabler/icons-react";

const ExistingPartnerModal = ({ onClose, data }) => {
  const { showAlert, alertMsg,platformInformationById,displayPlatformDetailsById,platformDetailsFill,platformDetailsCount } = useEnrichmentContext();
  const [existingData, setExistingData] = useState(platformDetailsFill)
  const handleViewEnrichmentPartners = (e)=>{
    displayPlatformDetailsById(e.target.id)
  }
  useEffect(()=>{
    console.log("platformInformationById",platformInformationById,existingData,platformDetailsFill,platformDetailsCount,data)
    setExistingData(platformDetailsFill)
  },[data])
  return (
    <div>
      <Modal
        show
        onHide={onClose}
        style={{ marginTop: "80px", height: "100%", width: "100%" }}
        size="lg"
      >
        {/* <Modal.Header> */}
          <div className="d-flex mt-4 justify-content-between">
            <div></div>
            <div>
              <h2>Existing Partners</h2>
            </div>
            <div className="ml-5">
              <IconCircleXFilled
                onClick={() => onClose()}
                size={30}
                id="close-btn"
              />
            </div>
          </div>
        {/* </Modal.Header> */}
        <Modal.Body>
          <Table className="table-vcenter mt-3">
            <thead>
            <tr>
              <th>NAME</th>
              <th>Platform Code</th>
              <th>Status</th>
            </tr>
            </thead>
            <tbody>
              {existingData.map(
                (platform, index) => {
                  console.log("contact", platform);
                  return (
                    <tr key={platform.id}>
                      <td>{platform.name}</td>
                      <td>{platform.applicativePartnerCode}</td>
                      <td>{platform.status}</td>
                      <div className="d-flex flex-row-reverse justify-content-evenly">
                      <td><Button id={platform.id} className="btn btn-primary btn-sm">Select</Button></td>
                      <td><Button id={platform.id} className="btn btn-primary btn-sm" onClick={(e)=>handleViewEnrichmentPartners(e)}>View</Button></td>
                      </div>
                    </tr>
                  );
                }
              )}
            </tbody>
          </Table>
        </Modal.Body>
        <Modal.Footer>
          <Button onClick={() => onClose()} variant="secondary">No match Found/Cancel</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default ExistingPartnerModal;
