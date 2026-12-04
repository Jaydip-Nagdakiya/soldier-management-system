import "./profileCard.css";

function ProfileCard({ profile }) {
  return (
    <div className="container profile-con">
      <div className="row justify-content-center">
        <div className="col-md-10">
          <div className="card profile-card glass-effect p-4 shadow-lg animate-slideup mb-5">
            <div className="row">
              <div className="col-md-4 text-center">
                <img
                  src="#"
                  className="img-fluid profile-img shadow"
                  id="profilePhoto"
                />
              </div>
              <div className="col-md-8">
                <div className="profilePDF">
                  <h2 className="mb-4 aqua text-center animate-fadein">
                    Personnel Information Report
                  </h2>
                  <div className="table-responsive">
                    <table className="table table-hover text-white">
                      <tbody>
                        <tr>
                          <th>Name</th>
                          <td>{profile.name}</td>
                        </tr>
                        <tr>
                          <th>Rank</th>
                          <td>{profile.rank}</td>
                        </tr>
                        <tr>
                          <th>Email</th>
                          <td>{profile.email}</td>
                        </tr>
                        <tr>
                          <th>Mobile</th>
                          <td>{profile.mobile}</td>
                        </tr>
                        <tr>
                          <th>Date Of Joining</th>
                          <td>{profile.date_of_joining}</td>
                        </tr>
                        <tr>
                          <th>Mission Completed</th>
                          <td>{profile.mission_completed}</td>
                        </tr>
                        <tr>
                          <th>Medals</th>
                          <td>{profile.medals}</td>
                        </tr>
                        <tr>
                          <th>Performance Rating</th>
                          <td>{profile.performance_rating}</td>
                        </tr>
                        <tr>
                          <th>Promotion Eligible</th>
                          <td>{profile.promotion_eligible}</td>
                        </tr>
                        <tr>
                          <th>Progress (%)</th>
                          <td>{profile.progress_percent}</td>
                        </tr>
                        <tr>
                          <th>Remarks</th>
                          <td>{profile.remarks}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="text-end">
                    <button className="btn btn-army mt-2" id="exportPDF">
                      Export to PDF
                    </button>
                    {/* <button className="hello">hello</button> */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfileCard;
