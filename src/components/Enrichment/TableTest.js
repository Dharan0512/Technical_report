import React from 'react';
import roadmapList from "../../utils/roadmapList.json"
const TableTest = () => {
  return (
    <div className="row">
      <div className="col-sm-12">
        <table id="enrichTable" className="table card-table table-vcenter table-hover table-sm dataTable table-bordered" role="grid" aria-describedby="ProjectsTable_info">
          <caption></caption>
          <thead>
            <tr role="row">
              <th scope="col" className="text-center sorting" tabIndex="0" aria-controls="ProjectsTable" rowspan="1" colspan="1" aria-label="Lead: activate to sort column ascending" style={{ width: '33.1719px' }}>ID</th>
              <th scope="col" className="text-center sorting" tabIndex="0" aria-controls="ProjectsTable" rowspan="1" colspan="1" aria-label="Lead: activate to sort column ascending" style={{ width: '33.1719px' }}>CRM ID</th>
              <th scope="col" className="text-center sorting" tabIndex="0" aria-controls="ProjectsTable" rowspan="1" colspan="1" aria-label="Lead: activate to sort column ascending" style={{ width: '33.1719px' }}>PARTNER</th>
              <th scope="col" className="text-center sorting" tabIndex="0" aria-controls="ProjectsTable" rowspan="1" colspan="1" aria-label="Lead: activate to sort column ascending" style={{ width: '33.1719px' }}>COUNTRY</th>
              <th scope="col" className="text-center sorting" tabIndex="0" aria-controls="ProjectsTable" rowspan="1" colspan="1" aria-label="Lead: activate to sort column ascending" style={{ width: '33.1719px' }}>ECOM RO</th>
              <th scope="col" className="text-center sorting" tabIndex="0" aria-controls="ProjectsTable" rowspan="1" colspan="1" aria-label="Lead: activate to sort column ascending" style={{ width: '33.1719px' }}>REQ NO</th>
              <th scope="col" className="text-center sorting" tabIndex="0" aria-controls="ProjectsTable" rowspan="1" colspan="1" aria-label="Lead: activate to sort column ascending" style={{ width: '33.1719px' }}>STATUS</th>
              <th scope="col" className="text-center sorting" tabIndex="0" aria-controls="ProjectsTable" rowspan="1" colspan="1" aria-label="Lead: activate to sort column ascending" style={{ width: '33.1719px' }}>UPDATED AT</th>
              <th scope="col" className="text-center sorting" tabIndex="0" aria-controls="ProjectsTable" rowspan="1" colspan="1" aria-label="Lead: activate to sort column ascending" style={{ width: '33.1719px' }}>.</th>
            </tr>
          </thead>
          <thead>
            <tr>
              <th scope="col" rowspan="1" colspan="1"><input type="text" className="form-control form-control-sm" /></th>
              <th scope="col" rowspan="1" colspan="1"><input type="text" className="form-control form-control-sm" /></th>
              <th scope="col" rowspan="1" colspan="1"><input type="text" className="form-control form-control-sm" /></th>
              <th scope="col" rowspan="1" colspan="1"><input type="text" className="form-control form-control-sm" /></th>
              <th scope="col" rowspan="1" colspan="1"><input type="text" className="form-control form-control-sm" /></th>
              <th scope="col" rowspan="1" colspan="1"><input type="text" className="form-control form-control-sm" /></th>
              <th scope="col" rowspan="1" colspan="1"><input type="text" className="form-control form-control-sm" /></th>
              <th scope="col" rowspan="1" colspan="1"><input type="text" className="form-control form-control-sm" /></th>
              <th scope="col" rowSpan="1" colSpan="1"></th>
            </tr>
          </thead>
          <tbody>
            <>
            {roadmapList.data.map((data, index)=>{
                console.log("index",index)
                return(
                    <>
                    <tr className={`pointer-cursor ${index % 2 === 0 ? "odd": "even"}`} role="row">
                            <td className="text-center" data-sort="Caroline CERISOLA" data-search="Caroline CERISOLA">
                                {data.id}
                            </td>
                            <td className="text-center" data-sort="Caroline CERISOLA" data-search="Caroline CERISOLA">
                                {data.id}
                            </td>
                            <td className="text-center" data-sort="Caroline CERISOLA" data-search="Caroline CERISOLA">
                                {data.partnerName}
                            </td>
                            <td className="text-center" data-sort="Caroline CERISOLA" data-search="Caroline CERISOLA">
                                {data.region}
                            </td>
                            <td className="text-center" data-sort="Caroline CERISOLA" data-search="Caroline CERISOLA">
                                {data.channel}
                            </td>
                            <td className="text-center" data-sort="Caroline CERISOLA" data-search="Caroline CERISOLA">
                                {data.start}
                            </td>
                            <td className="text-center" data-sort="Caroline CERISOLA" data-search="Caroline CERISOLA">
                                {data.status}
                            </td>
                            <td className="text-center" data-sort="Caroline CERISOLA" data-search="Caroline CERISOLA">
                                {data.start}
                            </td>
                            <td className="text-center" data-sort="Caroline CERISOLA" data-search="Caroline CERISOLA">
                                {"I"}
                            </td>
                    {/* {roadmapList.data.map((info,index)=>{
                        return(
                        <>
                        <td className="text-center" data-sort="Caroline CERISOLA" data-search="Caroline CERISOLA">
                            {info.id}
                        </td>
                        </>
                        )
                    })} */}
                    </tr>
                </>)
            })}
            </>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TableTest;
