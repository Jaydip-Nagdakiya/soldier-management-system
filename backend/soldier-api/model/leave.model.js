const db = require("../config/db");

const getLeaves = async (soldierId) => {
  const [rows] = await db.query(
    "SELECT leave_type, start_date, end_date,reason,status,id FROM leave_applications WHERE soldier_id =? ORDER BY id DESC",
    [soldierId],
  );
  console.log(rows);
  return rows;
};

const applyLeave = async (leaveData) => {
  const { soldierId, leave_type, start_date, end_date, reason } = leaveData;
  const [result] = await db.query(
    "INSERT INTO leave_applications(soldier_id,leave_type,start_date,end_date,reason) VALUES(?,?,?,?,?)",
    [soldierId, leave_type, start_date, end_date, reason],
  );

  return result.affectedRows > 0;
};

const checkLeaveOverlap = async (soldier_id, start_date, end_date) => {
  const [rows] = await db.query(
    "SELECT 1 FROM leave_applications WHERE soldier_id=? AND status != 'Rejected' AND start_date <=? AND end_date >=? ",
    [soldier_id, end_date, start_date],
  );
  return rows.length > 0;
};

const updateLeave = async (leaveData) => {
  const { soldierId, leave_type, start_date, end_date, reason, leaveId } =
    leaveData;
  const [result] = await db.query(
    "UPDATE leave_applications SET leave_type=?, start_date=?, end_date=?, reason=? WHERE soldier_id=? AND id=? AND status = 'Pending'",
    [leave_type, start_date, end_date, reason, soldierId, leaveId],
  );
  return result.affectedRows > 0;
};

const checkLeaveOverlapForUpdate = async (
  soldierId,
  leaveId,
  start_date,
  end_date,
) => {
  const [rows] = await db.query(
    `SELECT 1
     FROM leave_applications
     WHERE soldier_id = ?
     AND id != ?
     AND status != 'Rejected'
     AND start_date <= ?
     AND end_date >= ?`,
    [soldierId, leaveId, end_date, start_date],
  );

  return rows.length > 0;
};

const getLeaveById = async (soldierId, leaveId) => {
  const [rows] = await db.query(
    "SELECT leave_type, start_date, end_date, reason,status FROM leave_applications WHERE id=? AND soldier_id=?",
    [leaveId, soldierId],
  );
  return rows[0];
};
const deleteLeave = async(soldierId,leaveId)=>{
  const [result] =await db.query(
    "DELETE FROM leave_applications WHERE soldier_id=? AND id=? AND status='Pending'",
    [soldierId,leaveId]
  );
  return result.affectedRows > 0;
}

module.exports = {
  getLeaves,
  applyLeave,
  checkLeaveOverlap,
  getLeaveById,
  checkLeaveOverlapForUpdate,
  deleteLeave,
  updateLeave
};
