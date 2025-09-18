const bcrypt = require("bcrypt");
const LoginModel = require("../models/login-model");

//controller function for /GET
exports.findUser = async (req, res) => {
  const { username, password } = req.body;

  try {
    const userPassword = await LoginModel.findUserPassword(username);
    if (userPassword.length === 0)
      return res
        .status(400)
        .json({ error: "User doesn't exist! Please try again!" });

    const match = await bcrypt.compare(password, userPassword[0].password_hash);

    if (match) {
      res.status(200).json({ message: "User found...redirecting." });
    } else {
      res.status(400).json({ error: "User doesn't exist! Please try again!" });
    }
  } catch (err) {
    res.status(500).json({ error: "Server error: ", err });
  }
};
