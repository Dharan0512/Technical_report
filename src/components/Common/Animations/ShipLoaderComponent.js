
import ShipLoader from '../../../assets/css/Loader/ShipLoader'

const ShipLoaderComponent = (length) => {
  return (
    <>
    <tbody>
    <tr>
      <td colSpan={length} className="p-0">
        <div className="d-flex justify-content-center align-items-center w-100"  style={{
            height: "80vh",           // Adjust height as needed
            backgroundColor: "#f8f9fa", // Light gray background (Bootstrap's bg-light)
            pointerEvents: "none",     // Disable hover interactions
          }}>
          <ShipLoader />
        </div>
      </td>
    </tr>
  </tbody>
    </>
  )
}

export default ShipLoaderComponent