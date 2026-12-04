import "./LeaveCard.css";

function LeaveCard({
  formData,
  handleChange,
  errors,
  handleSubmit,
  buttonText,
  title,
}) {
  return (
    <div className="container my-5">
      <h2 className="mb-4  text-center  animate-fadein aqua">{title}</h2>
      <div className="card  p-4  rounded  hover-card animate-slideup">
        <form noValidate onSubmit={handleSubmit}>
          <div className="mb-3">
            <label
              htmlFor="leaveType"
              className="form-label fw-bold text-white"
            >
              Leave Type
            </label>
            <select
              id="leaveType"
              className="form-select input-field"
              name="leave_type"
              value={formData.leave_type}
              onChange={handleChange}
            >
              <option value="" className="leave_type">
                -- Select Leave Type --
              </option>
              <option value="Casual Leave">Casual Leave</option>
              <option value="Medical Leave">Medical Leave</option>
              <option value="Annual Leave">Annual Leave</option>
            </select>
            <span className="error-text">{errors.leave_type}</span>
          </div>

          <div className="row mb-3">
            <div className="col-md-6">
              <label
                htmlFor="startDate"
                className="form-label fw-bold text-white"
              >
                Start Date
              </label>
              <input
                type="date"
                id="startDate"
                className="form-control input-field"
                name="start_date"
                required
                value={formData.start_date}
                onChange={handleChange}
              />
              <span className="error-text">{errors.start_date}</span>
            </div>
            <div className="col-md-6">
              <label
                htmlFor="endDate"
                className="form-label fw-bold text-white"
              >
                End Date
              </label>
              <input
                type="date"
                id="endDate"
                className="form-control input-field"
                name="end_date"
                required
                value={formData.end_date}
                onChange={handleChange}
              />
              <span className="error-text">{errors.end_date}</span>
            </div>
          </div>
          <div className="mb-3">
            <label htmlFor="reason" className="form-label fw-bold text-white">
              Reason
            </label>
            <textarea
              id="reason"
              className="form-control input-field"
              rows="4"
              placeholder="Enter your reason for leave"
              name="reason"
              maxLength="70"
              required
              value={formData.reason}
              onChange={handleChange}
            ></textarea>
            <span className="error-text">{errors.reason}</span>
          </div>
          <div className="d-grid">
            <button type="submit" className="btn btn-army" id="submitBtn">
              {buttonText}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default LeaveCard;
