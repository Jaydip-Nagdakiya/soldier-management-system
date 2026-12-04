export default function MyMissionTable({ mission }) {
  return (
    <div className="container">
      <h2 className="text-center mb-4 aqua animate-fadein">My Missions</h2>
      {mission.length === 0 ? (
        <div
          className="alert alert-info text-center animate-fadein"
          role="alert"
        >
          No missions found.
        </div>
      ) : (
        mission.map((missionItem) => (
          <div
            key={missionItem.mission_id}
            className="card mb-4 shadow-sm animate-slideup"
          >
            <div className="card-header bg-dark text-white">
              <h4 className="mb-0">{missionItem.mission_name}</h4>
            </div>
            <div className="card-body">
              <p>
                <strong>Start Date:</strong>
                {missionItem.start_date}
              </p>
              <p>
                <strong>End Date:</strong>
                {missionItem.end_date}
              </p>
              <p>
                <strong>Status:</strong>
                <span
                  className={`badge ${missionItem.status === "Planned" ? "bg-info" : missionItem.status === "Active" ? "bg-primary" : "bg-success"}`}
                >
                  {missionItem.status}
                </span>
              </p>
              <p>
                <strong>Description:</strong>
                {missionItem.description}
              </p>

              <h5 className="mt-4 aqua">
                Soldiers in this Mission ({missionItem.members.length})
              </h5>

              <div className="table-responsive">
                <table className="table table-bordered table-hover text-center">
                  <thead className="table-light">
                    <tr>
                      <th>Soldier Name</th>
                      <th>Rank</th>
                      <th>Role</th>
                    </tr>
                  </thead>
                  <tbody>
                    {missionItem.members.map((soldier) => (
                      <tr key={soldier.id}>
                        <td>{soldier.name}</td>
                        <td>{soldier.rank}</td>
                        <td>{soldier.role}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
