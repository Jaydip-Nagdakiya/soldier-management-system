const db = require("../config/db");

const getMissionBySoldierId = async (soldierId) => {
  const [rows] = await db.query(
    `SELECT m.mission_name, m.description, m.start_date, m.end_date,m.status, sm.role, sm.mission_id
     FROM missions m
     JOIN soldiers_missions sm
     ON m.mission_id = sm.mission_id
     WHERE sm.soldier_id =?`,
    [soldierId],
  );
  return rows;
};

const getMissionMembers = async (missionId) => {
  const [rows] = await db.query(
    `SELECT s.name, s.rank,s.id,sm.role
     FROM soldiers s
     JOIN soldiers_missions sm
     ON s.id = sm.soldier_id
     WHERE sm.mission_id = ?`,
    [missionId],
  );
  return rows;
};



module.exports = {
    getMissionBySoldierId,
    getMissionMembers
}