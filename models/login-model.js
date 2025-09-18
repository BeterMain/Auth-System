const db = require("./db.js");

exports.findUserPassword = async (username) => {
  const [result] = await db.execute(
    "SELECT password_hash FROM `auth-system`.users WHERE username = (?)",
    [username]
  );

  console.log("Result: ", result);
  return result;
};
