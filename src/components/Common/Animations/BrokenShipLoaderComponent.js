import BrokenShipLoader from "../../../assets/css/Loader/BrokenShipLoader"

const BrokenShipLoaderComponent = () => {
  return (
    <>
    <tr>
      <td colSpan={projectsColumnList?.length} className="p-0">
        <div className="d-flex justify-content-center align-items-center w-100"  style={{
            height: "80vh",           // Adjust height as needed
            backgroundColor: "#f8f9fa", // Light gray background (Bootstrap's bg-light)
            pointerEvents: "none",     // Disable hover interactions
          }}>
          <BrokenShipLoader />
        </div>
      </td>
    </tr>
    </>
  )
}

export default BrokenShipLoaderComponent