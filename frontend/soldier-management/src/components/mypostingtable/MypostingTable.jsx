export default function MypostingTable({postings}) {
  return (
    <div className="container">
      <h2 className="text-center mb-4 aqua animate-fadein">My Postings</h2>
      {postings.length === 0 ? (
        <div className="alert alert-info text-center" role="alert">
          No postings found.
        </div>
      ) : (
        <div className="table-responsive animate-slideup">
          <table className="table table-bordered table-hover text-center">
            <thead>
              <tr>
                <th>Location</th>
                <th>Unit</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Status</th>
                <th>Remarks</th>
              </tr>
            </thead>
            <tbody>
              {postings.map((item) => (
                <tr key={item.id}>
                  <td>{item.location}</td>
                  <td>{item.unit}</td>
                  <td>{item.start_date}</td>
                  <td>{item.end_date}</td>
                  <td>
                    <span
                      className={`badge bg-${item.status === "Active" ? "success" : "secondary"}`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td>{item.remarks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
