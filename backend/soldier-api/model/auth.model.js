const db = require("../config/db");


const findSoldierByEmail = async (email) => {
  const [rows] = await db.query(
    "SELECT id, name, password,status FROM soldiers WHERE email =?",
    [email],
  );
  if (rows.length === 0) {
    return null;
  }
  return rows[0];
};


module.exports = {
  findSoldierByEmail,
};
