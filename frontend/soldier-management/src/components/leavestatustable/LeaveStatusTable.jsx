export default function LeaveStatusTable({ leave, handleDelete, handleEdit }) {
  return (
    <div className="container">
      <h2 className="mb-4 aqua animate-fadein">My Leave Applications</h2>
      {leave.length === 0 ? (
        <div
          className="alert alert-info text-center animate-fadein"
          role="alert"
        >
          No leave applications found.
        </div>
      ) : (
        <div className="table-responsive animate-slideup">
          <table className="table table-bordered shadow-sm text-center">
            <thead>
              <tr>
                <th>Leave Type</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {leave.map((item) => (
                <tr key={item.id}>
                  <td>{item.leave_type}</td>
                  <td>{item.start_date}</td>
                  <td>{item.end_date}</td>
                  <td>{item.reason}</td>
                  <td>
                    {item.status === "Approved" ? (
                      <span className="badge bg-success">Approved</span>
                    ) : item.status === "Rejected" ? (
                      <span className="badge bg-danger">Rejected</span>
                    ) : (
                      <span className="badge bg-warning text-dark">
                        Pending
                      </span>
                    )}
                  </td>
                  <td className="text-nowrap">
                    {item.status === "Pending" ? (
                      <>
                        <button
                          className="btn  btn-primary me-2"
                          onClick={() => handleEdit(item.id)}
                        >
                          <i className=" bi bi-pencil-square"></i>
                        </button>

                        <button
                          className="btn  btn-danger"
                          onClick={() => handleDelete(item.id)}
                        >
                          <i className=" bi bi-trash3"></i>
                        </button>
                      </>
                    ) : (
                      <span className="text-white">No Actions</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      
    </div>
  );
}
