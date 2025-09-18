const bcrypt = require("bcrypt");
const db = require("./db.js");

async function createUser(username, password) {
  const hash = await bcrypt.hash(password, 10);
  const [result] = await db.execute(
    "INSERT INTO users (username, password_hash) VALUES (?, ?)",
    [username, hash]
  );
  console.log("User created with ID:", result.insertId);
}

exports.createUser = async (username, password) => {
  createUser(username, password);
};

exports.findUser = async (username) => {
  const [result] = await db.execute(
    "SELECT * FROM `auth-system`.users WHERE username = (?)",
    [username]
  );
  return result[0];
};
