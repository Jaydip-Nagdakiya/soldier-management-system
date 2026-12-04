  const db = require("../config/db");

  const getNotices = async (rank) => {
    const [rows] =await db.query(
      `SELECT title, message,created_at,id
      FROM notices
      WHERE rank=?
      OR rank=?
      ORDER BY created_at DESC`,
      [rank,"All"],
    );
    return rows;
  };

  const getRankById = async (soldierId) => {
    const [rows] = await db.query(
      `SELECT rank
      FROM soldiers
      WHERE id=?`,
      [soldierId],
    );
    return rows[0];
  };

  module.exports = {
    getNotices,
    getRankById
  };
