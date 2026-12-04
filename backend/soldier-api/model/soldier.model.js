const db = require("../config/db");

const getProfileBySoldierId = async (soldierId) => {
  const [rows] = await db.query(
    `SELECT rank,name,email,dob,mobile,date_of_joining,profile_photo
     FROM soldiers
     WHERE id=?`,
    [soldierId],
  );
  return rows[0];
};

const getMissionCompletedCount = async (soldierId) => {
  const [rows] = await db.query(
    `SELECT COUNT(*) AS mission_completed 
     FROM soldiers_missions sm
     JOIN missions m
        ON sm.mission_id = m.mission_id
     WHERE sm.soldier_id = ? AND m.status = ?`,
    [soldierId, "Completed"],
  );
  return rows[0];
};

const getMedalCount = async (soldierId) => {
  const [rows] = await db.query(
    `SELECT COUNT(*) AS medals
        FROM soldier_medals
        WHERE soldier_id = ?`,
    [soldierId],
  );
  return rows[0];
};

module.exports = {
  getProfileBySoldierId,
  getMissionCompletedCount,
  getMedalCount,
};
