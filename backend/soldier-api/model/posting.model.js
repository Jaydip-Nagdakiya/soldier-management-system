const db = require("../config/db");

const getPostings = async (soldierId) => {
  const [rows] = await db.query(
    `SELECT unit,location, start_date, end_date, remarks, status,id
     FROM postings
     WHERE soldier_id=?`,
    [soldierId],
  );
  return rows;
};
module.exports = {
  getPostings,
};
